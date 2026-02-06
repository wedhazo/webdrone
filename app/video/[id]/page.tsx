import type { Metadata } from "next";
import { videos } from "@/lib/mock-data";
import VideoDetailUI from "./ui";

export const metadata: Metadata = {
  title: "Watch — SkyLab",
  description: "Watch high-quality cinematic drone footage on SkyLab.",
};

export function generateStaticParams() {
  return videos.map((v) => ({ id: v.id }));
}

export default function VideoDetailPage() {
  return <VideoDetailUI />;
}
