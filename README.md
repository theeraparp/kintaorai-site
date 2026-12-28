# กินเท่าไหร่ · KinTaoRai

[ภาษาไทย](https://theeraparp.github.io/kintaorai-site/) · [English](https://theeraparp.github.io/kintaorai-site/en/)

KinTaoRai is an Android food diary for tracking meals and spending. This repository contains the public product website, four connected demos, FAQs and the privacy policy in [Thai](https://theeraparp.github.io/kintaorai-site/privacy/) and [English](https://theeraparp.github.io/kintaorai-site/en/privacy/).

## Development

The site uses HTML, CSS, JavaScript and locally bundled graphics and fonts. It has no external runtime dependencies. With Node 22 or later and Python 3 installed, run the following from the repository root.

```sh
node src/build.mjs
node --test src/test.mjs
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

- Edit the shared page templates in `src/build.mjs` and bilingual information in `src/info.mjs`.
- `docs/demo.js` renders the homepage at build time and supplies the shared receipt, Thai food search, label scan simulation and portion ruler. `docs/interactive.js` connects these controls in the browser.
- `docs/site.css` contains shared layout and navigation. `docs/home.css` adds responsive feature sections and the demo controls.
- `docs/foods.js` contains 44 sample foods with illustrative prices. Additional illustrations share a local sprite. Keep food IDs and their order stable or version the session key when changing the catalog.
- The tab remembers demo selections across language and theme changes. It does not store free-text searches or request camera access. The fictional carton illustrates the barcode and label review flow.
- Rebuild and commit the generated HTML with the source. GitHub Pages serves `/docs` on `main`.
- Anuphan font files are distributed under the [SIL Open Font License](docs/assets/Anuphan-OFL.txt).

The demo uses sample data only. Please keep private information and health records out of public issues.
