"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Star, Send } from "lucide-react";
import { FORMSPREE_ENDPOINT } from "@/lib/site";

export function ReviewForm() {
  const [name, setName] = useState("");
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [text, setText] = useState("");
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

    if (rating === 0) {
      setError("Оцените, пожалуйста, нашу работу");
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("_subject", "Новый отзыв — Ритуальный сервис");
      formData.append("name", name);
      formData.append("rating", String(rating));
      formData.append("review", text);

      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        setSubmitted(true);
        setName("");
        setRating(0);
        setText("");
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
      <div className="rounded-2xl border border-ritual-gold/20 bg-white p-8 text-center shadow-ritual md:p-10">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-green-100">
          <Star className="h-7 w-7 fill-green-600 text-green-600" />
        </div>
        <h3 className="font-serif text-xl font-semibold text-ritual-dark">Спасибо за отзыв!</h3>
        <p className="mt-2 text-muted-foreground">
          Ваш отзыв отправлен. Мы ценим обратную связь и обязательно его учтём.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-ritual-dark/5 bg-white p-8 shadow-ritual md:p-10">
      <h2 className="font-serif text-2xl font-semibold text-ritual-dark">
        Оставить отзыв
      </h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Поделитесь своим опытом — это поможет другим семьям.
      </p>

      <div className="mt-6 space-y-5">
        <div>
          <label htmlFor="review-name" className="block text-sm font-medium text-ritual-dark">
            Ваше имя <span className="text-muted-foreground">(как подписать отзыв)</span>
          </label>
          <Input
            id="review-name"
            name="name"
            placeholder="Например: Мария К."
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="mt-2 rounded-xl border-2 border-ritual-dark/10 bg-ritual-cream/50 py-5 transition-colors focus-visible:border-ritual-accent focus-visible:bg-white"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-ritual-dark">
            Оценка <span className="text-red-500">*</span>
          </label>
          <div className="mt-2 flex gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                className="rounded p-1 transition-transform hover:scale-110"
                aria-label={`Оценить ${star} из 5`}
              >
                <Star
                  className={`h-8 w-8 transition-colors ${
                    star <= (hoverRating || rating)
                      ? "fill-ritual-gold text-ritual-gold"
                      : "text-ritual-dark/20"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="review-text" className="block text-sm font-medium text-ritual-dark">
            Текст отзыва <span className="text-red-500">*</span>
          </label>
          <Textarea
            id="review-text"
            name="review"
            placeholder="Расскажите о вашем опыте..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            required
            rows={5}
            className="mt-2 rounded-xl border-2 border-ritual-dark/10 bg-ritual-cream/50 transition-colors focus-visible:border-ritual-accent focus-visible:bg-white resize-none"
          />
        </div>

        {error && (
          <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">{error}</p>
        )}

        <p className="text-xs text-muted-foreground">
          Нажимая кнопку, вы соглашаетесь с условиями обработки персональных данных.
        </p>

        <Button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-ritual-accent py-6 text-base font-medium hover:bg-ritual-accent-light disabled:opacity-70"
        >
          <Send className="mr-2 h-4 w-4" />
          {loading ? "Отправка..." : "Отправить отзыв"}
        </Button>
      </div>
    </form>
  );
}
