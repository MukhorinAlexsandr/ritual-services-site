import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Phone, MapPin, Mail, Clock, MessageCircle } from "lucide-react";
import {
  PHONES,
  MESSENGER_MAX_URL,
  TELEGRAM_URL,
  CONTACT_EMAIL,
  SITE_NAME,
  absolutePageUrl,
  SITE_OG_IMAGE,
} from "@/lib/site";

const pageTitle = "Контакты";
const pageDescription =
  "Ритуальный сервис Ревда: адрес ул. Азина 86, телефон, email. Круглосуточные выезды и консультации. Свяжитесь с нами в любое время.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: absolutePageUrl("/contacts") },
  openGraph: {
    url: absolutePageUrl("/contacts"),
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

export default function ContactsPage() {
  return (
    <div className="bg-ritual-cream/50">
      {/* Page header */}
      <div className="gradient-dark py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="font-serif text-4xl font-semibold text-white md:text-5xl">
              Контакты
            </h1>
            <p className="mt-4 text-lg text-gray-400">
              Свяжитесь с нами в любое время. Мы работаем круглосуточно.
            </p>
            <span className="divider-gold mt-6" />
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-14 md:py-20">
        <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
          {/* Contact cards */}
          <div className="space-y-6">
            {/* Phone card — компактно и элегантно */}
            <Card className="overflow-hidden rounded-2xl border-0 bg-ritual-dark shadow-ritual">
              <CardContent className="p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ritual-gold">
                  Телефон
                </p>
                <div className="mt-3 flex flex-wrap items-baseline gap-x-6 gap-y-2">
                  {PHONES.map((p) => (
                    <a
                      key={p.raw}
                      href={`tel:${p.raw}`}
                      className="group flex items-center gap-2 font-serif text-xl font-semibold text-white transition hover:text-ritual-gold md:text-2xl"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-ritual-accent/20 text-ritual-gold transition group-hover:bg-ritual-accent/30">
                        <Phone className="h-4 w-4" />
                      </span>
                      {p.display}
                    </a>
                  ))}
                </div>
                <p className="mt-3 flex items-center gap-1.5 text-sm text-gray-400">
                  <Clock className="h-4 w-4 shrink-0 text-ritual-gold/60" />
                  Круглосуточные выезды и консультации
                </p>
              </CardContent>
            </Card>

            <div className="grid gap-6 sm:grid-cols-2">
              <Card className="rounded-2xl border-0 bg-white shadow-ritual-card">
                <CardHeader>
                  <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-xl bg-ritual-cream">
                    <Mail className="h-5 w-5 text-ritual-accent" />
                  </div>
                  <CardTitle className="font-serif text-lg text-ritual-dark">Email</CardTitle>
                </CardHeader>
                <CardContent className="-mt-2">
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="text-base font-medium text-ritual-accent hover:underline"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </CardContent>
              </Card>

              <Card className="rounded-2xl border-0 bg-white shadow-ritual-card">
                <CardHeader>
                  <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-xl bg-ritual-cream">
                    <MapPin className="h-5 w-5 text-ritual-accent" />
                  </div>
                  <CardTitle className="font-serif text-lg text-ritual-dark">Адрес офиса</CardTitle>
                </CardHeader>
                <CardContent className="-mt-2">
                  <p className="font-medium text-ritual-dark">г. Ревда, ул. Азина, 86</p>
                  <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
                    <Clock className="h-3.5 w-3.5" />
                    с 9:00 до 15:00
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Messengers */}
            <Card className="rounded-2xl border-0 bg-white shadow-ritual-card">
              <CardHeader>
                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-xl bg-ritual-cream">
                  <MessageCircle className="h-5 w-5 text-ritual-accent" />
                </div>
                <CardTitle className="font-serif text-lg text-ritual-dark">Мессенджеры</CardTitle>
              </CardHeader>
              <CardContent className="-mt-2 flex flex-wrap gap-3">
                <a
                  href={MESSENGER_MAX_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl border-2 border-ritual-dark/10 px-5 py-3 font-medium text-ritual-dark transition hover:border-ritual-accent/30 hover:text-ritual-accent"
                >
                  Мессенджер Макс
                </a>
                <a
                  href={TELEGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl border-2 border-ritual-dark/10 px-5 py-3 font-medium text-ritual-dark transition hover:border-ritual-accent/30 hover:text-ritual-accent"
                >
                  Telegram
                </a>
              </CardContent>
            </Card>
          </div>

          {/* Office photo */}
          <div className="relative hidden h-full min-h-[400px] overflow-hidden rounded-2xl shadow-ritual lg:block">
            <Image
              src="/images/revda-comtech.jpg"
              alt="Офис — ул. Азина, 86, Ревда"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 380px, 0px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ritual-dark/40 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <p className="text-sm font-medium text-white/90">
                ул. Азина, 86, Ревда
              </p>
            </div>
          </div>
        </div>

        {/* Map */}
        <section className="mt-16">
          <h2 className="font-serif text-2xl font-semibold text-ritual-dark md:text-3xl">Мы на карте</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            г. Ревда, ул. Азина, 86
          </p>
          <div className="mt-6 overflow-hidden rounded-2xl border border-ritual-dark/5 shadow-ritual">
            <iframe
              title="Ритуальный сервис — ул. Азина, 86, Ревда"
              src="https://yandex.ru/map-widget/v1/?ll=59.928%2C56.803&z=17&pt=59.928%2C56.803"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block w-full"
            />
          </div>
        </section>
      </div>
    </div>
  );
}
