import Link from "next/link";
import Stamp from "@/components/Stamp";

const CARDS = [
  {
    href: "/dashboard/regtrack",
    tag: "01",
    tone: "amber",
    title: "RegTrack",
    stat: "1 circular queued",
    desc: "Compare your policy against the latest RBI circular and get a clause-by-clause verdict.",
  },
  {
    href: "/dashboard/aml",
    tag: "02",
    tone: "red",
    title: "AML Re-ranker",
    stat: "40 alerts in queue",
    desc: "Re-rank the day's flagged transactions by suspicion score, explained feature-by-feature.",
  },
  {
    href: "/dashboard/kyc",
    tag: "03",
    tone: "green",
    title: "KYC Verifier",
    stat: "0 pending",
    desc: "Run a document + selfie through the verification flow and get a Verified / Review decision.",
  },
];

export default function DashboardOverview() {
  return (
    <div>
      <p className="font-mono text-xs uppercase tracking-widest text-signal-slate">Console</p>
      <h1 className="mt-2 font-display text-3xl font-medium text-paper">
        Good morning. Here&apos;s the queue.
      </h1>
      <p className="mt-2 max-w-xl text-sm text-signal-slate">
        Three independent modules, one desk. Pick one up where you left off.
      </p>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {CARDS.map((c) => (
          <Link
            key={c.href}
            href={c.href}
            className="group flex flex-col justify-between rounded-sm border border-ink-line bg-ink-soft p-6 transition-colors hover:border-signal-amber/50"
          >
            <div>
              <Stamp tone={c.tone}>{c.tag} · {c.title}</Stamp>
              <p className="mt-4 text-sm leading-relaxed text-signal-slate">{c.desc}</p>
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-ink-line pt-4">
              <span className="font-mono text-xs text-paper/70">{c.stat}</span>
              <span className="font-mono text-xs text-signal-amber opacity-0 transition-opacity group-hover:opacity-100">
                Open →
              </span>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-10 rounded-sm border border-ink-line bg-ink-soft p-6">
        <p className="font-mono text-xs uppercase tracking-widest text-signal-slate">About this build</p>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-signal-slate">
          This console runs entirely client-side on realistic sample data so it demos reliably
          with zero setup. RegTrack&apos;s clause matching and the AML scoring are real,
          deterministic algorithms — not random numbers. The production roadmap swaps RegTrack
          to embeddings + an LLM for reasoning, the AML model to a trained XGBoost classifier,
          and KYC to an OCR + DeepFace backend, all noted inline on each module.
        </p>
      </div>
    </div>
  );
}
