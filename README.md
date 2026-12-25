# MalPop — Official Web Hub

One clean home for the **MalPop (말팝)** apps — live in your browser, no install needed.

- **Hub** → https://malpop.com/
- **MalPop Korean** (global learners · EN · 日本語 · 繁體中文) → https://malpop.com/korean/
- **말팝 (MalPop)** (Korean speakers · EN · 中文 · 日本語) → https://malpop.com/app/

## What's here

| Path | What it is |
| --- | --- |
| `index.html`, `hub.css`, `hub.js` | Brand hub: 11-way language switch (EN / 日本語 / 中文 / ES / ID / VI / 한국어 / TH / PT / FR / DE, `localStorage: malpop_hub_lang_v1`), live Seoul vs Busan vs Jeolla vs Chungcheong vs Jeju sound teaser (4 phrases × 5 regions = 20 bundled MP3 clips, 1.0x / 0.75x), 180-line catalog — 100 slang + 60 original K-cinema cards + 20 dialect clips — with filter pills, show-all toggle and a random spotlight over all 180 lines, two app cards, honest status, footer |
| `catalog-data.js` | The 180-line catalog data (100 slang · 60 original K-cinema lines · 4 dialect phrases × 5 regions), each entry translated across all 11 languages (EN / 日本語 / 中文 / ES / ID / VI / 한국어 / TH / PT / FR / DE). Rendered into `index.html` by `hub.js` so the HTML stays light. |
| `korean/` | MalPop Korean web demo — 100 regional dialects, 50 survival phrases, 20 compare sets (EN / 日本語 / 中文) |
| `app/` | 말팝 (MalPop) web demo — 3,000 situation lines, 300 core patterns, 6 AI tutors, 3-step repeat loop |
| `assets/` | Logo, mascot, wordmark, Hanok café photo, 1200×630 OpenGraph image (`og-hanok.png`) |

Both demos show a slim "Web preview — Google Play Closed Beta coming soon" banner with a back link to the hub.

## Deploy

GitHub Pages, branch `main`, root folder (`/`). Everything is static — no build step, no external requests.

Contact: onviatrading365@gmail.com · © 2026 Onvia / MalPop
