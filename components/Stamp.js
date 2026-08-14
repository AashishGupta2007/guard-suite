const TONES = {
  green: "text-signal-green",
  amber: "text-signal-amber",
  red: "text-signal-red",
  slate: "text-signal-slate",
};

export default function Stamp({ tone = "slate", children }) {
  return <span className={`stamp ${TONES[tone] || TONES.slate}`}>{children}</span>;
}
