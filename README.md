# 🏗 СтройРесурс — лендинг строительной компании

Адаптивный лендинг под ключ для строительной/ремонтной компании: hero с оффером,
услуги, **интерактивный калькулятор стоимости**, галерея работ, преимущества,
отзывы, форма заявки (замер) с отправкой **без бэкенда**, карта, клик-по-телефону
и плавающая кнопка WhatsApp.

> Чистый стек: **HTML5 + CSS3 (Custom Properties, Grid/Flex) + vanilla JS (ES-модули)**.
> Без фреймворков и сборки — легко править и бесплатно хостить на GitHub Pages.

![Превью лендинга](assets/img/og-cover.png)

## ✨ Возможности

- 📱 Адаптив mobile-first (360 / 768 / 1280px), мобильное меню-бургер.
- ♿ Доступность WCAG 2.2 AA: skip-link, `:focus-visible`, ARIA, `prefers-reduced-motion`.
- ⚡ Перформанс: `loading="lazy"`, `decoding="async"`, `preconnect` к шрифтам, инлайн-SVG.
- 🔍 SEO: уникальные meta, Open Graph, JSON-LD (`schema.org/GeneralContractor`), `sitemap.xml`, `robots.txt`.
- 🧮 Калькулятор стоимости ремонта (площадь × тип + доп. работы) на чистом JS.
- ✉️ Форма заявки: валидация, honeypot-антиспам, модальное окно «Спасибо», отправка через `fetch` без перезагрузки.
- 🎯 Цель Lighthouse (mobile): Performance ≥ 90, A11y ≥ 95, SEO = 100.

## 📁 Структура

```
construction-landing/
├── index.html              # разметка (семантические лендмарки)
├── css/
│   ├── tokens.css          # дизайн-токены (цвета, типографика, отступы)
│   └── style.css           # стили лендинга
├── js/
│   ├── main.js             # меню, калькулятор, reveal-анимации
│   └── form.js             # отправка формы + валидация + модалка
├── assets/img/             # реальные фото (Unsplash) + обложка
├── assets/shots/           # секционные скриншоты для портфолио
├── .github/workflows/deploy.yml  # авто-деплой на GitHub Pages
├── site.webmanifest · robots.txt · sitemap.xml
└── README.md
```

## 📨 Как работает форма заявки (2 способа без сервера)

Лендинг можно подключить к приёму заявок **без своего бэкенда**. Реализованы два варианта:

### Вариант 1 (по умолчанию) — FormSubmit (заявки на email)

