import Link from "next/link";
import type { Creator, Video } from "@/lib/types";
import { formatDuration, formatDate, formatCompactNumber } from "@/lib/utils";

const categoryStyles: Record<Video["category"], string> = {
  Cinematic: "bg-amber-500/20 text-amber-200",
  FPV: "bg-rose-500/20 text-rose-200",
  "Real Estate": "bg-emerald-500/20 text-emerald-200",
  Nature: "bg-teal-500/20 text-teal-200",
  Cities: "bg-sky-500/20 text-sky-200",
  History: "bg-orange-500/20 text-orange-200",
};

type VideoCardProps = {
  video: Video;
  creator?: Creator;
};

export default function VideoCard({ video, creator }: VideoCardProps) {
  return (
    <Link
      href={`/video/${video.id}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-slate-900/60 transition hover:border-white/30"
    >
      <div className="relative">
        <img
          src={video.thumbnailUrl}
          alt={`${video.title} thumbnail`}
          className="h-44 w-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <span className="absolute bottom-3 right-3 rounded-full bg-black/70 px-2 py-1 text-xs text-white">
          {formatDuration(video.durationSec)}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-3 px-4 py-4">
        <div className="flex items-center justify-between">
          <span
            className={`rounded-full px-2 py-1 text-[11px] uppercase tracking-[0.2em] ${categoryStyles[video.category]}`}
          >
            {video.category}
          </span>
          <span className="text-xs text-slate-400">{formatDate(video.createdAt)}</span>
        </div>
        <div>
          <h3 className="text-base font-semibold text-white">
            {video.title}
          </h3>
          <p className="text-sm text-slate-400">{video.location}</p>
        </div>
        <div className="mt-auto flex items-center justify-between text-xs text-slate-400">
          <span>{creator?.name ?? "SkyLab"}</span>
          <span>{formatCompactNumber(video.views)} views</span>
        </div>
      </div>
    </Link>
  );
}
