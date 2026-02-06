"use client";

import { useState, useCallback, useRef, type FormEvent } from "react";
import { categories } from "@/lib/mock-data";
import type { Category } from "@/lib/types";
import TagChips from "@/components/TagChips";
import Toast from "@/components/Toast";

const MAX_FILE_SIZE = 20 * 1024 * 1024; // 20 MB (R2 allows much more than localStorage)

type FormState = {
  title: string;
  description: string;
  location: string;
  category: Category | "";
  droneModel: string;
  tagsInput: string;
  tags: string[];
};

const initial: FormState = {
  title: "",
  description: "",
  location: "",
  category: "",
  droneModel: "",
  tagsInput: "",
  tags: [],
};

type FieldErrors = Partial<Record<keyof FormState | "photos", string>>;

type PhotoPreview = {
  file: File;
  dataUrl: string;
};

export default function UploadUI() {
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [toast, setToast] = useState(false);
  const [photoPreviews, setPhotoPreviews] = useState<PhotoPreview[]>([]);
  const [sizeWarnings, setSizeWarnings] = useState<string[]>([]);
  const [uploadError, setUploadError] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const validate = () => {
    const e: FieldErrors = {};
    if (!form.title.trim()) e.title = "Title is required.";
    if (!form.description.trim()) e.description = "Description is required.";
    if (!form.category) e.category = "Choose a category.";
    if (photoPreviews.length === 0) e.photos = "Select at least 1 photo.";
    return e;
  };

  const handleTagsKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter" || event.key === ",") {
      event.preventDefault();
      const raw = form.tagsInput.replace(/,/g, "").trim();
      if (raw && !form.tags.includes(raw)) {
        setForm((prev) => ({
          ...prev,
          tags: [...prev.tags, raw],
          tagsInput: "",
        }));
      }
    }
  };

  const removeTag = useCallback((tag: string) => {
    setForm((prev) => ({
      ...prev,
      tags: prev.tags.filter((t) => t !== tag),
    }));
  }, []);

  const handleFilesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const warnings: string[] = [];
    const promises = Array.from(files).map((file) => {
      if (file.size > MAX_FILE_SIZE) {
        warnings.push(`${file.name} exceeds 20 MB (${(file.size / 1024 / 1024).toFixed(1)} MB)`);
      }
      return new Promise<PhotoPreview>((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          resolve({ file, dataUrl: reader.result as string });
        };
        reader.readAsDataURL(file);
      });
    });

    setSizeWarnings(warnings);

    Promise.all(promises).then((results) => {
      setPhotoPreviews((prev) => [...prev, ...results]);
    });
  };

  const removePreview = (index: number) => {
    setPhotoPreviews((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const fieldErrors = validate();
    setErrors(fieldErrors);
    if (Object.keys(fieldErrors).length > 0) return;

    setUploading(true);
    setProgress(0);
    setUploadError("");

    const total = photoPreviews.length;
    let uploaded = 0;

    try {
      for (const preview of photoPreviews) {
        const formData = new FormData();
        formData.append("file", preview.file);
        formData.append("title", form.title + (total > 1 ? ` (${uploaded + 1})` : ""));
        formData.append("category", form.category);
        formData.append("location", form.location || "Unknown");
        formData.append("tags", form.tags.join(","));

        const res = await fetch("/api/photos", {
          method: "POST",
          body: formData,
        });

        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          throw new Error(data.error || `Upload failed (${res.status})`);
        }

        uploaded++;
        setProgress(Math.round((uploaded / total) * 100));
      }

      setUploading(false);
      setProgress(0);
      setForm(initial);
      setPhotoPreviews([]);
      setSizeWarnings([]);
      if (fileInputRef.current) fileInputRef.current.value = "";
      setToast(true);
      setTimeout(() => setToast(false), 4000);
    } catch (err) {
      setUploading(false);
      setUploadError(err instanceof Error ? err.message : "Upload failed. Please try again.");
    }
  };

  return (
    <section className="mx-auto w-full max-w-2xl px-5 pb-20 pt-12 md:px-8">
      <h1 className="mb-8 text-3xl font-semibold uppercase tracking-[0.3em] text-white">
        Upload
      </h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        {/* Title */}
        <label className="flex flex-col gap-2 text-xs uppercase tracking-[0.2em] text-slate-400">
          Title *
          <input
            value={form.title}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, title: e.target.value }))
            }
            className="rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-white/40"
          />
          {errors.title && (
            <span className="text-xs text-rose-400">{errors.title}</span>
          )}
        </label>

        {/* Description */}
        <label className="flex flex-col gap-2 text-xs uppercase tracking-[0.2em] text-slate-400">
          Description *
          <textarea
            rows={4}
            value={form.description}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, description: e.target.value }))
            }
            className="rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-white/40"
          />
          {errors.description && (
            <span className="text-xs text-rose-400">{errors.description}</span>
          )}
        </label>

        {/* Location */}
        <label className="flex flex-col gap-2 text-xs uppercase tracking-[0.2em] text-slate-400">
          Location
          <input
            value={form.location}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, location: e.target.value }))
            }
            className="rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-white/40"
          />
        </label>

        {/* Category */}
        <label className="flex flex-col gap-2 text-xs uppercase tracking-[0.2em] text-slate-400">
          Category *
          <select
            value={form.category}
            onChange={(e) =>
              setForm((prev) => ({
                ...prev,
                category: e.target.value as Category | "",
              }))
            }
            className="rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-white/40"
          >
            <option value="">Select category</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          {errors.category && (
            <span className="text-xs text-rose-400">{errors.category}</span>
          )}
        </label>

        {/* Drone Model */}
        <label className="flex flex-col gap-2 text-xs uppercase tracking-[0.2em] text-slate-400">
          Drone Model
          <input
            value={form.droneModel}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, droneModel: e.target.value }))
            }
            className="rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-white/40"
          />
        </label>

        {/* Tags */}
        <label className="flex flex-col gap-2 text-xs uppercase tracking-[0.2em] text-slate-400">
          Tags (press Enter / comma to add)
          <input
            value={form.tagsInput}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, tagsInput: e.target.value }))
            }
            onKeyDown={handleTagsKeyDown}
            className="rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-white/40"
          />
        </label>
        <TagChips tags={form.tags} onRemove={removeTag} />

        {/* Photo files */}
        <label className="flex flex-col gap-2 text-xs uppercase tracking-[0.2em] text-slate-400">
          Photos * (select multiple)
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={handleFilesChange}
            className="text-sm text-white file:mr-4 file:rounded-full file:border-0 file:bg-white/10 file:px-4 file:py-2 file:text-xs file:uppercase file:tracking-[0.2em] file:text-white"
          />
          {errors.photos && (
            <span className="text-xs text-rose-400">{errors.photos}</span>
          )}
        </label>

        {/* Upload error */}
        {uploadError && (
          <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-rose-300">Upload Error</p>
            <p className="mt-1 text-xs text-rose-200">{uploadError}</p>
          </div>
        )}

        {/* Size warnings */}
        {sizeWarnings.length > 0 && (
          <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3">
            <p className="mb-1 text-xs font-semibold uppercase tracking-[0.15em] text-amber-300">
              Size Warning
            </p>
            {sizeWarnings.map((w) => (
              <p key={w} className="text-xs text-amber-200">{w}</p>
            ))}
          </div>
        )}

        {/* Photo previews */}
        {photoPreviews.length > 0 && (
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
            {photoPreviews.map((preview, index) => (
              <div key={index} className="group relative aspect-square overflow-hidden rounded-xl border border-white/10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={preview.dataUrl}
                  alt={`Preview ${index + 1}`}
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => removePreview(index)}
                  aria-label={`Remove photo ${index + 1}`}
                  className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-black/70 text-xs text-white opacity-0 transition group-hover:opacity-100"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Progress bar */}
        {uploading && (
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full rounded-full bg-white transition-all duration-200"
              style={{ width: `${progress}%` }}
            />
          </div>
        )}

        <button
          type="submit"
          disabled={uploading}
          className="rounded-full bg-white px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-slate-950 transition hover:bg-slate-200 disabled:opacity-40"
        >
          {uploading
            ? `Uploading ${progress}%`
            : `Upload${photoPreviews.length > 0 ? ` (${photoPreviews.length} photo${photoPreviews.length > 1 ? "s" : ""})` : ""}`}
        </button>
      </form>

      <Toast
        message="Photos uploaded to cloud! Visible on all devices."
        isVisible={toast}
        onClose={() => setToast(false)}
      />
    </section>
  );
}
