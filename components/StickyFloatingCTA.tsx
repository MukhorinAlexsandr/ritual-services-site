"use client";

import { useState, useRef, useEffect } from "react";
import { Phone, MessageCircle, ChevronDown } from "lucide-react";
import { PHONES, MESSENGER_MAX_URL } from "@/lib/site";

export function StickyFloatingCTA() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-ritual-dark/5 bg-white/95 p-3 shadow-[0_-4px_24px_rgba(0,0,0,0.08)] backdrop-blur-xl md:bottom-6 md:left-auto md:right-6 md:w-auto md:min-w-[280px] md:max-w-[360px] md:rounded-2xl md:border md:border-ritual-dark/10 md:p-3"
      role="complementary"
      aria-label="Быстрые действия: позвонить или заказать консультацию"
    >
      <div className="flex gap-2">
        <div ref={ref} className="relative flex flex-1">
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-ritual-accent py-3.5 font-medium text-white shadow-sm transition-all hover:bg-ritual-accent-light hover:shadow-md md:px-3 md:py-3 md:text-sm"
            aria-expanded={open}
            aria-haspopup="true"
          >
            <Phone className="h-5 w-5 shrink-0 md:h-4 md:w-4" />
            <span className="hidden whitespace-nowrap sm:inline">Позвонить</span>
            <ChevronDown className={`h-4 w-4 shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
          </button>
          {open && (
            <div className="absolute bottom-full left-0 right-0 mb-2 flex flex-col gap-1 rounded-xl border border-ritual-dark/10 bg-white p-2 shadow-lg">
              {PHONES.map((p) => (
                <a
                  key={p.raw}
                  href={`tel:${p.raw}`}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-medium text-ritual-dark transition-colors hover:bg-ritual-accent/10 hover:text-ritual-accent"
                >
                  <Phone className="h-4 w-4 text-ritual-accent" />
                  {p.display}
                </a>
              ))}
            </div>
          )}
        </div>
        <a
          href={MESSENGER_MAX_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-1 items-center justify-center gap-2 rounded-xl border-2 border-ritual-dark/10 py-3.5 font-medium text-ritual-dark transition-all hover:border-ritual-accent/30 hover:bg-ritual-accent/5 hover:text-ritual-accent md:flex-1 md:min-w-0 md:px-3 md:py-3 md:text-sm"
        >
          <MessageCircle className="h-5 w-5 shrink-0 md:h-4 md:w-4" />
          <span className="hidden whitespace-nowrap sm:inline">Консультация</span>
        </a>
      </div>
    </div>
  );
}
