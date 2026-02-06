import type { Metadata } from "next";
import CreatorsUI from "./ui";

export const metadata: Metadata = {
  title: "Creators — SkyLab",
  description:
    "Discover talented drone filmmakers from around the world on SkyLab.",
};

export default function CreatorsPage() {
  return <CreatorsUI />;
}
