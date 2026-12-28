#!/usr/bin/env python3
"""Approve one successful Android build on the signing Mac. Never run on CI."""
import argparse
import hashlib
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import tempfile
from zipfile import ZipFile

SITE = "theeraparp/kintaorai-site"
CERT = "92811110102419e8666af6fa36f2aa875ad8a72866be0e0c3112d32e338f477b"
ALIAS = "kintaorai-production"
KEY = Path.home() / "Library/Application Support/KinTaoRai/signing" / (ALIAS + ".p12")
NAME = "KinTaoRai.apk"


def check(ok, reason):
    if not ok:
        raise SystemExit(reason)


def run(*args, **kwargs):
    return subprocess.check_output(args, **kwargs).decode().strip()


def api(endpoint, query="."):
    return json.loads(run("gh", "api", "repos/" + endpoint, "--jq", query))


def digest(path):
    sha = hashlib.sha256()
    with open(path, "rb") as handle:
        for block in iter(lambda: handle.read(1024 * 1024), b""):
            sha.update(block)
    return sha.hexdigest()


def validate(path, build):
    run("zipalign", "-c", "-P", "16", "4", path)
    info = run("aapt", "dump", "badging", path)
    pkg = re.search(r"^package: name='app\.kintaorai\.tracker' versionCode='(\d+)' versionName='([0-9.]+)'", info)
    check(pkg and pkg[1] == str(build), "Unexpected package or version")
    check("application-debuggable" not in info and "testOnly" not in run(
        "aapt", "dump", "xmltree", path, "AndroidManifest.xml"), "Test or debug app")
    check("sdkVersion:'29'" in info and all(abi in info for abi in
          ("'arm64-v8a'", "'armeabi-v7a'", "'x86'", "'x86_64'")), "Check the new device requirements")
    return pkg[2]


def fetch(source, build, archive):
    check(re.fullmatch(r"[\w.-]+/[\w.-]+", source), "Set KTR_SOURCE to the app repository")
    qa = api(source + "/releases/tags/android-qa-" + str(build))
    check(not qa["draft"] and not qa["prerelease"], "No completed private release")
    sha = qa["target_commitish"]
    check(re.fullmatch("[0-9a-f]{40}", sha), "Expected a commit SHA")
    runs = api(source + "/actions/workflows/android-qa.yml/runs?branch=main&status=success&head_sha=" + sha,
               ".workflow_runs")
    matches = [r for r in runs if r["run_number"] + 42 == build and r["head_sha"] == sha
               and r["head_branch"] == "main" and r["event"] in ("push", "workflow_dispatch")
               and r["conclusion"] == "success" and r["head_repository"]["full_name"] == source
               and r["path"] == ".github/workflows/android-qa.yml"]
    check(len(matches) == 1, "Expected exactly one matching, successful main run")
    artifacts = api(source + "/actions/runs/" + str(matches[0]["id"]) + "/artifacts", ".artifacts")
    live = [a for a in artifacts if a["name"] == "unsigned-apk" and not a["expired"]]
    check(len(live) == 1, "No current unsigned artifact. Run Android QA on main and approve its new number.")
    artifact = live[0]
    if not archive.exists():
        with open(archive, "xb") as out:
            subprocess.run(["gh", "api", "repos/" + source + "/actions/artifacts/" +
                            str(artifact["id"]) + "/zip"], stdout=out, check=True)
    check("sha256:" + digest(archive) == artifact["digest"], "Actions artifact digest mismatch")
    print("Verified Actions build", build, "from", sha[:8])


def sign(archive, folder, build):
    unsigned, signed = folder / "input.apk", folder / NAME
    with ZipFile(archive) as z:
        check(z.namelist() == ["app-release-unsigned.apk"], "Unexpected archive")
        with z.open(z.infolist()[0]) as src, unsigned.open("xb") as dest:
            shutil.copyfileobj(src, dest)
    version = validate(unsigned, build)
    check(KEY.is_file() and not KEY.is_symlink() and KEY.stat().st_mode & 0o077 == 0, "Check signing key permissions")
    pw = subprocess.check_output(["/usr/bin/security", "find-generic-password", "-a", ALIAS,
                                  "-s", "KinTaoRai Android Production", "-w"])
    subprocess.run(["apksigner", "sign", "--ks", KEY, "--ks-key-alias", ALIAS, "--ks-pass", "stdin",
                    "--v4-signing-enabled", "false", "--out", signed, unsigned], input=pw, check=True)
    del pw
    certs = run("apksigner", "verify", "--print-certs", signed)
    check(re.findall(r"Signer #\d+ certificate SHA-256 digest: (\w+)", certs) == [CERT], "Wrong signing certificate")
    check(validate(signed, build) == version, "Signed manifest mismatch")
    return signed, version


def publish(signed, build, version, sha):
    tag = "android-" + str(build)
    releases = api(SITE + "/releases?per_page=100")
    for r in releases:
        if r["tag_name"] == tag:
            check(r["draft"] and [(a["name"], a["digest"]) for a in r["assets"]] ==
                  [(NAME, "sha256:" + sha)], "Cannot replace an existing release or a different draft")
        elif not r["draft"] and not r["prerelease"]:
            check(re.fullmatch(r"android-\d+", r["tag_name"]) and
                  int(r["tag_name"][8:]) < build, "This build is older than a published release")
    if not any(r["tag_name"] == tag for r in releases):
        notes = ("[วิธีติดตั้ง](https://theeraparp.github.io/kintaorai-site/#install) · "
                 "[Installation guide](https://theeraparp.github.io/kintaorai-site/en/#install)\n\n"
                 "Android 10+ · ดาวน์โหลดไฟล์ KinTaoRai.apk ด้านล่าง · Download KinTaoRai.apk below.\n\n"
                 "SHA-256 \x60" + sha + "\x60")
        run("gh", "release", "create", tag, signed, "-R", SITE, "--draft", "--target", "main",
            "--title", f"KinTaoRai {version} · Android Early Access · Build {build}", "--notes", notes)
    print(run("gh", "workflow", "run", "publish-android.yml", "-R", SITE, "--ref", "main",
              "-f", f"build={build}", "-f", "sha256=" + sha))
    print("Draft submitted. Check the verification run before announcing the update.")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("build", type=int, help="approved Android build number")
    parser.add_argument("--archive", type=Path, help="optional local copy of the original Actions ZIP")
    parser.add_argument("--publish", action="store_true", help="stage the draft and start GitHub verification")
    args = parser.parse_args()
    check(args.build > 0 and not os.getenv("CI"), "Approve a numbered build on the signing Mac")
    os.umask(0o077)
    with tempfile.TemporaryDirectory() as temp:
        folder = Path(temp)
        archive = args.archive or folder / "artifact.zip"
        fetch(os.environ.get("KTR_SOURCE", ""), args.build, archive)
        apk, version = sign(archive, folder, args.build)
        sha = digest(apk)
        print("Verified production signature.", "SHA-256", sha, flush=True)
        if args.publish:
            publish(apk, args.build, version, sha)
        else:
            target = Path.cwd() / NAME
            with target.open("xb") as out, apk.open("rb") as src:
                shutil.copyfileobj(src, out)
            print("Local test only.", target)


if __name__ == "__main__":
    main()
