# MalPop — Official Web Hub

One clean home for the **MalPop (말팝)** apps — live in your browser, no install needed.

- **Hub** → https://malpop.com/
- **MalPop Korean** (global learners · 10 languages · 1,000 dialects · 800 survival · 1,000 core patterns / 2,000 examples · 200 regional comparisons · 2,000 essential words · 500 slang · 600 K-cinema · 100 K-Pop fan lines · 100-song K-Pop mini-album Vol. 1–3 · 100-set Nunchi Tone Slider · Korea Top 20 Places · K-Food 20 · 1,500 cultural tips · Korea Survival Kit) → https://korean.malpop.com/
- **말팝 (MalPop)** (Korean speakers · 10 learning languages · 13,000 situation lines · 3,000 patterns / 6,000 examples · 2,000 words · 100 culture & humor packs · 200 Konglish & literal-translation corrections · Overseas Travel Survival Kit 10 countries · 140 workplace & business packs · 100 Nunchi Tone Slider sets · 30 rhythm songs · 10 real chats · 70-question quiz · 13 AI tutors) → https://kr.malpop.com/

Legacy paths on this domain: `/korean/` (MalPop Korean v1.4) and `/app/` (말팝 v1.3.0) still work.

## What's here

| Path | What it is |
| --- | --- |
| `index.html`, `hub.css`, `hub.js` | Brand hub: 11-way language switch (EN / 日本語 / 中文 / ES / ID / VI / 한국어 / TH / PT / FR / DE, `localStorage: malpop_hub_lang_v1`), live Seoul vs Busan vs Jeolla vs Chungcheong vs Jeju sound teaser (4 phrases × 5 regions = 20 bundled MP3 clips, 1.0x / 0.75x), 1,220-line catalog — 500 slang + 600 original K-cinema cards + 100 K-Pop fan & concert cards + 20 dialect clips — with filter pills, show-all toggle, a random spotlight over all 1,220 lines, and a 4-track K-Pop sing-along mini-player (`assets/audio/kpop-song-01..04-dialects.mp3`), two app cards, honest status, footer |
| `catalog-data.js` | The 1,220-line catalog data (500 slang · 600 original K-cinema lines · 100 K-Pop fan & concert lines · 4 dialect phrases × 5 regions), each entry translated across all 11 languages (EN / 日本語 / 中文 / ES / ID / VI / 한국어 / TH / PT / FR / DE). Rendered into `index.html` by `hub.js` so the HTML stays light. Bundled MP3s cover slang #001–#200 & cinema #1–#300 (620 clips with the 100 K-Pop lines and 20 dialect clips); slang 201–500 and cinema 301–600 play through the browser's Korean TTS voice (Web Speech ko-KR) — no 404 request. |
| `korean/` | Legacy path — MalPop Korean v1.4 web app (now standalone at https://korean.malpop.com/) |
| `app/` | Legacy path — 말팝 v1.3.0 web app (now standalone at https://kr.malpop.com/) |
| `assets/` | 3D **말팝이** mascot set (official character, added 2026-12-27): `malpop-3d-global-512.webp` (hero badge · orange + Korean flag) · `malpop-3d-global-256.webp` (MalPop Korean card icon) · `malpop-3d-kr-256.webp` (말팝 card icon · navy + 10 flags) · `malpop-3d-avatar-256.webp` (header/footer brand icon) · `favicon-3d-32x32.png` + `favicon-3d-64x64.png` + `apple-touch-icon-3d-180.png` · 1200×630 OpenGraph image `og-malpop-3d.jpg`; plus Hanok café photo, wordmark, legacy 2D `malpop-logo-v2.png` / `malpop-mascot.png` / `og-hanok.png` (kept for external caches), `assets/audio/` 624 bundled MP3s |

Both demos show a slim "Web preview — Google Play Closed Beta coming soon" banner with a back link to the hub.

The **MalPop Korean** app card carries a 📘 **2027 Real Korean Workbook** CTA strip (`$9.99` · 98p PDF + 50 Flashcards → https://malpopkorean.gumroad.com/l/2027-real-korean-workbook, new tab, `rel="noopener"`, 11-language i18n `wbTitle`·`wbSub`·`wbCta` in `WB_I18N`). It is shown only inside the MalPop Korean (global learners) card — never in the Korean-speaker 말팝 card.

## Deploy

GitHub Pages, branch `main`, root folder (`/`). Everything is static — no build step, no external requests.

Contact: onviatrading365@gmail.com · © 2026 Onvia / MalPop
