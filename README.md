# ScamLens 3.0 — Clarity before you click

A local-first, explainable fraud risk assessment workspace. This development release builds on ScamLens 2.0; it is not a guarantee of safety or independently validated security software.

## Quick start (Windows, macOS, Linux)

Install Node.js 20 or newer if necessary. Extract the full source archive, open a terminal in the `ScamLens-3.0` folder and run `npm start`. Open http://127.0.0.1:4173/ in your browser. The compiled website is already included, so no package installation is needed to run it.

For source development, `npm ci` installs TypeScript (requires npm registry access); `npm run build` recompiles the site; `npm test` rebuilds and runs all Node tests. The build can also use a globally installed TypeScript compiler. `npm run train:model` regenerates the deterministic experimental classifier and rebuilds. The compiled model is already included.

## Deploy the website

Extract the deployment ZIP and upload the **dist** folder to Netlify Drop. Alternatively, publish `dist/` to any HTTPS static host. GitHub Pages can host the same relative-path assets, but it does not automatically apply Netlify's `_headers` rules. The HTML includes a restrictive CSP. Use HTTPS for production. No server-side analysis, API keys, accounts or database are required. Offline install infrastructure is present; real-browser installation and update behavior still need acceptance testing.

## What is included

- Original 65-rule TypeScript detector, structural URL analysis, evidence highlights, contextual mitigations and mathematical trace.
- Message, URL, conversation, email-header and decoded QR/UPI inspection; never open suspicious destinations automatically.
- Responsive browser workspace, private minimized reports, history/filtering, JSON/PNG exports, internal benchmark.
- Experimental locally trained binary logistic regression classifier using 2,048 hashed word and character n-gram features. The model learns weights from the original 95 curated examples. The model abstains for short inputs, URL-only analysis and predominantly Devanagari text. Scores are uncalibrated. The conservative hybrid is separate from the primary heuristic verdict and never turns a below-high rule verdict into high risk or reduces the rule score.
- Clickable evidence relationship map, and explicit two-message similarity comparison. Similarity does not prove shared origin or fraud. No persistent fingerprints or raw text are stored by these features.
- Synthetic challenge comparison in the Benchmark Lab. The original dataset is training data for the model, not an independent ML benchmark. The 24 new synthetic scenario descriptions are distinct from training but not a real-world sample. Model performance is poor: 54.2% accuracy with 11 false positives out of 12 legitimate examples; the hybrid does not improve high-risk classification. Do not rely on the model alone.
- An unpacked Chromium Manifest V3 extension package and optional desktop Vision companion. See below.

## ScamLens Shield — unpacked extension

Extract the separately provided extension ZIP, or use `extension-build/` in the full source archive. In Brave open `brave://extensions`, Chrome `chrome://extensions`, or Edge `edge://extensions`. Enable Developer mode, select **Load unpacked** and choose the `extension-build` directory containing `manifest.json`. Click the extension toolbar icon to open the workspace; right-click selected text or a link to transfer that selection into the workspace for review. Click Analyze after reviewing. No broad host permissions or automatic page inspection; selection is temporarily held in extension session storage with a random one-time handoff token, removed when consumed or by periodic cleanup. The extension implementation is packaged and its background handoff was unit-tested with a mocked Chrome API; real installation and browser-store publication have not been tested here. This is not a published extension.

Rebuild with `npm run build:extension`.

## ScamLens Vision — optional native offline OCR and QR extraction

The static website cannot perform general OCR in this release. A separate, real local desktop tool uses Tesseract and OpenCV; it never opens QR destinations or uploads image content. Install Python 3.10+ with Tkinter (for the GUI), and install Tesseract OCR with English language data (add Hindi `hin` language data if needed). For Windows, use an independently trusted Tesseract installer and add its directory to PATH, or set `TESSERACT_CMD` to the executable. Install the Python dependencies in a virtual environment using `python -m pip install -r vision/requirements.txt` (network required for installation, not extraction). No paid service is required. Run `python vision/vision.py` for a local GUI, choose OCR or QR, select an image and review extracted content. Copy the result into the matching ScamLens input mode or save a text file and import it. CLI examples:

```
python vision/vision.py screenshot.png --mode ocr --lang eng
python vision/vision.py qr.png --mode qr
```

The CLI OCR and QR implementation was tested using generated images; the GUI and Windows installation are not independently verified. Recognition errors are possible; verify extracted text. OCR bounding-box overlays, integrated web OCR, camera QR scanning and reliable Hindi detection are not implemented. The web app retains the previous browser-dependent native QR feature.

## Verification and limits

See `docs/VERIFICATION.md` and `verification/` for test logs, challenge metrics, browser screenshots and reproducible smoke-test scripts. No live reputation or full MIME parsing, no automatic blocking, no independent real-world accuracy dataset, no native mobile app. The managed Chromium environment cannot navigate to a production HTTP page; an isolated DOM fixture used the actual compiled worker but does not verify actual browser installation, service workers or downloads. npm registry DNS was unavailable in this environment, so no new browser OCR dependency was installed. Static HTTP serving was checked separately.

## Source organization

`src/engine/` engine and intelligence; `src/data/` datasets and trained weights; `web/` interface and worker; `scripts/` build/training/serve; `extension/` MV3 source; `vision/` optional Python extractor; `tests/core/` automated tests; `dist/` ready website. Public Suffix List attribution and MPL license are in `docs/`. The original author's source has no explicit repository-wide license in the supplied version; choose an appropriate license before public redistribution of modifications. Verify dependency and data licenses for commercialization.
