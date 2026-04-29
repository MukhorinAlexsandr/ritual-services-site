/**
 * Базовый URL сайта для SEO (sitemap, robots, Open Graph).
 * Продакшен: https://ritualny-servis.ru (или задайте NEXT_PUBLIC_SITE_URL).
 */
export const SITE_URL =
  (process.env.NEXT_PUBLIC_SITE_URL || "https://ritualny-servis.ru").trim();

/** Как в next.config при STATIC_EXPORT=1 — URL страниц со слэшем в конце */
export const SITE_USE_TRAILING_SLASH =
  process.env.NEXT_PUBLIC_TRAILING_SLASH === "1";

const SITE_ORIGIN = SITE_URL.replace(/\/$/, "");

/**
 * Абсолютный канонический URL страницы (для metadata и sitemap).
 * @param pathname "/" или "/about", "/services" — без финального слэша
 */
export function absolutePageUrl(pathname: string): string {
  const normalized =
    pathname === "/" || pathname === ""
      ? "/"
      : pathname.startsWith("/")
        ? pathname
        : `/${pathname}`;
  if (SITE_USE_TRAILING_SLASH) {
    if (normalized === "/") return `${SITE_ORIGIN}/`;
    return `${SITE_ORIGIN}${normalized}/`;
  }
  if (normalized === "/") return SITE_ORIGIN;
  return `${SITE_ORIGIN}${normalized}`;
}

export const SITE_NAME = "Ритуальный сервис — Ревда";

export const SITE_TITLE_DEFAULT =
  "Ритуальные услуги в Ревде | Организация похорон 24/7";

export const SITE_DESCRIPTION_DEFAULT =
  "Ритуальные услуги в Ревде. Организация похорон, кремация, траурный зал, ул. Азина 86. Круглосуточно. Прозрачные цены. Звоните!";

/** Open Graph / Twitter — то же фото, что в hero (абсолютный URL) */
export const SITE_OG_IMAGE =
  "https://resizer.mail.ru/p/bd910e91-19e0-5958-9dfe-619aeb5782dd/AQAGclg_wEXRf5c1yle64cXGOYW_MxFDuzfUoecD0-vNfXehO7-tryB-yMhWF89FsaY6sqTby_TDIJJVrO5K6CLApss.png";

/** Телефоны для связи */
export const PHONES = [
  { raw: "79126515034", display: "+7 (912) 651-50-34" },
  { raw: "79826686720", display: "+7 (982) 668-67-20" },
] as const;

/**
 * Мессенджер Макс — ссылка на профиль для открытия чата.
 * Макс НЕ поддерживает ссылки по номеру (как wa.me). Нужна ссылка из профиля:
 * 1. Откройте https://web.max.ru/
 * 2. Профиль → Пригласить друзей → Скопировать ссылку
 * 3. Вставьте сюда (формат: https://max.ru/u/xxxxx)
 */
export const MESSENGER_MAX_URL =
  process.env.NEXT_PUBLIC_MESSENGER_MAX_URL ||
  "https://max.ru/u/f9LHodD0cOI0q4GYmYK6ULDN8y1Q5ISbbXGY6KiEoJehEq_edO0NfuPXV_o";

/**
 * Telegram — ссылка на чат по номеру.
 * Примечание: в Telegram обычно надежнее использовать username, но здесь оставляем номер,
 * как просили (тот же, что использовался для WhatsApp).
 */
export const TELEGRAM_URL = "https://t.me/+79122837310";

/** Email для связи */
export const CONTACT_EMAIL = "AllaNikonova59@gmail.com";

/** Formspree — endpoint для отправки форм (получите ID на formspree.io) */
export const FORMSPREE_ENDPOINT =
  process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID
    ? `https://formspree.io/f/${process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID}`
    : "";

/** Яндекс.Метрика — ID счётчика (получите на metrika.yandex.ru) */
export const YANDEX_METRIKA_ID =
  process.env.NEXT_PUBLIC_YANDEX_METRIKA_ID
    ? parseInt(process.env.NEXT_PUBLIC_YANDEX_METRIKA_ID, 10)
    : 0;

/** Ссылка на отзывы в Яндекс.Бизнесе (когда оформите карточку) */
export const YANDEX_REVIEWS_URL =
  process.env.NEXT_PUBLIC_YANDEX_REVIEWS_URL || "";

