import type { Metadata } from "next";
import GalleryUI from "./ui";

export const metadata: Metadata = {
  title: "Gallery — SkyLab",
  description:
    "Browse cinematic drone footage across multiple categories and locations.",
};

export default function GalleryPage() {
  return <GalleryUI />;
}
