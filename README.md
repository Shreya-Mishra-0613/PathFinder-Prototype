# SKILLROUTE AI — Adaptive AI Learning Planner
> **AI-Powered Personalized Learning Path Recommender**  
> *Production-Quality Hackathon Prototype*

---

## 🎯 Executive Summary & Problem Solved
Traditional learning paths are rigid and static: they assume all learners start from the exact same baseline, progress at uniform velocity, and never get stuck.

**SKILLROUTE AI** solves this with a **closed-loop adaptive learning engine**:
1. **Natural Language Goal & History Ingestion**: Parses natural language goals, past coursework, project history, and learning preferences using Gemini AI with deterministic offline fallbacks.
2. **DAG Prerequisite Knowledge Graph**: Enforces strict prerequisite ordering (e.g., Python + Statistics → EDA → ML) and flags blocking dependencies.
3. **Deterministic Multi-Factor Recommendation Engine**: Scores resources across 7 weighted vectors (Goal relevance, Skill gap, Prerequisite fit, Difficulty, Format preference, Feedback, Semantic match).
4. **Transparent "Why Recommended?" Explanations**: Inspectable score breakdowns so learners understand why each course or project was selected.
5. **Continuous Diagnostic & Dynamic Replanning**: Pre-topic quizzes evaluate fine-grained sub-skills. When weak performance is detected, the engine dynamically updates skill proficiencies, generates a personalized notice, and inserts targeted remedial drills without breaking overall milestone progress.

---

## 🏗️ System Architecture

```
                                  ┌───────────────────────────────┐
                                  │   Learner Natural Language    │
                                  │   Goal & Background Profile   │
                                  └───────────────┬───────────────┘
                                                  │
                                                  ▼
                                   ┌─────────────────────────────┐
                                   │  Goal & Background Parsing  │
                                   │  (Gemini API + TS/PY Fallback│
                                   └──────────────┬──────────────┘
                                                  │
                                                  ▼
                                   ┌─────────────────────────────┐
                                   │  Skill Gap Engine (Target - │
                                   │  Current Competency Levels) │
                                   └──────────────┬──────────────┘
                                                  │
                ┌─────────────────────────────────┴─────────────────────────────────┐
                ▼                                                                   ▼
 ┌───────────────────────────────┐                                   ┌───────────────────────────────┐
 │   Prerequisite Knowledge      │                                   │ 7-Factor Weighted Scorer      │
 │   Graph (NetworkX / DAG)      ├──────────────────────────────────►│ (Relevance, Gaps, Formats,    │
 └───────────────────────────────┘                                   │  Difficulty, Feedback, etc.)  │
                                                                     └──────────────┬────────────────┘
                                                                                    │
                                                                                    ▼
                                                                     ┌──────────────────────────────┐
                                                                     │ Dynamic Structured Roadmap   │
                                                                     │ & Transparent Score Cards    │
                                                                     └──────────────┬───────────────┘
                                                                                    │
                                                                                    ▼
                                                                     ┌──────────────────────────────┐
                                                                     │ Diagnostic Assessment &      │
                                                                     │ Dynamic Adaptive Replanner   │
                                                                     └──────────────────────────────┘
```

---

## 📐 Recommendation Scoring Formula
Every candidate resource is evaluated using the following weighted linear model:

$$\text{Score} = w_1 S_{\text{goal}} + w_2 S_{\text{gap}} + w_3 S_{\text{prereq}} + w_4 S_{\text{diff}} + w_5 S_{\text{pref}} + w_6 S_{\text{feedback}} + w_7 S_{\text{semantic}}$$

| Factor | Weight | Description |
| :--- | :---: | :--- |
| **Goal Relevance ($S_{\text{goal}}$)** | 25% | Direct relevance of the resource tags to target career role |
| **Skill Gap Match ($S_{\text{gap}}$)** | 25% | Size and urgency of the addressed skill gap |
| **Prerequisite Fit ($S_{\text{prereq}}$)** | 15% | Penalty for unmet prerequisites |
| **Difficulty Alignment ($S_{\text{diff}}$)** | 10% | Gaussian distance from current learner proficiency level |
| **Learning Style ($S_{\text{pref}}$)** | 10% | Preference match (Hands-on projects, Video, Interactive) |
| **Community / Feedback ($S_{\text{feedback}}$)** | 10% | Historical learner ratings and completion signals |
| **Semantic Similarity ($S_{\text{semantic}}$)** | 5% | Term frequency & concept overlap |

---

## 🔄 Skill Proficiency & Dynamic Adaptation Formula
When a diagnostic assessment is submitted:
1. **Skill Delta Update**:
   $$\text{Proficiency}_{\text{new}} = 0.40 \times \text{Proficiency}_{\text{prior}} + 0.60 \times \text{Score}_{\text{diagnostic}}$$
2. **Sub-Skill Weak Area Detection**: If score in a sub-skill (e.g. `JOINs (INNER vs LEFT)`) is below 60%, the adaptive replanner dynamically modifies the active phase to insert high-intensity remedial drills.

---

## 🚀 Quick Start & Running Locally

### Option 1: Next.js Full-Stack Application (Interactive Web UI)
```bash
# Install dependencies
npm install

# Start development server on port 3000
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### Option 2: Run Python Engine Tests
```bash
python3 -m unittest backend.test_skillroute
```

### Option 3: Run FastAPI Python Backend
```bash
uvicorn backend.main:app --reload --port 8000
```

---

## 🎬 3-Minute Hackathon Demo Script

1. **Inspect Baseline State (Alex Rivera)**:
   - Click **"Demo: Reset to Alex"** to reset the profile.
   - Alex has Excel (85%) and Python (60%), but is starting SQL (25%) toward becoming a **Data Analyst**.
   - Notice the **Next Best Action** card highlighting *Interactive SQL Joins & Querying Lab* with an 89% match score.
2. **Transparent Algorithm Breakdown**:
   - Click **"Why Recommended?"** on any card to view the exact 7-factor algorithmic calculation.
3. **Prerequisite Knowledge Graph**:
   - Navigate to the **"Skill Graph"** tab.
   - View the DAG tier hierarchy (Foundations → Relational → Advanced → BI & Capstone).
   - Use the **Interactive Simulator Sliders** to test real-time skill delta recalculation.
4. **Trigger Diagnostic & Adaptive Replanning**:
   - Go to the **"Diagnostics"** tab.
   - Click **"⚡ Simulate Weak JOINs Scenario"** (prefills answers where Alex struggles with multi-table queries).
   - Click **"Submit Diagnostic & Update Path"**.
   - Watch the dynamic adaptation toast appear, alerting the learner that weak sub-skills were detected.
   - Jump to the **Roadmap** tab to see the newly inserted **⚡ Dynamic Remedial Drill** highlighted in the active phase!
5. **Consult the AI Coach**:
   - Navigate to the **"AI Coach"** tab.
   - Click suggested chips like *"Why was this recommended for me?"* or *"Can I skip SQL?"*.

---

## 🏆 Key Hackathon Highlights
- **100% Offline-Capable & Deterministic**: Zero crashes if an API key is absent; graceful, intelligent fallbacks for all AI modules.
- **Explainable AI (XAI)**: No black-box recommendations; full transparency with inspectable sub-factor scores.
- **Bi-directional Feedback Loop**: User rating changes resource ranking weights dynamically.
