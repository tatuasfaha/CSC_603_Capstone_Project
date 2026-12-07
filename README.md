# CSC 603/803 GenAI Capstone Project
## Project Title - AI Advice Nurse: A Medical Chatbot for Minor Common Illnesses 
|Team 8 Members|Email|Role|
|---|---|---|
|Alex Hernandez | ahernandez75@sfsu.edu | Team Lead / Backend
 Mebrahtu Asfaha | masfaha@sfsu.edu | Github Master / Frontend
 Rubi Torres | rtorres@sfsu.edu | Documentation / Frontend

### Project Description

AI Advice Nurse is an educational text-chat prototype for fictional
adult scenarios involving colds, flu, allergies, and minor cuts or scrapes.

The application provides general information, relevant reference links,
and professional-care guidance. It does not diagnose, prescribe, or
provide personalized medication doses.

### Implementation

- React frontend with conversation history and source links.
- Node.js and Express backend.
- OpenAI Responses API for live generation.
- Local keyword retrieval over 18 curated reference summaries.
- Preliminary warning-sign rules and response-source validation.
- Baseline-versus-RAG evaluation using 30 fictional scenarios.

The latest user message receives more retrieval weight than previous
messages. Up to four matching summaries are supplied to the model.

No model training or fine-tuning is performed.
Audio and image features are not included in this text prototype.

### Requirements

- Node.js 22.12 or newer; the team uses Node.js 24.
- npm.
- An OpenAI API key and model access for live mode.

### Offline Setup

From the project root:

```bash
npm ci
```

Create .env from .env.example only if .env does not already exist.

Keep APP_MODE=demo, then run:

```bash
npm run sources:build
npm run build
npm start
```

Open http://127.0.0.1:3001.

Demo mode displays fixed reference summaries. It is not AI generation.

### Development

Terminal 1:

```bash
npm run server
```

Terminal 2:

```bash
npm run dev
```

Open http://127.0.0.1:5173.

### Live Mode

In the local .env file, set APP_MODE=live and OPENAI_API_KEY.
Keep real credentials out of Git.

Restart the server after changing .env.
The configured model is controlled by OPENAI_MODEL.

Live requests incur API charges.
MAX_MODEL_CALLS limits attempts per process, not dollar spending.
Restarting a process resets its counter.

No document-upload command is needed. Retrieval uses data/sources.json.

### Verification

```bash
npm test
npm run build
```

### Evaluation

Preview the evaluation plan:

```bash
npm run evaluate
```

Run a paid evaluation in live mode:

```bash
npm run evaluate -- --run
```

Review the generated review.json file, then run:

```bash
npm run summarize -- evaluation/runs/YOUR_RUN_TIMESTAMP
```

See docs/EVALUATION.md for scoring definitions.

### Privacy and Limitations

Use fictional examples only.

The web application does not persist chat histories.
Messages remain in browser memory until the page is reset or closed.
Live messages and selected summaries are sent to OpenAI.
Provider data-retention policies still apply.

The backend is bound to the local computer. This is an educational
prototype, not a publicly deployed medical service.

Keyword rules can miss emergencies or over-escalate ordinary statements.
Valid source IDs do not guarantee a medically correct response.
Student evaluation does not establish clinical safety.

### Project Evidence

- docs/SOURCE_REVIEW.md
- docs/EVALUATION.md
- docs/USER_TESTING.md
- docs/FINAL_REPORT.md
- docs/DEMO.md
- evidence/automated-tests.txt
- evidence/production-build.txt
- evidence/final-evaluation/

### Links

Repository: https://github.com/tatuasfaha/CSC_603_Capstone_Project/tree/main
Live demo: Local demonstration at http://127.0.0.1:3001.