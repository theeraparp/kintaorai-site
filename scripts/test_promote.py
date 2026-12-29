"""Offline release policy tests. No credentials, network or signing identity needed."""
from pathlib import Path
from tempfile import TemporaryDirectory
import unittest
from unittest.mock import patch
from zipfile import ZipFile

import promote

SOURCE = "example/app"
SHA = "a" * 40


def run(build, **overrides):
    row = dict(id=42, run_number=build - 42, head_branch="main", head_sha=SHA,
               path=".github/workflows/android-qa.yml", event="push",
               head_repository=dict(full_name=SOURCE), status="completed", conclusion="success")
    return {**row, **overrides}


def release(build):
    return dict(tag_name=f"android-{build}", draft=False, prerelease=False, target_commitish=SHA)


class Publishing(unittest.TestCase):
    def next(self, runs, latest=131, active=False):
        with patch.object(promote, "api", side_effect=[release(latest), runs,
                          [{"status": "in_progress" if active else "completed"}]]):
            return promote.next_build(SOURCE, 132)

    def test_only_successful_main_builds(self):
        rows = [run(140, **fields) for fields in (
            dict(head_branch="ios"), dict(head_repository=None),
            dict(head_repository={"full_name": "fork/app"}), dict(event="pull_request"),
            dict(path=".github/workflows/other.yml"), dict(conclusion="failure"),
            dict(conclusion="cancelled"), dict(status="in_progress", conclusion=None))]
        self.assertIsNone(self.next(rows))

    def test_backlog_in_order_and_no_downgrade(self):
        rows = [run(135), run(134, event="workflow_dispatch"), run(133, conclusion="failure"), run(132), run(131)]
        self.assertEqual(self.next(rows), 132)
        self.assertEqual(self.next(rows, 132), 134)
        self.assertIsNone(self.next(rows, 135))
        self.assertIsNone(self.next(rows, active=True))
        self.assertIsNone(self.next([run(131)], latest=129))

    def test_backlog_spans_pages(self):
        with patch.object(promote, "api", side_effect=[release(131), [run(b) for b in range(145, 135, -1)],
                                                      [run(b) for b in range(135, 130, -1)], []]):
            self.assertEqual(promote.next_build(SOURCE, 132), 132)

    def test_publication_waits_for_source_validation(self):
        for relation in ["behind", "diverged"]:
            with patch.object(promote, "api", side_effect=[release(132), [run(132)], {"status": relation}]):
                with self.assertRaisesRegex(SystemExit, "outside main history"):
                    promote.fetch(SOURCE, 132, Path("."), automatic=True)

    def test_corrupt_archive_cannot_use_recovery(self):
        with TemporaryDirectory() as d:
            folder = Path(d)
            with ZipFile(folder / "artifact.zip", "w") as z:
                z.writestr("app-release-unsigned.apk", b"modified")
            asset = dict(expired=False, name="unsigned-apk", digest="sha256:wrong")
            with patch.object(promote, "api", side_effect=[release(132), [run(132)],
                              {"status": "identical"}, [asset]]), patch.object(promote, "recover_release") as fallback:
                with self.assertRaisesRegex(SystemExit, "digest mismatch"):
                    promote.fetch(SOURCE, 132, folder, automatic=True)
                fallback.assert_not_called()

    def test_recovery_only_after_expiry(self):
        for year, allowed in [(2000, True), (2999, False)]:
            qa = dict(release(132), published_at=f"{year}-01-01T00:00:00Z")
            with patch.object(promote, "api", side_effect=[qa, [run(132)], {"status": "ahead"}, []]), \
                    patch.object(promote, "recover_release") as fallback:
                if allowed:
                    promote.fetch(SOURCE, 132, Path("."), automatic=True)
                    fallback.assert_called_once()
                else:
                    with self.assertRaisesRegex(SystemExit, "recent release"):
                        promote.fetch(SOURCE, 132, Path("."), automatic=True)
                    fallback.assert_not_called()

    def test_recovery_rejects_an_untrusted_signature(self):
        sha = "1" * 64
        asset = dict(id=21, name=f"KinTaoRai-Android-build-132-{SHA[:7]}.apk", state="uploaded",
                     digest="sha256:" + sha)
        qa = dict(assets=[asset], body=f"Commit {SHA}\nSHA-256 `{sha}`")
        with TemporaryDirectory() as d, patch.dict(promote.os.environ, KTR_QA_CERT="2" * 64), \
                patch.object(promote.subprocess, "run"), patch.object(promote, "digest", return_value=sha), \
                patch.object(promote, "run", return_value="Signer #1 certificate SHA-256 digest: " + "3" * 64):
            with self.assertRaisesRegex(SystemExit, "Wrong private signing certificate"):
                promote.recover_release(SOURCE, 132, SHA, qa, Path(d))

    def test_conflicting_release_is_never_overwritten(self):
        for previous in [release(133), release(132), dict(release(132), draft=True, assets=[])]:
            with patch.object(promote, "api", return_value=[previous]), patch.object(promote, "run") as write:
                with self.assertRaises(SystemExit):
                    promote.publish(Path("test.apk"), 132, "1.0", "0" * 64)
                write.assert_not_called()


if __name__ == "__main__":
    unittest.main()
