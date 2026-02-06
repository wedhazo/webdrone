import Link from "next/link";

export default function FloatingUploadButton() {
  return (
    <Link
      href="/upload"
      aria-label="Upload footage"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-white text-lg font-bold text-slate-950 shadow-lg transition hover:scale-110 md:hidden"
    >
      ↑
    </Link>
  );
}
