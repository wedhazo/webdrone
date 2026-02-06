export default function SkeletonCard() {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-900/60">
      <div className="h-44 w-full animate-pulse bg-slate-800" />
      <div className="space-y-3 px-4 py-4">
        <div className="h-3 w-24 rounded-full bg-slate-800" />
        <div className="h-4 w-3/4 rounded-full bg-slate-800" />
        <div className="h-3 w-1/2 rounded-full bg-slate-800" />
      </div>
    </div>
  );
}
