"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { videos, creators } from "@/lib/mock-data";
import {
  formatDuration,
  formatDate,
  formatCompactNumber,
} from "@/lib/utils";
import TagChips from "@/components/TagChips";
import VideoCard from "@/components/VideoCard";

export default function VideoDetailUI() {
  const { id } = useParams<{ id: string }>();
  const video = videos.find((v) => v.id === id);
  const creator = video
    ? creators.find((c) => c.id === video.creatorId)
    : undefined;

  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);

  if (!video) {
    return (
      <section className="mx-auto w-full max-w-6xl px-5 pb-20 pt-12 md:px-8">
        <h1 className="text-2xl font-semibold text-white">Video not found</h1>
        <Link href="/gallery" className="mt-4 text-sm text-slate-400 underline">
          ← Back to Gallery
        </Link>
      </section>
    );
  }

  const relatedVideos = videos
    .filter((v) => v.id !== video.id)
    .slice(0, 4);

  return (
    <section className="mx-auto w-full max-w-6xl px-5 pb-20 pt-12 md:px-8">
      <Link
        href="/gallery"
        className="mb-6 inline-block text-sm text-slate-400 transition hover:text-white"
      >
        ← Gallery
      </Link>

      <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr]">
        {/* Player */}
        <div>
          <video
            controls
            poster={video.thumbnailUrl}
            className="aspect-video w-full rounded-2xl bg-black"
          >
            <source src={video.videoUrl} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>

        {/* Metadata */}
        <div className="flex flex-col gap-4">
          <h1 className="text-3xl font-semibold text-white">{video.title}</h1>

          <div className="flex items-center gap-4 text-sm text-slate-400">
            <span>{formatCompactNumber(video.views)} views</span>
            <span>{formatDate(video.createdAt)}</span>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href={`/creators/${creator?.id}`}
              className="text-sm text-white underline-offset-2 transition hover:underline"
            >
              {creator?.name ?? "Unknown"}
            </Link>
            <span className="text-sm text-slate-500">{video.location}</span>
          </div>

          <p className="text-sm text-slate-300">{video.description}</p>

          <div className="text-sm text-slate-400">
            <p>
              <span className="text-slate-500">Drone: </span>
              {video.droneModel}
            </p>
            <p>
              <span className="text-slate-500">Duration: </span>
              {formatDuration(video.durationSec)}
            </p>
          </div>

          <TagChips tags={video.tags} />

          <div className="mt-4 flex gap-3">
            <button
              type="button"
              onClick={() => setLiked(!liked)}
              className={`rounded-full border px-5 py-2 text-xs uppercase tracking-[0.2em] transition ${
                liked
                  ? "border-white bg-white text-slate-950"
                  : "border-white/20 text-white hover:border-white/40"
              }`}
              aria-label={liked ? "Unlike this video" : "Like this video"}
            >
              {liked ? "Liked" : "Like"}{" "}
              <span className="ml-1">
                {formatCompactNumber(video.likes + (liked ? 1 : 0))}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setSaved(!saved)}
              className={`rounded-full border px-5 py-2 text-xs uppercase tracking-[0.2em] transition ${
                saved
                  ? "border-white bg-white text-slate-950"
                  : "border-white/20 text-white hover:border-white/40"
              }`}
              aria-label={saved ? "Unsave this video" : "Save this video"}
            >
              {saved ? "Saved" : "Save"}
            </button>
          </div>
        </div>
      </div>

      {/* Related */}
      <div className="mt-16">
        <h2 className="mb-8 text-xl font-semibold uppercase tracking-[0.3em] text-white">
          Related
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {relatedVideos.map((rv) => {
            const c = creators.find((cr) => cr.id === rv.creatorId);
            return <VideoCard key={rv.id} video={rv} creator={c} />;
          })}
        </div>
      </div>
    </section>
  );
}
