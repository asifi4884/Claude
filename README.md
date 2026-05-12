# AI Readiness Assessment

Минималистичный сайт в стилистике Apple. 10 вопросов → email-отчёт пользователю + коммерческий отчёт владельцу. С Calendly-виджетом на финальном экране.

Стек: Next.js 14 + TypeScript + Tailwind + Framer Motion. Email — SendGrid. Лиды — Airtable. Calendly — embed. Деплой — Netlify.

---

## 🚀 Запуск без установки Node.js

Тебе **не нужно** ставить Node.js, npm или что-либо ещё. Netlify сам соберёт сайт. Делай по шагам:

### Шаг 1. Залить код в GitHub

1. Зайди на [github.com/new](https://github.com/new), создай пустой репозиторий (например, `ai-readiness`). Без README/gitignore.
2. На странице репозитория нажми **«uploading an existing file»** → перетащи **всё содержимое этой папки** (`app/`, `components/`, `lib/`, `locales/`, `package.json`, `netlify.toml` и т.д.) и нажми **Commit changes**.

   Альтернатива: установи [GitHub Desktop](https://desktop.github.com/), оно делает это в 3 клика.

### Шаг 2. Зарегистрировать ключи

- **SendGrid** ([sendgrid.com](https://sendgrid.com/)):
  1. Sign up → Email API → Integration Guide → Web API → Create API key
  2. Скопируй ключ (начинается с `SG.`)
  3. Settings → Sender Authentication → Single Sender Verification → добавь `info@asifibrahimov.com` (или другой свой адрес) и подтверди через письмо.
- **Airtable** ([airtable.com](https://airtable.com/)):
  1. Создай новую базу → таблицу `Leads` со столбцами (см. ниже).
  2. На [airtable.com/create/tokens](https://airtable.com/create/tokens) создай Personal Access Token с правами `data.records:write` и `data.records:read` на эту базу.
  3. Из URL базы скопируй Base ID (часть `app...` в адресе).
- **Calendly** ([calendly.com](https://calendly.com/)):
  1. Создай event-type «30-минутный звонок».
  2. Скопируй ссылку (например, `https://calendly.com/asifibrahimov/intro`) — её надо вставить в файл [components/CalendlyEmbed.tsx](components/CalendlyEmbed.tsx) в константу `CALENDLY_URL` через GitHub UI (просто открой файл → нажми карандаш → отредактируй → commit).

### Шаг 3. Поля Airtable

В таблице `Leads` должны быть эти столбцы (типы — стандартные):

| Поле | Тип |
|---|---|
| `Company`, `Email`, `Name`, `Size`, `Industry`, `Lang` | Single line text / Email |
| `Score`, `HoursSavedPerYear`, `MoneySavedUsd`, `WeeksToResults` | Number |
| `Category`, `PurchaseReadiness`, `NextStep` | Single line text |
| `RevenueMin`, `RevenueRealistic`, `RevenueMax` | Number |
| `Recommendations`, `Answers` | Long text |
| `SubmittedAt` | Date / DateTime |

### Шаг 4. Подключить к Netlify

1. [app.netlify.com](https://app.netlify.com/) → **Add new site** → **Import an existing project** → выбери GitHub-репозиторий.
2. Netlify автоматически прочитает `netlify.toml` и поставит правильные build-команды. Просто нажми **Deploy site**.
3. Когда сайт задеплоится (~2 минуты), зайди в **Site settings → Environment variables → Add a variable** и добавь:

| Имя | Значение |
|-----|----------|
| `SENDGRID_API_KEY` | `SG....` |
| `SENDGRID_FROM` | `AI Readiness <info@asifibrahimov.com>` |
| `AIRTABLE_API_KEY` | твой PAT |
| `AIRTABLE_BASE_ID` | `app...` |
| `AIRTABLE_TABLE_NAME` | `Leads` |

4. После добавления переменных — **Deploys → Trigger deploy → Deploy site** (чтобы пересобрать с новыми ключами).

### Шаг 5. Кастомный домен (опционально)

Site settings → Domain management → Add custom domain. Дальше Netlify проведёт через DNS-настройки и автоматически выпустит Let's Encrypt сертификат.

---

## ✅ Что проверить после деплоя

1. Открыть сайт — должна быть hero-страница на твоём языке (по `navigator.language`).
2. Переключение `AZ / RU / EN` в верхнем правом углу.
3. Кликнуть «Начать оценку» → заполнить форму → пройти 10 вопросов.
4. На финальном экране должны появиться: бейдж категории, балл, 3 метрики, **Calendly-виджет** ниже.
5. Проверить почту (`info@asifibrahimov.com`) — должны прийти **два письма**: одно тебе как пользователю на введённый email, второе тебе как владельцу с коммерческим отчётом.
6. Проверить Airtable — новая запись в `Leads`.

---

## Структура проекта

```
app/
  page.tsx              → auto-detect lang → /az | /ru | /en
  [lang]/
    page.tsx            → Hero
    layout.tsx
    assessment/page.tsx → 10 questions
    result/page.tsx     → Result + Calendly
  api/
    submit/route.ts     → POST /api/submit (SendGrid + Airtable)
  layout.tsx, globals.css

components/
  Assessment.tsx        → intake + 10-step flow
  QuestionCard.tsx
  ProgressBar.tsx
  ResultCard.tsx        → animated reveal + metrics
  CalendlyEmbed.tsx
  HeroReveal.tsx
  LanguageSwitcher.tsx

lib/
  scoring.ts            → 0-100 → Starter/Explorer/Adopter/Leader + economy
  scoring.test.ts       → optional unit tests
  insights.ts           → strengths/growth/quick-wins/roadmap (3 langs)
  email-templates.ts    → HTML emails (Outlook-safe)
  send-email.ts         → SendGrid wrapper
  airtable.ts           → save lead (soft-fail)
  validate.ts           → input validation
  i18n.ts, types.ts

locales/                → az.json, ru.json, en.json
netlify.toml            → @netlify/plugin-nextjs
```

---

## Изменить контент без Node.js

Открываешь файл прямо на GitHub → 🖉 (карандаш) → редактируешь → commit. Netlify пересоберёт сайт автоматически.

- **Тексты, вопросы, варианты ответов:** [locales/az.json](locales/az.json), [locales/ru.json](locales/ru.json), [locales/en.json](locales/en.json)
- **Веса scoring:** [lib/scoring.ts](lib/scoring.ts) (константы `Q1_MAX`, `Q2_MAX`, …)
- **Рекомендуемые продукты и цены:** [lib/scoring.ts](lib/scoring.ts) (`PRODUCT_PRICES`)
- **Calendly URL:** [components/CalendlyEmbed.tsx](components/CalendlyEmbed.tsx) (`CALENDLY_URL`)
- **Цвета / шрифты:** [tailwind.config.ts](tailwind.config.ts), [app/globals.css](app/globals.css)

---

## v2 идеи (не сейчас)

- PDF-версия отчёта (`@react-pdf/renderer`)
- Личный кабинет / повторные оценки
- Сравнение с бенчмарками по отрасли
- A/B-тест количества вопросов

---

**Контакт:** info@asifibrahimov.com
