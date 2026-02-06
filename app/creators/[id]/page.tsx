import type { Metadata } from "next";
import { creators } from "@/lib/mock-data";
import CreatorProfileUI from "./ui";

export const metadata: Metadata = {
  title: "Creator Profile — SkyLab",
  description: "View a drone creator's profile and their aerial footage on SkyLab.",
};

export function generateStaticParams() {
  return creators.map((c) => ({ id: c.id }));
}

export default function CreatorProfilePage() {
  return <CreatorProfileUI />;
}
