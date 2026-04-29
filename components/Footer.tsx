import Link from "next/link";
import { Phone, MapPin, Mail, ArrowUpRight } from "lucide-react";
import { PHONES, MESSENGER_MAX_URL, TELEGRAM_URL, CONTACT_EMAIL, NAV_ITEMS } from "@/lib/site";

const currentYear = new Date().getFullYear();

const socialLinks = [
  { name: "Telegram", href: TELEGRAM_URL, label: "Telegram" },
  { name: "Мессенджер Макс", href: MESSENGER_MAX_URL, label: "Мессенджер Макс" },
  // { name: "VK", href: "https://vk.com/...", label: "VK" }, // раскомментировать когда будет ссылка
];

export function Footer() {
  return (
    <footer className="gradient-dark text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10">
                <span className="font-serif text-sm font-bold text-ritual-gold">Р</span>
              </div>
              <span className="font-serif text-lg font-semibold">Ритуальный сервис</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-gray-400">
              Ритуальные услуги в Ревде. Полный спектр услуг с заботой и уважением к каждой семье.
            </p>
            <div className="mt-5 flex gap-3">
              {socialLinks.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  className="flex items-center gap-1 rounded-lg border border-white/10 px-3 py-2 text-xs font-medium text-gray-400 transition hover:border-ritual-gold/30 hover:text-white"
                  aria-label={s.label}
                >
                  {s.name}
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-ritual-gold">
              Контакты
            </p>
            <ul className="mt-4 space-y-3">
              {PHONES.map((p) => (
                <li key={p.raw}>
                  <a
                    href={`tel:${p.raw}`}
                    className="flex items-center gap-2.5 text-sm text-gray-300 transition hover:text-white"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-ritual-gold/60" />
                    {p.display}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="flex items-center gap-2.5 text-sm text-gray-300 transition hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-ritual-gold/60" />
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-sm text-gray-300">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-ritual-gold/60" />
                <span>г. Ревда, ул. Азина, 86</span>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-ritual-gold">
              Навигация
            </p>
            <ul className="mt-4 space-y-2.5">
              {NAV_ITEMS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-gray-400 transition hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-ritual-gold">
              Режим работы
            </p>
            <div className="mt-4 space-y-3 text-sm text-gray-400">
              <p>
                <span className="text-white">Выезды:</span> круглосуточно
              </p>
              <p>
                <span className="text-white">Офис:</span> с 9:00 до 15:00
              </p>
              <p>
                <span className="text-white">Консультации:</span> 24/7 по телефону
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6">
          <div className="flex flex-col items-center gap-2 text-center sm:flex-row sm:justify-between">
            <p className="text-sm text-gray-500">© {currentYear} Ритуальный сервис. Все права защищены.</p>
            <p className="text-xs text-gray-600">ИП Никонов Н.Г.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
