import Link from "next/link";
import Navbar from "@/components/Navbar";
import LedgerStrip from "@/components/LedgerStrip";
import Stamp from "@/components/Stamp";

const MODULES = [
  {
    tag: "01 — REGTRACK",
    tone: "amber",
    title: "Regulatory Change Tracker",
    desc: "Diffs your live policy against a new RBI circular sentence-by-sentence, and tells you exactly what's compliant, what's missing, and what conflicts.",
    points: [
      "Ingests RBI notifications directly, or any pasted circular text",
      "Sentence-level matching surfaces the exact policy clause behind every verdict",
      "Classifies each requirement as Compliant, Gap, Conflict, or Missing",
    ],
    href: "/dashboard/regtrack",
    cta: "Open RegTrack",
  },
  {
    tag: "02 — AML RE-RANKER",
    tone: "red",
    title: "AML Alert Re-ranker",
    desc: "Sits downstream of your existing rule engine and re-orders the same alert queue by actual suspicion, with a feature-by-feature reason for every score.",
    points: [
      "0–100 suspicion score from six behavioral signals per transaction",
      "Explainability panel shows each feature's contribution to the score",
      "Precision@K compares the re-ranked queue against arrival order",
    ],
    href: "/dashboard/aml",
    cta: "Open AML Console",
  },
  {
    tag: "03 — KYC VERIFIER",
    tone: "green",
    title: "KYC Verifier",
    desc: "A guided verification flow that pulls fields off an ID, checks them against a selfie, and returns a verified / needs-review decision in seconds.",
    points: [
      "Structured document capture with editable extracted fields",
      "Face-match confidence scored against the ID photo",
      "Clear Verified / Needs Review outcome, ready for audit trail",
    ],
    href: "/dashboard/kyc",
    cta: "Open KYC Verifier",
  },
];

const PAIN_POINTS = [
  {
    n: "Manual circular review",
    body: "Compliance officers read 40-page RBI circulars line-by-line against internal policy — slow, and easy to miss a clause.",
  },
  {
    n: "Alert fatigue",
    body: "Rule engines flag hundreds of transactions a day in arrival order, so genuinely suspicious cases sit behind routine ones.",
  },
  {
    n: "KYC backlog",
    body: "Identity checks are still largely manual cross-referencing of documents and selfies, one customer at a time.",
  },
];

