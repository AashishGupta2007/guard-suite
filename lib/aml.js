// AML Alert Re-ranker engine.
// Generates a deterministic synthetic alert queue (seeded PRNG, same data
// every load) and re-ranks it with a transparent weighted-feature score.
// Production roadmap: replace `scoreAlert` with the trained XGBoost model
// in aml/train_model.py and use real SHAP values instead of the linear
// contribution breakdown below (see README).

function mulberry32(seed) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const WEIGHTS = {
  amountRatio: 0.25,
  balanceDrainedPct: 0.25,
  velocity: 0.2,
  newBeneficiary: 0.15,
  oddHour: 0.1,
  accountAge: 0.05,
};

const FEATURE_LABELS = {
  amountRatio: "Amount vs. sender's normal activity",
  balanceDrainedPct: "% of balance drained",
  velocity: "Transaction velocity",
  newBeneficiary: "New beneficiary",
  oddHour: "Odd-hour transaction",
  accountAge: "Account age (inverse)",
};

function scoreAlert(t) {
  const norm = {
    amountRatio: Math.min(t.amountRatio / 15, 1),
    balanceDrainedPct: Math.min(t.balanceDrainedPct / 100, 1),
    velocity: Math.min(t.velocity / 10, 1),
    newBeneficiary: t.newBeneficiary ? 1 : 0,
    oddHour: t.hour < 6 || t.hour > 22 ? 1 : 0,
    accountAge: 1 - Math.min(t.accountAgeDays / 1000, 1),
  };

  const contributions = Object.entries(WEIGHTS).map(([key, w]) => ({
    key,
    label: FEATURE_LABELS[key],
    contribution: Math.round(w * norm[key] * 100),
  }));

  const score = Math.min(
    100,
    Math.round(contributions.reduce((sum, c) => sum + c.contribution, 0))
  );

  contributions.sort((a, b) => b.contribution - a.contribution);

  return { score, contributions };
}

function generateAlerts(n = 40, seed = 42) {
  const rand = mulberry32(seed);
  const alerts = [];

  for (let i = 0; i < n; i++) {
    const amountRatio = 1 + rand() * 14;
    const balanceDrainedPct = Math.round(rand() * 100);
    const velocity = Math.round(1 + rand() * 9);
    const newBeneficiary = rand() > 0.55;
    const hour = Math.floor(rand() * 24);
    const accountAgeDays = Math.round(5 + rand() * 1200);

    // Hidden "ground truth" fraud probability — correlated with risk
    // signals but with independent noise, so the model isn't graded
    // against its own formula.
    const riskiness =
      0.3 * Math.min(amountRatio / 15, 1) +
      0.25 * (balanceDrainedPct / 100) +
      0.2 * Math.min(velocity / 10, 1) +
      0.15 * (newBeneficiary ? 1 : 0) +
      0.1 * (hour < 5 || hour > 23 ? 1 : 0);
    const noise = (rand() - 0.5) * 0.5;
    const isFraud = riskiness + noise > 0.62;

    const t = {
      id: `ALT-${4400 + i}`,
      account: `XXXXXX${1000 + Math.floor(rand() * 8999)}`,
      amount: Math.round((5000 + amountRatio * 15000) / 100) * 100,
      amountRatio: Number(amountRatio.toFixed(2)),
      balanceDrainedPct,
      velocity,
      newBeneficiary,
      hour,
      accountAgeDays,
      arrivalOrder: i + 1,
      groundTruthFraud: isFraud,
    };

    const { score, contributions } = scoreAlert(t);
    alerts.push({ ...t, score, contributions });
  }

  return alerts;
}

export function getAlertQueue() {
  const alerts = generateAlerts();
  const byArrival = [...alerts].sort((a, b) => a.arrivalOrder - b.arrivalOrder);
  const reRanked = [...alerts].sort((a, b) => b.score - a.score);

  const K = 10;
  const precisionAt = (list, k) =>
    Math.round((list.slice(0, k).filter((a) => a.groundTruthFraud).length / k) * 100);

  return {
    byArrival,
    reRanked,
    metrics: {
      k: K,
      precisionArrival: precisionAt(byArrival, K),
      precisionReRanked: precisionAt(reRanked, K),
      totalFraud: alerts.filter((a) => a.groundTruthFraud).length,
      totalAlerts: alerts.length,
    },
  };
}