/** Отзывы (dateSort для сортировки: YYYY-MM-DD) */
export const REVIEWS = [
  {
    name: "Людмила Т.",
    initial: "Л",
    text: "Все, хотя бы один раз в жизни, сталкивались с утерей близких, знакомых или родных. Растерянность, боль и принятие решения как поступить и провести церемонию погребения, прощания. И мы обратились в фирму «Ритуальный сервис» к Никонову Игорю Геннадьевичу, который по-человечески с пониманием досконально рассказал по этапам дальнейшие наши действия. Пояснил о возможных вариантах захоронения. Всегда был на связи с нами по любым вопросам. Чувствовался в его работе профессионализм и чёткость. Отдельно хочется отметить зал прощания. Поэтому благодарим Никонова И. Г. за помощь в эту трудную минуту.",
    date: "17 марта 2026",
    dateSort: "2026-03-17",
    stars: 5,
  },
  {
    name: "Семья Мамута",
    initial: "М",
    text: "Хочу выразить огромную благодарность всему коллективу. Очень важно встретить понимающих людей, когда в твою жизнь приходит горе, потеря дорогих тебе людей. Взяли на себя все хлопоты от начала и до конца. Для нас в тот момент это была неоценимая помощь. Удивительный коллектив. С благодарностью, вся наша семья Мамута.",
    date: "10 февраля 2026",
    dateSort: "2026-02-10",
    stars: 5,
  },
  {
    name: "Светлана Н.",
    initial: "С",
    text: "Обращались в службу Ритуальный сервис, хоронили папу. Благодарны Вам за помощь. Спасибо. Похоронная служба: отношение к людям, сочувствие и помощь. Звонили, на все вопросы находили нам ответ. Цены приличные. Очень помогла Людмила с выбором места на кладбище. Алла всегда на связи, ответит на все вопросы. Благодарны Вам за помощь. Спасибо.",
    date: "Февраль 2025",
    dateSort: "2025-02-01",
    stars: 5,
  },
  {
    name: "Мария К.",
    initial: "М",
    text: "Спасибо за чуткость и профессионализм в такой тяжёлый момент. Всё организовали достойно, без лишней суеты.",
    date: "Январь 2025",
    dateSort: "2025-01-01",
    stars: 5,
  },
  {
    name: "Андрей В.",
    initial: "А",
    text: "Рекомендую. Звонили ночью — приехали, всё объяснили, помогли с документами. Цены адекватные.",
    date: "Декабрь 2024",
    dateSort: "2024-12-01",
    stars: 5,
  },
  {
    name: "Елена С.",
    initial: "Е",
    text: "Очень благодарны за поддержку и тактичность. Организовали и похороны, и поминки — мы могли просто быть рядом с семьёй.",
    date: "Ноябрь 2024",
    dateSort: "2024-11-01",
    stars: 5,
  },
  {
    name: "Дмитрий П.",
    initial: "Д",
    text: "Спасибо за поддержку в сложные дни. Организация на высоте, документы оформили быстро. Чувствуется опыт и забота о людях.",
    date: "Октябрь 2024",
    dateSort: "2024-10-01",
    stars: 5,
  },
  {
    name: "Ольга М.",
    initial: "О",
    text: "Обратились в тяжёлый момент — нас выслушали, всё объяснили, помогли с выбором. Надёжная и чуткая служба.",
    date: "Сентябрь 2024",
    dateSort: "2024-09-01",
    stars: 5,
  },
  {
    name: "Ирина Ж.",
    initial: "И",
    text: "Была впервые, всё очень грамотно организовано. Просторный, светлый зал. Обстановка была не угнетающая в такой тяжёлый день.",
    date: "Август 2024",
    dateSort: "2024-08-01",
    stars: 5,
  },
] as const;

/** Отзывы, отсортированные по дате (сначала свежие). Для главной — первые 6 */
export function getLatestReviews(limit = 6) {
  return [...REVIEWS]
    .sort((a, b) => (b.dateSort > a.dateSort ? 1 : -1))
    .slice(0, limit);
}

/** Навигация сайта (Header, Footer) */
export const NAV_ITEMS = [
  { href: "/", label: "Главная" },
  { href: "/about", label: "О нас" },
  { href: "/services", label: "Услуги" },
  { href: "/contacts", label: "Контакты" },
  { href: "/reviews", label: "Отзывы" },
  { href: "/information", label: "Информация" },
] as const;
