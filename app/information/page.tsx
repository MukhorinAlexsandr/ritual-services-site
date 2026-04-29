import type { Metadata } from "next";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, MapPin, Building2, HelpCircle, ListOrdered, ShieldAlert, ArrowRight, Phone, CheckCircle2 } from "lucide-react";
import {
  PHONES,
  CONTACT_EMAIL,
  MESSENGER_MAX_URL,
  SITE_NAME,
  absolutePageUrl,
  SITE_OG_IMAGE,
} from "@/lib/site";

const pageTitle = "Полезная информация";
const pageDescription =
  "Что делать при смерти близкого: документы, ЗАГС, морг, кладбище Ревды. Частые вопросы о похоронах, кремации и пособиях. Справочник от ритуального сервиса Ревда.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: absolutePageUrl("/information") },
  openGraph: {
    url: absolutePageUrl("/information"),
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

const faqItems = [
  {
    question: "Сколько стоят похороны?",
    answer:
      "При оформлении похорон обычно три этапа затрат: услуги морга (подготовка тела), ритуальная продукция и транспорт (гроб, венки, катафалк), услуги кладбища по подготовке могилы и проведению похорон. Итоговая стоимость зависит от выбранных опций и согласовывается индивидуально. Мы озвучиваем ориентиры по телефону.",
  },
  {
    question: "Где можно оформить похороны или кремацию бесплатно?",
    answer:
      "Услуги по гарантированному перечню (ФЗ-8, ст. 9) предоставляют государственные специализированные службы по вопросам похоронного дела. В вашем регионе за бесплатным оформлением нужно обратиться в такую службу — контакты можно уточнить в районной администрации или у нас по телефону.",
  },
  {
    question: "Какие документы нужно собрать для похорон?",
    answer:
      "Основной документ для захоронения — гербовое свидетельство о смерти. Порядок: 1) Получить медицинское свидетельство о смерти (в морге или у лечащего врача). В морг нужны: паспорт умершего, паспорт заказчика, СНИЛС и полис (если есть). 2) Получить гербовое свидетельство о смерти в органах ЗАГС — при себе иметь медицинское свидетельство, паспорт умершего и паспорт заказчика.",
  },
  {
    question: "На каких кладбищах есть бесплатные места для захоронения?",
    answer:
      "Бесплатное захоронение за счёт государства проводится на выделенных участках открытых кладбищ. Выбрать любое кладбище и любой участок нельзя — название кладбища и участка нужно уточнять в специализированной службе по вопросам похоронного дела вашего района.",
  },
  {
    question: "После похорон можно получить пособие на погребение от государства?",
    answer:
      "Да. Пособие на погребение — это единоразовая выплата работодателем или государством. Получить её могут не только родственники, но и любой человек, взявший на себя организацию похорон. Порядок регламентируется Федеральным законом 8-ФЗ «О погребении и похоронном деле». Мы можем подсказать, куда обратиться.",
  },
  {
    question: "Как с вами связаться?",
    answer:
      `Телефон указан в шапке и внизу каждой страницы. Email: ${CONTACT_EMAIL}. Мы принимаем звонки в рабочее время и готовы проконсультировать по всем вопросам. Также можно оставить заявку через форму на сайте — перезвоним в удобное время.`,
  },
];

const usefulLinks = [
  {
    title: "Морг Ревды",
    description: "Ревдинская городская больница, ул. Олега Кошевого, 4. Тел.: +7 (34397) 5-61-66",
    href: "https://yandex.ru/maps/org/morg/61420520988/?ll=59.900561%2C56.794721&z=16",
    icon: Building2,
  },
  {
    title: "Кладбище Ревды",
    description: "Информация о кладбищах и порядке захоронения в Ревде",
    href: "https://yandex.ru/maps/213/revda/?ll=59.928%2C56.803&mode=search&text=кладбище%20Ревда&z=14",
    icon: MapPin,
  },
  {
    title: "ЗАГС Ревды",
    description: "Отдел ЗАГС г. Ревды, ул. Карла Либкнехта, 33. Тел.: +7 (34397) 5-80-82",
    href: "https://zags.midural.ru/about/territorial/654/",
    icon: FileText,
  },
];

const stepsGuide = [
  "Вызвать скорую или полицию для констатации смерти и получения направления в морг.",
  "Связаться с моргом и уточнить порядок передачи тела и список документов.",
  "Получить в морге медицинское свидетельство о смерти.",
  "Оформить в ЗАГС гербовое свидетельство о смерти.",
  "Обратиться в ритуальную службу или на кладбище для организации похорон или кремации.",
];

const safetyTips = [
  "Никогда не отдавайте документы незнакомцу, который стучится без приглашения",
  "Не реагируйте на предложения третьих лиц, в том числе должностных",
  "Тщательно изучайте договора и обращайте внимание на условия",
  "Избегайте оплаты полной суммы заранее без официальных квитанций",
  "Обращайте внимание на репутацию агентства и запрашивайте отзывы",
  "При подозрениях на мошенничество обратитесь в правоохранительные органы",
];

export default function InformationPage() {
  return (
    <div className="bg-ritual-cream/50">
      {/* Page header */}
      <div className="gradient-dark py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="font-serif text-4xl font-semibold text-white md:text-5xl">
              Полезная информация
            </h1>
            <p className="mt-4 text-lg text-gray-400">
              Ответы на частые вопросы и пошаговые подсказки, чтобы в трудный момент знать, что делать.
            </p>
            <span className="divider-gold mt-6" />
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-14 md:py-20">
        {/* Step-by-step guide */}
        <section>
          <Card className="overflow-hidden rounded-3xl border-0 bg-white shadow-ritual">
            <CardHeader className="bg-ritual-cream/50 p-8 md:p-10">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ritual-dark">
                  <ListOrdered className="h-6 w-6 text-ritual-gold" />
                </div>
                <div>
                  <CardTitle className="font-serif text-2xl text-ritual-dark md:text-3xl">
                    Что делать, если умер близкий человек
                  </CardTitle>
                  <p className="mt-1 text-muted-foreground">
                    Пошаговая инструкция для родных.
                  </p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-8 md:p-10">
              <ol className="space-y-5">
                {stepsGuide.map((step, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ritual-dark font-serif text-sm font-bold text-ritual-gold">
                      {i + 1}
                    </div>
                    <p className="pt-2 text-base leading-relaxed text-muted-foreground">
                      {step}
                    </p>
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>
        </section>

        {/* Safety warning */}
        <section className="mt-14">
          <Card className="overflow-hidden rounded-3xl border border-ritual-accent/15 bg-white shadow-ritual">
            <CardHeader className="bg-ritual-accent/5 p-8 md:p-10">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ritual-accent/10">
                  <ShieldAlert className="h-6 w-6 text-ritual-accent" />
                </div>
                <div>
                  <CardTitle className="font-serif text-2xl text-ritual-dark md:text-3xl">
                    Будьте бдительны!
                  </CardTitle>
                  <p className="mt-1 text-muted-foreground">
                    Помните о безопасности при выборе ритуальных услуг.
                  </p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-8 md:p-10">
              <p className="mb-6 text-base leading-relaxed text-muted-foreground">
                В сфере ритуальных услуг есть недобросовестные агенты. Вы имеете законное право
                самостоятельно выбрать похоронный дом и доверить организацию профессионалам.
              </p>
              <ul className="space-y-3">
                {safetyTips.map((tip) => (
                  <li key={tip} className="flex items-start gap-3 text-sm">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-ritual-accent" />
                    <span className="text-ritual-dark/80">{tip}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </section>

        {/* FAQ */}
        <section className="mt-14">
          <h2 className="font-serif text-2xl font-semibold text-ritual-dark md:text-3xl">
            Частые вопросы
          </h2>
          <span className="divider-gold mt-4 mx-0" />
          <Accordion type="single" collapsible className="mt-8 w-full max-w-3xl space-y-3">
            {faqItems.map((item, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="rounded-2xl border border-ritual-dark/5 bg-white px-5 shadow-ritual-card data-[state=open]:shadow-ritual"
              >
                <AccordionTrigger className="font-serif text-ritual-dark hover:no-underline data-[state=open]:text-ritual-accent">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-muted-foreground leading-relaxed">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        {/* Useful links */}
        <section className="mt-14">
          <h2 className="font-serif text-2xl font-semibold text-ritual-dark md:text-3xl">
            Полезные ссылки
          </h2>
          <span className="divider-gold mt-4 mx-0" />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {usefulLinks.map((link, i) => {
              const Icon = link.icon;
              return (
                <a
                  key={i}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block h-full"
                >
                  <Card className="card-hover h-full rounded-2xl border-0 bg-white shadow-ritual-card">
                    <CardHeader>
                      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-ritual-dark">
                        <Icon className="h-5 w-5 text-ritual-gold" />
                      </div>
                      <CardTitle className="font-serif text-lg text-ritual-dark">
                        {link.title}
                      </CardTitle>
                      <p className="text-sm text-muted-foreground">
                        {link.description}
                      </p>
                    </CardHeader>
                  </Card>
                </a>
              );
            })}
          </div>
        </section>

        {/* CTA */}
        <section className="mt-14">
          <div className="rounded-3xl border border-ritual-gold/20 bg-ritual-dark p-8 text-center md:p-12">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-ritual-gold/20">
              <HelpCircle className="h-7 w-7 text-ritual-gold" />
            </div>
            <h2 className="font-serif text-2xl font-semibold text-white md:text-3xl">
              Не нашли ответ на вопрос?
            </h2>
            <p className="mt-3 text-gray-400 md:text-lg">
              Напишите нам или позвоните — специалист ответит в ближайшее время.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Button asChild className="rounded-xl bg-ritual-accent px-6 py-5 font-medium text-white hover:bg-ritual-accent-light">
                <a href={MESSENGER_MAX_URL} target="_blank" rel="noopener noreferrer">
                  Задать вопрос
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
              {PHONES.map((p) => (
                <Button key={p.raw} asChild className="rounded-xl bg-ritual-gold px-6 py-5 font-medium text-ritual-dark hover:bg-ritual-gold-light">
                  <a href={`tel:${p.raw}`}>
                    <Phone className="mr-2 h-4 w-4" />
                    {p.display}
                  </a>
                </Button>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
