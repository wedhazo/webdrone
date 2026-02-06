import type { Metadata } from "next";
import UploadUI from "./ui";

export const metadata: Metadata = {
  title: "Upload — SkyLab",
  description: "Submit your aerial drone footage to the SkyLab community.",
};

export default function UploadPage() {
  return <UploadUI />;
}
