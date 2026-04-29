# Сайт ритуальных услуг

Next.js 14 (App Router) + Tailwind CSS + TypeScript + shadcn/ui.

## Установка зависимостей

**Вариант 1.** Двойной клик по файлу `install-dependencies.cmd` в папке проекта (после установки Node.js).

**Вариант 2.** В терминале (в папке проекта):

```bash
npm install
```

Если команда `npm` не найдена — установите [Node.js LTS](https://nodejs.org/) и перезапустите терминал.

## Запуск

```bash
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000).

## Сборка

```bash
npm run build
npm start
```

### Статика для Beget

```bash
npm run deploy:beget
```

Перед сборкой заполните `.env`. Подробнее — **ДЕПЛОЙ_ДЛЯ_ЗАКАЗЧИКА.md** (раздел Beget).

## Включение/отключение Vercel-домена
Если у вас подключен домен `ritual-services-site.vercel.app`, то файл `vercel.json` в корне проекта включает редирект на основной домен `https://ritualny-servis.ru`.

- Чтобы **отключить** показ/индексацию через `vercel.app`: оставьте `vercel.json` как есть и сделайте redeploy на Vercel.
- Чтобы **быстро включить обратно**: удалите/переименуйте `vercel.json` и сделайте redeploy ещё раз.

## Формы (Formspree)

Заявки с форм отправляются на email через [Formspree](https://formspree.io).

**Настройка:**
1. Зарегистрируйтесь на https://formspree.io
2. Создайте новую форму, укажите email для уведомлений
3. Скопируйте ID формы (часть после `/f/` в URL)
4. Создайте файл `.env.local` в корне проекта:
   ```
   NEXT_PUBLIC_FORMSPREE_FORM_ID=ваш_form_id
   ```
5. Перезапустите `npm run dev`
