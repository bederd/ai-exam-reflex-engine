# AI Exam Reflex Engine (ALES)

Desktop study tool and structured error-analysis workflow for timed numerical reasoning exams (ALES Quantitative).

In timed exams like ALES, most mistakes come from slow problem framing or falling into long algebraic brute-force paths rather than missing a formula. Standard answer keys show the final calculation, not how to read the question in the first 5 seconds. This repo pairs a Tauri/React desktop app with explicit diagnostic and drill-generation protocols to track recurring errors and train faster heuristics.

## Core Components

1. **Diagnostic Error Log (`hata-defteri.md`):** Classifies each mistake by the missed reflex (such as boundary checks in absolute values or parity checks in integer equations).
2. **Reflex Card (`refleks-karnesi.md`):** Maps recurring problem types to short decision rules for the first step.
3. **Drill Generation Protocol (`soru-uret-protokolu.md`):** Produces 3 to 5 targeted questions per weak pattern, designed so brute-force calculation is penalized by numbers or time limits.
4. **Desktop App (`ales-app/`):** React, TypeScript, and Tauri v2 interface for tracking drill progress, timing stats, and error categories.

## Protocols

### Analysis Protocol (`analiz-protokolu.md`)
Evaluates each solved exam question on four dimensions:
- **Mental Orientation:** Which structural pattern to spot in the first 5 seconds.
- **Trap / Bottleneck:** Where time loss or sign mistakes typically happen.
- **Fast-Track Reflex:** Direct path (factoring, digit analysis, elimination).
- **Time Check:** Whether the question stayed under 60 seconds.

### Question Generation Protocol (`soru-uret-protokolu.md`)
Generates calibrated drills with step-by-step strategic hints separated from the numeric answer.

## Project Structure

```text
ai-exam-reflex-engine/
├── ales-app/                 # React + TypeScript + Tauri v2 desktop/web app
│   ├── src/                  # Components, screens, state helpers
│   ├── src-tauri/            # Rust / Tauri v2 desktop wrapper
│   └── package.json
├── analiz-protokolu.md       # Diagnostic protocol for completed exams
├── soru-uret-protokolu.md    # Targeted drill generation protocol
├── refleks-karnesi.md        # Catalog of problem types and heuristics
├── hata-defteri.md           # Running error log and countermeasures
├── zaman-strateji.md         # 150-minute multi-pass exam pacing plan
├── denemeler/                # Exam analyses (e.g., 2023 ALES-1 Quantitative)
└── alistirmalar/             # Generated drill sets
```

## Running the App

Prerequisites: Node.js 18+ (and Rust/Cargo for native desktop builds).

Web dev server:
```bash
cd ales-app
npm install
npm run dev
```

Native desktop app (Tauri v2):
```bash
cd ales-app
npm run tauri dev
```
