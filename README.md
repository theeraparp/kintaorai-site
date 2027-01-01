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

GitHub Actions publishes successful Android builds from the app’s main branch. A dedicated GitHub App installed only on this repository uploads a single production-signed draft and sends a `verify-android` event with the build number and SHA-256. This repository never needs the Android signing key, the publisher key, or access to private source code.

[Verify and publish Android](.github/workflows/publish-android.yml) checks the uploaded APK against the expected digest, release notes, pinned production certificate, package, version, supported ABIs, minimum SDK and alignment. It rejects test builds, conflicting assets and downgrades. The previous download remains available until verification succeeds. Both languages use [the same stable download link](https://github.com/theeraparp/kintaorai-site/releases/latest/download/KinTaoRai.apk).

### Recovery

If a matching draft is waiting after a transient failure, rerun the failed verification job or run **Verify and publish Android** on `main` with the original build number and SHA-256. Investigate any discrepancy before retrying. Never overwrite a published asset.

The scripts in `scripts/` support manual recovery with a trusted Mac backup. Keep the old login agent disabled while hosted publishing is enabled. Do not copy signing material into this repository.

## Weight Plans and onboarding

The homepage announcement links to `#kw-plans`. Its three examples lead to the four onboarding paths at `features/#kw-start`. The full chapter still uses the original `features/#goals` bookmark. Both interactive sections use `src/weight.mjs`, `docs/weight.css` and `docs/weight.js`. Their selections are tab-local example indices. The website never asks visitors to enter weight or measurements.

The `weight-*` and `start-*` examples come from Android’s Weight Plans checks with sample data. The search, recap, achievement and record examples use the Android 142 checks except for Saved recaps, which previews the centered dates from the follow-up Android checks at 1080 × 2400. Store full-frame screenshots as lossless WebP. The onboarding and weight samples are 1080 × 2340, and the updated diary and achievement samples are 780 × 1828. Update both languages and themes together. Bump the optional fifth field in the screen entry in `src/features.mjs` to refresh cached images without changing the gallery key. When a screen in the highlights changes, verify the focus rectangle in `docs/feature-media.js`.

## Calendar preview

The Daily balance chapter links to the interactive Month first preview on each homepage at `#kw-calendar`. The demo uses only daily aggregates from the synthetic Android QA diary. The selected example date stays in the current browser tab. The calendar screenshots in the gallery still show the public Android build.
