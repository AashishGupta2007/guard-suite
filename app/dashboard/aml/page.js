"use client";

import { useMemo, useState } from "react";
import Stamp from "@/components/Stamp";
import { getAlertQueue } from "@/lib/aml";

function scoreTone(score) {
  if (score >= 65) return "red";
  if (score >= 35) return "amber";
  return "green";
}

export default function AmlPage() {
  const { byArrival, reRanked, metrics } = useMemo(() => getAlertQueue(), []);
  const [view, setView] = useState("reranked"); // "reranked" | "arrival"
  const [selected, setSelected] = useState(reRanked[0]);

  const list = view === "reranked" ? reRanked : byArrival;

  return (
    <div>
      <p className="font-mono text-xs uppercase tracking-widest text-signal-slate">02 · AML Re-ranker</p>
      <h1 className="mt-2 font-display text-3xl font-medium text-paper">AML Alert Re-ranker</h1>
      <p className="mt-2 max-w-2xl text-sm text-signal-slate">
        {metrics.totalAlerts} alerts already flagged by the rule engine, re-scored 0–100 by
        suspicion. Click a row to see why it scored the way it did.
      </p>

      {/* Precision@K comparison */}
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <div className="rounded-sm border border-ink-line bg-ink-soft p-5">
          <p className="font-mono text-[11px] uppercase tracking-widest text-signal-slate">
            Precision@{metrics.k} · arrival order
          </p>
          <p className="mt-2 font-display text-3xl text-paper">{metrics.precisionArrival}%</p>
        </div>
        <div className="rounded-sm border border-signal-amber/50 bg-ink-soft p-5">
          <p className="font-mono text-[11px] uppercase tracking-widest text-signal-amber">
            Precision@{metrics.k} · Guard re-ranked
          </p>
          <p className="mt-2 font-display text-3xl text-paper">{metrics.precisionReRanked}%</p>
        </div>
        <div className="rounded-sm border border-ink-line bg-ink-soft p-5">
          <p className="font-mono text-[11px] uppercase tracking-widest text-signal-slate">
            Confirmed fraud in queue
          </p>
          <p className="mt-2 font-display text-3xl text-paper">
            {metrics.totalFraud}
            <span className="text-base text-signal-slate">/{metrics.totalAlerts}</span>
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-5">
        {/* Queue */}
        <div className="lg:col-span-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setView("reranked")}
              className={`rounded-sm border px-3 py-1.5 font-mono text-[11px] uppercase tracking-widest ${
                view === "reranked"
                  ? "border-signal-amber text-signal-amber"
                  : "border-ink-line text-signal-slate"
              }`}
            >
              Re-ranked
            </button>
            <button
              onClick={() => setView("arrival")}
              className={`rounded-sm border px-3 py-1.5 font-mono text-[11px] uppercase tracking-widest ${
                view === "arrival"
                  ? "border-signal-amber text-signal-amber"
                  : "border-ink-line text-signal-slate"
              }`}
            >
              Arrival order
            </button>
          </div>

          <div className="mt-4 max-h-[560px] overflow-y-auto rounded-sm border border-ink-line">
            <table className="w-full text-left text-xs">
              <thead className="sticky top-0 bg-ink-soft font-mono uppercase tracking-widest text-signal-slate">
                <tr>
                  <th className="px-4 py-3">Alert</th>
                  <th className="px-4 py-3">Amount</th>
                  <th className="px-4 py-3">New ben.</th>
                  <th className="px-4 py-3">Score</th>
                </tr>
              </thead>
              <tbody>
                {list.map((a) => (
                  <tr
                    key={a.id}
                    onClick={() => setSelected(a)}
                    className={`cursor-pointer border-t border-ink-line font-mono transition-colors hover:bg-ink-soft ${
                      selected?.id === a.id ? "bg-ink-soft" : "bg-ink"
                    }`}
                  >
                    <td className="px-4 py-3 text-paper/90">
                      {a.id}
                      {a.groundTruthFraud && (
                        <span className="ml-2 text-signal-red" title="Confirmed fraud (demo label)">
                          ●
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-signal-slate">₹{a.amount.toLocaleString("en-IN")}</td>
                    <td className="px-4 py-3 text-signal-slate">{a.newBeneficiary ? "Yes" : "No"}</td>
                    <td className="px-4 py-3">
                      <Stamp tone={scoreTone(a.score)}>{a.score}</Stamp>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Explainability panel */}
        <div className="lg:col-span-2">
          {selected && (
            <div className="rounded-sm border border-ink-line bg-ink-soft p-6">
              <div className="flex items-center justify-between">
                <p className="font-mono text-xs text-paper/90">{selected.id}</p>
                <Stamp tone={scoreTone(selected.score)}>Score {selected.score}</Stamp>
              </div>
              <dl className="mt-5 grid grid-cols-2 gap-3 font-mono text-[11px] text-signal-slate">
                <div>
                  <dt className="uppercase tracking-widest text-signal-slate/70">Account</dt>
                  <dd className="mt-1 text-paper/80">{selected.account}</dd>
                </div>
                <div>
                  <dt className="uppercase tracking-widest text-signal-slate/70">Hour</dt>
                  <dd className="mt-1 text-paper/80">{selected.hour}:00 IST</dd>
                </div>
                <div>
                  <dt className="uppercase tracking-widest text-signal-slate/70">Balance drained</dt>
                  <dd className="mt-1 text-paper/80">{selected.balanceDrainedPct}%</dd>
                </div>
                <div>
                  <dt className="uppercase tracking-widest text-signal-slate/70">Account age</dt>
                  <dd className="mt-1 text-paper/80">{selected.accountAgeDays}d</dd>
                </div>
              </dl>

              <p className="mt-6 font-mono text-[11px] uppercase tracking-widest text-signal-slate">
                Why this score
              </p>
              <div className="mt-3 space-y-2">
                {selected.contributions.map((c) => (
                  <div key={c.key}>
                    <div className="flex items-center justify-between text-[11px] text-signal-slate">
                      <span>{c.label}</span>
                      <span className="font-mono text-paper/80">+{c.contribution}</span>
                    </div>
                    <div className="mt-1 h-1.5 rounded-full bg-ink">
                      <div
                        className="h-1.5 rounded-full bg-signal-amber"
                        style={{ width: `${Math.min(c.contribution * 4, 100)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
