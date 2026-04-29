import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactFormBlock } from "@/components/ContactFormBlock";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Clock,
  Users,
  Heart,
  ShieldCheck,
  Flower2,
  Flame,
  Truck,
  Car,
  Quote,
  FileCheck,
  MessageCircle,
  Handshake,
  Phone,
  Star,
  ArrowRight,
  AlertTriangle,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
// import { YandexRatingBadge } from "@/components/YandexRatingBadge";
import { PriceDetailsButton } from "@/components/PriceDetailsButton";
import { PhoneCallDropdown } from "@/components/PhoneCallDropdown";
import { AnimateIn } from "@/components/AnimateIn";
import {
  PHONES,
  MESSENGER_MAX_URL,
  getLatestReviews,
  absolutePageUrl,
  SITE_OG_IMAGE,
  SITE_TITLE_DEFAULT,
  SITE_DESCRIPTION_DEFAULT,
} from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: absolutePageUrl("/") },
  openGraph: {
    url: absolutePageUrl("/"),
    title: SITE_TITLE_DEFAULT,
    description: SITE_DESCRIPTION_DEFAULT,
    images: [
      {
        url: SITE_OG_IMAGE,
        alt: "Ритуальный сервис — Ревда, организация похорон",
      },
    ],
  },
  twitter: {
    title: SITE_TITLE_DEFAULT,
    description: SITE_DESCRIPTION_DEFAULT,
    images: [SITE_OG_IMAGE],
  },
};

