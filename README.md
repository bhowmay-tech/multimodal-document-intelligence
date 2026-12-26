# Multimodal Document Intelligence Platform

![Multimodal Document Intelligence Platform Preview](./assets/preview.svg)

> **Document AI (MAJOR PROJECT 04)** · Part of the [BHOWMAVERSE](https://github.com/bhowmay-tech/bhowmaverse) Project Ecosystem by **Gagan Sai Sarva Bhowma**.

## Problem Statement

Real business documents mix headings, key-value metadata, amounts, dates, and tabular line items.

## Solution

Classifies document layout type, extracts structured key-value fields (invoice ID, vendor, total, tax, dates), and parses embedded Markdown/pipe tables into validated JSON arrays.

## Key Features

- Automatic document type classification (Invoice, Contract, Report, Spec)
- Structured key-value metadata & currency total extractor
- Pipe/Markdown table → JSON normalizer
- Layout zone summary & JSON schema preview
- Optional OCR/Vision API hook via AI_API_KEY

## Architecture

```mermaid
flowchart LR
  UI["Interactive Web UI (HTML/CSS/JS)"] --> API["Node.js REST API (server.mjs)"]
  API --> ENGINE["Core Engine (src/engine.mjs)"]
  ENGINE --> DEMO["Deterministic Local Demo / Algorithmic Mode"]
  ENGINE -. Optional env key .-> EXT["External AI API (Optional)"]
```

See [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) for module responsibilities and extension points.

## Tech Stack

- **Node.js**
- **Layout Extraction**
- **Table Parser**
- **REST API**
- **HTML/CSS/JS**

## Getting Started

### Prerequisites
- Node.js **18+** (zero external npm install required — runs natively using Node built-ins)

### Installation & Run

```bash
git clone https://github.com/bhowmay-tech/multimodal-document-intelligence.git
cd multimodal-document-intelligence
cp .env.example .env   # optional — demo/algorithmic mode works out of the box
npm start
```

Open **http://localhost:4204** in your browser.

### Run Automated Tests

```bash
npm test
```

## Environment Variables (Optional)

| Variable | Description | Default |
|---|---|---|
| `PORT` | HTTP server port | `4204` |
| `AI_API_KEY` | Optional external AI API key for enhanced synthesis | _(not set — local engine active)_ |

> Never commit `.env` files or API keys.

## License

MIT License — see [LICENSE](./LICENSE).
