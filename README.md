# กินเท่าไหร่ · KinTaoRai

[ภาษาไทย](https://theeraparp.github.io/kintaorai-site/) · [English](https://theeraparp.github.io/kintaorai-site/en/)

KinTaoRai is an Android food diary for tracking meals and spending. This repository contains the public product website, an interactive sample lunch, FAQs and the privacy policy in [Thai](https://theeraparp.github.io/kintaorai-site/privacy/) and [English](https://theeraparp.github.io/kintaorai-site/en/privacy/).

## Development

The site uses HTML, CSS, JavaScript and locally bundled graphics and fonts. It has no external runtime dependencies. With Node 22 or later and Python 3 installed, run the following from the repository root.

```sh
node src/build.mjs
node --test src/test.mjs
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

- Edit the shared page templates in `src/build.mjs` and bilingual information in `src/info.mjs`.
- The home demo is rendered by `docs/demo.js` at build time and updated by `docs/interactive.js` in the browser.
- Rebuild and commit the generated HTML with the source. GitHub Pages serves `/docs` on `main`.
- Anuphan font files are distributed under the [SIL Open Font License](docs/assets/Anuphan-OFL.txt).

The demo uses sample data only. Please keep private information and health records out of public issues.
