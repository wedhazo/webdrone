import Link from "next/link";
import type { Metadata } from "next";
import { videos, creators, categories } from "@/lib/mock-data";
import VideoCard from "@/components/VideoCard";

export const metadata: Metadata = {
  title: "SkyLab — Cinematic Drone Stories from Above",
  description:
    "Explore stunning drone footage from world-class aerial filmmakers. SkyLab is your gallery for cinematic drone content.",
};

const featured = videos.slice(0, 6);

export default function Home() {
  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="relative flex flex-col items-center justify-center gap-6 px-5 pb-16 pt-20 text-center md:pt-28">
        <h1 className="animate-fade-in text-5xl font-semibold uppercase tracking-[0.35em] text-white md:text-7xl">
          SkyLab
        </h1>
        <p className="animate-fade-in animation-delay-100 max-w-xs text-lg text-slate-300 md:max-w-md md:text-xl">
          Cinematic drone stories from above
        </p>
        <div className="animate-fade-in animation-delay-200 mt-4 flex flex-wrap justify-center gap-4">
          <Link
            href="/gallery"
            className="rounded-full bg-white px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-slate-950 transition hover:bg-slate-200"
          >
            Explore Gallery
          </Link>
          <Link
            href="/upload"
            className="rounded-full border border-white/30 px-6 py-3 text-sm uppercase tracking-[0.2em] text-white transition hover:border-white/60"
          >
            Upload Footage
          </Link>
        </div>
      </section>

      {/* ---------- Featured Videos ---------- */}
      <section className="mx-auto w-full max-w-6xl px-5 pb-16 md:px-8">
        <h2 className="mb-8 text-xl font-semibold uppercase tracking-[0.3em] text-white">
          Featured
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((video) => {
            const creator = creators.find((c) => c.id === video.creatorId);
            return (
              <VideoCard key={video.id} video={video} creator={creator} />
            );
          })}
        </div>
      </section>

      {/* ---------- Categories ---------- */}
      <section className="mx-auto w-full max-w-6xl px-5 pb-20 md:px-8">
        <h2 className="mb-8 text-xl font-semibold uppercase tracking-[0.3em] text-white">
          Categories
        </h2>
        <div className="flex flex-wrap gap-3">
          {categories.map((category) => (
            <Link
              key={category}
              href={`/gallery?category=${encodeURIComponent(category)}`}
              className="rounded-full border border-white/20 px-5 py-3 text-sm uppercase tracking-[0.2em] text-white transition hover:border-white/50 hover:bg-white/5"
            >
              {category}
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
