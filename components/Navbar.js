import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink-line/70 bg-ink/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-sm border border-signal-amber text-signal-amber font-mono text-xs">
            G
          </span>
          <span className="font-display text-lg tracking-tight text-paper">Guard</span>
        </Link>
        <nav className="hidden items-center gap-8 font-mono text-xs uppercase tracking-widest text-signal-slate md:flex">
          <Link href="/#modules" className="hover:text-paper transition-colors">
            Modules
          </Link>
          <Link href="/#how" className="hover:text-paper transition-colors">
            How it works
          </Link>
          <Link href="/dashboard" className="hover:text-paper transition-colors">
            Console
          </Link>
        </nav>
        <Link
          href="/dashboard"
          className="rounded-sm border border-signal-amber px-4 py-2 font-mono text-xs uppercase tracking-widest text-signal-amber transition-colors hover:bg-signal-amber hover:text-ink"
        >
          Enter Console
        </Link>
      </div>
    </header>
  );
}
