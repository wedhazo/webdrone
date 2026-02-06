import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center px-5 text-center">
      <h1 className="text-6xl font-semibold uppercase tracking-[0.3em] text-white">
        404
      </h1>
      <p className="mt-4 text-lg text-slate-400">
        This page doesn&apos;t exist — yet.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-full border border-white/20 px-6 py-3 text-sm uppercase tracking-[0.2em] text-white transition hover:border-white/50"
      >
        Back to Home
      </Link>
    </section>
  );
}
