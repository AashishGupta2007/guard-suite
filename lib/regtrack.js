// RegTrack analysis engine.
// Deterministic lexical-similarity matching between a policy document and a
// regulatory circular. No external API calls — this is designed to demo
// reliably offline. Production roadmap: swap `wordVector`/`cosineSim` for
// bge-small-en-v1.5 embeddings + ChromaDB, and feed low-confidence matches
// to an LLM for the "reasoning" field (see README).

const STOPWORDS = new Set(
  "a an the of to in on for and or is are was were be been being this that these those shall must should may will with as by from at into over under not no nor if then than it its their his her our your".split(
    " "
  )
);

const NEGATIONS = new Set(["not", "no", "never", "without", "prohibited", "shall not", "must not"]);

function splitSentences(text) {
  return text
    .replace(/\r/g, "")
    .split(/(?<=[.!?])\s+|\n+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 8);
}

function tokenize(sentence) {
  return sentence
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w && !STOPWORDS.has(w));
}

function wordVector(sentence) {
  const tokens = tokenize(sentence);
  const vec = {};
  for (const t of tokens) vec[t] = (vec[t] || 0) + 1;
  return vec;
}

function cosineSim(vecA, vecB) {
  const keys = new Set([...Object.keys(vecA), ...Object.keys(vecB)]);
  let dot = 0,
    magA = 0,
    magB = 0;
  for (const k of keys) {
    const a = vecA[k] || 0;
    const b = vecB[k] || 0;
    dot += a * b;
    magA += a * a;
    magB += b * b;
  }
  if (magA === 0 || magB === 0) return 0;
  return dot / (Math.sqrt(magA) * Math.sqrt(magB));
}

function hasNegation(sentence) {
  const lower = sentence.toLowerCase();
  for (const n of NEGATIONS) if (lower.includes(n)) return true;
  return false;
}

// Only treat sentences that read like an obligation/requirement as
// "requirements" worth checking — filters out preambles and headers.
const REQUIREMENT_HINTS = /\b(shall|must|required|ensure|shall not|within|no later than|mandatory)\b/i;

export function analyzeCompliance(policyText, circularText) {
  const policySentences = splitSentences(policyText);
  const circularSentences = splitSentences(circularText).filter((s) => REQUIREMENT_HINTS.test(s));

  const policyVectors = policySentences.map((s) => ({ text: s, vec: wordVector(s) }));

  const findings = circularSentences.map((reqSentence, idx) => {
    const reqVec = wordVector(reqSentence);
    let best = { text: null, score: 0 };
    for (const p of policyVectors) {
      const score = cosineSim(reqVec, p.vec);
      if (score > best.score) best = { text: p.text, score };
    }

    const negMismatch =
      best.text && best.score > 0.25 && hasNegation(reqSentence) !== hasNegation(best.text);

    let verdict;
    let reasoning;

    if (negMismatch && best.score >= 0.35) {
      verdict = "conflict";
      reasoning = `Policy clause overlaps strongly on subject matter (similarity ${(best.score * 100).toFixed(
        0
      )}%) but its obligation direction appears to contradict the circular — check the negation.`;
    } else if (best.score >= 0.55) {
      verdict = "compliant";
      reasoning = `Matched policy clause covers this requirement closely (similarity ${(best.score * 100).toFixed(
        0
      )}%).`;
    } else if (best.score >= 0.28) {
      verdict = "gap";
      reasoning = `Closest policy clause only partially covers this requirement (similarity ${(best.score * 100).toFixed(
        0
      )}%) — likely needs strengthening.`;
    } else {
      verdict = "missing";
      reasoning = `No policy clause found with meaningful overlap (best similarity ${(best.score * 100).toFixed(
        0
      )}%) — this requirement appears unaddressed.`;
    }

    return {
      id: idx + 1,
      requirement: reqSentence,
      matchedClause: best.score > 0.15 ? best.text : null,
      similarity: Math.round(best.score * 100),
      verdict,
      reasoning,
    };
  });

  const summary = findings.reduce(
    (acc, f) => {
      acc[f.verdict] += 1;
      return acc;
    },
    { compliant: 0, gap: 0, conflict: 0, missing: 0 }
  );

  return { findings, summary, requirementsChecked: findings.length };
}

export const SAMPLE_POLICY = `Our bank shall verify the identity of every customer before account opening using government-issued identification.
Digital lending partners must disclose the annual percentage rate to the borrower before loan disbursement.
Customer grievances shall be resolved within 30 days of receipt.
The bank shall not share customer transaction data with third-party marketing agencies.
All outsourced digital lending apps must be listed on the bank's website within 15 days of onboarding.
Loan recovery agents may contact borrowers between 8 AM and 7 PM only.`;

export const SAMPLE_CIRCULAR = `Regulated entities shall ensure that all digital lending apps used by them or their lending service providers are listed on their website within 7 days of onboarding.
The annual percentage rate must be disclosed to the borrower prominently at the time of loan sanction, not merely on request.
Regulated entities shall not store borrower biometric data on the lending service provider's servers under any circumstance.
Customer grievances arising from digital lending transactions must be resolved within 30 days of receipt, failing which the matter shall be escalated to the Reserve Bank Integrated Ombudsman Scheme.
Recovery agents shall not contact borrowers before 8 AM or after 7 PM.
Regulated entities must obtain explicit borrower consent before accessing mobile device permissions beyond what is necessary for loan processing.`;
