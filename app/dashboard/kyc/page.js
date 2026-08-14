"use client";

import { useState } from "react";
import Stamp from "@/components/Stamp";
import { readImageStats, compareImages, mockExtractFields } from "@/lib/kyc";

const STEPS = ["Upload ID", "Confirm details", "Selfie", "Result"];

export default function KycPage() {
  const [step, setStep] = useState(0);
  const [idFile, setIdFile] = useState(null);
  const [idStats, setIdStats] = useState(null);
  const [fields, setFields] = useState(null);
  const [selfieFile, setSelfieFile] = useState(null);
  const [selfieStats, setSelfieStats] = useState(null);
  const [liveness, setLiveness] = useState(false);
  const [comparison, setComparison] = useState(null);
  const [busy, setBusy] = useState(false);

  async function handleIdUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    setIdFile(file);
    const stats = await readImageStats(file);
    setIdStats(stats);
    setFields(mockExtractFields(file));
    setBusy(false);
    setStep(1);
  }

  async function handleSelfieUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    setSelfieFile(file);
    const stats = await readImageStats(file);
    setSelfieStats(stats);
    setBusy(false);
  }

  function runVerification() {
    const result = compareImages(idStats, selfieStats);
    setComparison(result);
    setStep(3);
  }

  function reset() {
    setStep(0);
    setIdFile(null);
    setIdStats(null);
    setFields(null);
    setSelfieFile(null);
    setSelfieStats(null);
    setLiveness(false);
    setComparison(null);
  }

  const verified = comparison && comparison.matchScore >= 65 && liveness;

  return (
    <div>
      <p className="font-mono text-xs uppercase tracking-widest text-signal-slate">03 · KYC Verifier</p>
      <h1 className="mt-2 font-display text-3xl font-medium text-paper">KYC Verifier</h1>
      <p className="mt-2 max-w-2xl text-sm text-signal-slate">
        A guided flow from document upload to a Verified / Needs Review decision.
      </p>
      <p className="mt-2 max-w-2xl rounded-sm border border-ink-line bg-ink-soft px-4 py-2 font-mono text-[11px] text-signal-slate">
        Demo mode: field extraction and face-matching run as lightweight in-browser checks, not a
        production OCR/DeepFace model. See the module README for the production pipeline.
      </p>

      {/* Stepper */}
      <div className="mt-8 flex items-center gap-2">
        {STEPS.map((s, i) => (
          <div key={s} className="flex items-center gap-2">
            <div
              className={`flex h-7 w-7 items-center justify-center rounded-full border font-mono text-[11px] ${
                i <= step
                  ? "border-signal-amber text-signal-amber"
                  : "border-ink-line text-signal-slate"
              }`}
            >
              {i + 1}
            </div>
            <span
              className={`font-mono text-[11px] uppercase tracking-widest ${
                i <= step ? "text-paper/90" : "text-signal-slate"
              }`}
            >
              {s}
            </span>
            {i < STEPS.length - 1 && <span className="mx-2 h-px w-8 bg-ink-line" />}
          </div>
        ))}
      </div>

      <div className="mt-8 max-w-xl rounded-sm border border-ink-line bg-ink-soft p-6">
        {step === 0 && (
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-signal-slate">Step 1</p>
            <p className="mt-2 text-sm text-paper/90">Upload a photo of the identity document.</p>
            <label className="mt-5 flex h-40 cursor-pointer flex-col items-center justify-center rounded-sm border border-dashed border-ink-line text-signal-slate hover:border-signal-amber/60">
              <span className="font-mono text-xs uppercase tracking-widest">
                {busy ? "Reading document…" : "Click to upload ID"}
              </span>
              <input type="file" accept="image/*" className="hidden" onChange={handleIdUpload} />
            </label>
          </div>
        )}

        {step === 1 && fields && (
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-signal-slate">Step 2</p>
            <p className="mt-2 text-sm text-paper/90">
              Fields extracted from the document. Confirm or correct before continuing.
            </p>
            {idStats?.url && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={idStats.url}
                alt="Uploaded ID preview"
                className="mt-4 h-32 w-full rounded-sm border border-ink-line object-cover"
              />
            )}
            <div className="mt-4 grid grid-cols-2 gap-3">
              {Object.entries(fields).map(([key, value]) => (
                <div key={key}>
                  <label className="font-mono text-[10px] uppercase tracking-widest text-signal-slate">
                    {key}
                  </label>
                  <input
                    value={value}
                    onChange={(e) => setFields({ ...fields, [key]: e.target.value })}
                    className="mt-1 w-full rounded-sm border border-ink-line bg-ink px-3 py-2 text-xs text-paper/90 focus:border-signal-amber"
                  />
                </div>
              ))}
            </div>
            <button
              onClick={() => setStep(2)}
              className="mt-6 rounded-sm bg-signal-amber px-5 py-2 font-mono text-xs uppercase tracking-widest text-ink"
            >
              Confirm details
            </button>
          </div>
        )}

        {step === 2 && (
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-signal-slate">Step 3</p>
            <p className="mt-2 text-sm text-paper/90">Now upload a selfie to match against the ID.</p>
            <label className="mt-5 flex h-40 cursor-pointer flex-col items-center justify-center rounded-sm border border-dashed border-ink-line text-signal-slate hover:border-signal-amber/60">
              <span className="font-mono text-xs uppercase tracking-widest">
                {busy ? "Reading selfie…" : selfieFile ? selfieFile.name : "Click to upload selfie"}
              </span>
              <input type="file" accept="image/*" className="hidden" onChange={handleSelfieUpload} />
            </label>

            {selfieStats && (
              <label className="mt-5 flex items-center gap-3 font-mono text-xs text-signal-slate">
                <input
                  type="checkbox"
                  checked={liveness}
                  onChange={(e) => setLiveness(e.target.checked)}
                  className="h-4 w-4 accent-signal-amber"
                />
                Liveness check passed (simulated blink prompt)
              </label>
            )}

            <button
              disabled={!selfieStats}
              onClick={runVerification}
              className="mt-6 rounded-sm bg-signal-amber px-5 py-2 font-mono text-xs uppercase tracking-widest text-ink disabled:cursor-not-allowed disabled:opacity-40"
            >
              Run verification
            </button>
          </div>
        )}

        {step === 3 && comparison && (
          <div>
            <div className="flex items-center justify-between">
              <p className="font-mono text-xs uppercase tracking-widest text-signal-slate">Result</p>
              <Stamp tone={verified ? "green" : "amber"}>
                {verified ? "Verified" : "Needs review"}
              </Stamp>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-4">
              {idStats?.url && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={idStats.url} alt="ID" className="h-28 w-full rounded-sm border border-ink-line object-cover" />
              )}
              {selfieStats?.url && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={selfieStats.url}
                  alt="Selfie"
                  className="h-28 w-full rounded-sm border border-ink-line object-cover"
                />
              )}
            </div>

            <div className="mt-5 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-signal-slate">Match score</span>
                <span className="font-mono text-paper/90">{comparison.matchScore}/100</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-signal-slate">Liveness</span>
                <span className="font-mono text-paper/90">{liveness ? "Passed" : "Not confirmed"}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-signal-slate">Name on file</span>
                <span className="font-mono text-paper/90">{fields?.name}</span>
              </div>
            </div>

            <p className="mt-5 text-xs leading-relaxed text-signal-slate">
              {verified
                ? "Document and selfie are consistent and liveness was confirmed. Routed to auto-approved queue."
                : "Score or liveness fell below threshold. Routed to manual review queue for an analyst."}
            </p>

            <button
              onClick={reset}
              className="mt-6 rounded-sm border border-ink-line px-5 py-2 font-mono text-xs uppercase tracking-widest text-paper/80 hover:border-signal-amber/60"
            >
              Verify another
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
