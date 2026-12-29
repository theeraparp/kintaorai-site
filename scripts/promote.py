#!/usr/bin/env python3
"""Publish successful Android main builds from the signing Mac. Never run on CI."""
import argparse
import datetime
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
    return subprocess.check_output(args, timeout=600, **kwargs).decode().strip()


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


def main_run(r, source):
    return (r["path"] == ".github/workflows/android-qa.yml" and
            r["head_branch"] == "main" and r["event"] in ("push", "workflow_dispatch") and
            r["status"] == "completed" and r["conclusion"] == "success" and
            (r.get("head_repository") or {}).get("full_name") == source)


def next_build(source, first):
    latest = api(SITE + "/releases/latest")
    tag = re.fullmatch(r"android-([1-9]\d*)", latest["tag_name"])
    check(tag and not latest["draft"] and not latest["prerelease"], "Check the public Android release")
    floor = max(int(tag[1]), first - 1)
    builds = []
    page = 1
    page_size = 10
    while True:
        runs = api(source + "/actions/workflows/android-qa.yml/runs?branch=main" +
                   f"&per_page={page_size}&page={page}", ".workflow_runs")
        builds.extend(r["run_number"] + 42 for r in runs
                      if main_run(r, source) and r["run_number"] + 42 > floor)
        if len(runs) < page_size or any(r["run_number"] + 42 <= floor for r in runs):
            break
        page += 1
    if not builds:
        return None
    # Give the existing verifier time to finish before retrying any draft.
    waiting = api(SITE + "/actions/workflows/publish-android.yml/runs?branch=main&per_page=20",
                  ".workflow_runs")
    if any(r["status"] != "completed" for r in waiting):
        return None
    return min(builds)


def fetch(source, build, folder, archive=None, automatic=False):
    archive = archive or folder / "artifact.zip"
    qa = api(source + "/releases/tags/android-qa-" + str(build))
    check(not qa["draft"] and not qa["prerelease"], "No completed private release")
    sha = qa["target_commitish"]
    check(re.fullmatch("[0-9a-f]{40}", sha), "Expected a commit SHA")
    runs = api(source + "/actions/workflows/android-qa.yml/runs?branch=main&status=success&head_sha=" + sha +
               "&per_page=100", ".workflow_runs")
    matches = [r for r in runs if main_run(r, source) and r["run_number"] + 42 == build and r["head_sha"] == sha]
    check(len(matches) == 1, "Expected exactly one matching, successful main run")
    if automatic:
        relation = api(source + "/compare/" + sha + "...main?per_page=1", "{status}")
        check(relation["status"] in ("ahead", "identical"), "Build commit is outside main history")
    artifacts = api(source + "/actions/runs/" + str(matches[0]["id"]) + "/artifacts", ".artifacts")
    live = [a for a in artifacts if a["name"] == "unsigned-apk" and not a["expired"]]
    if not live and automatic:
        published = datetime.datetime.strptime(qa["published_at"], "%Y-%m-%dT%H:%M:%SZ")
        check(datetime.datetime.utcnow() - published >= datetime.timedelta(days=1),
              "No current archive for a recent release. Retry later.")
        return recover_release(source, build, sha, qa, folder)
    check(len(live) == 1, "No current unsigned artifact. Run Android QA on main and approve its new number.")
    artifact = live[0]
    if not archive.exists():
        with open(archive, "xb") as out:
            subprocess.run(["gh", "api", "repos/" + source + "/actions/artifacts/" +
                            str(artifact["id"]) + "/zip"], stdout=out, check=True, timeout=600)
    check("sha256:" + digest(archive) == artifact["digest"], "Actions artifact digest mismatch")
    print("Verified Actions build", build, "from", sha[:8])

    unsigned = folder / "input.apk"
    with ZipFile(archive) as z:
        check(z.namelist() == ["app-release-unsigned.apk"], "Unexpected archive")
        with z.open(z.infolist()[0]) as src, unsigned.open("xb") as dest:
            shutil.copyfileobj(src, dest)
    return unsigned


def recover_release(source, build, commit, qa, folder):
    # After the Actions ZIP expires, the private release still has a signed copy.
    # Never fall back on a failed digest, unexpected archive or invalid manifest.
    expected = os.environ.get("KTR_QA_CERT", "")
    check(re.fullmatch("[a-f0-9]{64}", expected) and expected != CERT, "No trusted QA certificate")
    name = f"KinTaoRai-Android-build-{build}-{commit[:7]}.apk"
    candidates = [a for a in qa["assets"] if a["name"] == name and a["state"] == "uploaded"]
    check(len(candidates) == 1, "No unambiguous private build")
    asset = candidates[0]
    check("Commit " + commit in qa["body"].splitlines(), "Private release commit mismatch")
    path = folder / "private.apk"
    with open(path, "xb") as out:
        subprocess.run(["gh", "api", "-H", "Accept: application/octet-stream",
                        "repos/" + source + "/releases/assets/" + str(asset["id"])], stdout=out, check=True, timeout=600)
    sha = digest(path)
    check(asset["digest"] == "sha256:" + sha and "SHA-256 `" + sha + "`" in qa["body"].splitlines(),
          "Private APK digest mismatch")
    certs = run("apksigner", "verify", "--print-certs", path)
    check(re.findall(r"Signer #\d+ certificate SHA-256 digest: (\w+)", certs) == [expected],
          "Wrong private signing certificate")
    print("Verified retained QA release for build", build)
    return path


def sign(unsigned, folder, build):
    signed = folder / NAME
    version = validate(unsigned, build)
    check(KEY.is_file() and not KEY.is_symlink() and KEY.stat().st_mode & 0o077 == 0, "Check signing key permissions")
    pw = subprocess.check_output(["/usr/bin/security", "find-generic-password", "-a", ALIAS,
                                  "-s", "KinTaoRai Android Production", "-w"], timeout=90)
    subprocess.run(["apksigner", "sign", "--ks", KEY, "--ks-key-alias", ALIAS, "--ks-pass", "stdin",
                    "--v4-signing-enabled", "false", "--out", signed, unsigned], input=pw, check=True, timeout=180)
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
    parser.add_argument("build", nargs="?", type=int, help="approved Android build number")
    parser.add_argument("--auto-from", type=int, help="process the oldest unpublished main build from this number")
    parser.add_argument("--archive", type=Path, help="optional local copy of the original Actions ZIP")
    parser.add_argument("--publish", action="store_true", help="stage the draft and start GitHub verification")
    args = parser.parse_args()
    check(not os.getenv("CI"), "Use the signing Mac")
    os.umask(0o077)
    source = os.environ.get("KTR_SOURCE", "")
    check(re.fullmatch(r"[\w.-]+/[\w.-]+", source), "Set KTR_SOURCE to the app repository")
    automatic = args.auto_from is not None
    if automatic:
        check(args.auto_from > 0 and args.build is None and args.archive is None, "Invalid automatic release options")
        args.build = next_build(source, args.auto_from)
        if args.build is None:
            return
        print(datetime.datetime.now().isoformat(timespec="seconds"), "Pending main build", args.build, flush=True)
        if not args.publish:
            return
    check(args.build and args.build > 0, "Supply a positive build number or --auto-from")
    with tempfile.TemporaryDirectory() as temp:
        folder = Path(temp)
        artifact = fetch(source, args.build, folder, args.archive, automatic)
        apk, version = sign(artifact, folder, args.build)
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
