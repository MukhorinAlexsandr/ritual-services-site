"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Phone, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { PHONES, MESSENGER_MAX_URL, NAV_ITEMS } from "@/lib/site";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      {/* Top bar */}
      <div className="hidden border-b border-ritual-dark/5 bg-ritual-cream md:block">
        <div className="container mx-auto px-4 py-2">
          <p className="text-xs text-muted-foreground">
            г. Ревда, ул. Азина, 86 — Круглосуточная поддержка
          </p>
        </div>
      </div>

      <header
        className={cn(
          "sticky top-0 z-50 w-full transition-all duration-300",
          scrolled
            ? "border-b border-ritual-dark/5 bg-white/95 shadow-md backdrop-blur-xl"
            : "bg-white/90 backdrop-blur-md"
        )}
      >
        <div className="container mx-auto flex h-16 items-center justify-between gap-4 px-4 md:h-[4.5rem]">
          <Link
            href="/"
            className="group flex shrink-0 items-center gap-2.5"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-ritual-dark">
              <span className="font-serif text-sm font-bold text-ritual-gold">Р</span>
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-base font-semibold leading-tight text-ritual-dark transition-colors group-hover:text-ritual-accent md:text-lg">
                Ритуальный сервис
              </span>
              <span className="hidden text-[10px] font-medium uppercase tracking-widest text-ritual-gold md:block">
                Ревда
              </span>
            </div>
          </Link>

          <nav className="hidden flex-1 items-center justify-center gap-0.5 lg:flex">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="relative rounded-lg px-3 py-2 text-sm font-medium text-ritual-dark/80 transition-colors hover:bg-ritual-cream hover:text-ritual-accent"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <div className="hidden items-center gap-1 lg:flex">
              {PHONES.map((p) => (
                <a
                  key={p.raw}
                  href={`tel:${p.raw}`}
                  className="flex items-center gap-1.5 rounded-lg border border-ritual-dark/10 px-3 py-2 text-sm font-semibold text-ritual-dark transition-all hover:border-ritual-accent/30 hover:text-ritual-accent"
                >
                  <Phone className="h-4 w-4 text-ritual-accent" />
                  <span className="whitespace-nowrap">{p.display}</span>
                </a>
              ))}
            </div>
            <Link href="/#contact-form">
              <Button
                size="sm"
                className="hidden rounded-lg bg-ritual-accent px-5 py-2 text-sm font-medium text-white shadow-sm transition-all hover:bg-ritual-accent-light hover:shadow-md sm:inline-flex"
              >
                Заказать звонок
              </Button>
            </Link>

            <a
              href={`tel:${PHONES[0].raw}`}
              className="flex items-center justify-center rounded-lg bg-ritual-accent p-2.5 text-white transition hover:bg-ritual-accent-light lg:hidden"
              aria-label="Позвонить"
            >
              <Phone className="h-5 w-5" />
            </a>

            <button
              onClick={() => setMobileOpen(true)}
              className="flex items-center justify-center rounded-lg p-2.5 text-ritual-dark transition hover:bg-ritual-cream lg:hidden"
              aria-label="Открыть меню"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
      )}

      {/* Mobile drawer */}
      <div
        className={cn(
          "fixed right-0 top-0 z-[70] flex h-full w-80 max-w-[85vw] flex-col bg-white shadow-2xl transition-transform duration-300 ease-out",
          mobileOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex items-center justify-between border-b border-ritual-dark/10 px-5 py-4">
          <span className="font-serif text-lg font-semibold text-ritual-dark">Меню</span>
          <button
            onClick={() => setMobileOpen(false)}
            className="flex items-center justify-center rounded-lg p-2 text-ritual-dark transition hover:bg-ritual-cream"
            aria-label="Закрыть меню"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <nav className="flex-1 overflow-y-auto px-3 py-4">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="flex items-center rounded-xl px-4 py-3.5 text-base font-medium text-ritual-dark transition-colors hover:bg-ritual-cream hover:text-ritual-accent"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="border-t border-ritual-dark/10 p-5">
          <Link
            href="/#contact-form"
            onClick={() => setMobileOpen(false)}
            className="mb-3 flex w-full items-center justify-center gap-2 rounded-xl bg-ritual-accent py-3.5 font-medium text-white transition hover:bg-ritual-accent-light"
          >
            Заказать звонок
          </Link>
          <div className="flex flex-col gap-2">
            {PHONES.map((p) => (
              <a
                key={p.raw}
                href={`tel:${p.raw}`}
                className="flex items-center justify-center gap-2 rounded-xl border-2 border-ritual-dark/15 py-3.5 font-medium text-ritual-dark transition hover:border-ritual-accent/30 hover:text-ritual-accent"
              >
                <Phone className="h-5 w-5" />
                {p.display}
              </a>
            ))}
          </div>
          <a
            href={MESSENGER_MAX_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            className="mt-3 flex items-center justify-center rounded-xl border-2 border-ritual-dark/15 py-3.5 font-medium text-ritual-dark transition hover:border-ritual-accent/30 hover:text-ritual-accent"
          >
            Бесплатная консультация
          </a>
        </div>
      </div>
    </>
  );
}
