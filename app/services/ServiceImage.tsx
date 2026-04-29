"use client";

import { useState } from "react";
import Image from "next/image";

// Blur-placeholder для быстрого отображения
const BLUR_PLACEHOLDER =
  "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/2wBDAQkJCQwLDBgNDRgyIRwhMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjL/wAARCAABAAEDASIAAhEBAxEB";

type ServiceImageProps = {
  src: string;
  alt: string;
  filename: string;
  priority?: boolean;
};

export function ServiceImage({ src, alt, filename, priority = false }: ServiceImageProps) {
  const [error, setError] = useState(false);

  if (error) {
    return (
      <div className="flex aspect-[4/3] w-full items-center justify-center rounded-b-2xl bg-gray-100 p-4 text-center">
        <span className="text-sm text-gray-500">
          Положите файл <strong>{filename}</strong> в папку <strong>public/services/</strong>
        </span>
      </div>
    );
  }

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-b-2xl bg-gray-100">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="object-contain transition-transform duration-300 group-hover:scale-105"
        onError={() => setError(true)}
        priority={priority}
        placeholder="blur"
        blurDataURL={BLUR_PLACEHOLDER}
        quality={75}
      />
    </div>
  );
}
