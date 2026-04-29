"use client";

import { useState, useRef, useEffect } from "react";
import { Phone, ChevronDown } from "lucide-react";
import { PHONES } from "@/lib/site";
import { cn } from "@/lib/utils";

interface PhoneCallDropdownProps {
  className?: string;
  buttonClassName?: string;
  variant?: "default" | "outline";
}

export function PhoneCallDropdown({ className, buttonClassName, variant = "default" }: PhoneCallDropdownProps) {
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
    <div ref={ref} className={cn("relative inline-block", className)}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-xl px-6 py-5 text-sm font-medium shadow-sm transition-all hover:shadow-md",
          variant === "default"
            ? "bg-ritual-accent text-white hover:bg-ritual-accent-light"
            : "border-2 border-ritual-accent bg-white text-ritual-accent hover:bg-ritual-accent/5",
          buttonClassName
        )}
        aria-expanded={open}
        aria-haspopup="true"
      >
        <Phone className="h-4 w-4" />
        Позвонить сейчас
        <ChevronDown className={cn("h-4 w-4 shrink-0 transition-transform", open && "rotate-180")} />
      </button>
      {open && (
        <div className="absolute bottom-full left-1/2 z-10 mb-2 w-full min-w-[200px] -translate-x-1/2 flex-col gap-1 rounded-xl border border-ritual-dark/10 bg-white p-2 shadow-lg sm:flex">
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
  );
}
