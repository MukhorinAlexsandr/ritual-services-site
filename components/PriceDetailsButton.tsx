"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { List, Check } from "lucide-react";

const INCLUDED_ITEMS = [
  "Захоронение",
  "Гроб эконом с принадлежностями",
  "Катафалк",
  "Крест с табличкой",
];

export function PriceDetailsButton() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button
          type="button"
          className="group mt-2 inline-flex items-center gap-2 rounded-lg px-4 py-2 text-base font-semibold text-ritual-gold-light/95 transition-colors hover:bg-ritual-gold/10 hover:text-ritual-gold-light"
        >
          <List className="h-5 w-5 shrink-0" />
          <span className="border-b-2 border-ritual-gold/60 pb-0.5 transition-colors group-hover:border-ritual-gold">
            Узнать, что входит
          </span>
          <span className="text-sm font-normal opacity-80">(нажмите)</span>
        </button>
      </DialogTrigger>
      <DialogContent className="border-ritual-dark/10 bg-ritual-cream sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-serif text-xl text-ritual-dark">
            Что входит в стоимость от 33 030 руб.
          </DialogTitle>
        </DialogHeader>
        <ul className="mt-4 space-y-3">
          {INCLUDED_ITEMS.map((item) => (
            <li
              key={item}
              className="flex items-center gap-3 rounded-xl bg-white/80 px-4 py-3 shadow-sm"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ritual-accent/15">
                <Check className="h-4 w-4 text-ritual-accent" />
              </span>
              <span className="font-medium text-ritual-dark">{item}</span>
            </li>
          ))}
        </ul>
        <Button
          onClick={() => setOpen(false)}
          className="mt-6 w-full bg-ritual-accent hover:bg-ritual-accent-light"
        >
          Понятно
        </Button>
      </DialogContent>
    </Dialog>
  );
}
