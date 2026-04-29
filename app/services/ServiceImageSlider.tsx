"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

type ServiceImageSliderProps = {
  images: string[];
  alt: string;
};

// Минимальный blur-placeholder для быстрого отображения
const BLUR_PLACEHOLDER =
  "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/2wBDAQkJCQwLDBgNDRgyIRwhMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjL/wAARCAABAAEDASIAAhEBAxEB";

export function ServiceImageSlider({ images, alt }: ServiceImageSliderProps) {
  const [current, setCurrent] = useState(0);
  // Предзагрузка текущего и соседних — мгновенное переключение
  const getLoadedSet = (c: number) => {
    const indices = new Set<number>([c]);
    if (images.length > 1) {
      indices.add((c - 1 + images.length) % images.length);
      indices.add((c + 1) % images.length);
    }
    return indices;
  };
  const [loaded, setLoaded] = useState<Set<number>>(() => getLoadedSet(0));

  const goPrev = () => setCurrent((i) => (i === 0 ? images.length - 1 : i - 1));
  const goNext = () => setCurrent((i) => (i === images.length - 1 ? 0 : i + 1));

  useEffect(() => {
    setLoaded((prev) => new Set([...Array.from(prev), ...Array.from(getLoadedSet(current))]));
  }, [current]);

  if (images.length === 0) return null;
  if (images.length === 1) {
    return (
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-b-2xl bg-gray-100">
        <Image
          src={images[0]}
          alt={alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-contain transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          placeholder="blur"
          blurDataURL={BLUR_PLACEHOLDER}
          quality={75}
        />
      </div>
    );
  }

  return (
    <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-b-2xl bg-gray-100">
      {images.map((src, i) =>
        loaded.has(i) ? (
          <Image
            key={src}
            src={src}
            alt={`${alt} — фото ${i + 1}`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className={`object-contain transition-all duration-500 ease-out group-hover:scale-[1.02] ${
              i === current ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
            placeholder="blur"
            blurDataURL={BLUR_PLACEHOLDER}
            quality={75}
          />
        ) : null
      )}
      {/* Кнопки навигации */}
      <button
        type="button"
        onClick={goPrev}
        className="absolute left-2 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow-md transition hover:bg-white/100 focus:outline-none focus:ring-2 focus:ring-ritual-gold"
        aria-label="Предыдущее фото"
      >
        <ChevronLeft className="h-5 w-5 text-ritual-dark" />
      </button>
      <button
        type="button"
        onClick={goNext}
        className="absolute right-2 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow-md transition hover:bg-white/100 focus:outline-none focus:ring-2 focus:ring-ritual-gold"
        aria-label="Следующее фото"
      >
        <ChevronRight className="h-5 w-5 text-ritual-dark" />
      </button>
      {/* Точки */}
      <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2">
        {images.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setCurrent(i)}
            className={`h-2 rounded-full transition-all duration-300 ease-out ${
              i === current ? "w-6 bg-ritual-gold" : "w-2 bg-white/70 hover:bg-white"
            }`}
            aria-label={`Фото ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
