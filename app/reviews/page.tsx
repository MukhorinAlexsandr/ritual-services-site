import type { Metadata } from "next";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, Quote, ArrowRight } from "lucide-react";
import { ReviewForm } from "@/components/ReviewForm";
// import { YandexRatingBadge } from "@/components/YandexRatingBadge";
import {
  getLatestReviews,
  SITE_NAME,
  absolutePageUrl,
  SITE_OG_IMAGE,
} from "@/lib/site";

const pageTitle = "Отзывы";
const pageDescription =
  "Отзывы семей о ритуальном сервисе в Ревде: организация похорон, траурный зал, поддержка 24/7. Реальные впечатления клиентов.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: absolutePageUrl("/reviews") },
  openGraph: {
    url: absolutePageUrl("/reviews"),
    title: `${pageTitle} | ${SITE_NAME}`,
    description: pageDescription,
    images: [{ url: SITE_OG_IMAGE, alt: SITE_NAME }],
  },
  twitter: {
    title: `${pageTitle} | ${SITE_NAME}`,
    description: pageDescription,
    images: [SITE_OG_IMAGE],
  },
};

export default function ReviewsPage() {
  const reviews = getLatestReviews(999); // все отзывы, отсортированные по дате (свежие первые)
  return (
    <div className="bg-ritual-cream/50">
      {/* Page header */}
      <div className="gradient-dark py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="font-serif text-4xl font-semibold text-white md:text-5xl">
              Отзывы
            </h1>
            <p className="mt-4 text-lg text-gray-400">
              Мы ценим обратную связь от семей, которым мы помогли.
            </p>
            <span className="divider-gold mt-6" />

            {/* Overall rating */}
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-6">
              <div className="inline-flex items-center gap-3 rounded-2xl border border-ritual-gold/30 bg-white/5 px-6 py-4 backdrop-blur-sm">
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-ritual-gold text-ritual-gold" />
                  ))}
                </div>
                <span className="font-serif text-2xl font-bold text-white">5.0</span>
                <span className="text-sm text-gray-400">на основе {reviews.length} отзывов</span>
              </div>
              {/* Яндекс — раскомментировать когда подключите
              {YANDEX_REVIEWS_URL && (
                <YandexRatingBadge rating="5.0" reviewCount={reviews.length} link={YANDEX_REVIEWS_URL} />
              )}
              */}
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-14 md:py-20">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r, i) => (
            <Card key={i} className="card-hover rounded-2xl border-0 bg-white shadow-ritual-card">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <Avatar className="h-12 w-12 rounded-xl border-2 border-ritual-gold/20">
                    <AvatarFallback className="rounded-xl bg-ritual-dark text-base font-serif text-ritual-gold">
                      {r.initial}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-ritual-dark">{r.name}</span>
                      <Badge variant="outline" className="shrink-0 rounded-lg border-ritual-dark/10 text-xs text-muted-foreground">
                        {r.date}
                      </Badge>
                    </div>
                    <div className="mt-1.5 flex gap-0.5">
                      {Array.from({ length: r.stars }).map((_, j) => (
                        <Star key={j} className="h-3.5 w-3.5 fill-ritual-gold text-ritual-gold" />
                      ))}
                    </div>
                  </div>
                </div>
                <div className="mt-4 flex items-start gap-2">
                  <Quote className="mt-0.5 h-4 w-4 shrink-0 text-ritual-gold/40" />
                  <p className="text-sm leading-relaxed text-muted-foreground">{r.text}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Форма отзыва */}
        <section className="mt-16">
          <div className="mx-auto max-w-2xl">
            <ReviewForm />
          </div>
        </section>

        {/* CTA */}
        <div className="mt-16 text-center">
          <div className="mx-auto max-w-xl rounded-3xl border border-ritual-dark/5 bg-white p-8 shadow-ritual md:p-10">
            <h2 className="font-serif text-2xl font-semibold text-ritual-dark">
              Нужна помощь?
            </h2>
            <p className="mt-3 text-muted-foreground">
              Мы всегда готовы помочь и проконсультировать бесплатно.
            </p>
            <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <Button asChild className="rounded-xl bg-ritual-accent px-6 py-5 font-medium text-white hover:bg-ritual-accent-light">
                <Link href="/#contact-form">
                  Связаться с нами
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              {/* Яндекс — раскомментировать когда подключите
              {YANDEX_REVIEWS_URL && (
                <Button asChild variant="outline" className="rounded-xl border-2 border-ritual-gold/40 px-6 py-5 font-medium text-ritual-dark hover:border-ritual-gold hover:bg-ritual-gold/5">
                  <a href={YANDEX_REVIEWS_URL} target="_blank" rel="noopener noreferrer">
                    Оставить отзыв в Яндексе
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              )}
              */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
