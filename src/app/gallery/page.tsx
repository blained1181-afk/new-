import type { Metadata } from "next";
import GalleryViewer from "@/components/GalleryViewer";
import { GALLERY } from "@/data/photos";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Lake light, mountain skies, fly fishing, hiking and the cottages at Giants Cup Wilderness Reserve in the Southern Drakensberg.",
};

export default function GalleryPage() {
  return (
    <>
      <h1 className="sr-only">Gallery</h1>
      <GalleryViewer photos={GALLERY} />
    </>
  );
}
