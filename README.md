# Guard — Compliance Operations Suite

Guard unifies three previously-separate compliance tools into one console:

1. **RegTrack** — diffs a company policy against a new regulatory circular and returns a
   clause-by-clause verdict (Compliant / Gap / Conflict / Missing).
2. **AML Alert Re-ranker** — re-scores alerts already flagged by a rule engine (0–100
   suspicion score) and explains each score feature-by-feature.
3. **KYC Verifier** — a guided document + selfie verification flow with a Verified /
   Needs Review outcome.

This is a single Next.js + Tailwind app. It runs entirely client-side on deterministic
sample data so it **demos reliably with zero setup** — no API keys, no Python backend,
no model downloads. That makes it a good fit for a hackathon Round 1 (online, pitch +
deployed link) submission.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy

**Vercel (recommended):**

1. Push this repo to GitHub.
2. Import it at https://vercel.com/new.
3. No environment variables are required — click Deploy.

**GitHub Pages / static hosts:** the app can also be exported statically if needed
(`next.config.mjs` can be switched to `output: "export"`), though Vercel is the simplest
path for a Next.js app.

## What's real vs. what's a demo shortcut

Being upfront about this matters for judges and for your own roadmap:

| Module | This build | Production version |
| --- | --- | --- |
| RegTrack | Deterministic sentence-level cosine similarity (`lib/regtrack.js`) — real, explainable matching logic, no external calls | `bge-small-en-v1.5` embeddings + ChromaDB for retrieval, an LLM for the "reasoning" field, live RBI circular scraping |
| AML Re-ranker | Deterministic weighted-feature scoring over a seeded synthetic dataset (`lib/aml.js`) — same idea as SHAP, computed with transparent linear weights | Trained XGBoost classifier + real SHAP values, live rule-engine integration |
| KYC Verifier | In-browser `<canvas>` image analysis (resolution, brightness, colour-profile comparison) — real image processing, not a face-matching model | OCR extraction + DeepFace face verification, liveness detection |

Every module page includes an inline note about this distinction.

## Project structure

```text
app/
  page.js                  Landing / pitch page
  dashboard/
    layout.js               Sidebar shell
    page.js                 Console overview
    regtrack/page.js
    aml/page.js
    kyc/page.js
lib/
  regtrack.js               Text-similarity compliance engine
  aml.js                    Synthetic alert generation + scoring
  kyc.js                    Client-side image analysis helpers
components/
  Navbar.js, Sidebar.js, Stamp.js, LedgerStrip.js
```

## Design system

- **Palette:** ink navy background, paper off-white for contrast sections, amber/green/red
  as compliance signal colors.
- **Type:** Space Grotesk (display), IBM Plex Sans (body), IBM Plex Mono (data/labels).
- **Signature element:** rotated "stamp" badges standing in for compliance verdicts,
  echoing a physical audit stamp.
