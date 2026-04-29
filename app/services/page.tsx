import type { Metadata } from "next";
import Link from "next/link";
import { readdir } from "fs/promises";
import path from "path";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Flower2, Flame, UtensilsCrossed, Package, Fence, TreePine, Phone, ArrowRight, Building2, Cross, MapPin, Shirt } from "lucide-react";
import {
  PHONES,
  MESSENGER_MAX_URL,
  SITE_NAME,
  absolutePageUrl,
  SITE_OG_IMAGE,
} from "@/lib/site";
import { ServiceImage } from "./ServiceImage";
import { ServiceImageSlider } from "./ServiceImageSlider";
import { ServiceImageTabs } from "./ServiceImageTabs";

const pageTitle = "Услуги";
const pageDescription =
  "Ритуальные услуги в Ревде: организация похорон, кремация, поминальные обеды, траурный зал, ритуальные товары, ограды, благоустройство могил. Полный спектр услуг.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: absolutePageUrl("/services") },
  openGraph: {
    url: absolutePageUrl("/services"),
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

const firstServices = [
  {
    icon: Flower2,
    title: "Организация похорон",
    description: (
      <>
        Полный комплекс по организации похорон:
        <ul className="mt-2 list-disc pl-5 space-y-1">
          <li>транспортировка покойного в морг;</li>
          <li>выбор места погребения;</li>
          <li>определение даты, времени и места прощания;</li>
          <li>подготовка выбранных ритуальных принадлежностей;</li>
          <li>предоставление катафалка и бригады по переносу тела;</li>
          <li>погребение (копка могилы, опускание гроба, закопка, установка надмогильного сооружения, формирование холма).</li>
        </ul>
      </>
    ),
    image: "/services/organizaciya-pohoron.jpg",
    filename: "organizaciya-pohoron.jpg",
  },
  {
    icon: Flame,
    title: "Кремация",
    description: (
      <>
        Полный комплекс по организации кремации:
        <ul className="mt-2 list-disc pl-5 space-y-1">
          <li>транспортировка покойного в морг;</li>
          <li>определение даты, времени и места прощания;</li>
          <li>запись в крематории на кремацию;</li>
          <li>подготовка выбранных ритуальных принадлежностей;</li>
          <li>предоставление катафалка и бригады по транспортировке тела в крематорий;</li>
          <li>оформление всех необходимых документов в крематории;</li>
          <li>доставка урны с прахом;</li>
          <li>захоронение урны.</li>
        </ul>
      </>
    ),
    image: "/services/kremaciya.jpg",
    filename: "kremaciya.jpg",
  },
  {
    icon: UtensilsCrossed,
    title: "Поминальные обеды",
    description:
      "Помогаем забронировать, учитывая пожелания заказчика столовую или кафе. Меню проведения обеда заказчик оговаривает с заведующей столовой самостоятельно.",
    image: "/services/pominalnye-obedy.jpg",
    filename: "pominalnye-obedy.jpg",
  },
];

const topServices = [
  {
    icon: Building2,
    title: "Траурный зал",
    description:
      "Зал для прощания с усопшим, вместительностью до 100 человек. Удобное расположение прямо на кладбище, комфортная обстановка, возможность провести церемонию прощания в спокойной атмосфере.",
    images: ["/services/traurnyy-zal.jpeg", "/services/traurnyy-zal2.jpeg"],
    filename: "traurnyy-zal.jpg",
  },
  {
    icon: TreePine,
    title: "Благоустройство мест захоронения",
    description: (
      <>
        <ul className="list-disc pl-5 space-y-1">
          <li>отсыпка отсевом, мелким щебнем или мраморной крошкой;</li>
          <li>установка бордюров;</li>
          <li>установка столиков и лавочек;</li>
          <li>покраска существующих ограждений;</li>
          <li>приведём участок в порядок;</li>
          <li>поддерживаем его в достойном виде.</li>
        </ul>
      </>
    ),
    image: "/services/blagoustroystvo.jpg",
    filename: "blagoustroystvo.jpg",
  },
  {
    icon: Fence,
    title: "Изготовление и установка оград",
    description:
      "Ограды для могил из металла. Изготовление по вашим размерам, доставка и установка на кладбище. Надёжная фиксация и аккуратный вид участка.",
    image: "/services/ogrady.jpg",
    filename: "ogrady.jpg",
  },
];

const ritualGoodsCards = [
  {
    icon: Package,
    title: "Гробы и обивка",
    images: ["/services/ritualnye-tovary.jpg", "/services/ritualnye-tovary2.jpg", "/services/ritualnye-tovary3.jpg", "/services/ritualnye-tovary4.jpg", "/services/ritualnye-tovary5.jpg", "/services/ritualnye-tovary23.jpg", "/services/ritualnye-tovary24.jpg", "/services/ritualnye-tovary25.jpg", "/services/groby-venki-1.jpg", "/services/groby-venki-2.jpg", "/services/groby-venki-3.jpg", "/services/groby-venki-4.jpg", "/services/groby-venki-5.jpg"],
  },
  {
    icon: Flower2,
    title: "Венки и корзины",
    images: ["/services/ritualnye-tovary6.jpg", "/services/ritualnye-tovary7.jpg", "/services/ritualnye-tovary8.jpg", "/services/ritualnye-tovary9.jpg", "/services/ritualnye-tovary10.jpg", "/services/ritualnye-tovary11.jpg", "/services/ritualnye-tovary12.jpg", "/services/ritualnye-tovary13.jpg", "/services/venki-korziny.jpg"],
  },
  {
    icon: Cross,
    title: "Кресты",
    images: ["/services/ritualnye-tovary16.jpg", "/services/ritualnye-tovary17.jpg", "/services/ritualnye-tovary18.jpg", "/services/ritualnye-tovary19.jpg", "/services/ritualnye-tovary20.jpg", "/services/ritualnye-tovary21.jpg", "/services/ritualnye-tovary22.jpg", "/services/ritualnye-tovary14.jpg", "/services/ritualnye-tovary15.jpg"],
  },
  {
    icon: Shirt,
    title: "Покрывала, одежда для усопших и сопутствующие товары",
    imagesKey: "pokryvala",
  },
];

const allServicesForAccordion = [
  { title: "Организация похорон", description: "Полный комплекс по организации похорон: транспортировка покойного в морг; выбор места погребения; определение даты, времени и места прощания; подготовка выбранных ритуальных принадлежностей; предоставление катафалка и бригады по переносу тела; погребение." },
  { title: "Кремация", description: "Полный комплекс по организации кремации: транспортировка покойного в морг; определение даты, времени и места прощания; запись в крематории; подготовка принадлежностей; предоставление катафалка; оформление документов; доставка урны; захоронение урны." },
  { title: "Поминальные обеды", description: "Помогаем забронировать столовую или кафе. Меню заказчик оговаривает с заведующей столовой самостоятельно." },
  { title: "Траурный зал", description: "Зал для прощания, вместительностью до 100 человек. Удобное расположение на кладбище, комфортная обстановка." },
  { title: "Ритуальные товары", description: "Гробы и обивка, венки и корзины, кресты, покрывала, одежда для усопших и другие ритуальные товары с доставкой. Широкий выбор. С полным ассортиментом можно ознакомиться по адресу г. Ревда, ул. Азина, 86." },
  { title: "Изготовление и установка оград", description: "Ограды для могил из металла. Изготовление по вашим размерам, доставка и установка на кладбище." },
  { title: "Благоустройство мест захоронения", description: "Отсыпка отсевом, щебнем или мраморной крошкой; установка бордюров, столиков и лавочек; покраска ограждений; приведём участок в порядок." },
];

async function getPokryvalaImages(): Promise<string[]> {
  try {
    const servicesDir = path.join(process.cwd(), "public", "services");
    const files = await readdir(servicesDir);
    return files
      .filter((f) => f.startsWith("pokryvala-") && f.toLowerCase().endsWith(".jpg"))
      .sort()
      .map((f) => "/services/" + f);
  } catch {
    return [];
  }
}

export default async function ServicesPage() {
  const pokryvalaImages = await getPokryvalaImages();
  return (
    <div className="bg-ritual-cream/50">
      {/* Page header */}
      <div className="gradient-dark py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="font-serif text-4xl font-semibold text-white md:text-5xl">
              Наши услуги
            </h1>
            <p className="mt-4 text-lg text-gray-400">
              Полный спектр ритуальных услуг. Все вопросы можно обсудить по телефону
              или при личной встрече.
            </p>
            <span className="divider-gold mt-6" />
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-14 md:py-20">
        {/* Первый ряд: Организация похорон, Кремация, Поминальные обеды */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {firstServices.map((s, idx) => {
            const Icon = s.icon;
            return (
              <Card key={s.title} className="card-hover group overflow-hidden rounded-2xl border-0 bg-white shadow-ritual-card">
                <CardHeader>
                  <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-ritual-dark transition-colors group-hover:bg-ritual-accent">
                    <Icon className="h-6 w-6 text-ritual-gold transition-colors group-hover:text-white" />
                  </div>
                  <CardTitle className="font-serif text-xl text-ritual-dark">{s.title}</CardTitle>
                </CardHeader>
                <CardContent className="-mt-2 p-0">
                  <ServiceImage src={s.image} alt={s.title} filename={s.filename} priority={idx === 0} />
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Второй ряд: Траурный зал, Благоустройство, Ограды */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {topServices.map((s, idx) => {
            const Icon = s.icon;
            return (
              <Card key={s.title} className="card-hover group overflow-hidden rounded-2xl border-0 bg-white shadow-ritual-card">
                <CardHeader>
                  <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-ritual-dark transition-colors group-hover:bg-ritual-accent">
                    <Icon className="h-6 w-6 text-ritual-gold transition-colors group-hover:text-white" />
                  </div>
                  <CardTitle className="font-serif text-xl text-ritual-dark">{s.title}</CardTitle>
                </CardHeader>
                <CardContent className="-mt-2 p-0">
                  {"images" in s && s.images ? (
                    <ServiceImageSlider images={s.images} alt={s.title} />
                  ) : (
                    <ServiceImage src={s.image} alt={s.title} filename={s.filename} priority={idx === 0} />
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Третий ряд: Гробы и обивка, Венки и корзины, Кресты, Покрывала и др. */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ritualGoodsCards.map((s) => {
            const Icon = s.icon;
            const images: string[] =
              "imagesKey" in s && s.imagesKey === "pokryvala"
                ? pokryvalaImages
                : ("images" in s ? s.images : undefined) ?? [];
            return (
              <Card key={s.title} className="card-hover group overflow-hidden rounded-2xl border-0 bg-white shadow-ritual-card">
                <CardHeader>
                  <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-ritual-dark transition-colors group-hover:bg-ritual-accent">
                    <Icon className="h-6 w-6 text-ritual-gold transition-colors group-hover:text-white" />
                  </div>
                  <CardTitle className="font-serif text-xl text-ritual-dark">{s.title}</CardTitle>
                </CardHeader>
                <CardContent className="-mt-2 p-0">
                  {(images?.length ?? 0) > 0 ? (
                    <ServiceImageTabs
                      categories={[{ label: s.title, images }]}
                      alt={s.title}
                    />
                  ) : (
                    <div className="flex aspect-[4/3] items-center justify-center rounded-b-2xl bg-ritual-cream/50 px-6 text-center">
                      <p className="text-sm text-muted-foreground">
                        Добавьте фото с именами <strong>pokryvala-1.png</strong>, <strong>pokryvala-2.png</strong> и т.д. в папку <strong>public/services</strong>, затем: <code className="rounded bg-ritual-dark/10 px-1">node scripts/convert-pokryvala.mjs</code>
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Адрес ассортимента */}
        <div className="mt-12 rounded-2xl border border-ritual-dark/5 bg-white px-6 py-5 text-center shadow-ritual-card md:px-8 md:py-6">
          <p className="text-muted-foreground">
            С полным ассортиментом товаров вы можете ознакомиться по адресу{" "}
            <a
              href="https://yandex.ru/maps/?text=Ревда,+ул.+Азина,+86"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-ritual-dark transition-colors hover:text-ritual-accent"
            >
              <MapPin className="h-4 w-4" />
              г. Ревда, ул. Азина, 86
            </a>
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="mt-16">
          <h2 className="font-serif text-2xl font-semibold text-ritual-dark md:text-3xl">
            Подробнее об услугах
          </h2>
          <span className="divider-gold mt-4 mx-0" />
          <Accordion type="single" collapsible className="mt-8 w-full max-w-3xl space-y-3">
            {allServicesForAccordion.map((s, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="rounded-2xl border border-ritual-dark/5 bg-white px-5 shadow-ritual-card data-[state=open]:shadow-ritual"
              >
                <AccordionTrigger className="font-serif text-ritual-dark hover:no-underline data-[state=open]:text-ritual-accent">
                  {s.title}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-muted-foreground leading-relaxed">
                  {s.description}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* CTA Card */}
        <div className="mt-16">
          <div className="rounded-3xl border border-ritual-gold/20 bg-ritual-dark p-8 text-center md:p-12">
            <h2 className="font-serif text-2xl font-semibold text-white md:text-3xl">
              Работаем круглосуточно
            </h2>
            <p className="mt-3 text-gray-400 md:text-lg">
              Позвоните в любое время — проконсультируем и поможем с первыми шагами.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              {PHONES.map((p) => (
                <Button key={p.raw} asChild className="rounded-xl bg-ritual-accent px-6 py-5 font-medium text-white hover:bg-ritual-accent-light">
                  <a href={`tel:${p.raw}`}>
                    <Phone className="mr-2 h-4 w-4" />
                    {p.display}
                  </a>
                </Button>
              ))}
              <Button asChild className="rounded-xl bg-ritual-gold px-6 py-5 font-medium text-ritual-dark hover:bg-ritual-gold-light">
                <a href={MESSENGER_MAX_URL} target="_blank" rel="noopener noreferrer">
                  Бесплатная консультация
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
