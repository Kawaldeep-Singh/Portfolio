import Link from "next/link";

export default function NotFound() {
  return (
    <main className="wrap flex min-h-[80svh] flex-col items-start justify-center gap-6 pt-24">
      <h1 className="wide text-display">This page doesn&apos;t exist</h1>
      <p className="max-w-md text-lead text-ink-soft">
        The link may be old, or the address may have a typo.
      </p>
      <Link href="/" className="btn-pine">
        Go to the portfolio
      </Link>
    </main>
  );
}
