"use client";

type TagChipsProps = {
  tags: string[];
  onRemove?: (tag: string) => void;
};

export default function TagChips({ tags, onRemove }: TagChipsProps) {
  if (tags.length === 0) {
    return (
      <p className="text-sm text-slate-500">No tags added yet.</p>
    );
  }

  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <span
          key={tag}
          className="flex items-center gap-2 rounded-full border border-white/10 bg-slate-900/70 px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-200"
        >
          {tag}
          {onRemove ? (
            <button
              type="button"
              aria-label={`Remove ${tag}`}
              onClick={() => onRemove(tag)}
              className="text-slate-400 transition hover:text-white"
            >
              ×
            </button>
          ) : null}
        </span>
      ))}
    </div>
  );
}
