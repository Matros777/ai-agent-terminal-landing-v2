# AI Agent Terminal — лендинг v2 (VERCEL)

> ⚠️ **Это VERCEL-лендинг** (новая версия дизайна). Боевой адрес: **https://aiagentterminal.vercel.app/** — проект Vercel `aiagentterminal`.
> Основной сайт — **https://aiagentterminal.space/** — это **другой** репозиторий (`Matros777/ai-agent-terminal-landing`, хостинг Cloudflare Pages). Не путать: у них разные исходники, разные деплои и разные папки (`ai-agent-terminal-landing` и `ai-agent-terminal-landing-v2`).

## Структура

- Корень репозитория — то, что деплоится на Vercel: 14 страниц (7 EN + 7 RU: `/`, `/install/`, `/ollama/`, `/cron/`, `/coding/`, `/hiveos/`, `/vs-cloud/` и `/ru/...`), `assets/`, `vercel.json`, `sitemap.xml`, `robots.txt`, `llms.txt`, `404.html`. Vercel Root Directory = корень репозитория (папки `site/` больше нет).
- `social/card-en.png`, `social/card-ru.png` — исходники OG/Twitter-карточек 1200×630 (в сайте используются `assets/og-en.jpg` и `og-ru.jpg`).

## Деплой (Vercel)

- Проект Vercel: **`aiagentterminal`** → https://aiagentterminal.vercel.app/
- В `vercel.json` в корне — настройки маршрутов/заголовков.
- Через CLI: `vercel --prod` из корня репозитория (нужен вход в аккаунт Vercel).
- Или git-деплой: подключить этот репозиторий к проекту Vercel → push в `main` автоматически обновляет сайт.

## Важно про OG-карточки

- `assets/og-en.jpg`, `assets/og-ru.jpg` — новые карточки (скриншот интерфейса, стиль v2). На страницах `og:image` / `twitter:image` должны вести на `https://aiagentterminal.vercel.app/assets/...`.
- `canonical` и `hreflang` на страницах намеренно указывают на `https://aiagentterminal.space/...`.

## Прочее

- Детали и история: `C:\Users\vital\.config\opencode\MEMORY-VERCEL-LANDING.md` (память агента OpenCode).
- Сделано Грок Ботом (декабрь 2026).
