# AI Exam Reflex Engine (ALES) 🧠⚡

An intelligent study assistant and cognitive reflex training system designed for standardized numerical reasoning exams (e.g., ALES Quantitative). 

Instead of acting as a passive calculator or simply regurgitating textbook solutions, this engine focuses on **cognitive problem-solving strategies**: diagnosing underlying thinking bottlenecks, categorizing mental hesitation patterns, and dynamically generating targeted drill questions to reinforce mathematical reflexes under strict time constraints.

![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue?logo=typescript)
![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react&logoColor=black)
![Tauri](https://img.shields.io/badge/Tauri-v2-FFC131?logo=tauri&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?logo=vite&logoColor=white)
![LLM Protocols](https://img.shields.io/badge/LLM-Prompt%20Engineering-green)

---

## 🎯 What Problem Does It Solve?

In standardized timed exams like ALES (Academic Personnel and Postgraduate Education Entrance Exam):
- Most wrong answers do not stem from a lack of formula knowledge; they stem from **slow problem framing** or selecting an inefficient algebraic brute-force path instead of recognizing structural patterns.
- Traditional answer keys only show *how to calculate the final number*, not *how to orient your mind in the first 5 seconds*.

**AI Exam Reflex Engine** introduces a systematic framework that:
1. **Audits Diagnostic Errors:** Breaks down each mistake into the exact missed reflex (e.g., boundary condition checking in absolute values, parity analysis in integer equations).
2. **Maintains a Dynamic Reflex Card (`refleks-karnesi.md`):** Catalogs repeating failure modes and links them directly to mental heuristics ("How to orient your thinking").
3. **Generates Targeted Drills (`soru-uret-protokolu.md`):** Uses prompt engineering protocols to author tailored, trick-specific exercises targeting the student's weakest areas.
4. **Desktop Dashboard (`ales-app`):** Provides an interactive UI built with React and Tauri v2 to track drill progress, timer stats, and error categories.

---

## 🏗️ Architecture & Project Structure

```
ALES/
├── ales-app/                 # Interactive Desktop / Web Application
│   ├── src/                  # React + TypeScript frontend
│   │   ├── components/       # UI widgets, error lists, drill cards
│   │   ├── screens/          # Dashboard, analysis viewer, drill runner
│   │   └── lib/              # State management & data helpers
│   ├── src-tauri/            # Tauri v2 native desktop runner (Rust)
│   └── package.json
│
├── analiz-protokolu.md       # Diagnostic Engine: LLM protocol for processing exam results
├── soru-uret-protokolu.md    # Generation Engine: Protocol for creating trick-specific questions
├── refleks-karnesi.md        # The evolving knowledge base of problem types & mental reflexes
├── hata-defteri.md           # Continuous error log & strategic counter-measures
├── zaman-strateji.md         # 150-minute multi-pass exam time management playbook
│
├── denemeler/                # Exam archives & question analyses
│   └── 2023-ales-1-sayisal/  # Real exam case study with step-by-step cognitive analysis
└── alistirmalar/             # Generated drill sets (e.g., absolute value, probability)
```

---

## 🔬 Core Protocols (How It Works)

### 1. Analysis Protocol (`analiz-protokolu.md`)
When a completed exam is ingested, the engine evaluates each question across 4 strict dimensions:
- **🧠 Mental Orientation:** What pattern should you recognize within the first 5 seconds?
- **⚠️ Bottleneck / Trap:** Where do students typically lose time or make sign errors?
- **⚡ Fast-Track Reflex:** What is the optimal strategy (factoring, digit analysis, visual elimination)?
- **⏱️ Time Assessment:** Did the solution take under 60 seconds, or did it require a multi-step algebraic diversion?

### 2. Question Generation Protocol (`soru-uret-protokolu.md`)
Generates 3 to 5 calibrated questions per trick:
- Calibrated to enforce the specific reflex (brute-force solving must be intentionally penalized by high exponent values or tight time limits).
- Hidden answer explanations that reveal *only the strategic thinking flow* before revealing the numeric solution.

---

## 💻 Running the Desktop App (`ales-app`)

The application can be run both as a modern web dashboard or packaged as a native desktop app via Tauri v2.

### Prerequisites
- Node.js 18+
- (Optional for Desktop build) Rust & Cargo

### Setup & Run Web Dev Server
```bash
cd ales-app
npm install
npm run dev
```
Open `http://localhost:5173` to explore the dashboard.

### Run as Native Desktop App (Tauri)
```bash
cd ales-app
npm run tauri dev
```

---

## 📄 License & Status
This project was developed for personal cognitive training and quantitative reasoning research. Open-sourced under the MIT License.