[FormSubmit](https://formsubmit.co) — бесплатно, без регистрации.

1. В `index.html` найдите форму и замените email в `action`:
   ```html
   <form ... action="https://formsubmit.co/ВАШ_EMAIL@mail.ru" method="POST">
   ```
2. Первая отправка придёт с письмом-подтверждением — нажмите ссылку в нём один раз.
3. Готово: все заявки падают на почту. JS отправляет через AJAX (без перезагрузки),
   а если JS отключён — форма уйдёт обычным POST (ничего не потеряется).

### Вариант 2 — Telegram-бот (заявки в чат)

Заявки будут приходить мгновенно в Telegram.

1. Откройте [@BotFather](https://t.me/BotFather) → `/newbot` → получите **токен** вида `123456:ABC-DEF...`.
2. Узнайте свой **chat_id**: напишите боту [@userinfobot](https://t.me/userinfobot) — он пришлёт ваш id.
3. В `js/form.js` впишите токен и chat_id и включите режим:
   ```js
   const TELEGRAM = { enabled: true, token: "123456:ABC...", chatId: "123456789" };
   ```
> ⚠️ Токен в публичном репозитории виден всем. Для демо/лида это приемлемо, но для
> продакшена спрячьте отправку за прокси (Google Apps Script или Cloudflare Worker) —
> пример прокси есть в README соседних проектов портфолио.

---

## 🚀 Деплой на GitHub Pages — пошагово (для нулевого опыта)

> Нужны: установленный [Git](https://git-scm.com/downloads) и аккаунт на [GitHub](https://github.com).
> Команды вводятся в **PowerShell** (Windows) в папке проекта.

### Шаг 1. Инициализируем Git-репозиторий

```powershell
cd "путь\к\construction-landing"   # перейти в папку проекта
git init                            # создать локальный репозиторий
git add .                           # добавить все файлы в индекс
git commit -m "Initial commit: лендинг СтройРесурс"   # первый коммит
```
- `git init` — создаёт скрытую папку `.git`, где хранится история.
- `git add .` — точка значит «все файлы текущей папки».
- `git commit -m "..."` — сохраняет снимок (коммит) с подписью.

### Шаг 2. Создаём репозиторий на GitHub

**Способ А — через сайт (проще):**
1. GitHub → кнопка **New** (зелёная) → имя репозитория: `construction-landing`.
2. **Public**, БЕЗ галочек «Add README/.gitignore/license» (они у нас уже есть).
3. **Create repository** → GitHub покажет адрес вида `https://github.com/bladsvytro/construction-landing.git`.

**Способ Б — через GitHub CLI** (если установлен [gh](https://cli.github.com)):
```powershell
gh repo create construction-landing --public --source=. --remote=origin --push
```
(этот способ сразу делает шаги 3 и 4 — можно пропустить их).

### Шаг 3. Связываем локальную папку с GitHub и пушим

```powershell
git branch -M main                                  # назвать ветку main
git remote add origin https://github.com/bladsvytro/construction-landing.git
git push -u origin main                             # отправить код на GitHub
```
- `remote add origin <url>` — «origin» это псевдоним адреса вашего репозитория.
- `push -u origin main` — заливает ветку `main` и запоминает связь (дальше просто `git push`).

### Шаг 4. Включаем GitHub Pages

1. Репозиторий на GitHub → **Settings** → слева **Pages**.
2. **Build and deployment → Source:** выберите **GitHub Actions**.
   (В репо уже лежит `.github/workflows/deploy.yml` — он задеплоит автоматически.)
3. Подождите 1–2 минуты. Сайт будет доступен по адресу:
   **`https://bladsvytro.github.io/construction-landing/`**

> Альтернатива без Actions: Source = «Deploy from a branch» → ветка `main`, папка `/ (root)`.

### Шаг 5. Обновление сайта в будущем

```powershell
git add .
git commit -m "Правки: текст и фото"
git push
```
GitHub Actions сам пересоберёт и обновит сайт за ~1 минуту.

### Шаг 6 (необязательно). Свой домен (site.ru)

1. В **Settings → Pages → Custom domain** впишите `site.ru` → **Save**.
   (GitHub создаст файл `CNAME` в репозитории.)
2. У регистратора домена добавьте DNS-записи:
   - `A` записи на IP GitHub: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - и/или `CNAME` для `www` → `bladsvytro.github.io`
3. Вернитесь в Pages, дождитесь проверки DNS и включите **Enforce HTTPS**.

---

## 🧪 Локальный запуск

Файлы статические — можно открыть `index.html` двойным кликом. Но для корректной
работы ES-модулей лучше поднять локальный сервер:

```powershell
# Python (есть на большинстве машин)
python -m http.server 5500
# затем откройте http://localhost:5500
```

## ✅ Проверка качества (Lighthouse)

Chrome → DevTools (F12) → вкладка **Lighthouse** → Analyze page load (Mobile).
Цели: Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO = 100.

## 📝 Что заменить под клиента

- Телефон (`tel:+7...`), email, адрес и координаты карты (`yandex/map-widget`).
- Тексты, цены в калькуляторе (`js/main.js` через `<option value>`).
- Фото в `assets/img/` (реальные фото Unsplash; при желании замените на свои).
- Email/Telegram в форме (см. раздел выше).

## 📄 Лицензия

MIT — см. [LICENSE](LICENSE).
