"use client";

import { useState } from "react";
import Image from "next/image";
import { MapPin, Grid3X3, X } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { ServiceImageSlider } from "./ServiceImageSlider";

const YANDEX_MAPS_URL = "https://yandex.ru/maps/?text=Ревда,+ул.+Азина,+86";

export type TabCategory = {
  label: string;
  images: string[];
};

type ServiceImageTabsProps = {
  categories: TabCategory[];
  alt: string;
  footerText?: string;
};

export function ServiceImageTabs({ categories, alt, footerText }: ServiceImageTabsProps) {
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  if (categories.length === 0) return null;
  if (categories.length === 1) {
    const cat = categories[0];
    return (
      <div className="relative">
        {cat.images.length > 1 && (
          <button
            type="button"
            onClick={() => setGalleryOpen(true)}
            className="absolute bottom-12 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-black/50 px-4 py-2 text-xs font-medium text-white backdrop-blur-md transition hover:bg-black/70"
            aria-label="Смотреть все фото"
          >
            <Grid3X3 className="h-4 w-4" />
            Смотреть все
          </button>
        )}
        <ServiceImageSlider
          images={cat.images}
          alt={`${alt} — ${cat.label}`}
        />
        {footerText && (
          <div className="mt-3 px-4 pb-4 text-center">
            <p className="text-sm text-muted-foreground">
              С полным ассортиментом товаров вы можете ознакомиться по адресу{" "}
              <a
                href={YANDEX_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-ritual-dark transition-colors hover:text-ritual-accent"
              >
                <MapPin className="h-4 w-4" />
                г. Ревда, ул. Азина, 86
              </a>
            </p>
          </div>
        )}
        {cat.images.length > 1 && (
          <Dialog open={galleryOpen} onOpenChange={(open) => { setGalleryOpen(open); if (!open) setLightboxImage(null); }}>
            <DialogContent className="max-h-[90vh] max-w-4xl overflow-hidden border-0 bg-ritual-cream p-0">
              <div className="max-h-[90vh] overflow-y-auto p-4 md:p-6">
                <h3 className="mb-4 font-serif text-xl font-semibold text-ritual-dark">
                  {cat.label} — галерея
                </h3>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                  {cat.images.map((src, i) => (
                    <button
                      key={src}
                      type="button"
                      onClick={() => setLightboxImage(src)}
                      className="group relative aspect-square overflow-hidden rounded-xl focus:outline-none focus:ring-2 focus:ring-ritual-gold"
                    >
                      <Image
                        src={src}
                        alt={`${cat.label} — фото ${i + 1}`}
                        fill
                        sizes="(max-width: 640px) 50vw, 25vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </button>
                  ))}
                </div>
                {lightboxImage && (
                  <div
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
                    onClick={() => setLightboxImage(null)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => e.key === "Escape" && setLightboxImage(null)}
                  >
                    <button
                      type="button"
                      onClick={() => setLightboxImage(null)}
                      className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white transition hover:bg-white/30"
                      aria-label="Закрыть"
                    >
                      <X className="h-5 w-5" />
                    </button>
                    <div className="relative h-[90vh] w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
                      <Image
                        src={lightboxImage}
                        alt="Увеличенное фото"
                        fill
                        className="object-contain"
                        sizes="90vw"
                      />
                    </div>
                  </div>
                )}
              </div>
            </DialogContent>
          </Dialog>
        )}
      </div>
    );
  }

  return (
    <Tabs defaultValue={categories[0].label} className="w-full">
      <div className="relative">
        <button
          type="button"
          onClick={() => setGalleryOpen(true)}
          className="absolute bottom-12 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-black/50 px-4 py-2 text-xs font-medium text-white backdrop-blur-md transition hover:bg-black/70"
          aria-label="Смотреть все фото"
        >
          <Grid3X3 className="h-4 w-4" />
          Смотреть все
        </button>
        <div className="overflow-hidden rounded-b-2xl">
          {categories.map((cat) => (
            <TabsContent
              key={cat.label}
              value={cat.label}
              className="mt-0 focus-visible:outline-none focus-visible:ring-0"
            >
              <ServiceImageSlider
                images={cat.images}
                alt={`${alt} — ${cat.label}`}
              />
              {footerText && (
                <div className="mt-3 px-4 pb-4 text-center">
                  <p className="text-sm text-muted-foreground">
                    С полным ассортиментом товаров вы можете ознакомиться по адресу{" "}
                    <a
                      href={YANDEX_MAPS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-medium text-ritual-dark transition-colors hover:text-ritual-accent"
                    >
                      <MapPin className="h-4 w-4" />
                      г. Ревда, ул. Азина, 86
                    </a>
                  </p>
                </div>
              )}
            </TabsContent>
          ))}
        </div>
        <TabsList className="absolute left-2 right-2 top-2 z-10 flex w-[calc(100%-1rem)] justify-start gap-1 rounded-full bg-black/25 p-1.5 shadow-lg backdrop-blur-md">
          {categories.map((cat) => (
            <TabsTrigger
              key={cat.label}
              value={cat.label}
              className="rounded-full px-4 py-2 text-sm font-medium text-white/90 transition-all duration-300 hover:text-white data-[state=active]:bg-ritual-gold data-[state=active]:text-ritual-dark data-[state=active]:shadow-md"
            >
              {cat.label}
              <span className="ml-1.5 opacity-80">· {cat.images.length}</span>
            </TabsTrigger>
          ))}
        </TabsList>
      </div>

      <Dialog open={galleryOpen} onOpenChange={(open) => { setGalleryOpen(open); if (!open) setLightboxImage(null); }}>
        <DialogContent className="max-h-[90vh] max-w-4xl overflow-hidden border-0 bg-ritual-cream p-0">
          <div className="max-h-[90vh] overflow-y-auto p-4 md:p-6">
            <h3 className="mb-4 font-serif text-xl font-semibold text-ritual-dark">
              Ритуальные товары — галерея
            </h3>
            <Tabs defaultValue={categories[0].label} className="w-full">
              <TabsList className="mb-4 w-full justify-start rounded-full bg-ritual-dark/5 p-1">
                {categories.map((cat) => (
                  <TabsTrigger
                    key={cat.label}
                    value={cat.label}
                    className="rounded-full px-4 py-2 text-sm data-[state=active]:bg-ritual-dark data-[state=active]:text-ritual-gold"
                  >
                    {cat.label} ({cat.images.length})
                  </TabsTrigger>
                ))}
              </TabsList>
              {categories.map((cat) => (
                <TabsContent key={cat.label} value={cat.label} className="mt-0">
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                    {cat.images.map((src, i) => (
                      <button
                        key={src}
                        type="button"
                        onClick={() => setLightboxImage(src)}
                        className="group relative aspect-square overflow-hidden rounded-xl focus:outline-none focus:ring-2 focus:ring-ritual-gold"
                      >
                        <Image
                          src={src}
                          alt={`${cat.label} — фото ${i + 1}`}
                          fill
                          sizes="(max-width: 640px) 50vw, 25vw"
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </button>
                    ))}
                  </div>
                </TabsContent>
              ))}
            </Tabs>
            {lightboxImage && (
              <div
                className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
                onClick={() => setLightboxImage(null)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === "Escape" && setLightboxImage(null)}
              >
                <button
                  type="button"
                  onClick={() => setLightboxImage(null)}
                  className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white transition hover:bg-white/30"
                  aria-label="Закрыть"
                >
                  <X className="h-5 w-5" />
                </button>
                <div className="relative h-[90vh] w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
                  <Image
                    src={lightboxImage}
                    alt="Увеличенное фото"
                    fill
                    className="object-contain"
                    sizes="90vw"
                  />
                </div>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </Tabs>
  );
}
