# MalPop — Official Web Hub

One clean home for the **MalPop (말팝)** apps — live in your browser, no install needed.

- **Hub** → https://malpop.com/
- **MalPop Korean** (global learners · 10 languages · 1,000 core patterns / 2,000 examples · 50 regional comparisons) → https://korean.malpop.com/
- **말팝 (MalPop)** (Korean speakers · 10 learning languages) → https://kr.malpop.com/

Legacy paths on this domain: `/korean/` (MalPop Korean v1.4) and `/app/` (말팝 v1.3.0) still work.

## What's here

| Path | What it is |
| --- | --- |
| `index.html`, `hub.css`, `hub.js` | Brand hub: 11-way language switch (EN / 日本語 / 中文 / ES / ID / VI / 한국어 / TH / PT / FR / DE, `localStorage: malpop_hub_lang_v1`), live Seoul vs Busan vs Jeolla vs Chungcheong vs Jeju sound teaser (4 phrases × 5 regions = 20 bundled MP3 clips, 1.0x / 0.75x), 470-line catalog — 200 slang + 150 original K-cinema cards + 100 K-Pop fan & concert cards + 20 dialect clips — with filter pills, show-all toggle, a random spotlight over all 470 lines, and a 4-track K-Pop sing-along mini-player (`assets/audio/kpop-song-01..04-dialects.mp3`), two app cards, honest status, footer |
| `catalog-data.js` | The 470-line catalog data (200 slang · 150 original K-cinema lines · 100 K-Pop fan & concert lines · 4 dialect phrases × 5 regions), each entry translated across all 11 languages (EN / 日本語 / 中文 / ES / ID / VI / 한국어 / TH / PT / FR / DE). Rendered into `index.html` by `hub.js` so the HTML stays light. |
| `korean/` | Legacy path — MalPop Korean v1.4 web app (now standalone at https://korean.malpop.com/) |
| `app/` | Legacy path — 말팝 v1.3.0 web app (now standalone at https://kr.malpop.com/, v1.4.0) |
| `assets/` | Logo, mascot, wordmark, Hanok café photo, 1200×630 OpenGraph image (`og-hanok.png`) |

Both demos show a slim "Web preview — Google Play Closed Beta coming soon" banner with a back link to the hub.

The **MalPop Korean** app card carries a 📘 **2027 Real Korean Workbook** CTA strip (`$9.99` · 98p PDF + 50 Flashcards → https://malpopkorean.gumroad.com/l/2027-real-korean-workbook, new tab, `rel="noopener"`, 11-language i18n `wbTitle`·`wbSub`·`wbCta` in `WB_I18N`). It is shown only inside the MalPop Korean (global learners) card — never in the Korean-speaker 말팝 card.

## Deploy

GitHub Pages, branch `main`, root folder (`/`). Everything is static — no build step, no external requests.

Contact: onviatrading365@gmail.com · © 2026 Onvia / MalPop
