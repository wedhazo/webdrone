"use client";

import { useState, useEffect, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { videos, creators, categories, photos } from "@/lib/mock-data";
import type { Category, Photo } from "@/lib/types";
import type { SortOption } from "@/components/FilterBar";
import VideoCard from "@/components/VideoCard";
import PhotoCard from "@/components/PhotoCard";
import FilterBar from "@/components/FilterBar";
import SkeletonCard from "@/components/SkeletonCard";
import Pagination from "@/components/Pagination";
import Lightbox from "@/components/Lightbox";

type MediaTab = "All" | "Videos" | "Photos";

const ITEMS_PER_PAGE = 12;

function GalleryContent() {
  const searchParams = useSearchParams();
  const queryCategory = searchParams.get("category") ?? "All";

  const [tab, setTab] = useState<MediaTab>("All");
  const [selectedCategory, setSelectedCategory] = useState<Category | "All">(
    queryCategory as Category | "All"
  );
  const [locationQuery, setLocationQuery] = useState("");
  const [sort, setSort] = useState<SortOption>("Newest");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [uploadedPhotos, setUploadedPhotos] = useState<Photo[]>([]);
  const [lightboxPhoto, setLightboxPhoto] = useState<Photo | null>(null);

  // Load user uploads from cloud API
  useEffect(() => {
    fetch("/api/photos")
      .then((res) => (res.ok ? res.json() : []))
      .then((data: Photo[]) => setUploadedPhotos(data))
      .catch(() => {});
  }, []);

  // Re-fetch when window regains focus (e.g. after uploading)
  useEffect(() => {
    const handleFocus = () => {
      fetch("/api/photos")
        .then((res) => (res.ok ? res.json() : []))
        .then((data: Photo[]) => setUploadedPhotos(data))
        .catch(() => {});
    };
    window.addEventListener("focus", handleFocus);
    return () => window.removeEventListener("focus", handleFocus);
  }, []);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, [tab, selectedCategory, locationQuery, sort, page]);

  const allPhotos = useMemo(
    () => [...uploadedPhotos, ...photos],
    [uploadedPhotos]
  );

  /* ---- build unified list ---- */
  type GalleryItem =
    | { kind: "video"; id: string; category: Category; location: string; createdAt: string; views: number; likes: number; data: (typeof videos)[number] }
    | { kind: "photo"; id: string; category: Category; location: string; createdAt: string; views: number; likes: number; data: Photo };

  const filtered = useMemo(() => {
    let items: GalleryItem[] = [];

    if (tab !== "Photos") {
      items.push(
        ...videos.map((v) => ({
          kind: "video" as const,
          id: v.id,
          category: v.category,
          location: v.location,
          createdAt: v.createdAt,
          views: v.views,
          likes: v.likes,
          data: v,
        }))
      );
    }

    if (tab !== "Videos") {
      items.push(
        ...allPhotos.map((p) => ({
          kind: "photo" as const,
          id: p.id,
          category: p.category,
          location: p.location,
          createdAt: p.createdAt,
          views: 0,
          likes: 0,
          data: p,
        }))
      );
    }

    if (selectedCategory !== "All") {
      items = items.filter((i) => i.category === selectedCategory);
    }

    if (locationQuery.trim()) {
      const q = locationQuery.toLowerCase();
      items = items.filter((i) => i.location.toLowerCase().includes(q));
    }

    if (sort === "Newest") {
      items.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
    } else if (sort === "Popular") {
      items.sort((a, b) => b.views - a.views);
    } else {
      items.sort((a, b) => b.likes - a.likes);
    }

    return items;
  }, [tab, selectedCategory, locationQuery, sort, allPhotos]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const paged = filtered.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  );

  useEffect(() => {
    setPage(1);
  }, [tab, selectedCategory, locationQuery, sort]);

  const tabs: MediaTab[] = ["All", "Videos", "Photos"];

  return (
    <section className="mx-auto w-full max-w-6xl px-5 pb-20 pt-12 md:px-8">
      <h1 className="mb-8 text-3xl font-semibold uppercase tracking-[0.3em] text-white">
        Gallery
      </h1>

      {/* Segmented toggle */}
      <div className="mb-6 inline-flex rounded-full border border-white/10 bg-slate-900/60 p-1">
        {tabs.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`rounded-full px-5 py-2 text-xs uppercase tracking-[0.2em] transition ${
              tab === t
                ? "bg-white text-slate-950"
                : "text-slate-300 hover:text-white"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <FilterBar
        categories={categories}
        selectedCategory={selectedCategory}
        locationQuery={locationQuery}
        sort={sort}
        onCategoryChange={setSelectedCategory}
        onLocationChange={setLocationQuery}
        onSortChange={setSort}
      />

      <div className="mt-10 grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {loading
          ? Array.from({ length: ITEMS_PER_PAGE }).map((_, index) => (
              <SkeletonCard key={index} />
            ))
          : paged.length === 0
          ? null
          : paged.map((item) => {
              if (item.kind === "video") {
                const creator = creators.find(
                  (c) => c.id === item.data.creatorId
                );
                return (
                  <VideoCard
                    key={item.id}
                    video={item.data}
                    creator={creator}
                  />
                );
              }
              return <PhotoCard key={item.id} photo={item.data} onClick={() => setLightboxPhoto(item.data)} />;
            })}
      </div>

      {!loading && paged.length === 0 && (
        <p className="mt-8 text-center text-slate-400">
          {tab === "Photos"
            ? "No photos found."
            : tab === "Videos"
            ? "No videos found."
            : "No content found."}
        </p>
      )}

      {/* Lightbox */}
      {lightboxPhoto && (
        <Lightbox
          photo={lightboxPhoto}
          onClose={() => setLightboxPhoto(null)}
          onPrev={() => {
            const photoItems = paged.filter((i) => i.kind === "photo");
            const idx = photoItems.findIndex((i) => i.id === lightboxPhoto.id);
            if (idx > 0) setLightboxPhoto(photoItems[idx - 1].data as Photo);
          }}
          onNext={() => {
            const photoItems = paged.filter((i) => i.kind === "photo");
            const idx = photoItems.findIndex((i) => i.id === lightboxPhoto.id);
            if (idx < photoItems.length - 1) setLightboxPhoto(photoItems[idx + 1].data as Photo);
          }}
        />
      )}

      {!loading && filtered.length > 0 && (
        <div className="mt-10">
          <Pagination
            page={page}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        </div>
      )}
    </section>
  );
}

export default function GalleryUI() {
  return (
    <Suspense
      fallback={
        <section className="mx-auto w-full max-w-6xl px-5 pb-20 pt-12 md:px-8">
          <div className="grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 12 }).map((_, index) => (
              <SkeletonCard key={index} />
            ))}
          </div>
        </section>
      }
    >
      <GalleryContent />
    </Suspense>
  );
}
