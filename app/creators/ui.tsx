"use client";

import { useState, useMemo } from "react";
import { creators } from "@/lib/mock-data";
import CreatorCard from "@/components/CreatorCard";

export default function CreatorsUI() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    if (!query.trim()) return creators;
    const q = query.toLowerCase();
    return creators.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.location.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <section className="mx-auto w-full max-w-6xl px-5 pb-20 pt-12 md:px-8">
      <h1 className="mb-8 text-3xl font-semibold uppercase tracking-[0.3em] text-white">
        Creators
      </h1>

      <input
        aria-label="Search creators"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search by name or location"
        className="mb-10 w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-600 focus:border-white/40 md:max-w-sm"
      />

      {filtered.length === 0 ? (
        <p className="text-slate-400">No creators found.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((c) => (
            <CreatorCard key={c.id} creator={c} />
          ))}
        </div>
      )}
    </section>
  );
}
