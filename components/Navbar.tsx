"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useTheme } from "next-themes";
import { classNames } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/gallery", label: "Gallery" },
  { href: "/creators", label: "Creators" },
  { href: "/upload", label: "Upload" },
  { href: "/about", label: "About" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-4 md:px-8">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-lg font-semibold uppercase tracking-[0.3em] text-white">
            SkyLab
          </span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm text-slate-200 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={classNames(
                "transition hover:text-white",
                pathname === link.href ? "text-white" : "text-slate-300"
              )}
            >
              {link.label}
            </Link>
          ))}
          <button
            type="button"
            aria-label="Toggle theme"
            onClick={() =>
              setTheme(resolvedTheme === "dark" ? "light" : "dark")
            }
            className="rounded-full border border-white/20 px-3 py-1 text-xs uppercase tracking-[0.2em] text-white transition hover:border-white/40"
          >
            {resolvedTheme === "dark" ? "Light" : "Dark"}
          </button>
        </nav>

        <div className="flex items-center gap-3 md:hidden">
          <button
            type="button"
            aria-label="Toggle theme"
            onClick={() =>
              setTheme(resolvedTheme === "dark" ? "light" : "dark")
            }
            className="rounded-full border border-white/20 px-3 py-1 text-xs uppercase tracking-[0.2em] text-white"
          >
            {resolvedTheme === "dark" ? "Light" : "Dark"}
          </button>
          <button
            type="button"
            aria-label="Toggle navigation"
            onClick={() => setOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white"
          >
            <span className="text-lg">☰</span>
          </button>
        </div>
      </div>

      <div
        className={classNames(
          "overflow-hidden border-t border-white/10 bg-slate-950/95 transition-all md:hidden",
          open ? "max-h-64" : "max-h-0"
        )}
      >
        <div className="flex flex-col gap-3 px-5 py-4 text-sm text-slate-200">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={classNames(
                "transition hover:text-white",
                pathname === link.href ? "text-white" : "text-slate-300"
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
