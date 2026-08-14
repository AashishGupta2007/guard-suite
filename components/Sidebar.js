"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/dashboard", label: "Overview", tag: "—" },
  { href: "/dashboard/regtrack", label: "RegTrack", tag: "01" },
  { href: "/dashboard/aml", label: "AML Re-ranker", tag: "02" },
  { href: "/dashboard/kyc", label: "KYC Verifier", tag: "03" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 flex h-screen w-56 shrink-0 flex-col border-r border-ink-line bg-ink-soft">
      <Link href="/" className="flex items-center gap-2 border-b border-ink-line px-5 py-5">
        <span className="flex h-7 w-7 items-center justify-center rounded-sm border border-signal-amber text-signal-amber font-mono text-xs">
          G
        </span>
        <span className="font-display text-base text-paper">Guard</span>
      </Link>
      <nav className="flex flex-1 flex-col gap-1 px-3 py-5">
        {LINKS.map((l) => {
          const active = pathname === l.href;
          return (
            <Link
              key={l.href}
              href={l.href}
              className={`flex items-center gap-3 rounded-sm px-3 py-2.5 font-mono text-xs uppercase tracking-widest transition-colors ${
                active
                  ? "bg-signal-amber/10 text-signal-amber"
                  : "text-signal-slate hover:bg-ink hover:text-paper"
              }`}
            >
              <span className="text-[10px] opacity-60">{l.tag}</span>
              {l.label}
            </Link>
          );
        })}
      </nav>
      <div className="border-t border-ink-line px-5 py-4 font-mono text-[10px] uppercase tracking-widest text-signal-slate/60">
        Demo build · sample data
      </div>
    </aside>
  );
}