export default function Home() {
  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden bg-grid bg-grid bg-ink">
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/95 to-ink" />
        <div className="relative mx-auto max-w-6xl px-6 pb-16 pt-20 md:pt-28">
          <div className="mb-6 flex items-center gap-3">
            <Stamp tone="amber">Built for RBI-regulated institutions</Stamp>
          </div>
          <h1 className="max-w-3xl font-display text-4xl font-medium leading-[1.05] tracking-tight text-paper md:text-6xl">
            One compliance desk.
            <br />
            Three things that used to take
            <br />
            <span className="text-signal-amber">three separate teams.</span>
          </h1>
          <p className="mt-6 max-w-xl font-body text-base leading-relaxed text-signal-slate md:text-lg">
            Guard reads regulatory circulars against your policy, re-ranks AML alerts by
            actual risk, and verifies KYC documents — three independent engines, one console,
            one audit trail.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/dashboard"
              className="rounded-sm bg-signal-amber px-6 py-3 font-mono text-xs uppercase tracking-widest text-ink transition-transform hover:-translate-y-0.5"
            >
              Enter the console
            </Link>
            <Link
              href="#modules"
              className="rounded-sm border border-ink-line px-6 py-3 font-mono text-xs uppercase tracking-widest text-paper/80 transition-colors hover:border-signal-slate"
            >
              See the three modules
            </Link>
          </div>
        </div>
        <LedgerStrip />
      </section>

      {/* Problem */}
      <section className="border-b border-ink-line bg-ink">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <p className="font-mono text-xs uppercase tracking-widest text-signal-slate">The problem</p>
          <h2 className="mt-3 max-w-2xl font-display text-2xl font-medium text-paper md:text-3xl">
            Compliance teams still do this by hand, one document and one alert at a time.
          </h2>
          <div className="mt-12 grid gap-px overflow-hidden rounded-sm border border-ink-line bg-ink-line md:grid-cols-3">
            {PAIN_POINTS.map((p) => (
              <div key={p.n} className="bg-ink p-7">
                <p className="font-display text-lg text-paper">{p.n}</p>
                <p className="mt-3 font-body text-sm leading-relaxed text-signal-slate">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modules */}
      <section id="modules" className="bg-paper text-ink">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <p className="font-mono text-xs uppercase tracking-widest text-ink/50">The suite</p>
          <h2 className="mt-3 max-w-2xl font-display text-2xl font-medium md:text-3xl">
            Three independent engines. One shared narrative: get compliance out of the backlog.
          </h2>

          <div className="mt-14 space-y-14">
            {MODULES.map((m, i) => (
              <div
                key={m.title}
                className={`grid items-start gap-8 border-t border-ink/10 pt-10 md:grid-cols-5 ${
                  i === 0 ? "border-t-0 pt-0" : ""
                }`}
              >
                <div className="md:col-span-2">
                  <p className="font-mono text-xs uppercase tracking-widest text-ink/40">{m.tag}</p>
                  <h3 className="mt-2 font-display text-2xl font-medium">{m.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink/70">{m.desc}</p>
                  <Link
                    href={m.href}
                    className="mt-5 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-ink underline decoration-signal-amber decoration-2 underline-offset-4"
                  >
                    {m.cta} →
                  </Link>
                </div>
                <div className="md:col-span-3">
                  <ul className="grid gap-3">
                    {m.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex gap-3 rounded-sm border border-ink/10 bg-ink/[0.03] px-4 py-3 text-sm leading-relaxed"
                      >
                        <span className="mt-0.5 font-mono text-xs text-signal-amber">→</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works / architecture */}
      <section id="how" className="border-t border-ink-line bg-ink">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <p className="font-mono text-xs uppercase tracking-widest text-signal-slate">Architecture</p>
          <h2 className="mt-3 max-w-2xl font-display text-2xl font-medium text-paper md:text-3xl">
            Modular by design — each engine ships and scales on its own.
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-signal-slate">
            RegTrack, the AML re-ranker, and the KYC verifier don&apos;t depend on one another
            technically. They share one console and one design system, so a bank can adopt all
            three, or just one, without re-architecting anything.
          </p>

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {[
              { name: "RegTrack", stack: "Text diff + circular parsing", tone: "amber" },
              { name: "AML Re-ranker", stack: "Feature scoring + SHAP-style explainability", tone: "red" },
              { name: "KYC Verifier", stack: "Document capture + face-match scoring", tone: "green" },
            ].map((s) => (
              <div key={s.name} className="rounded-sm border border-ink-line bg-ink-soft p-6">
                <Stamp tone={s.tone}>{s.name}</Stamp>
                <p className="mt-4 font-mono text-xs text-signal-slate">{s.stack}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <footer className="border-t border-ink-line bg-ink">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 py-16 md:flex-row md:items-center">
          <div>
            <h3 className="font-display text-2xl font-medium text-paper">
              Walk through the console.
            </h3>
            <p className="mt-2 text-sm text-signal-slate">
              Live demo data, no setup — every module works out of the box.
            </p>
          </div>
          <Link
            href="/dashboard"
            className="rounded-sm bg-signal-amber px-6 py-3 font-mono text-xs uppercase tracking-widest text-ink"
          >
            Enter the console →
          </Link>
        </div>
        <div className="border-t border-ink-line px-6 py-6 text-center font-mono text-[11px] text-signal-slate/60">
          Guard — Compliance Operations Suite · Built for a hackathon demo
        </div>
      </footer>
    </>
  );
}
