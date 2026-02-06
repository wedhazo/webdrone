"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { creators, videos, categories } from "@/lib/mock-data";
import { formatCompactNumber } from "@/lib/utils";
import type { Category } from "@/lib/types";
import VideoCard from "@/components/VideoCard";

export default function CreatorProfileUI() {
  const { id } = useParams<{ id: string }>();
  const creator = creators.find((c) => c.id === id);
  const [filterCategory, setFilterCategory] = useState<Category | "All">(
    "All"
  );

  if (!creator) {
    return (
      <section className="mx-auto w-full max-w-6xl px-5 pb-20 pt-12 md:px-8">
        <h1 className="text-2xl font-semibold text-white">
          Creator not found
        </h1>
        <Link
          href="/creators"
          className="mt-4 text-sm text-slate-400 underline"
        >
          ← Back to Creators
        </Link>
      </section>
    );
  }

  const creatorVideos = useMemo(() => {
    let result = videos.filter((v) => v.creatorId === creator.id);
    if (filterCategory !== "All") {
      result = result.filter((v) => v.category === filterCategory);
    }
    return result;
  }, [creator.id, filterCategory]);

  return (
    <section className="mx-auto w-full max-w-6xl px-5 pb-20 pt-12 md:px-8">
      <Link
        href="/creators"
        className="mb-6 inline-block text-sm text-slate-400 transition hover:text-white"
      >
        ← Creators
      </Link>

      {/* Profile header */}
      <div className="mb-10 flex flex-col items-start gap-6 md:flex-row md:items-center">
        <img
          src={creator.avatarUrl}
          alt={`${creator.name} avatar`}
          className="h-24 w-24 rounded-full object-cover"
        />
        <div>
          <h1 className="text-3xl font-semibold text-white">{creator.name}</h1>
          <p className="mt-1 text-sm text-slate-400">{creator.location}</p>
          <p className="mt-3 max-w-lg text-sm text-slate-300">{creator.bio}</p>
          <div className="mt-3 flex gap-6 text-xs text-slate-400">
            <span>{formatCompactNumber(creator.uploads)} uploads</span>
            <span>{formatCompactNumber(creator.followers)} followers</span>
          </div>
        </div>
      </div>

      {/* Category filter chips */}
      <div className="mb-8 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setFilterCategory("All")}
          className={`rounded-full border px-4 py-2 text-xs uppercase tracking-[0.2em] transition ${
            filterCategory === "All"
              ? "border-white bg-white text-slate-950"
              : "border-white/20 text-white hover:border-white/40"
          }`}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilterCategory(cat)}
            className={`rounded-full border px-4 py-2 text-xs uppercase tracking-[0.2em] transition ${
              filterCategory === cat
                ? "border-white bg-white text-slate-950"
                : "border-white/20 text-white hover:border-white/40"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {creatorVideos.length === 0 ? (
        <p className="text-slate-400">No videos in this category.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {creatorVideos.map((v) => (
            <VideoCard key={v.id} video={v} creator={creator} />
          ))}
        </div>
      )}
    </section>
  );
}
