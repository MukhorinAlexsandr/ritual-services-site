"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Send } from "lucide-react";
import { FORMSPREE_ENDPOINT } from "@/lib/site";

export function ContactFormBlock() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!FORMSPREE_ENDPOINT) {
      setError("Форма не настроена. Добавьте NEXT_PUBLIC_FORMSPREE_FORM_ID в .env.local");
      return;
    }

    setLoading(true);
    try {
      const form = e.currentTarget;
      const formData = new FormData(form);
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        setSubmitted(true);
        setName("");
        setPhone("");
        setMessage("");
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

  if (submitted) {
    return (
      <div className="mt-8 flex flex-col items-center gap-3 rounded-2xl bg-ritual-cream p-8 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-green-100">
          <svg className="h-7 w-7 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <p className="font-serif text-xl font-semibold text-ritual-dark">Заявка отправлена</p>
        <p className="text-sm text-muted-foreground">Мы свяжемся с вами в ближайшее время.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 grid gap-5">
      <input type="hidden" name="_subject" value="Заявка с сайта — Ритуальный сервис" />
      <div className="grid gap-2">
        <label htmlFor="name" className="text-sm font-medium text-ritual-dark">
          Ваше имя
        </label>
        <Input
          id="name"
          name="name"
          placeholder="Ваше имя"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="rounded-xl border-2 border-ritual-dark/10 bg-ritual-cream/50 py-5 transition-colors focus-visible:border-ritual-accent focus-visible:bg-white focus-visible:ring-ritual-accent"
        />
      </div>
      <div className="grid gap-2">
        <label htmlFor="phone" className="text-sm font-medium text-ritual-dark">
          Ваш телефон
        </label>
        <Input
          id="phone"
          name="phone"
          type="tel"
          placeholder="+7 (___) ___-__-__"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
          className="rounded-xl border-2 border-ritual-dark/10 bg-ritual-cream/50 py-5 transition-colors focus-visible:border-ritual-accent focus-visible:bg-white focus-visible:ring-ritual-accent"
        />
      </div>
      <div className="grid gap-2">
        <label htmlFor="message" className="text-sm font-medium text-ritual-dark">
          Сообщение <span className="text-muted-foreground">(по желанию)</span>
        </label>
        <Textarea
          id="message"
          name="message"
          placeholder="Кратко опишите вашу ситуацию или вопрос"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={4}
          className="rounded-xl border-2 border-ritual-dark/10 bg-ritual-cream/50 transition-colors focus-visible:border-ritual-accent focus-visible:bg-white focus-visible:ring-ritual-accent resize-none"
        />
      </div>
      {error && (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">{error}</p>
      )}
      <p className="text-xs text-muted-foreground leading-relaxed">
        Нажимая кнопку, вы соглашаетесь с условиями обработки персональных данных.
      </p>
      <Button
        type="submit"
        disabled={loading}
        className="rounded-xl bg-ritual-accent px-6 py-6 text-base font-medium shadow-sm transition-all hover:bg-ritual-accent-light hover:shadow-md disabled:opacity-70"
      >
        <Send className="mr-2 h-4 w-4" />
        {loading ? "Отправка..." : "Заказать звонок"}
      </Button>
    </form>
  );
}
