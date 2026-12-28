# MalPop — Official Web Hub

One clean home for the **MalPop (말팝)** flagship sites — live in your browser, no install needed.

- **Hub** → https://malpop.com/
- **MalPop Korean** (global learners · 10 languages · 15 tabs · Global Search 9,330 · 1,000 dialects · 800 survival · 3,000 core patterns with 4,000 examples · 200 regional comparisons · 2,000 essential words + 10 word songs · 500 slang · 630 K-cinema incl. K-Noir 30 · 100 K-Pop fan lines · 100-song K-Pop mini-album Vol. 1–3 · 100-set Nunchi Tone Slider + Tone Lab Quiz · 140 Business · 300 Humor · 200 Natural · 200 Love & Rizz lines · 🎧 Hands-Free Radio · Korea Top 30 Places · K-Food 30 · 1,500 cultural tips · Korea Survival Kit · emergency numbers 112·119·1330·1339·114 & 9:16 lock-screen wallpaper) → https://korean.malpop.com/
- **말팝 (MalPop KR)** (Korean speakers · 10 learning languages · 13,000 situation lines · 3,000 patterns / 6,000 examples · 2,000 words · 500 culture, humor & hidden-meaning packs · 200 Konglish & literal-translation corrections · Overseas Travel Survival Kit 10 countries · 140 workplace & business packs · 100 Nunchi Tone Slider sets · 30 rhythm songs · 10 real chats · 70-question quiz · 13 AI tutors · daily 3-minute quest · Review Notebook (SRS) · Nunchi Tone Quiz · integrated search 19,110 items) → https://kr.malpop.com/
- **MalPop Japanese** (v2.0 · 14 tabs · 10 UI languages EN·한국어·繁體中文·ES·VI·TH·FR·DE·ID·PT · 92 kana · 3,000 vocab · 3,000 patterns · 140 Business · 300 Humor · 200 Natural · 600 survival · 260 dialects · 100 Anime vs Real · 50 Vibe + Vibe Lab Quiz · 30 Rizz · Japan Top 30 · J-Food 30 · Pro 🎙️ voice search · Review Notebook (SRS) · emergency numbers & 9:16 wallpaper · global instant search 7,740) → https://jp.malpop.com/ (live since 2026-12-28; `japanese.malpop.com` is the previous domain)
- **MalPop Chinese** (v1.4 · 10 UI languages EN·한국어·日本語·ES·VI·TH·FR·DE·ID·PT · Pinyin & 4 tones · 3,000 vocab · 1,000 patterns · 400 survival · 160 Regional · 100 Textbook vs Real · 50 Vibe + Vibe Lab Quiz · 30 Rizz · China Top 30 · C-Food 30 · emergency numbers 110·120·119·122 & 9:16 wallpaper · Review Notebook (SRS)) → https://cn.malpop.com/
- **MalPop English** (v1.0 · 10 UI languages 한국어·日本語·中文·ES·VI·TH·FR·DE·ID·PT · 45 sounds · 500 vocab · 300 patterns · 240 survival · 100 US vs UK · 60 Textbook vs Real · 50 Vibe + Vibe Lab Quiz · 30 Rizz · Review Notebook (SRS) · 911·999·112 & 9:16 wallpaper) → https://en.malpop.com/

Legacy paths on this domain: `/korean/` (MalPop Korean v1.4) and `/app/` (말팝 v1.3.0) still work.

## What's here

| Path | What it is |
| --- | --- |
| `index.html`, `hub.css`, `hub.js` | Brand hub: 11-way language switch (EN / 日本語 / 中文 / ES / ID / VI / 한국어 / TH / PT / FR / DE, `localStorage: malpop_hub_lang_v1`), live Seoul vs Busan vs Jeolla vs Chungcheong vs Jeju sound teaser (4 phrases × 5 regions = 20 bundled MP3 clips, 1.0x / 0.75x), 1,220-line catalog — 500 slang + 600 original K-cinema cards + 100 K-Pop fan & concert cards + 20 dialect clips — with filter pills, show-all toggle, a random spotlight over all 1,220 lines, and a 4-track K-Pop sing-along mini-player (`assets/audio/kpop-song-01..04-dialects.mp3`), five flagship launcher cards in a balanced 2 + 3 grid (MalPop Korean · 말팝 KR · MalPop Japanese · MalPop Chinese · MalPop English) with equal-height hero launcher buttons (2 on top + 3 below, each with its 42px 3D hand-held-flag/globe mascot mini-icon on the left — 0.00px height delta across all 11 languages at 1280/1440 and 390/360), honest status, footer |
| `catalog-data.js` | The 1,220-line catalog data (500 slang · 600 original K-cinema lines · 100 K-Pop fan & concert lines · 4 dialect phrases × 5 regions), each entry translated across all 11 languages (EN / 日本語 / 中文 / ES / ID / VI / 한국어 / TH / PT / FR / DE). Rendered into `index.html` by `hub.js` so the HTML stays light. Bundled MP3s cover slang #001–#200 & cinema #1–#300 (620 clips with the 100 K-Pop lines and 20 dialect clips); slang 201–500 and cinema 301–600 play through the browser's Korean TTS voice (Web Speech ko-KR) — no 404 request. |
| `korean/` | Legacy path — MalPop Korean v1.4 web app (now standalone at https://korean.malpop.com/) |
| `app/` | Legacy path — 말팝 v1.3.0 web app (now standalone at https://kr.malpop.com/) |
| `assets/` | Hand-held miniature mascot set (added 2026-12-28): `malpop-3d-handflag-korean-512.webp` (hero badge · orange + hand-held Taegeukgi) · `malpop-3d-handflag-korean-256.webp` (MalPop Korean card icon · header/footer brand icon) · `malpop-3d-handglobe-kr-256.webp` (말팝 KR card icon · navy + hand-held globe) · `malpop-3d-handflag-jp-256.webp` (MalPop Japanese card icon · sakura beret + hand-held Japan flag) · `malpop-3d-handflag-china-256.webp` (MalPop Chinese card icon · BaoPop + hand-held China flag) · `malpop-3d-handflag-english-256.webp` (MalPop English card icon · MalPop-i + hand-held US flag) · `malpop-friend-baopop-256.webp` (earlier BaoPop icon, kept for caches) · `favicon-3d-32x32.png` + `favicon-3d-64x64.png` + `apple-touch-icon-3d-180.png` · 1200×630 OpenGraph image `og-malpop-3d.jpg`; previous 3D set (`malpop-3d-global-512.webp`, `malpop-3d-global-256.webp`, `malpop-3d-kr-256.webp`, `malpop-3d-avatar-256.webp`) plus Hanok café photo, wordmark, legacy 2D `malpop-logo-v2.png` / `malpop-mascot.png` / `og-hanok.png` (kept for external caches), `assets/audio/` 624 bundled MP3s |

Demo sites show a slim "Web preview — Google Play Closed Beta coming soon" banner with a back link to the hub.

The **MalPop Korean** app card carries a 📘 **2027 Real Korean Workbook** CTA strip (`$9.99` · 98p PDF + 50 Flashcards → https://malpopkorean.gumroad.com/l/2027-real-korean-workbook, new tab, `rel="noopener"`, 11-language i18n `wbTitle`·`wbSub`·`wbCta` in `WB_I18N`). It is shown only inside the MalPop Korean (global learners) card — never in the Korean-speaker 말팝 card.

## Deploy

GitHub Pages, branch `main`, root folder (`/`). Everything is static — no build step, no external requests.

Contact: onviatrading365@gmail.com · © 2026 Onvia / MalPop