export default function HomePage() {
  return (
    <>
      {/* ───── Hero ───── */}
      <section className="relative min-h-[90vh] overflow-hidden bg-ritual-dark md:min-h-[85vh]">
        <div className="absolute inset-0">
          <Image
            src="https://resizer.mail.ru/p/bd910e91-19e0-5958-9dfe-619aeb5782dd/AQAGclg_wEXRf5c1yle64cXGOYW_MxFDuzfUoecD0-vNfXehO7-tryB-yMhWF89FsaY6sqTby_TDIJJVrO5K6CLApss.png"
            alt="Прощание, Ревда"
            fill
            className="object-cover opacity-40"
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 1920px"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ritual-dark/95 via-ritual-dark/80 to-ritual-dark" />
          <div className="absolute inset-0 bg-gradient-to-r from-ritual-dark/40 via-transparent to-ritual-dark/40" />
        </div>

        <div className="container relative mx-auto flex min-h-[90vh] flex-col items-center justify-center px-4 py-28 text-center md:min-h-[85vh] md:py-24">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-ritual-gold/30 bg-ritual-gold/10 px-5 py-2 text-sm font-medium text-ritual-gold-light backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
            </span>
            Работаем 24/7 — звоните в любое время
          </div>

          <div className="mb-8 flex flex-wrap items-center justify-center gap-6 text-xs font-medium uppercase tracking-wider text-white/70 md:gap-10 md:text-sm">
            <span>20+ лет опыта</span>
            <span className="h-4 w-px bg-ritual-gold/40" aria-hidden />
            <span>10 000+ семей</span>
            <span className="h-4 w-px bg-ritual-gold/40" aria-hidden />
            <span>300+ отзывов</span>
          </div>

          <h1 className="max-w-4xl font-serif text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Достойное прощание
            <span className="block text-gradient-gold">с близкими</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-gray-300 sm:text-lg md:text-xl">
            Организация похорон в Ревде. Полное сопровождение, уважительное отношение,
            прозрачные цены. Без скрытых переплат.
          </p>

          <div className="mt-5">
            <p className="font-serif text-2xl font-semibold text-white md:text-3xl">
              от <span className="text-gradient-gold">33 030 руб.</span>
            </p>
            <div className="mt-2 flex justify-center">
              <PriceDetailsButton />
            </div>
          </div>

          {/* Плашка с отзывами Яндекса — раскомментировать когда отзывы будут
          <div className="mt-4">
            <YandexRatingBadge rating="5.0" reviewCount={127} link="#" />
          </div>
          */}

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Button
              asChild
              size="lg"
              className="rounded-xl bg-ritual-accent px-8 py-6 text-base font-medium shadow-lg transition-all hover:bg-ritual-accent-light hover:shadow-ritual-glow"
            >
              <a href={MESSENGER_MAX_URL} target="_blank" rel="noopener noreferrer">
                Бесплатная консультация
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="rounded-xl border-2 border-white/20 bg-white/5 px-6 py-6 text-base font-medium text-white backdrop-blur-sm transition-all hover:border-ritual-gold/40 hover:bg-white/10 hover:text-white"
            >
              <Link href="/services">Каталог услуг</Link>
            </Button>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-gray-400">
            <Phone className="h-4 w-4 shrink-0 text-ritual-gold" />
            {PHONES.map((p) => (
              <a key={p.raw} href={`tel:${p.raw}`} className="transition hover:text-white">
                {p.display}
              </a>
            ))}
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-ritual-cream to-transparent" />
      </section>

      {/* ───── Что делать, если умер человек ───── */}
      <AnimateIn>
      <section className="section-padding relative bg-ritual-cream">
        <div className="pointer-events-none absolute inset-0 bg-ritual-dark/[0.02]" aria-hidden />
        <div className="container relative mx-auto px-4">
          <div className="text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-ritual-accent/10">
              <AlertTriangle className="h-7 w-7 text-ritual-accent" />
            </div>
            <h2 className="font-serif text-3xl font-semibold text-ritual-dark md:text-4xl">
              Умер человек — что делать?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground md:text-lg">
              Пошаговые действия в трудный момент. Сохраните эту инструкцию.
            </p>
            <span className="divider-gold mt-6" />
          </div>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {[
              { num: "1", text: "Вызовите скорую помощь или полицию для констатации смерти" },
              { num: "2", text: "Уведомите ближайших родственников и близких" },
              { num: "3", text: "Позвоните нам — проконсультируем бесплатно" },
              { num: "4", text: "Выберите услуги и ритуальные принадлежности" },
              { num: "5", text: "Предоставьте себе время для скорби и памяти" },
            ].map((step) => (
              <div
                key={step.num}
                className="group relative rounded-2xl border border-ritual-dark/5 bg-white p-6 shadow-ritual-card transition-all duration-300 hover:-translate-y-1 hover:shadow-ritual"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-ritual-dark font-serif text-lg font-bold text-ritual-gold">
                  {step.num}
                </div>
                <p className="text-sm font-medium leading-relaxed text-ritual-dark/80">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <PhoneCallDropdown />
            <p className="text-sm text-muted-foreground">
              Мы возьмём все хлопоты на себя
            </p>
          </div>
        </div>
      </section>
      </AnimateIn>

      {/* ───── Кратко о нас ───── */}
      <AnimateIn delay={100}>
      <section className="section-padding gradient-warm-section">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="font-serif text-3xl font-semibold text-ritual-dark md:text-4xl">
              Кратко о нас
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground md:text-lg">
              Мы помогаем семьям в трудный момент с заботой и профессионализмом.
            </p>
            <span className="divider-gold mt-6" />
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Clock, title: "Круглосуточная помощь", desc: "Мы на связи 24/7. Обратитесь в любой момент — поддержка и консультация всегда доступны." },
              { icon: Users, title: "Опытные специалисты", desc: "Работаем с организациями и специалистами с многолетним опытом. Внимание к деталям и соблюдение традиций." },
              { icon: Heart, title: "Достойное прощание", desc: "Организуем церемонию так, чтобы вы могли сосредоточиться на близких и памяти." },
              { icon: ShieldCheck, title: "Прозрачные цены", desc: "Без скрытых платежей. Озвучиваем стоимость заранее и придерживаемся договорённостей." },
            ].map(({ icon: Icon, title, desc }) => (
              <Card key={title} className="card-hover rounded-2xl border-0 bg-white text-center shadow-ritual-card">
                <CardHeader>
                  <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-ritual-cream">
                    <Icon className="h-6 w-6 text-ritual-accent" />
                  </div>
                  <CardTitle className="font-serif text-ritual-dark">{title}</CardTitle>
                  <CardDescription className="leading-relaxed">{desc}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>
      </AnimateIn>

      {/* ───── Наши обязательства ───── */}
      <AnimateIn delay={150}>
      <section className="section-padding bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="font-serif text-3xl font-semibold text-ritual-dark md:text-4xl">
              Наши обязательства перед вами
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground md:text-lg">
              Три принципа.
            </p>
            <span className="divider-gold mt-6" />
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: FileCheck, title: "Честная цена", desc: "Полную сумму озвучиваем до выдачи квитанции. Доплат «по ходу» не будет — состав и стоимость услуг согласовываем с вами заранее." },
              { icon: MessageCircle, title: "Тактичный диалог", desc: "Разговариваем спокойно и по делу. Не навязываем решения, подстраиваемся под ваши пожелания и не торопим с выбором." },
              { icon: Handshake, title: "Ведём до конца", desc: "От первого звонка до завершения церемонии с вами работает специалист. Вы всегда знаете, к кому обращаться." },
            ].map(({ icon: Icon, title, desc }) => (
              <Card key={title} className="card-hover group rounded-2xl border border-ritual-gold/20 bg-white shadow-ritual-card">
                <CardHeader>
                  <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-ritual-dark transition-colors group-hover:bg-ritual-accent">
                    <Icon className="h-6 w-6 text-ritual-gold transition-colors group-hover:text-white" />
                  </div>
                  <CardTitle className="font-serif text-xl text-ritual-dark">{title}</CardTitle>
                  <CardDescription className="text-base leading-relaxed">{desc}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>
      </AnimateIn>

      {/* ───── Блок о руководителе ───── */}
      <AnimateIn delay={100}>
      <section className="section-padding-sm gradient-warm-section">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl overflow-hidden rounded-3xl border border-ritual-dark/5 bg-white shadow-ritual">
            <div className="md:flex md:items-center">
              <div className="flex justify-center bg-ritual-cream p-8 md:shrink-0 md:p-10">
                <Avatar className="h-40 w-40 rounded-2xl border-2 border-ritual-gold/30 md:h-48 md:w-48">
                  <AvatarImage src="/images/leader.jpeg" alt="Никонов Игорь Геннадьевич" />
                  <AvatarFallback className="rounded-2xl bg-ritual-dark text-4xl font-serif text-ritual-gold md:text-5xl">
                    Н
                  </AvatarFallback>
                </Avatar>
              </div>
              <div className="p-8 text-center md:p-10 md:text-left">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ritual-gold">
                  Руководитель сервиса
                </p>
                <h2 className="mt-2 font-serif text-2xl font-semibold text-ritual-dark md:text-3xl">
                  Никонов Игорь Геннадьевич
                </h2>
                <a
                  href="tel:+79122837310"
                  className="mt-3 inline-flex items-center gap-2 font-medium text-ritual-dark transition hover:text-ritual-gold"
                >
                  <Phone className="h-4 w-4 shrink-0 text-ritual-gold" />
                  +7 912 283-73-10
                </a>
                <span className="divider-gold mt-4 md:mx-0" />
                <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
                  Работаю с почтением и уважением к Вашим близким. Опыт работы в ритуальной сфере
                  более 25 лет, из них 22 года был руководителем МУП «ОБЕЛИСК». За это время
                  приобрел огромный опыт, сталкиваясь с множеством различных проблем, которые
                  пришлось преодолевать. Участвовал в форумах, конференциях, выставках, проходил
                  различного вида учебы в сфере ритуальных услуг. На все ваши возникшие вопросы
                  отвечу по телефону.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      </AnimateIn>

      {/* ───── Популярные услуги ───── */}
      <AnimateIn delay={150}>
      <section className="section-padding bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="font-serif text-3xl font-semibold text-ritual-dark md:text-4xl">
              Наши услуги
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground md:text-lg">
              Полный спектр ритуальных услуг под ключ.
            </p>
            <span className="divider-gold mt-6" />
          </div>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {[
              { icon: Flower2, title: "Организация похорон", desc: "Полный комплекс ритуальных услуг: Оформление документов (по необходимости), ритуальные принадлежности, церемония прощания, захоронение." },
              { icon: Flame, title: "Кремация", desc: "Организация прощания перед кремацией, доставка урны и захоронение урны (по необходимости)." },
              { icon: Truck, title: "Транспортировка тела", desc: "Бережная перевозка. Соблюдение норм и условий." },
              { icon: Car, title: "Ритуальный транспорт", desc: "Катафалк и автобусы для проводов и кортежа." },
            ].map(({ icon: Icon, title, desc }) => (
              <Card key={title} className="card-hover group flex h-full flex-col rounded-2xl border-0 bg-ritual-cream/60 shadow-ritual-card">
                <CardHeader className="flex-1">
                  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-ritual-dark transition-colors group-hover:bg-ritual-accent">
                    <Icon className="h-5 w-5 text-ritual-gold transition-colors group-hover:text-white" />
                  </div>
                  <CardTitle className="font-serif text-lg text-ritual-dark">{title}</CardTitle>
                  <CardDescription>{desc}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button
              asChild
              variant="outline"
              className="rounded-xl border-2 border-ritual-dark/15 px-6 py-5 text-base font-medium transition-all hover:border-ritual-accent/30 hover:bg-ritual-accent/5 hover:text-ritual-accent"
            >
              <Link href="/services">
                Все услуги
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
      </AnimateIn>

      {/* ───── Безопасность ───── */}
      <AnimateIn delay={100}>
      <section className="section-padding-sm bg-ritual-cream">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl rounded-3xl border border-ritual-accent/15 bg-white p-8 shadow-ritual md:p-12">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-ritual-accent/10">
                <ShieldCheck className="h-6 w-6 text-ritual-accent" />
              </div>
              <div>
                <h2 className="font-serif text-2xl font-semibold text-ritual-dark md:text-3xl">
                  Будьте бдительны!
                </h2>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground md:text-lg">
                  Не отдавайте документы незнакомцам, которые приходят без приглашения. Не реагируйте на
                  предложения третьих лиц. Вы имеете законное право самостоятельно выбрать похоронный дом.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Button
                    asChild
                    size="sm"
                    className="rounded-lg bg-ritual-accent text-white hover:bg-ritual-accent-light"
                  >
                    <Link href="/information">Подробнее о схемах обмана</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      </AnimateIn>

      {/* ───── Отзывы ───── */}
      <AnimateIn delay={150}>
      <section className="section-padding bg-ritual-cream/30">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="font-serif text-3xl font-semibold text-ritual-dark md:text-4xl">
              Почему выбирают нас
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground md:text-lg">
              Отзывы семей, которым мы помогли в трудный момент.
            </p>
            {/* Яндекс — раскомментировать когда подключите
            {YANDEX_REVIEWS_URL && (
              <div className="mt-6">
                <YandexRatingBadge rating="5.0" reviewCount={7} link={YANDEX_REVIEWS_URL} variant="light" />
              </div>
            )}
            */}
            <span className="divider-gold mt-6" />
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {getLatestReviews(6).map((review) => (
              <Card key={review.name} className="card-hover rounded-2xl border-0 bg-ritual-cream/50 shadow-ritual-card">
                <CardHeader>
                  <div className="mb-3 flex gap-0.5">
                    {Array.from({ length: review.stars }).map((_, j) => (
                      <Star key={j} className="h-4 w-4 fill-ritual-gold text-ritual-gold" />
                    ))}
                  </div>
                  <Quote className="mb-1 h-6 w-6 text-ritual-gold/40" />
                  <CardDescription className="text-base leading-relaxed text-ritual-dark/70">
                    {review.text}
                  </CardDescription>
                  <p className="mt-3 text-sm font-semibold text-ritual-dark">{review.name}</p>
                </CardHeader>
              </Card>
            ))}
          </div>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Button
              asChild
              variant="outline"
              className="rounded-xl border-2 border-ritual-dark/15 px-6 py-5 font-medium transition-all hover:border-ritual-accent/30 hover:text-ritual-accent"
            >
              <Link href="/reviews">Все отзывы</Link>
            </Button>
            {/* Яндекс — раскомментировать когда подключите
            {YANDEX_REVIEWS_URL && (
              <Button asChild variant="outline" className="rounded-xl border-2 border-ritual-gold/40 px-6 py-5 font-medium text-ritual-dark transition-all hover:border-ritual-gold hover:bg-ritual-gold/5">
                <a href={YANDEX_REVIEWS_URL} target="_blank" rel="noopener noreferrer">
                  Оставить отзыв в Яндексе
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
            )}
            */}
          </div>
        </div>
      </section>
      </AnimateIn>

      {/* ───── Форма обратной связи ───── */}
      <AnimateIn delay={100}>
      <section id="contact-form" className="section-padding gradient-warm-section">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-xl">
            <div className="rounded-3xl border border-ritual-dark/5 bg-white p-8 shadow-ritual md:p-10">
              <div className="text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-ritual-accent/10">
                  <MessageCircle className="h-7 w-7 text-ritual-accent" />
                </div>
                <h2 className="font-serif text-3xl font-semibold text-ritual-dark md:text-4xl">
                  Остались вопросы?
                </h2>
                <p className="mt-3 text-muted-foreground md:text-lg">
                  Наш специалист проконсультирует бесплатно. Все данные конфиденциальны.
                </p>
              </div>
              <ContactFormBlock />
            </div>
          </div>
        </div>
      </section>
      </AnimateIn>
    </>
  );
}
