import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Shield, Users, Clock, ArrowRight } from "lucide-react";
import {
  SITE_NAME,
  absolutePageUrl,
  SITE_OG_IMAGE,
} from "@/lib/site";

const pageTitle = "О компании";
const pageDescription =
  "Ритуальный сервис в Ревде: опытная команда, уважение к традициям, сопровождение на каждом этапе. Ул. Азина 86. Работаем круглосуточно.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: absolutePageUrl("/about") },
  openGraph: {
    url: absolutePageUrl("/about"),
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

export default function AboutPage() {
  return (
    <div className="bg-ritual-cream/50">
      {/* Page header with background */}
      <div className="gradient-dark relative overflow-hidden py-16 md:py-24">
        <div className="absolute inset-0 opacity-20">
          <Image
            src="https://resizer.mail.ru/p/bd910e91-19e0-5958-9dfe-619aeb5782dd/AQAGclg_wEXRf5c1yle64cXGOYW_MxFDuzfUoecD0-vNfXehO7-tryB-yMhWF89FsaY6sqTby_TDIJJVrO5K6CLApss.png"
            alt="Прощание, Ревда"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 1920px"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-ritual-dark/90 to-ritual-dark" />
        <div className="container relative mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="font-serif text-4xl font-semibold text-white md:text-5xl">
              О нашей компании
            </h1>
            <p className="mt-4 text-lg text-gray-400">
              Мы работаем в сфере ритуальных услуг много лет и понимаем, как важно в трудный момент
              получить чуткую и профессиональную поддержку.
            </p>
            <span className="divider-gold mt-6" />
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-14 md:py-20">
        {/* Values grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Heart, title: "Наша миссия", desc: "Помогать семьям проводить близких в последний путь с достоинством и спокойствием, беря на себя все организационные вопросы." },
            { icon: Shield, title: "Честность", desc: "Прозрачные цены, без скрытых платежей. Озвучиваем полную стоимость до выдачи квитанции." },
            { icon: Users, title: "Опыт", desc: "20+ лет работы в сфере ритуальных услуг. Более 10 000 семей доверили нам организацию прощания." },
            { icon: Clock, title: "Доступность", desc: "Круглосуточная работа, индивидуальный подход и уважительное отношение к каждому обращению." },
          ].map(({ icon: Icon, title, desc }) => (
            <Card key={title} className="card-hover rounded-2xl border-0 bg-white shadow-ritual-card">
              <CardHeader>
                <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-ritual-dark">
                  <Icon className="h-6 w-6 text-ritual-gold" />
                </div>
                <CardTitle className="font-serif text-xl text-ritual-dark">{title}</CardTitle>
              </CardHeader>
              <CardContent className="-mt-2 text-muted-foreground leading-relaxed">
                {desc}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Story section */}
        <div className="mt-16 rounded-3xl border border-ritual-dark/5 bg-white p-8 shadow-ritual md:p-12">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ritual-gold">
                Наша история
              </p>
              <h2 className="mt-3 font-serif text-2xl font-semibold text-ritual-dark md:text-3xl">
                Почему нам доверяют
              </h2>
              <span className="divider-gold mt-4 mx-0" />
              <p className="mt-6 text-base leading-relaxed text-muted-foreground md:text-lg">
                За годы работы мы помогли тысячам семей в Ревде и Свердловской области. Наш подход основан
                на трёх простых принципах: честность, тактичность и ответственность от первого звонка до
                завершения всех процедур.
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
                Мы не навязываем решения, а помогаем выбрать оптимальный вариант, учитывая ваши пожелания
                и возможности. Каждый случай для нас — это прежде всего человеческая история.
              </p>
              <div className="mt-8">
                <Button asChild className="rounded-xl bg-ritual-accent px-6 py-5 font-medium text-white hover:bg-ritual-accent-light">
                  <Link href="/#contact-form">
                    Связаться с нами
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
            <div className="relative hidden h-80 overflow-hidden rounded-2xl lg:block">
              <Image
                src="https://resizer.mail.ru/p/bd910e91-19e0-5958-9dfe-619aeb5782dd/AQAGclg_wEXRf5c1yle64cXGOYW_MxFDuzfUoecD0-vNfXehO7-tryB-yMhWF89FsaY6sqTby_TDIJJVrO5K6CLApss.png"
                alt="Прощание, Ревда"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 500px, 0px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ritual-dark/20 via-transparent to-transparent" />
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { num: "20+", label: "лет опыта" },
            { num: "10 000+", label: "семей" },
            { num: "300+", label: "отзывов" },
            { num: "24/7", label: "на связи" },
          ].map((stat) => (
            <div key={stat.label} className="rounded-2xl border border-ritual-gold/20 bg-ritual-dark p-8 text-center">
              <p className="font-serif text-3xl font-bold text-ritual-gold md:text-4xl">{stat.num}</p>
              <p className="mt-2 text-sm font-medium uppercase tracking-wider text-gray-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
