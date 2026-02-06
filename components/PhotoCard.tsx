import type { Photo } from "@/lib/types";
import { formatDate } from "@/lib/utils";

const categoryStyles: Record<Photo["category"], string> = {
  Cinematic: "bg-amber-500/20 text-amber-200",
  FPV: "bg-rose-500/20 text-rose-200",
  "Real Estate": "bg-emerald-500/20 text-emerald-200",
  Nature: "bg-teal-500/20 text-teal-200",
  Cities: "bg-sky-500/20 text-sky-200",
  History: "bg-orange-500/20 text-orange-200",
};

type PhotoCardProps = {
  photo: Photo;
  onClick?: () => void;
};

export default function PhotoCard({ photo, onClick }: PhotoCardProps) {
  const isUserUpload = photo.imageUrl.startsWith("data:");

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") onClick?.(); }}
      className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/10 bg-slate-900/60 transition hover:border-white/30 active:scale-[0.98]"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photo.imageUrl}
          alt={photo.title}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-black/60 px-2 py-1 text-[10px] uppercase tracking-[0.15em] text-white">
          {isUserUpload ? "Your Upload" : "Photo"}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-3 px-4 py-4">
        <div className="flex items-center justify-between">
          <span
            className={`rounded-full px-2 py-1 text-[11px] uppercase tracking-[0.2em] ${categoryStyles[photo.category]}`}
          >
            {photo.category}
          </span>
          <span className="text-xs text-slate-400">
            {formatDate(photo.createdAt)}
          </span>
        </div>
        <div>
          <h3 className="truncate text-sm font-semibold text-white">
            {photo.title}
          </h3>
          <p className="text-sm text-slate-400">{photo.location}</p>
        </div>
      </div>
    </div>
  );
}
