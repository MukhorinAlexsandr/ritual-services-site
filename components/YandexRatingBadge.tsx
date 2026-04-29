import Link from "next/link";
import { Star } from "lucide-react";

interface YandexRatingBadgeProps {
  rating?: string | number;
  reviewCount?: number;
  link?: string;
  className?: string;
  /** Светлый вариант для светлого фона (отзывы на главной) */
  variant?: "dark" | "light";
}

export function YandexRatingBadge({
  rating = "5.0",
  reviewCount,
  link = "#",
  className = "",
  variant = "dark",
}: YandexRatingBadgeProps) {
  const displayRating = typeof rating === "number" ? rating.toFixed(1) : String(rating);

  const isLight = variant === "light";
  const content = (
    <span
      className={`inline-flex items-center gap-2.5 rounded-full border px-5 py-2.5 text-sm font-medium transition ${
        isLight
          ? "border-ritual-gold/40 bg-white text-ritual-dark shadow-ritual-card hover:border-ritual-gold/60 hover:shadow-ritual"
          : "border-ritual-gold/30 bg-white/5 text-white backdrop-blur-sm hover:bg-white/10"
      }`}
    >
      <Star className="h-5 w-5 fill-ritual-gold text-ritual-gold" aria-hidden />
      <span className="font-serif text-base font-semibold">{displayRating}</span>
      <span className={isLight ? "text-ritual-dark/80" : "text-white/80"}>рейтинг в Яндексе</span>
      {reviewCount != null && (
        <span className={isLight ? "text-muted-foreground" : "text-white/60"}>
          ({reviewCount} отзывов)
        </span>
      )}
    </span>
  );

  if (link && link !== "#") {
    return (
      <Link
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-block ${className}`}
        aria-label={`Рейтинг ${displayRating} в Яндексе, открыть отзывы`}
      >
        {content}
      </Link>
    );
  }

  return <span className={className}>{content}</span>;
}
