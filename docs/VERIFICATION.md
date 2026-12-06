# ScamLens 3.0 verification report

## Executed

- `npm test`: 277 passed, 0 failed (267 inherited 2.0 tests + 10 new tests). Global TypeScript 5.8.3, Node 22.16.0. Strict compilation and static asset build succeeded.
- `python verification/vision_test.py`: 5 passed. Actual Tesseract extraction of a generated English screenshot, OpenCV decoding of a generated QR image, blank image, invalid file and pixel cap rejection. Optional GUI and Windows setup unverified.
- `python verification/browser_smoke.py`: passed. Isolated Chromium DOM with actual compiled analysis worker. Verified previous analysis flows plus ML display, evidence map click, 100% feature similarity for identical content, model challenge results, mobile width. Fixture does not test real module loading in a navigated browser or actual offline install.
- HTTP server: index, intelligence module, model weights, worker and service worker returned HTTP 200 via curl. Not a full browser end-to-end acceptance test.
- Extension: MV3 build generated, background selection handoff and expiry tested with mock API. Actual installation/unpacked execution and browser-store review unverified.

## Benchmark results

Original curated 95-message rule regression: TP 55, TN 40, FP 0, FN 0, high-risk threshold 60. This is an internal regression dataset and also the model's training dataset. Do not claim independent ML or real-world accuracy from it.

24 newly authored, held-out synthetic scenario descriptions (12/12):

| Method | Accuracy | Precision | Recall | F1 | TP/TN/FP/FN |
|---|---:|---:|---:|---:|---|
| Rules (>=60) | 62.5% | 100% | 25% | 40% | 3/12/0/9 |
| Model (>=50) | 54.2% | 52.2% | 100% | 68.6% | 12/1/11/0 |
| Hybrid (>=60) | 62.5% | 100% | 25% | 40% | 3/12/0/9 |

No abstentions on this challenge. These scenarios are not representative real-world samples. Results demonstrate distribution-shift limitations. The model remains an explicitly experimental, uncalibrated secondary signal; it does not change the primary rule verdict. Independent real-world validation and better training data are still required.

## Reproduction

`npm test`, `python verification/browser_smoke.py` (Python Playwright and Chromium), `python verification/vision_test.py` (Python Pillow, OpenCV, qrcode, Tesseract), `npm run build:extension`. See logs and README for setup.

## Remaining release blockers

Real browser installation of the extension and PWA, real-world dataset evaluation, screenshot OCR inside the static browser interface, GUI/Windows Vision tests, robust multilingual detection, independent security review, complete cross-browser accessibility and compatibility testing. No cloud API or live URL reputation has been added. Do not present this as production-certified or validated protection. No GitHub or hosting account was changed.
