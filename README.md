# SkyLab — Cinematic Drone Stories from Above

A production-quality starter website for the **SkyLab** drone brand built with Next.js 14+, TypeScript, and Tailwind CSS.

## Stack

- **Next.js 16** — App Router, server components, file-based routing
- **TypeScript** — strict mode
- **Tailwind CSS v4** — mobile-first, dark/light mode via `next-themes`
- **In-memory mock data** — 20 videos, 6 creators, 6 categories

## Pages

| Route               | Description               |
| -------------------- | ------------------------- |
| `/`                  | Home — hero, featured, categories |
| `/gallery`           | Filterable / sortable video grid with pagination |
| `/video/[id]`        | Video player + metadata + related |
| `/creators`          | Creator card grid with search |
| `/creators/[id]`     | Creator profile + their video grid |
| `/upload`            | Upload form with mock progress bar |
| `/about`             | Mission, features, contact |
| 404                  | Custom not-found page |

## How to Run

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:3000
```

## Project Structure

```
app/
  layout.tsx          — root layout (Navbar, Footer, theme provider)
  page.tsx            — home
  gallery/page.tsx    — gallery
  video/[id]/page.tsx — video detail
  creators/page.tsx   — creators list
  creators/[id]/page.tsx — creator profile
  upload/page.tsx     — upload form
  about/page.tsx      — about
  not-found.tsx       — 404
components/
  Navbar.tsx, Footer.tsx, VideoCard.tsx, CreatorCard.tsx,
  FilterBar.tsx, Pagination.tsx, SkeletonCard.tsx, TagChips.tsx,
  Toast.tsx, ThemeProvider.tsx, FloatingUploadButton.tsx
lib/
  types.ts            — Video & Creator types
  mock-data.ts        — 20 videos + 6 creators
  utils.ts            — formatDuration, formatDate, classNames, etc.
```

## Next Improvements

- Connect to a real backend / database (Supabase, PlanetScale)
- Add authentication (NextAuth or Clerk)
- Real video upload via S3 / Cloudflare R2
- Server-side search with full-text index
- Infinite scroll instead of pagination
- Image optimization with Next.js `<Image>` component & blur placeholders
- Add unit tests (Vitest / Testing Library)
- CI/CD pipeline (GitHub Actions)
- Analytics (PostHog / Plausible)

## Deploying to Cloudflare Pages

The site is configured for **static export** (`output: "export"` in `next.config.ts`), which makes it fully compatible with Cloudflare Pages — no adapter or serverless functions needed.

### Build locally

```bash
npm run pages:build
```

This generates a fully static site in the `out/` directory.

### Deploy via Cloudflare Dashboard

1. Push the project to a GitHub or GitLab repository.
2. Go to [Cloudflare Pages](https://pages.cloudflare.com) → **Create a project** → connect your repo.
3. Configure build settings:

| Setting            | Value              |
| ------------------ | ------------------ |
| Framework preset   | Next.js (Static HTML Export) |
| Build command      | `npm run pages:build` |
| Build output dir   | `out`              |
| Node.js version    | 18 or 20           |

4. Click **Save and Deploy**.

### Deploy via Wrangler CLI

```bash
npx wrangler pages deploy out --project-name=skylab
```

### Notes

- All images use `unoptimized: true` so `next/image` works without a server.
- Dynamic routes (`/video/[id]`, `/creators/[id]`) are pre-rendered at build time via `generateStaticParams`.
- User-uploaded photos stored in `localStorage` work fine — no server dependency.
- The site is fully responsive and works on mobile browsers.
