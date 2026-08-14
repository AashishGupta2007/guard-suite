const ENTRIES = [
  { id: "RBI/2026/014", label: "Digital Lending Circular", verdict: "GAP FOUND", tone: "amber" },
  { id: "ALERT #4471", label: "₹9.2L outbound · new beneficiary", verdict: "SCORE 92", tone: "red" },
  { id: "KYC-88231", label: "Aadhaar + selfie match 0.94", verdict: "VERIFIED", tone: "green" },
  { id: "RBI/2026/009", label: "KYC Master Direction §12(4)", verdict: "COMPLIANT", tone: "green" },
  { id: "ALERT #4488", label: "Velocity 6x baseline, 02:14 IST", verdict: "SCORE 78", tone: "amber" },
  { id: "KYC-88240", label: "PAN mismatch, manual review", verdict: "REVIEW", tone: "amber" },
];

function Entry({ e }) {
  const toneMap = {
    green: "text-signal-green border-signal-green",
    amber: "text-signal-amber border-signal-amber",
    red: "text-signal-red border-signal-red",
  };
  return (
    <div className="flex shrink-0 items-center gap-3 border-r border-ink-line px-6 py-3 font-mono text-xs">
      <span className="text-signal-slate">{e.id}</span>
      <span className="text-paper/70">{e.label}</span>
      <span className={`rounded-sm border px-2 py-0.5 uppercase tracking-wider ${toneMap[e.tone]}`}>
        {e.verdict}
      </span>
    </div>
  );
}

export default function LedgerStrip() {
  const doubled = [...ENTRIES, ...ENTRIES];
  return (
    <div className="overflow-hidden border-y border-ink-line bg-ink-soft">
      <div className="ledger-track flex w-max">
        {doubled.map((e, i) => (
          <Entry key={i} e={e} />
        ))}
      </div>
    </div>
  );
}
