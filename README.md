
<div align="center">

# 🛡️ ScamLens 3.0

### Private. Explainable. Intelligent.

A privacy-first, hybrid AI-powered cybersecurity platform for digital scam detection and fraud investigation.

[![Live Demo](https://img.shields.io/badge/Live_Demo-Visit_Website-00C7B7?style=for-the-badge&logo=netlify)](https://ornate-puppy-991e1e.netlify.app/)
[![GitHub](https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github)](https://github.com/TanushRaina/Scam_lens_03)

![Version](https://img.shields.io/badge/Version-3.0_Beta-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Python](https://img.shields.io/badge/Python-3776AB?logo=python&logoColor=white)
![Privacy](https://img.shields.io/badge/Privacy-Local_First-green)
![Tests](https://img.shields.io/badge/Development_Tests-282_Passed-green)

**Clarity before you click.**

</div>

---

## 🌐 Live Demo

**Website:** https://ornate-puppy-991e1e.netlify.app/

**Repository:** https://github.com/TanushRaina/Scam_lens_03

---

## 📖 Overview

ScamLens 3.0 is an experimental cybersecurity platform designed to help individuals recognize suspicious messages, phishing links, fraudulent payment requests, malicious email indicators and social engineering patterns.

Unlike conventional keyword-based scam checkers, ScamLens combines heuristic detection, mathematical risk scoring, natural language processing and local machine learning to generate explainable risk assessments.

The core analysis engine operates locally without requiring a dedicated backend, cloud database or paid API.

## 🎯 Objectives

- Improve awareness of digital fraud.
- Identify suspicious content before users interact with it.
- Provide transparent and explainable risk assessments.
- Protect user privacy through local processing.
- Explore practical applications of AI and machine learning in cybersecurity.
- Provide an accessible fraud investigation workspace.

## ✨ Core Features

| Feature | Description |
|---|---|
| Message Analysis | Detect suspicious SMS and WhatsApp messages |
| URL Analysis | Examine suspicious domains and phishing indicators |
| Email Analysis | Investigate email headers and sender information |
| Conversation Intelligence | Analyze suspicious conversation patterns |
| QR and UPI Analysis | Inspect decoded QR content and payment requests |
| Machine Learning | Generate local ML-based classification scores |
| Hybrid Detection | Combine heuristic and ML signals |
| Evidence Mapping | Visualize relationships between detected indicators |
| Scam Fingerprinting | Compare suspicious messages for similarities |
| Screenshot OCR | Extract screenshot text using an offline companion |
| Browser Extension | Analyze selected browser content |
| Risk Explanation | Understand why content was flagged |
| Research Laboratory | Compare detection approaches and benchmarks |
| Report Management | Manage local investigation history and exports |
| Responsive Interface | Desktop and mobile layouts with theme support |

## 🧠 Detection Architecture

ScamLens uses three complementary detection approaches.

### 1. Heuristic Detection Engine

The rule-based engine contains 65 detection rules covering indicators such as:

- Social engineering
- Psychological manipulation
- Credential theft
- Financial fraud
- Brand impersonation
- Suspicious payment requests
- Domain manipulation
- India-specific scam patterns

### 2. Machine Learning Engine

The experimental ML engine uses a trained logistic regression classifier.

Key components:

- Natural language processing
- Word and character n-grams
- 2,048-dimensional feature representation
- Local model inference
- Reproducible model training

No external generative AI API is required for inference.

### 3. Hybrid Detection Engine

The hybrid engine combines rule-based and machine learning signals.

The experimental ML model is intentionally prevented from overriding established high-risk warnings.

Risk scores are heuristic indicators, not calibrated probabilities of fraud.

## 🏗️ System Architecture

```mermaid
flowchart TD
    A[User Input] --> B[Input Processing]
    B --> C[Heuristic Detection Engine]
    B --> D[Machine Learning Engine]
    C --> E[Hybrid Risk Assessment]
    D --> E
    E --> F[Evidence Extraction]
    F --> G[Explainable Risk Report]
    G --> H[Protective Recommendations]
    G --> I[Local Report Management]
```

## 🔬 Algorithms and Techniques

| Algorithm | Application |
|---|---|
| Logistic Regression | Experimental text classification |
| Noisy-OR | Risk score aggregation |
| Levenshtein Distance | String similarity |
| N-gram Extraction | Text feature representation |
| Unicode Normalization | Obfuscated text analysis |
| Homoglyph Detection | Suspicious character detection |
| Domain Parsing | URL structure analysis |
| Text Similarity | Scam fingerprint comparison |
| Optical Character Recognition | Screenshot text extraction |

## 🧩 ScamLens Modules

### ScamLens Intelligence

Local machine learning and hybrid risk assessment.

### ScamLens Vision

Offline screenshot OCR and QR extraction using Tesseract and OpenCV.

### ScamLens Shield

A Manifest V3 browser extension designed for Chromium-based browsers, including Brave, Chrome and Edge.

### ScamLens Investigator

Conversation analysis, evidence mapping and suspicious message comparison.

### ScamLens Research Lab

Detection benchmarking, model comparison and performance evaluation.

## 💻 Technology Stack

### Frontend

- HTML5
- CSS3
- JavaScript
- TypeScript

### Artificial Intelligence and Data Science

- Python
- Logistic Regression
- Natural Language Processing
- Feature Extraction
- Statistical Classification

### Computer Vision

- Tesseract OCR
- OpenCV

### Browser Technologies

- Web Workers
- Service Workers
- LocalStorage
- Manifest V3

### Development and Deployment

- Node.js
- npm
- Git
- GitHub
- GitHub Actions
- Netlify

## 🔐 Privacy and Security

ScamLens follows a local-first architecture.

- No mandatory cloud processing of submitted content.
- No dedicated backend database.
- No mandatory paid APIs.
- No automatic navigation to suspicious destinations.
- Minimal report data retention.
- Input validation and size restrictions.
- Background analysis using Web Workers.
- Content Security Policy support.

Local storage is not encrypted. Users should avoid submitting unnecessary sensitive information.

## 🚀 Getting Started

### Prerequisites

- Node.js
- npm
- Git (optional)

### Clone the repository

```bash
git clone https://github.com/TanushRaina/Scam_lens_03.git
cd Scam_lens_03
```

### Start the application

```bash
npm start
```

Open:

http://127.0.0.1:4173/

### Install development dependencies

```bash
npm ci
```

### Build the application

```bash
npm run build
```

### Run automated tests

```bash
npm test
```

The OCR companion requires additional Python dependencies and a local Tesseract installation.

## 🧪 Testing and Evaluation

Development and QA testing recorded the following results:

| Metric | Result |
|---|---:|
| Heuristic detection rules | 65 |
| JavaScript tests passed | 277 |
| Python tests passed | 5 |
| Total automated tests passed | 282 |
| Automated test failures | 0 |
| Original regression dataset | 95 messages |
| ML feature dimensions | 2,048 |

### Detection Performance

The original curated regression dataset achieved 100% rule-based classification accuracy at the selected high-risk threshold.

A separate 24-scenario synthetic challenge produced:

| Detection Method | Accuracy |
|---|---:|
| Rule-based | 62.5% |
| Machine Learning | 54.2% |
| Hybrid | 62.5% |

These results demonstrate the need for larger independent datasets and improved detection generalization.

The original regression result must not be interpreted as real-world scam detection accuracy.

## 📈 Project Evolution

| Feature | 1.0 | 2.0 | 3.0 |
|---|:---:|:---:|:---:|
| Heuristic Detection | ✓ | ✓ | ✓ |
| URL Analysis | ✓ | ✓ | ✓ |
| Enhanced UI | — | ✓ | ✓ |
| Email Analysis | — | ✓ | ✓ |
| Conversation Intelligence | — | ✓ | ✓ |
| QR Payload Analysis | — | ✓ | ✓ |
| Machine Learning | — | — | ✓ |
| Hybrid Detection | — | — | ✓ |
| Evidence Mapping | — | — | ✓ |
| Scam Fingerprinting | — | — | ✓ |
| Offline OCR Companion | — | — | ✓ |
| Browser Extension | — | — | Implemented |

## ⚠️ Current Limitations

ScamLens 3.0 is an experimental development release.

- The ML model requires a larger and more diverse training dataset.
- Independent real-world detection accuracy has not been established.
- Browser-integrated screenshot OCR is not currently implemented.
- Screenshot OCR requires a separate desktop companion.
- Browser extension installation requires further acceptance testing.
- Full offline PWA functionality requires additional verification.
- Cross-browser compatibility is not fully established.
- Live threat intelligence is not currently integrated.
- Independent penetration testing has not been performed.

## 🔮 Future Roadmap

- [ ] Larger independently sourced training datasets
- [ ] Improved machine learning accuracy
- [ ] Browser-integrated OCR
- [ ] Advanced multilingual detection
- [ ] Optional live threat intelligence
- [ ] Enhanced accessibility
- [ ] Cross-browser compatibility testing
- [ ] Independent security assessment
- [ ] Improved offline application support

## 🎓 Academic Background

ScamLens was developed as an academic cybersecurity and artificial intelligence project.

The project demonstrates practical applications of:

- Artificial Intelligence
- Machine Learning
- Data Science
- Cybersecurity
- Data Structures and Algorithms
- Natural Language Processing
- Computer Vision
- Software Engineering
- Web Development

## 👨‍💻 Developer

**Tanush Raina**

B.Tech Computer Science and Engineering — AI & ML

Model Institute of Engineering and Technology (MIET), Jammu

GitHub: https://github.com/TanushRaina

## 🤝 Contributions

Suggestions, bug reports and constructive feedback are welcome.

Contributors are encouraged to focus on detection reliability, privacy, accessibility and transparent evaluation.

## ⚖️ Disclaimer

ScamLens is an experimental educational cybersecurity tool.

Its assessments do not guarantee that content is safe or fraudulent. Users should independently verify suspicious requests through official channels.

ScamLens should not be used as the sole basis for financial or security decisions.

---

<div align="center">

### 🛡️ ScamLens 3.0

**Think before you trust. Verify before you click.**

Built with a focus on privacy, explainability and digital safety.

⭐ Star this repository if you find the project useful.

</div>
