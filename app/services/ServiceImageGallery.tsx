"use client";

import { useState } from "react";
import { X } from "lucide-react";
import {
  Dialog,
  DialogContent,
} from "@/components/ui/dialog";

type ServiceImageGalleryProps = {
  images: string[];
  alt: string;
};

export function ServiceImageGallery({ images, alt }: ServiceImageGalleryProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  if (images.length === 0) return null;
  if (images.length === 1) {
    return (
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-b-2xl">
        <img
          src={images[0]}
          alt={alt}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-2 gap-2 rounded-b-2xl bg-gray-100 p-2 sm:grid-cols-3">
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setOpenIndex(i)}
            className="group relative aspect-square overflow-hidden rounded-lg focus:outline-none focus:ring-2 focus:ring-ritual-gold focus:ring-offset-2"
          >
            <img
              src={src}
              alt={`${alt} — фото ${i + 1}`}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </button>
        ))}
      </div>

      <Dialog open={openIndex !== null} onOpenChange={(o) => !o && setOpenIndex(null)}>
        <DialogContent
          className="relative max-w-4xl border-0 bg-transparent p-0 shadow-none focus:outline-none"
          showClose={false}
        >
          <button
            type="button"
            onClick={() => setOpenIndex(null)}
            className="absolute -right-2 -top-2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-white transition hover:bg-black/90 focus:outline-none focus:ring-2 focus:ring-ritual-gold"
            aria-label="Закрыть"
          >
            <X className="h-5 w-5" />
          </button>
          {openIndex !== null && (
            <img
              src={images[openIndex]}
              alt={`${alt} — фото ${openIndex + 1}`}
              className="w-full rounded-lg object-contain"
            />
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
