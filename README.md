# ai-agent-terminal-landing-v2

Second site of AI Agent Terminal (Vercel): practical automation scenarios.
The official product site is https://aiagentterminal.space/ (install, download, product pages).

## Structure

- `/` and `/ru/` — automate repetitive tasks with AI (EN) / автоматизация рутинных задач (RU)
- `/docker-volume-backup/` — backup and restore Docker volumes
- `/lm-studio/` — LM Studio local server connected to Docker
- `/analyze-csv/` — analyze CSV with AI
- `/ai-code-documentation/` — documentation from code
- `/ollama-multi-gpu/` — Ollama on multiple GPUs
- `/llm-api-cost/` — LLM API pricing calculator
- same six guides under `/ru/`

`vercel.json` has 308 redirects from the previous blueprint addresses
(`/install/`, `/ollama/`, `/cron/`, `/coding/`, `/hiveos/`, `/vs-cloud/` and `/ru/...`) to the new ones.

## Rules

- One topic belongs to one domain: basic install and product pages live on aiagentterminal.space, scenarios live here.
- Canonical and hreflang stay inside this domain; sitemap lists only the 14 canonical URLs.
- Pages are generated from the content sources kept outside this repo; edit HTML directly here if needed.

## Deploy

Pushing to `main` deploys to Vercel (root directory = repository root).
