# AI Agent Terminal — лендинг v2 (VERCEL)

> ⚠️ **Это VERCEL-лендинг** (новая версия дизайна). Боевой адрес: **https://aiagentterminal.vercel.app/** — проект Vercel `aiagentterminal`.
> Основной сайт — **https://aiagentterminal.space/** — это **другой** репозиторий (`Matros777/ai-agent-terminal-landing`, хостинг Cloudflare Pages). Не путать: у них разные исходники, разные деплои и разные папки (`ai-agent-terminal-landing` и `ai-agent-terminal-landing-v2`).

## Структура

- `site/` — то, что деплоится на Vercel: 12 страниц (6 EN + 6 RU: `/`, `/install/`, `/ollama/`, `/cron/`, `/coding/`, `/hiveos/` и `/ru/...`), `assets/`, `vercel.json`, `sitemap.xml`, `robots.txt`, `llms.txt`, `404.html`.
- `social/card-en.png`, `social/card-ru.png` — исходники OG/Twitter-карточек 1200×630 (в сайте используются `site/assets/og-en.jpg` и `og-ru.jpg`).

## Деплой (Vercel)

- Проект Vercel: **`aiagentterminal`** → https://aiagentterminal.vercel.app/
- В `site/vercel.json` — настройки маршрутов/заголовков.
- Через CLI: `vercel --prod` из папки `site/` (нужен вход в аккаунт Vercel).
- Или git-деплой: подключить этот репозиторий к проекту Vercel → push в `main` автоматически обновляет сайт.

## Важно про OG-карточки

- `site/assets/og-en.jpg`, `site/assets/og-ru.jpg` — новые карточки (скриншот интерфейса, стиль v2). На страницах `og:image` / `twitter:image` должны вести на `https://aiagentterminal.vercel.app/assets/...`.
- `canonical` и `hreflang` на страницах намеренно указывают на `https://aiagentterminal.space/...`.

## Прочее

- Детали и история: `C:\Users\vital\.config\opencode\MEMORY-VERCEL-LANDING.md` (память агента OpenCode).
- Сделано Грок Ботом (декабрь 2026).
