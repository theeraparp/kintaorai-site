# กินเท่าไหร่ · KinTaoRai

[ภาษาไทย](https://theeraparp.github.io/kintaorai-site/) · [English](https://theeraparp.github.io/kintaorai-site/en/)

KinTaoRai is an Android food diary for tracking meals and spending. This repository contains the public product website, four connected demos, a [Thai](https://theeraparp.github.io/kintaorai-site/features/) and [English](https://theeraparp.github.io/kintaorai-site/en/features/) feature guide, FAQs and the privacy policy in [Thai](https://theeraparp.github.io/kintaorai-site/privacy/) and [English](https://theeraparp.github.io/kintaorai-site/en/privacy/).

## Development

The site uses HTML, CSS, JavaScript and locally bundled graphics and fonts. All runtime assets are served from this site. With Node 22 or later and Python 3 installed, run the following from the repository root.

```sh
node src/build.mjs
node --test src/test.mjs
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

- Edit the shared page templates in `src/build.mjs` and bilingual information in `src/info.mjs`.
- `docs/demo.js` renders the homepage at build time and supplies the shared receipt, Thai food search, label scan simulation and portion ruler. `docs/interactive.js` connects these controls in the browser.
- `docs/site.css` contains shared layout and navigation. `docs/home.css` adds responsive feature sections and the demo controls. `src/guide.mjs` builds the shared navigation and Features page. The homepage, FAQ and privacy policy use `docs/launch.css` with the shared header styles from `docs/features.css`. Edit the ribbon artwork in `src/feature-silk.svg` and rebuild to update every page.
- `docs/foods.js` contains 44 sample foods with illustrative prices. Additional illustrations share a local sprite. Keep food IDs and their order stable or version the session key when changing the catalog.
- The tab remembers demo selections across language and theme changes. It does not store free-text searches or request camera access. The fictional carton illustrates the barcode and label review flow.
- Rebuild and commit the generated HTML with the source. GitHub Pages serves `/docs` on `main`.
- Export the square link preview from `docs/assets/night.svg` at 1200 × 1200 px on the Paper surface tint (`#FFF2EF`). Give replacement images a fresh filename so link previews can refresh. Keep `mascot.png` for the touch icon.
- Anuphan font files are distributed under the [SIL Open Font License](docs/assets/Anuphan-OFL.txt).

The demo uses sample data only. Please keep private information and health records out of public issues.

## Design system

The Website page in the KinTaoRai Paper file covers the homepage, feature guide, FAQ and privacy policy. Use the 390 px mobile and 1280 px desktop artboards for both languages and themes. The website uses the same variable Anuphan font as the app. The stylesheets use the app's Paper tokens for the interface and keep responsive web dimensions for the larger headings and layouts.

To refresh `docs/paper.css`, save the current KinTaoRai token collection as a CSS export and run `node src/sync-paper.mjs /path/to/paper-export.css`. The script copies the values and aliases used by the website. Check the diff, rebuild, run the tests and review both themes before publishing. The export is a local snapshot, so the public site never needs access to Paper.

## Feature guide

Edit the matched Thai and English copy, search terms, image captions and dimensions in `src/features.mjs`. Keep chapter IDs stable for external links. The guide is built as static HTML by `src/guide.mjs`. The 12 topics appear in four sections. Each opens its original bookmarkable chapter. The unenhanced reading view retains the descriptions and image links if scripts are blocked. The header search filters the chapters locally.

`docs/feature-media.js` renders the Android devices and label enlargements for the build and player. `src/feature-silk.svg` supplies the decorative backdrop. `docs/features.js` controls the six highlights, scroll reveals, keyboard and touch navigation and viewer. The tour plays on request and advances manually when reduced motion is on. Keep screenshots lazy outside the opening group and reuse the site's theme preference. After editing a capture, check its crop in both locales.

Use Android app captures made with sample records for the guide. Each phone screen in `docs/assets/screens/` has four WebP files named `<screen>-<th|en>-<day|dark>.webp`. Keep the screenshot unmodified, review all four versions for private data and test overlays, and supply the intrinsic size. The first collection uses Android QA captures from the release audit and subsequent UI checks. The two launcher widgets reuse the existing Android preview assets. Recheck catalog counts and affected screenshots when the Android release changes.

## Homepage motion

The homepage plays six of the app's original vector animations, using the shared Motion Lab timings for smaller interactions. The clips in `docs/assets/motion/moments.json` come from KinTaoRai's `assets/Lottie` at revision `f6a24570`. Each entry has a matching SVG of its final frame. When replacing artwork, keep both versions at the same bounds so the image stays in place.

`docs/motion.js` loads the player and one shared collection when the first mascot comes into view. Reduced motion skips both downloads and uses the stills. No camera or third-party animation service is involved. The SVG player is the light build of [lottie-web 5.13.0](https://www.npmjs.com/package/lottie-web/v/5.13.0), distributed under the [MIT license](docs/vendor/lottie-LICENSE.md).

## Android early access

The public download uses the latest published release of this repository, with a fixed asset name of `KinTaoRai.apk`. The app code and signing credentials stay separate. Releases have a single APK and a SHA-256 digest in their notes. Do not publish unrelated releases here.

Starting with build 132, the signing Mac checks for successful Android QA runs on `main` at login and every two minutes. It processes the oldest unpublished eligible version first, one at a time. Failed or cancelled runs, pull requests, forks, other branches and older versions cannot replace a published APK. A job already verifying a public draft gets to finish before another is submitted.

The Mac must be awake and online, with its user logged in, GitHub CLI authenticated and signing identity available in Keychain. A missed release can be picked up at the next check. The agent normally verifies the Actions archive digest. Once the one-day archive expires, it can instead verify the matching private APK against the successful workflow, commit, release notes, GitHub asset digest, package, version and pinned QA certificate. A mismatched archive blocks publication.

The local client signs with the production key and checks the resulting signature before uploading a draft. [Verify and publish Android](.github/workflows/publish-android.yml) independently checks the APK digest, signature, package, alignment and version. The website uses the same download URL after publication. The signing key and its password stay on the Mac.

### Signing Mac maintenance

- `kintaorai-release --auto-from 132` prints a pending build without publishing. To create a local test APK while the original archive is available, run `kintaorai-release BUILD` from an empty directory. A manual retry uses `kintaorai-release BUILD --publish`. An existing draft must match exactly.
- Inspect the agent with `launchctl print gui/$(id -u)/app.kintaorai.android-release`. Logs are in `~/Library/Application Support/KinTaoRai/logs/releases.log` and `releases.err`.
- Pause it with `launchctl bootout gui/$(id -u)/app.kintaorai.android-release`. Resume with `launchctl bootstrap gui/$(id -u) ~/Library/LaunchAgents/app.kintaorai.android-release.plist`. A bootout alone lasts until the next login.
- The agent runs an installed copy of [promote.py](scripts/promote.py). Changes in Git never run automatically on the signing Mac. To update the installation, review both scripts, run `python3 -B scripts/test_promote.py` and reinstall between releases with `python3 scripts/install-release-agent.py --source OWNER/APP_REPO --from-build 132 --qa-cert QA_CERT_SHA256`. Supply the lowercase hex fingerprint of the trusted private release signer.
- Installation expects macOS, Python 3.9+, `~/.local/bin/gh` and the original signing identity. Under `~/Library/Application Support/KinTaoRai`, `runtime/java` contains the JDK 17 home and `runtime/android` contains Android build tools 36. Keep these tools, the Keychain entry and the private signing file outside both repositories.
