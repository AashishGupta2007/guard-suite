"use client";

import { useState } from "react";
import Stamp from "@/components/Stamp";
import { analyzeCompliance, SAMPLE_POLICY, SAMPLE_CIRCULAR } from "@/lib/regtrack";

const VERDICT_META = {
  compliant: { tone: "green", label: "Compliant" },
  gap: { tone: "amber", label: "Gap" },
  conflict: { tone: "red", label: "Conflict" },
  missing: { tone: "red", label: "Missing" },
};

export default function RegTrackPage() {
  const [policy, setPolicy] = useState(SAMPLE_POLICY);
  const [circular, setCircular] = useState(SAMPLE_CIRCULAR);
  const [result, setResult] = useState(() => analyzeCompliance(SAMPLE_POLICY, SAMPLE_CIRCULAR));
  const [filter, setFilter] = useState("all");

  function runAnalysis() {
    setResult(analyzeCompliance(policy, circular));
  }

  const visible =
    filter === "all" ? result.findings : result.findings.filter((f) => f.verdict === filter);

  return (
    <div>
      <p className="font-mono text-xs uppercase tracking-widest text-signal-slate">01 · RegTrack</p>
      <h1 className="mt-2 font-display text-3xl font-medium text-paper">Regulatory Change Tracker</h1>
      <p className="mt-2 max-w-2xl text-sm text-signal-slate">
        Paste your policy and a new circular below. Guard checks every obligation in the circular
        against your policy and returns a verdict with the matched clause.
      </p>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <div>
          <label className="font-mono text-xs uppercase tracking-widest text-signal-slate">
            Company policy
          </label>
          <textarea
            value={policy}
            onChange={(e) => setPolicy(e.target.value)}
            rows={10}
            className="mt-2 w-full rounded-sm border border-ink-line bg-ink-soft p-4 font-mono text-xs leading-relaxed text-paper/90 focus:border-signal-amber"
          />
        </div>
        <div>
          <label className="font-mono text-xs uppercase tracking-widest text-signal-slate">
            New regulatory circular
          </label>
          <textarea
            value={circular}
            onChange={(e) => setCircular(e.target.value)}
            rows={10}
            className="mt-2 w-full rounded-sm border border-ink-line bg-ink-soft p-4 font-mono text-xs leading-relaxed text-paper/90 focus:border-signal-amber"
          />
        </div>
      </div>

      <button
        onClick={runAnalysis}
        className="mt-5 rounded-sm bg-signal-amber px-6 py-2.5 font-mono text-xs uppercase tracking-widest text-ink transition-transform hover:-translate-y-0.5"
      >
        Run analysis
      </button>

      {/* Summary */}
      <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
        {[
          { key: "compliant", label: "Compliant", tone: "green" },
          { key: "gap", label: "Gaps", tone: "amber" },
          { key: "conflict", label: "Conflicts", tone: "red" },
          { key: "missing", label: "Missing", tone: "red" },
        ].map((s) => (
          <button
            key={s.key}
            onClick={() => setFilter(filter === s.key ? "all" : s.key)}
            className={`rounded-sm border p-4 text-left transition-colors ${
              filter === s.key ? "border-signal-amber" : "border-ink-line"
            } bg-ink-soft`}
          >
            <p className="font-display text-2xl text-paper">{result.summary[s.key]}</p>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-widest text-signal-slate">
              {s.label}
            </p>
          </button>
        ))}
      </div>

      {/* Findings */}
      <div className="mt-8 space-y-4">
        {visible.map((f) => {
          const meta = VERDICT_META[f.verdict];
          return (
            <div key={f.id} className="rounded-sm border border-ink-line bg-ink-soft p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <Stamp tone={meta.tone}>{meta.label}</Stamp>
                <span className="font-mono text-[11px] text-signal-slate">
                  similarity {f.similarity}%
                </span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-paper/90">
                <span className="font-mono text-[10px] uppercase tracking-widest text-signal-slate">
                  Circular requirement
                </span>
                <br />
                {f.requirement}
              </p>
              {f.matchedClause && (
                <p className="mt-3 text-sm leading-relaxed text-signal-slate">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-signal-slate/70">
                    Closest policy clause
                  </span>
                  <br />
                  &ldquo;{f.matchedClause}&rdquo;
                </p>
              )}
              <p className="mt-3 border-t border-ink-line pt-3 text-xs leading-relaxed text-signal-slate/80">
                {f.reasoning}
              </p>
            </div>
          );
        })}
        {visible.length === 0 && (
          <p className="rounded-sm border border-dashed border-ink-line p-8 text-center font-mono text-xs text-signal-slate">
            No findings in this category.
          </p>
        )}
      </div>
    </div>
  );
}
