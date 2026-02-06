import Link from "next/link";
import type { Creator } from "@/lib/types";
import { formatCompactNumber } from "@/lib/utils";

type CreatorCardProps = {
  creator: Creator;
};

export default function CreatorCard({ creator }: CreatorCardProps) {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-slate-900/60 p-5">
      <div className="flex items-center gap-4">
        <img
          src={creator.avatarUrl}
          alt={`${creator.name} avatar`}
          className="h-14 w-14 rounded-full object-cover"
          loading="lazy"
        />
        <div>
          <h3 className="text-lg font-semibold text-white">{creator.name}</h3>
          <p className="text-sm text-slate-400">{creator.location}</p>
        </div>
      </div>
      <p className="mt-4 text-sm text-slate-300">{creator.bio}</p>
      <div className="mt-4 flex items-center justify-between text-xs text-slate-400">
        <span>{formatCompactNumber(creator.uploads)} uploads</span>
        <span>{formatCompactNumber(creator.followers)} followers</span>
      </div>
      <Link
        href={`/creators/${creator.id}`}
        className="mt-5 inline-flex items-center justify-center rounded-full border border-white/20 px-4 py-2 text-xs uppercase tracking-[0.2em] text-white transition hover:border-white/40"
      >
        View Profile
      </Link>
    </div>
  );
}
