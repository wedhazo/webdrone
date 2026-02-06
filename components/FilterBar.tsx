"use client";

import type { Category } from "@/lib/types";

export type SortOption = "Newest" | "Popular" | "Trending";

type FilterBarProps = {
  categories: Category[];
  selectedCategory: Category | "All";
  locationQuery: string;
  sort: SortOption;
  onCategoryChange: (value: Category | "All") => void;
  onLocationChange: (value: string) => void;
  onSortChange: (value: SortOption) => void;
};

export default function FilterBar({
  categories,
  selectedCategory,
  locationQuery,
  sort,
  onCategoryChange,
  onLocationChange,
  onSortChange,
}: FilterBarProps) {
  return (
    <div className="grid gap-4 rounded-2xl border border-white/10 bg-slate-900/60 p-4 md:grid-cols-3">
      <label className="flex flex-col gap-2 text-xs uppercase tracking-[0.2em] text-slate-400">
        Category
        <select
          aria-label="Filter by category"
          value={selectedCategory}
          onChange={(event) =>
            onCategoryChange(event.target.value as Category | "All")
          }
          className="rounded-xl border border-white/10 bg-slate-950 px-3 py-2 text-sm text-white outline-none focus:border-white/40"
        >
          <option value="All">All</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-2 text-xs uppercase tracking-[0.2em] text-slate-400">
        Location
        <input
          aria-label="Filter by location"
          value={locationQuery}
          onChange={(event) => onLocationChange(event.target.value)}
          placeholder="Search by city or region"
          className="rounded-xl border border-white/10 bg-slate-950 px-3 py-2 text-sm text-white outline-none placeholder:text-slate-600 focus:border-white/40"
        />
      </label>

      <label className="flex flex-col gap-2 text-xs uppercase tracking-[0.2em] text-slate-400">
        Sort by
        <select
          aria-label="Sort videos"
          value={sort}
          onChange={(event) => onSortChange(event.target.value as SortOption)}
          className="rounded-xl border border-white/10 bg-slate-950 px-3 py-2 text-sm text-white outline-none focus:border-white/40"
        >
          <option value="Newest">Newest</option>
          <option value="Popular">Popular</option>
          <option value="Trending">Trending</option>
        </select>
      </label>
    </div>
  );
}
