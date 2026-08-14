import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-ink px-6 text-center">
      <span className="stamp text-signal-red">404 · Not found</span>
      <h1 className="mt-6 font-display text-3xl text-paper">This page isn&apos;t on file.</h1>
      <p className="mt-3 max-w-sm text-sm text-signal-slate">
        Nothing&apos;s wrong on our end — the page you&apos;re looking for just doesn&apos;t exist.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-sm bg-signal-amber px-6 py-2.5 font-mono text-xs uppercase tracking-widest text-ink"
      >
        Back to home
      </Link>
    </div>
  );
}
