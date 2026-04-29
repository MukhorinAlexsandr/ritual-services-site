"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Send } from "lucide-react";
import { FORMSPREE_ENDPOINT } from "@/lib/site";

interface ContactFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ContactFormDialog({ open, onOpenChange }: ContactFormDialogProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (!FORMSPREE_ENDPOINT) {
      setError("Форма не настроена. Добавьте NEXT_PUBLIC_FORMSPREE_FORM_ID в .env.local");
      setLoading(false);
      return;
    }

    try {
      const form = e.currentTarget;
      const formData = new FormData(form);
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        setName("");
        setPhone("");
        setMessage("");
        onOpenChange(false);
      } else {
        const data = await response.json();
        setError(data.error || "Ошибка отправки. Попробуйте позвонить нам.");
      }
    } catch {
      setError("Ошибка отправки. Попробуйте позвонить нам.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="rounded-2xl sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl text-ritual-dark">
            Заказать звонок
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Оставьте заявку — мы свяжемся с вами для бесплатной консультации.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="grid gap-4 py-2">
          <input type="hidden" name="_subject" value="Заявка с сайта — Ритуальный сервис" />
          <div className="grid gap-2">
            <label htmlFor="dialog-name" className="text-sm font-medium text-ritual-dark">
              Имя
            </label>
            <Input
              id="dialog-name"
              name="name"
              placeholder="Ваше имя"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="rounded-xl border-2 border-ritual-dark/10 bg-ritual-cream/50 py-5 transition-colors focus-visible:border-ritual-accent focus-visible:ring-ritual-accent"
            />
          </div>
          <div className="grid gap-2">
            <label htmlFor="dialog-phone" className="text-sm font-medium text-ritual-dark">
              Телефон
            </label>
            <Input
              id="dialog-phone"
              name="phone"
              type="tel"
              placeholder="+7 (___) ___-__-__"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              className="rounded-xl border-2 border-ritual-dark/10 bg-ritual-cream/50 py-5 transition-colors focus-visible:border-ritual-accent focus-visible:ring-ritual-accent"
            />
          </div>
          <div className="grid gap-2">
            <label htmlFor="dialog-message" className="text-sm font-medium text-ritual-dark">
              Сообщение <span className="text-muted-foreground">(по желанию)</span>
            </label>
            <Textarea
              id="dialog-message"
              name="message"
              placeholder="Кратко опишите вашу ситуацию или вопрос"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={3}
              className="rounded-xl border-2 border-ritual-dark/10 bg-ritual-cream/50 transition-colors focus-visible:border-ritual-accent focus-visible:ring-ritual-accent resize-none"
            />
          </div>
          {error && (
            <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">{error}</p>
          )}
          <Button
            type="submit"
            disabled={loading}
            className="rounded-xl bg-ritual-accent py-5 font-medium text-white shadow-sm transition-all hover:bg-ritual-accent-light hover:shadow-md disabled:opacity-70"
          >
            <Send className="mr-2 h-4 w-4" />
            {loading ? "Отправка..." : "Заказать звонок"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
