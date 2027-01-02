/* MalPop unified hub — 11-language switcher (EN/JA/ZH/ES/ID/VI/KO/TH/PT/FR/DE) + 1,220-line catalog (500 slang · 600 K-cinema · 100 K-Pop · 4×5 dialect clips · 620 bundled audio clips) + 4-track K-Pop sing-along */
(function () {
  'use strict';

  var LANG_KEY = 'malpop_hub_lang_v1';
  var LANGS = ['en', 'ja', 'zh', 'es', 'id', 'vi', 'ko', 'th', 'pt', 'fr', 'de'];

  /* Native language names (listbox options + [🌐 {language} ▾] pill) & localized picker label */
  var NATIVE_LANG_NAME = { en: 'English', ja: '日本語', zh: '中文', es: 'Español', id: 'Bahasa Indonesia', vi: 'Tiếng Việt', ko: '한국어', th: 'ไทย', pt: 'Português', fr: 'Français', de: 'Deutsch' };
  var LANG_PICKER_ARIA = { en: 'Choose language', ja: '言語を選ぶ', zh: '選擇語言', es: 'Elegir idioma', id: 'Pilih bahasa', vi: 'Chọn ngôn ngữ', ko: '언어 선택', th: 'เลือกภาษา', pt: 'Escolher idioma', fr: 'Choisir la langue', de: 'Sprache wählen' };

  /* Browser tag → hub code: ko*, ja*, zh* (zh-CN / zh-TW / zh-Hant / zh-Hans) → zh, es*, id* (incl. legacy in*), vi*, th*, pt*, fr*, de*; anything else → null */
  function matchLang(tag) {
    if (!tag) return null;
    var p = String(tag).toLowerCase().replace('_', '-').split('-')[0];
    if (p === 'in') p = 'id';
    return LANGS.indexOf(p) !== -1 ? p : null;
  }

  /* First-visit language: 1) URL ?lang=xx (test / share link) → 2) picker choice saved in localStorage → 3) phone / browser language → 4) English */
  function detectInitialLang() {
    var q = null;
    try { q = new URLSearchParams(window.location.search).get('lang'); } catch (e) {
      var m = /[?&]lang=([^&#]+)/.exec(window.location.search || '');
      q = m ? decodeURIComponent(m[1]) : null;
    }
    var fromUrl = matchLang(q);
    if (fromUrl) return { lang: fromUrl, source: 'url' };
    var stored = null;
    try { stored = window.localStorage.getItem(LANG_KEY); } catch (e2) { /* private mode */ }
    if (stored && LANGS.indexOf(stored) !== -1) return { lang: stored, source: 'stored' };
    var prefs = [];
    try {
      if (navigator.languages && navigator.languages.length) prefs = Array.prototype.slice.call(navigator.languages);
      else if (navigator.language) prefs = [navigator.language];
    } catch (e3) { /* ignore */ }
    for (var i = 0; i < prefs.length; i++) {
      var hit = matchLang(prefs[i]);
      if (hit) return { lang: hit, source: 'auto' };
    }
    return { lang: 'en', source: 'default' };
  }

  /* ───────── Static UI strings ───────── */
  var I18N = {
    "en": {
      "docTitle": "MalPop — Real Korean, Japanese, Chinese & English in 10 Languages & 말팝 10-Language Talk in 1 Minute a Day",
      "docDesc": "MalPop — 12 live sites, one hub — 12 / 12 LIVE, 201,830 searchable items and 219,346 native AI MP3 in 10 UI languages: Korean, 10-language talk for Koreans, Japanese, Chinese, English, Spanish, French, German, Italian, Tagalog, Vietnamese and Portuguese. Live web demos — no install, no sign-up.",
      "tile1": "Korean for Foreigners",
      "tile2": "10 Languages for Koreans",
      "tile3": "Japanese",
      "tile4": "Chinese",
      "tile5": "English",
      "tile6": "Spanish",
      "tile7": "French",
      "tile8": "German",
      "tile9": "Italian",
      "tile10": "Tagalog",
      "tile11": "Vietnamese",
      "tile12": "Portuguese",
      "heroH1": "Not a phrasebook —<br><span class=\"hl\">the language for your next scene.</span>",
      "heroTrust": "201,830 items · 219,346 native AI MP3 · 10 UI languages · by ONVIA",
      "heroUi": "<span class='hero-ui-k'>10 UI languages</span> — learn in yours, with your own pronunciation",
      "gUi": "10 UI languages · in yours",
      "heroLive": "MalPop Edition",
      "gLive": "LIVE",
      "gEs": "Spain vs Mexico / LatAm 400",
      "gFr": "Paris vs Québec · Belgium · South 400",
      "gDe": "Germany vs Austria vs Switzerland 400",
      "gIt": "Rome · Milan · Naples · Sicily 400",
      "gTl": "Tagalog vs Taglish · Bisaya 400",
      "gVi": "Hanoi vs Saigon vs Da Nang 400",
      "gPt": "Brazil vs Portugal 400",
      "teaserKicker": "TRY IT NOW · NO INSTALL",
      "teaserTitle": "Seoul vs Busan vs Jeolla vs Chungcheong vs Jeju",
      "teaserSub": "Same phrase, five flavors. Pick a phrase, tap a region, and press play — real Korean audio plays in every browser, even in-app.",
      "teaserPick1": "1 · Pick a phrase",
      "teaserPick2": "2 · Pick a region",
      "ttsNote": "Real Korean audio clips — plays in every browser, even inside in-app browsers.",
      "play1x": "1.0x Listen",
      "playSlow": "0.75x Slow",
      "playing": "Playing…",
      "tapAgain": "Tap again to play audio",
      "ttsUnsupported": "This browser can't play audio — read the phonetic out loud",
      "sPlay1x": "1.0x",
      "sPlaySlow": "0.75x",
      "slangKicker": "K-DRAMA VIRAL SLANG · TAP TO HEAR",
      "slangTitle": "Viral K-Drama & Slang Reactions (500)",
      "slangSub": "The 500 reactions and everyday lines that blow up every K-drama and Reel. Tap a card and hear real Korean — 1.0x or 0.75x slow.",
      "cinemaKicker": "K-CINEMA VIBES · ORIGINAL LINES",
      "cinemaTitle": "K-Cinema Vibes — 600 Original Lines",
      "cinemaSub": "Six hundred original lines with big K-drama energy (not from any real movie). Tap and deliver them with your best main-character voice.",
      "randomTitle": "Feeling lucky? Roll a Korean line.",
      "randomSub": "One tap picks from all 1,220 lines — 500 slang, 600 K-cinema, 100 K-Pop & 20 dialect clips (620 with audio clips, the newest via browser voice) — and plays it out loud.",
      "randomBtn": "Surprise me",
      "slFilterAll": "All (500)",
      "slFilterOmg": "OMG",
      "slFilterFood": "Food & Fun",
      "slFilterMood": "Mood",
      "slFilterTrend": "Trend",
      "cnFilterAll": "All (600)",
      "cnFilterRomance": "Romance",
      "cnFilterDrama": "Drama",
      "cnFilterComfort": "Comfort",
      "showAllSlang": "Show all 500 ↓",
      "showAllCinema": "Show all 600 ↓",
      "showLess": "Show less ↑",
      "spotKicker": "🎲 Random pick",
      "spotKindSlang": "Viral Slang",
      "spotKindCinema": "K-Cinema Vibe",
      "spotKindDialect": "Dialect Clip",
      "spotAgain": "Try another",
      "spotPlay1x": "1.0x Listen",
      "spotPlaySlow": "0.75x Slow",
      "appsKicker": "12 / 12 LIVE · 201,830",
      "appsTitle": "All 12 sites worldwide",
      "appsSub": "All 12 sites are live today — 201,830 searchable items and 219,346 native AI MP3 in 10 UI languages. No install, no sign-up.",
      "c1Tag": "FOR GLOBAL LEARNERS",
      "c1Live": "LIVE · Web demo open",
      "c1Desc": "Real Korean you actually hear on the street — 19 tabs with Global Search across 16,090 items: 1,000 regional dialects from Seoul to Jeju, 1,800 travel survival phrases, 4,000 core patterns with 5,000 examples, 630 K-cinema lines, 100 K-Pop fan & concert lines, a 100-song K-Pop mini-album, 100 Nunchi Tone sets, 200 business packs, 300 humor packs, 200 natural rewrites, Korea Top 30 Places and K-Food 30 — plus one-tap emergency numbers and a 9:16 lock-screen wallpaper, in 10 learner languages.",
      "c1F1": "1,000 regional dialects (5 regions × 200) — Seoul · Busan · Jeolla · Chungcheong · Jeju",
      "c1F2": "1,800 travel survival phrases (26 everyday categories)",
      "c1F3": "4,000 core Korean patterns with 5,000 examples",
      "c1F4": "200 regional comparison sets (1,000 sentences)",
      "btnDemo": "Live Web Demo",
      "btnPrivacy": "Privacy Policy",
      "c1Note": "On iPhone? The web demo works today. The iOS app is coming soon.",
      "c2Tag": "FOR KOREAN SPEAKERS",
      "c2Desc": "1-minute real conversation for Korean speakers — 14,000 situation & conversation lines in 10 learning languages (EN, 中文, 日本語, ES, VI, TH, FR, DE, ID, PT), 1,000 global flirting lines, 3,000 core patterns with 6,000 examples, 5,000 essential words, 500 culture & humor packs, 200 Konglish & literal-translation corrections, a travel survival kit for 10 countries, 200 workplace & business packs, 100 Nunchi Tone Slider sets, 30 rhythm songs, 10 real chats, 13 AI tutors, a 3-minute daily quest, a review notebook and an integrated search across 24,270 items.",
      "c2F1": "14,000 situation & conversation lines in 10 languages",
      "c2F2": "1,000 global flirting / dating lines (10 languages × 100)",
      "c2F3": "3,000 core patterns with 6,000 examples · 3-step repeat loop",
      "c2F4": "5,000 essential vocabulary words (10 languages × 500 · 25 topics) + 50 illustrations",
      "c2Note": "Works on any phone browser — Android, iPhone, PC.",
      "statusKicker": "WHERE THINGS STAND",
      "statusTitle": "Release Status",
      "s1Title": "12 languages · Use on the web now",
      "s1Text": "Start right in your browser — no install, no sign-up.",
      "oneTitle": "ONE store · MalPop (KR) on sale now",
      "oneText": "MalPop (KR) is officially on sale on ONE store, released under the ONVIA Co., Ltd. corporate account. Open the link below to get it.",
      "oneCta": "View on ONE store →",
      "s2Title": "Google Play · 12 apps in production review in 178 countries",
      "s2Text": "The 12 apps are in production review in 178 countries under the ONVIA Co., Ltd. corporate account. Store links will open here once approved.",
      "s3Title": "App Store · Corporate enrollment under review",
      "s3Text": "We have applied for Apple Developer corporate enrollment and will release the apps progressively once approved. For now, add MalPop to your home screen from Safari and use it right away.",
      "footKorean": "MalPop Korean — Web",
      "footMalpop": "말팝 (MalPop) — Web",
      "footPrivacyMalpop": "말팝 Privacy",
      "footContact": "Contact · support@malpop.com",
      "c1F5": "500 slang + 630 K-cinema lines (incl. K-Noir 30) + 100 K-Pop fan & concert lines + 1,500 cultural tips",
      "c1Langs": "10 learner languages · EN, 日本語, 中文, ES, ID, VI, TH, PT, FR, DE",
      "c1Stat1": "10 languages",
      "c1Stat2": "Search 16,090",
      "c1Stat3": "4,000 patterns",
      "c1Stat4": "6,000 words",
      "c1Stat5": "200 business",
      "c1Stat6": "300 humor",
      "c2F5": "500 culture, humor & hidden-meaning packs (10 countries × 50)",
      "c2Langs": "10 learning languages · EN, 中文, 日本語, ES, VI, TH, FR, DE, ID, PT",
      "c2Stat1": "10 languages",
      "c2Stat2": "Search 24,270",
      "c2Stat3": "14,000 lines",
      "c2Stat4": "3,000 patterns",
      "c2Stat5": "5,000 words",
      "c2Stat6": "500 humor",
      "c1F6": "6,000 essential words (35 topics) + 10 word songs",
      "c1F7": "100-song K-Pop mini-album (Vol. 1 · Vol. 2 · Vol. 3) + 4 sing-along songs · 120 quiz questions",
      "c1F8": "Korea Survival Kit (Pro Bonus) — 12 must-have Korea apps + emergency numbers 112 · 119 · 1330 · 1339 · 114",
      "c1Stat7": "200 natural",
      "c1Stat8": "1,000 dialects",
      "c1Stat9": "1,800 survival",
      "c1Stat10": "630 K-cinema",
      "c2F6": "30 rhythm learning songs across 10 languages",
      "c2F7": "10 interactive 1-minute real chats — café, airport, hotel, meeting, shopping, restaurant, taxi, hospital, date, phone",
      "c2F8": "13 AI tutors — 6 for English, Chinese & Japanese + 7 for Spanish, Vietnamese, Thai, French, German, Indonesian & Portuguese",
      "c2Stat7": "200 Konglish fixes",
      "c2Stat8": "200 business",
      "c2Stat9": "100 tone sets",
      "c1F9": "Nunchi · Tone Slider — 100 sets (casual 반말 ↔ polite 해요체 ↔ formal 합쇼체) + Tone Lab Quiz",
      "c1F10": "Korea Top 30 Must-See Places — taxi Korean, Naver Map & Klook links",
      "c1F11": "K-Food 30 Must-Eat Korean Dishes — how to order, spice level 🌶️ 0–3, price range & Klook links",
      "c1Stat11": "100 K-Pop",
      "c1Stat12": "500 slang",
      "c1Stat13": "Tone 100",
      "c2F9": "200 Konglish & literal-translation corrections (10 languages × 20) — what you say vs. what natives say",
      "c2F10": "Overseas Travel Survival Kit for 10 countries — 60 must-have apps, 40 local tips, 30 arrival phrases & emergency numbers",
      "c2F11": "200 workplace & business packs (emails, video meetings, small talk, polite refusals, negotiation)",
      "c2F12": "100 Nunchi · Tone Slider sets (10 languages × 10) — casual ↔ polite ↔ formal",
      "c2F13": "70-question 1-minute quiz (5 questions a day)",
      "c2Stat10": "30 songs",
      "c2Stat11": "1,000 flirting",
      "c2Stat12": "10 real chats",
      "c2Stat13": "13 AI tutors",
      "c1F12": "💼 Business 200 + 😂 Humor 300 + 🔄 Natural 200 (awkward literal → natural Korean)",
      "c1Stat14": "30 places",
      "c1Stat15": "30 K-Food",
      "c2F14": "🔥 Daily 3-minute quest & flame calendar · 🔁 Review Notebook (SRS) · 🌡️ Nunchi Tone Quiz",
      "c2Stat14": "10 travel kits",
      "c2Stat15": "🔗 Glue 100",
      "c2Stat16": "🎬 US Drama 600",
      "c3Tag": "LEARN JAPANESE · v2.5",
      "c3Langs": "10 UI languages · EN, 한국어, 繁體中文, ES, VI, TH, FR, DE, ID, PT",
      "c3Desc": "Speak real Japanese, one pop at a time — 92-character Kana chart, 7,000 essential words (50 categories), 4,000 core patterns with plug-and-play examples, 3,000 travel survival phrases, 500 dialect comparisons (Osaka · Kyoto · Hakata · Hokkaido · Nagoya · Hiroshima · Okinawa · Tohoku), 300 Anime vs Real cards, 100 Vibe Slider politeness trios + Vibe Lab Quiz, 200 Love & Rizz lines, Japan Top 30 Places, J-Food 30, 200 business packs, 300 humor & hidden-meaning packs, 200 literal-to-natural rewrites, a Review Notebook (SRS), 🎧 Hands-Free continuous listening, Pro voice search 🎙️, 🎟️ Klook travel booking links, emergency numbers and a 9:16 lock-screen wallpaper — 16 tabs with global search across 16,060 items, in 10 UI languages.",
      "c3F1": "92-character Kana chart (46 hiragana + 46 katakana)",
      "c3F2": "7,000 essential words (50 categories)",
      "c3F3": "4,000 core patterns with plug-and-play examples",
      "c3F4": "3,000 travel survival phrases — search, bookmark, TTS 1.0x / 0.8x",
      "c3F5": "500 dialect comparisons — Tokyo vs Osaka · Kyoto · Hakata · Hokkaido · Nagoya · Hiroshima · Okinawa · Tohoku",
      "c3F6": "300 Anime vs Real cards — what anime says vs what people really say",
      "c3F7": "🌡️ Vibe Slider — 100 politeness trios + Vibe Lab Quiz + 💘 Love & Rizz 200",
      "c3F8": "🗾 Japan Top 30 Must-See Places + 🍜 J-Food 30",
      "c3Stat1": "92 kana",
      "c3Stat2": "7,000 vocab",
      "c3Stat3": "4,000 patterns",
      "c3Stat4": "3,000 survival",
      "c3Stat5": "500 dialects",
      "c3Stat6": "300 anime vs real",
      "c3Stat7": "100 vibe",
      "c3Stat8": "💘 Love 200",
      "c3Stat9": "30 places / 30 J-Food",
      "c3Note": "Works on any phone browser — Android, iPhone, PC. 10 UI languages: EN · 한국어 · 繁體中文 · ES · VI · TH · FR · DE · ID · PT.",
      "c4Tag": "LEARN CHINESE · v2.3",
      "c4Langs": "10 UI languages · EN, 한국어, 日本語, ES, VI, TH, FR, DE, ID, PT",
      "c4Desc": "Speak real Mandarin, one pop at a time — an interactive Pinyin & 4-tone guide, 7,000 essential words (30 categories), 4,000 core patterns (1,000 base + 3,000 spoken extension) with plug-and-play examples, 3,000 travel survival phrases, 400 Mainland vs Taiwan & regional comparisons, 300 Textbook vs Real cards, 100 Vibe Slider politeness trios + Vibe Lab Quiz, 200 Love & Rizz lines, China Top 30 Places, C-Food 30, 200 business packs, 300 humor & hidden-meaning packs, 200 literal-to-natural rewrites, a Review Notebook (SRS), 🎧 Hands-Free continuous listening, Pro voice search 🎙️, 🎟️ Klook travel booking links, one-tap China emergency numbers (110 · 120 · 119 · 122) and a 9:16 travel emergency wallpaper — 16 tabs with global search across 16,060 items, in 10 UI languages.",
      "c4F1": "Pinyin & 4-tone guide — 5 tone curves + 40 essential syllables",
      "c4F2": "7,000 essential words (30 categories)",
      "c4F3": "4,000 core patterns (1,000 base + 3,000 spoken extension) with plug-and-play examples",
      "c4F4": "3,000 travel survival phrases — search, bookmark, TTS 1.0x / 0.8x",
      "c4F5": "400 Mainland vs Taiwan & regional comparisons — Taiwan · Cantonese · Shanghai · Beijing",
      "c4F6": "300 Textbook vs Real cards — what textbooks teach vs what people really say",
      "c4F7": "🌡️ Vibe Slider — 100 politeness trios + Vibe Lab Quiz + 💘 Love & Rizz 200",
      "c4F8": "🏯 China Top 30 Must-See Places + 🥟 C-Food 30",
      "c4Stat1": "Pinyin & 4 tones",
      "c4Stat2": "7,000 vocab",
      "c4Stat3": "4,000 patterns",
      "c4Stat4": "3,000 survival",
      "c4Stat5": "400 regional",
      "c4Stat6": "300 textbook vs real",
      "c4Stat7": "100 vibe",
      "c4Stat8": "💘 Love 200",
      "c4Stat9": "30 places / 30 C-Food",
      "c4Note": "Works on any phone browser — Android, iPhone, PC. 10 UI languages: EN · 한국어 · 日本語 · ES · VI · TH · FR · DE · ID · PT.",
      "footJapanese": "MalPop Japanese — Web",
      "footChinese": "MalPop Chinese — Web",
      "footEnglish": "MalPop English — Web",
      "c1F13": "Global Search — 16,090 items across all 19 tabs, instant, in Hangul, romanization or your language",
      "c1F14": "📱 9:16 Travel Emergency Wallpaper (1080×1920) — Korea's emergency numbers & key phrases on your lock screen",
      "c1Stat16": "Emergency & 9:16 wallpaper",
      "c2F15": "Integrated search — 24,270 items across situations, patterns, words, US drama, humor, fixes, business, tone, travel kits & songs",
      "c2F16": "🔗 Glue Words 100 — connectors · conjunctions · adverbs · fillers · casual↔polite (10 languages × 10) to link sentences naturally",
      "c2F17": "🎬 US Drama & Sitcom 600 — 6 genres × 100 original spoken lines (sitcom · office · romance · conflict · thriller · comedy) with easy Korean pronunciation, natural Korean meaning & nuance tips (30 sample / 570 Pro)",
      "c3F9": "👑 Pro 🎙️ voice search · 🔁 Review Notebook (SRS 1·3·7·14·30) · 🎮 5-level Survival Quiz · daily 3-minute quest",
      "c3F10": "🚨 Emergency numbers bar + 📱 9:16 Travel Emergency Wallpaper (1080×1920) · Global Search across 16,060 items",
      "c3Stat10": "10 UI languages",
      "c3Stat11": "Pro 🎙️ voice search",
      "c3Stat12": "Emergency & 9:16 wallpaper",
      "c4F9": "🚨 One-tap China emergency numbers 110 · 120 · 119 · 122 + 📱 9:16 travel emergency wallpaper (1080×1920)",
      "c4F10": "🔁 Review Notebook (SRS) · 5-level Survival Quiz · daily 3-minute quest",
      "c4Stat10": "10 UI languages",
      "c4Stat11": "Emergency & 9:16 wallpaper",
      "c5Tag": "LEARN ENGLISH · v2.4",
      "c5Langs": "10 UI languages · 한국어, 日本語, 中文, ES, VI, TH, FR, DE, ID, PT",
      "c5Desc": "Speak real English, one pop at a time — 150 pronunciation & connected speech sounds, 7,500 essential words (55 categories), 100 Vibe Slider trios + Vibe Lab Quiz, 200 Love & Rizz lines, 3,735 core patterns with plug-and-play examples, 2,000 travel survival phrases (16 situations), 400 US vs UK & regional comparisons (incl. London), 300 Textbook vs Real cards, 200 Business English lines, 300 Humor & Hidden Meaning cards, 200 Literal vs Natural rewrites, 600 US Drama & Sitcom lines (6 genres × 100, 100% original), 315 Glue Words with easy meanings, a Review Notebook (SRS), Pro mic voice search, hands-free listening, one-tap 911 · 999 · 112 emergency numbers and a 9:16 travel emergency wallpaper — 14 tabs with a 16,000-item global search, in 10 UI languages.",
      "c5F1": "150 sounds — vowels · consonants · TH · R/L · V/B · F/P · F/V + linking, reductions, stress & US vs UK",
      "c5F2": "7,500 essential words (55 categories)",
      "c5F3": "3,735 core patterns with plug-and-play examples (Beginner · Travel/Daily · Polite/Business)",
      "c5F4": "2,000 travel survival phrases (16 situations incl. transit & phone) + 911 · 999 · 112 emergency numbers",
      "c5F5": "400 US vs UK & regional comparisons — UK · Australia · US South · NYC · London",
      "c5F6": "300 Textbook vs Real cards — what textbooks teach vs what people really say",
      "c5F7": "🌡️ Vibe Slider — 100 politeness trios + Vibe Lab Quiz + 💘 Love & Rizz 200",
      "c5F8": "🔁 Review Notebook (SRS 1·3·7·14 days) · 🎮 5-level Survival Quiz · daily 3-minute quest",
      "c5F9": "🚨 911 · 999 · 112 one-tap emergency bar + 📱 9:16 travel emergency wallpaper (1080×1920)",
      "c5F10": "🔍 Instant global search across all 14 tabs — 16,000 items",
      "c5F11": "💼 Business English 200 — email, meeting, schedule, negotiation & titles (5 categories × 40) with localized usage tips",
      "c5F12": "😂 Humor & Hidden Meaning 300 — what they say, surface meaning, real meaning & nunchi tips",
      "c5F13": "🔄 Literal vs Natural 200 — awkward literal → what natives really say",
      "c5F14": "🔗 Glue Words 315 — connectors · adverbs · hedges · fillers · linking phrases (5 categories × 63), easy meaning in 10 UI languages",
      "c5F15": "🎙️ Pro mic voice search + 🎧 Hands-Free continuous listening",
      "c5F16": "🎟️ Klook travel booking links + 10 UI languages — 한국어 · 日本語 · 中文 · ES · VI · TH · FR · DE · ID · PT",
      "c5F17": "🎬 US Drama & Sitcom 600 — 6 genres × 100 original spoken lines (sitcom · office · romance · conflict · investigation · reaction) with pronunciation, meaning & situation tips in 10 UI languages",
      "c5Stat1": "150 sounds",
      "c5Stat2": "7,500 vocab",
      "c5Stat3": "3,735 patterns",
      "c5Stat4": "2,000 survival",
      "c5Stat5": "400 US vs UK",
      "c5Stat6": "300 textbook vs real",
      "c5Stat7": "Vibe 100",
      "c5Stat8": "💘 Love 200",
      "c5Stat9": "200 business",
      "c5Stat10": "300 humor",
      "c5Stat11": "200 natural",
      "c5Stat12": "🔗 Glue 315",
      "c5Stat13": "10 UI languages",
      "c5Stat14": "14 tabs",
      "c5Stat15": "Search 16,000",
      "c5Stat16": "Pro 🎙️ voice search",
      "c5Stat17": "🎧 Hands-Free",
      "c5Stat18": "🔁 SRS · 5 LV Quiz",
      "c5Stat19": "Emergency & 9:16 wallpaper",
      "c5Stat20": "🎟️ Klook",
      "c5Stat21": "🎬 US Drama 600",
      "c5Note": "Works on any phone browser — Android, iPhone, PC. 10 UI languages: 한국어 · 日本語 · 中文 · ES · VI · TH · FR · DE · ID · PT.",
      "c1Stat17": "💘 Love 200",
      "c1Stat18": "🎧 Hands-Free",
      "c1Stat19": "🔗 Glue 100",
      "c1Stat20": "19 tabs",
      "c1F15": "💘 Love & Rizz 200 (PG-rated) + 🎧 Hands-Free Radio — Korean 1.0x → meaning → slow 0.8x, auto-play",
      "c1F16": "🔗 Glue Words 100 — connectors · adverbs · particles · fillers · casual↔polite pairs, each with a plain one-line meaning",
      "c3Stat13": "16 tabs",
      "c3Stat14": "Search 16,060",
      "c3Stat15": "200 business",
      "c3Stat16": "300 humor",
      "c3Stat17": "200 natural",
      "c3F11": "💼 Business 200 — emails, meetings, keigo, small talk, polite refusals & negotiation",
      "c3F12": "😂 Humor & Honne/Tatemae 300 — 空気を読む hidden meanings, sarcasm & understatement",
      "c3F13": "🔄 Natural 200 — awkward literal Japanese → what natives really say",
      "c3Stat18": "🎧 Hands-Free",
      "c3Stat19": "🎟️ Klook",
      "c3Stat20": "🔗 Glue 200",
      "c3F14": "🎧 Hands-Free continuous listening — fixed bottom mini player that keeps playing while you browse tabs",
      "c3F15": "🎟️ Klook travel booking links — book Japan attractions, tours & tickets straight from the Places cards",
      "c3F16": "🔗 Glue Words 200 — connectors · adverbs · particles · fillers · casual↔polite pairs (5 categories × 40), with a plain one-line meaning",
      "c4Stat12": "16 tabs",
      "c4Stat13": "Search 16,060",
      "c4Stat14": "200 business",
      "c4Stat15": "300 humor",
      "c4Stat16": "200 natural",
      "c4Stat17": "🎧 Hands-Free",
      "c4Stat18": "Pro 🎙️ voice search",
      "c4Stat19": "🎟️ Klook",
      "c4Stat20": "🔗 Glue 300",
      "c4F11": "💼 Business 200 — emails, meetings, polite refusals & negotiation",
      "c4F12": "😂 Humor 300 — hidden meanings, sarcasm & understatement",
      "c4F13": "🔄 Natural 200 — awkward textbook Chinese → what natives really say",
      "c4F14": "🎧 Hands-Free continuous listening + 🎙️ Pro voice search",
      "c4F15": "🎟️ Klook travel booking links + 🌏 Global Search across 16,060 items",
      "c4F16": "🔗 Glue Words 300 — connectors · adverbs · particles · fillers · casual↔polite pairs (5 categories × 60), with a plain one-line meaning",
      "foldAppsSum": "12 / 12 LIVE · 201,830 items · 219,346 native AI MP3",
      "gEsTag": "SPANISH · 10 UI LANGUAGES",
      "gEsDesc": "MalPop Spanish — 16,050 searchable items in one tap: 7,000 essential words, 4,300 core patterns with examples, 3,000 travel survival phrases, 400 regional comparisons, 300 textbook vs real cards. 10 UI languages, native AI MP3.",
      "gEsS1": "Search 16,050",
      "gEsS2": "50 sounds",
      "gEsS3": "7,000 words",
      "gEsS4": "4,300 patterns",
      "gEsS5": "3,000 survival",
      "gEsS6": "400 regional",
      "gEsS7": "300 textbook vs real",
      "gEsS8": "100 vibe",
      "gEsS9": "💘 Love & Rizz 200",
      "gEsS10": "🔗 Glue 200",
      "gEsS11": "200 business",
      "gEsS12": "300 humor",
      "gEsS13": "13 tabs",
      "gEsS14": "10 UI languages",
      "gFrTag": "FRENCH · 10 UI LANGUAGES",
      "gFrDesc": "MalPop French — 16,200 searchable items in one tap: 6,600 essential words, 4,400 core patterns with examples, 4,000 travel survival phrases, 400 regional comparisons, 155 textbook vs real cards. 10 UI languages, native AI MP3.",
      "gFrS1": "Search 16,200",
      "gFrS2": "45 sounds",
      "gFrS3": "6,600 words",
      "gFrS4": "4,400 patterns",
      "gFrS5": "4,000 survival",
      "gFrS6": "400 regional",
      "gFrS7": "155 textbook vs real",
      "gFrS8": "100 vibe",
      "gFrS9": "💘 Love & Rizz 100",
      "gFrS10": "🔗 Glue 200",
      "gFrS11": "200 business",
      "gFrS12": "11 tabs",
      "gFrS13": "10 UI languages",
      "gDeTag": "GERMAN · 10 UI LANGUAGES",
      "gDeDesc": "MalPop German — 16,320 searchable items in one tap: 7,000 essential words, 5,000 core patterns with examples, 3,000 travel survival phrases, 400 regional comparisons, 275 textbook vs real cards. 10 UI languages, native AI MP3.",
      "gDeS1": "Search 16,320",
      "gDeS2": "45 sounds",
      "gDeS3": "7,000 words",
      "gDeS4": "5,000 patterns",
      "gDeS5": "3,000 survival",
      "gDeS6": "400 regional",
      "gDeS7": "275 textbook vs real",
      "gDeS8": "100 vibe",
      "gDeS9": "💘 Love & Rizz 100",
      "gDeS10": "🔗 Glue 200",
      "gDeS11": "200 business",
      "gDeS12": "11 tabs",
      "gDeS13": "10 UI languages",
      "gItTag": "ITALIAN · 10 UI LANGUAGES",
      "gItDesc": "MalPop Italian — 16,060 searchable items in one tap: 6,600 essential words, 5,200 core patterns with examples, 2,500 travel survival phrases, 400 regional comparisons, 300 textbook vs real cards. 10 UI languages, native AI MP3.",
      "gItS1": "Search 16,060",
      "gItS2": "45 sounds",
      "gItS3": "6,600 words",
      "gItS4": "5,200 patterns",
      "gItS5": "2,500 survival",
      "gItS6": "400 regional",
      "gItS7": "300 textbook vs real",
      "gItS8": "100 vibe",
      "gItS9": "💘 Love & Rizz 200",
      "gItS10": "🔗 Glue 315",
      "gItS11": "200 business",
      "gItS12": "100 humor",
      "gItS13": "100 🔄 Natural",
      "gItS14": "13 tabs",
      "gItS15": "10 UI languages",
      "gTlTag": "TAGALOG · 10 UI LANGUAGES",
      "gTlDesc": "MalPop Tagalog — 16,320 searchable items in one tap: 7,000 essential words, 5,000 core patterns with examples, 3,000 travel survival phrases, 400 regional comparisons, 275 textbook vs real cards. 10 UI languages, native AI MP3.",
      "gTlS1": "Search 16,320",
      "gTlS2": "45 sounds",
      "gTlS3": "7,000 words",
      "gTlS4": "5,000 patterns",
      "gTlS5": "3,000 survival",
      "gTlS6": "400 regional",
      "gTlS7": "275 textbook vs real",
      "gTlS8": "100 vibe",
      "gTlS9": "💘 Love & Rizz 100",
      "gTlS10": "🔗 Glue 200",
      "gTlS11": "200 business",
      "gTlS12": "11 tabs",
      "gTlS13": "10 UI languages",
      "gViTag": "VIETNAMESE · 10 UI LANGUAGES",
      "gViDesc": "MalPop Vietnamese — 16,200 searchable items in one tap: 7,000 essential words, 4,000 core patterns with examples, 4,000 travel survival phrases, 400 regional comparisons, 155 textbook vs real cards. 10 UI languages, native AI MP3.",
      "gViS1": "Search 16,200",
      "gViS2": "45 sounds",
      "gViS3": "7,000 words",
      "gViS4": "4,000 patterns",
      "gViS5": "4,000 survival",
      "gViS6": "400 regional",
      "gViS7": "155 textbook vs real",
      "gViS8": "100 vibe",
      "gViS9": "💘 Love & Rizz 100",
      "gViS10": "🔗 Glue 200",
      "gViS11": "200 business",
      "gViS12": "11 tabs",
      "gViS13": "10 UI languages",
      "gPtTag": "PORTUGUESE · 10 UI LANGUAGES",
      "gPtDesc": "MalPop Portuguese — 16,200 searchable items in one tap: 7,000 essential words, 4,300 core patterns with examples, 3,485 travel survival phrases, 400 regional comparisons, 270 textbook vs real cards. 10 UI languages, native AI MP3.",
      "gPtS1": "Search 16,200",
      "gPtS2": "45 sounds",
      "gPtS3": "7,000 words",
      "gPtS4": "4,300 patterns",
      "gPtS5": "3,485 survival",
      "gPtS6": "400 regional",
      "gPtS7": "270 textbook vs real",
      "gPtS8": "100 vibe",
      "gPtS9": "💘 Love & Rizz 200",
      "gPtS10": "🔗 Glue 200",
      "gPtS11": "200 business",
      "gPtS12": "11 tabs",
      "gPtS13": "10 UI languages"
    },
    "ja": {
      "docTitle": "MalPop — 本物の韓国語・日本語・中国語・英語を10言語で、말팝の10言語会話は1日1分",
      "docDesc": "MalPop — 12サイトをひとつのハブに、12 / 12 LIVE・検索201,830件・ネイティブAI MP3 219,346・10言語UI：韓国語（外国語学習者向け）、韓国語話者向け10言語会話、日本語、中国語、英語、スペイン語、フランス語、ドイツ語、イタリア語、タガログ語、ベトナム語、ポルトガル語。インストール・登録不要。",
      "tile1": "外国人向け韓国語",
      "tile2": "韓国人向け10言語",
      "tile3": "日本語",
      "tile4": "中国語",
      "tile5": "英語",
      "tile6": "スペイン語",
      "tile7": "フランス語",
      "tile8": "ドイツ語",
      "tile9": "イタリア語",
      "tile10": "タガログ語",
      "tile11": "ベトナム語",
      "tile12": "ポルトガル語",
      "heroH1": "単語帳ではなく、<br><span class=\"hl\">あなたの次の場面のための言葉。</span>",
      "heroTrust": "201,830 フレーズ · ネイティブ AI MP3 219,346 · 10言語UI · by ONVIA",
      "heroUi": "<span class='hero-ui-k'>10言語UI</span> — 母国語と母国語の発音でそのまま学べる",
      "gUi": "10言語UI · 母国語で",
      "heroLive": "MalPop Edition",
      "gLive": "LIVE",
      "gEs": "スペイン vs メキシコ・ラテンアメリカ 400",
      "gFr": "パリ vs ケベック・ベルギー・南フランス 400",
      "gDe": "ドイツ vs オーストリア vs スイス 400",
      "gIt": "ローマ・ミラノ・ナポリ・シチリア 400",
      "gTl": "タガログ vs タグリッシュ・ビサヤ 400",
      "gVi": "ハノイ vs ホーチミン・ダナン 400",
      "gPt": "ブラジル vs ポルトガル 400",
      "teaserKicker": "今すぐ体験 · インストール不要",
      "teaserTitle": "ソウル vs 釜山 vs 全羅道 vs 忠清道 vs 済州",
      "teaserSub": "同じ意味でも、5つの味わい。フレーズを選んで地域をタップし、再生ボタンを押すだけ — アプリ内ブラウザでも本物の韓国語が鳴ります。",
      "teaserPick1": "1 · フレーズを選ぶ",
      "teaserPick2": "2 · 地域を選ぶ",
      "ttsNote": "本物の韓国語音声クリップ — アプリ内ブラウザでも再生できます。",
      "play1x": "1.0x 再生",
      "playSlow": "0.75x スロー",
      "playing": "再生中…",
      "tapAgain": "もう一度タップして音声を再生",
      "ttsUnsupported": "このブラウザは音声再生に対応していません — 発音を見ながら声に出してみましょう",
      "sPlay1x": "1.0x",
      "sPlaySlow": "0.75x",
      "slangKicker": "Kドラマでバズる韓国語リアクション · 押して聴く",
      "slangTitle": "Kドラマでバズるスラング・リアクション500選",
      "slangSub": "Kドラマやリールで毎回見かけるリアクション・流行語500選。カードを押して、本物の韓国語を1.0x／0.75xスローで聴いてみよう。",
      "cinemaKicker": "Kシネマの空気 · オリジナルセリフ",
      "cinemaTitle": "Kシネマ・バイブス — オリジナル600セリフ",
      "cinemaSub": "Kドラマの空気をまとったオリジナル600セリフ（実際の映画の引用ではありません）。カードを押して、主役っぽく言ってみよう。",
      "randomTitle": "今日の運だめし？韓国語ワンフレーズを引いてみよう。",
      "randomSub": "1タップで全1,220フレーズ（スラング500・Kシネマ600・K-POP 100・方言20。うち音声クリップ620本、新規分はブラウザ音声）から一枚選んで、そのまま読み上げます。",
      "randomBtn": "おまかせ",
      "slFilterAll": "すべて (500)",
      "slFilterOmg": "OMG",
      "slFilterFood": "グルメ・遊び",
      "slFilterMood": "気分",
      "slFilterTrend": "トレンド",
      "cnFilterAll": "すべて (600)",
      "cnFilterRomance": "ロマンス",
      "cnFilterDrama": "ドラマ",
      "cnFilterComfort": "癒し",
      "showAllSlang": "500枚すべて見る ↓",
      "showAllCinema": "600枚すべて見る ↓",
      "showLess": "折りたたむ ↑",
      "spotKicker": "🎲 おまかせ一枚",
      "spotKindSlang": "バズるスラング",
      "spotKindCinema": "Kシネマの空気",
      "spotKindDialect": "方言クリップ",
      "spotAgain": "もう一枚引く",
      "spotPlay1x": "1.0x 再生",
      "spotPlaySlow": "0.75x スロー",
      "appsKicker": "12 / 12 LIVE · 201,830",
      "appsTitle": "世界12サイト",
      "appsSub": "12サイトすべて公開中 — 検索201,830件・ネイティブAI MP3 219,346・10言語UI。インストール・登録不要。",
      "c1Tag": "海外の方向け",
      "c1Live": "公開中 · Webデモ",
      "c1Desc": "街で本当に聞こえてくるリアルな韓国語 — 19タブ・全タブ横断検索16,090：ソウルから済州までの地域方言1,000、旅の生存フレーズ1,800、例文5,000付きコアパターン4,000、Kシネマ630、K-POPファン表現100、K-POPミニアルバム100曲、ヌンチ温度スライダー100セット、ビジネス200、ユーモア300、自然な言い換え200、韓国名所TOP 30、K-FOOD 30、さらにワンタップ緊急電話と9:16ロック画面壁紙まで、10言語で学べます。",
      "c1F1": "地域方言1,000（5地域 × 200）— ソウル・釜山・全羅・忠清・済州",
      "c1F2": "旅の生存フレーズ1,800(26カテゴリ)",
      "c1F3": "例文5,000付きコアパターン4,000",
      "c1F4": "地域比較200セット（1,000文）",
      "btnDemo": "Webデモを開く",
      "btnPrivacy": "プライバシーポリシー",
      "c1Note": "iPhone でも Web デモは今すぐ使えます。iOS アプリは近日公開予定。",
      "c2Tag": "韓国語話者向け",
      "c2Desc": "韓国語話者のための1分リアル会話 — 10言語（EN, 中文, 日本語, ES, VI, TH, FR, DE, ID, PT）で14,000の場面・会話フレーズ、1,000のグローバルなフラート表現、例文6,000付きコアパターン3,000、必須単語5,000、文化・ユーモアパック500、直訳矯正200、10か国の海外旅行サバイバルキット、職場・ビジネスパック200、ヌンチ温度スライダー100セット、リズム学習曲30、1分実会話10種、AIチューター13人、毎日の3分クエスト、復習ノート、24,270件の統合検索。",
      "c2F1": "10言語の場面・会話フレーズ14,000",
      "c2F2": "世界のフラート・恋愛フレーズ1,000（10言語 × 100）",
      "c2F3": "コアパターン3,000・例文6,000・3ステップ反復ループ",
      "c2F4": "必須単語5,000（10言語 × 500 · 25テーマ）+ イラスト50枚",
      "c2Note": "Android・iPhone・PC のブラウザで動作します。",
      "statusKicker": "現在の状況",
      "statusTitle": "リリース状況",
      "s1Title": "12言語 · ウェブで今すぐ利用",
      "s1Text": "インストールも登録も不要。ブラウザからそのまま始められます。",
      "oneTitle": "ONE store · MalPop (KR) 正式販売中",
      "oneText": "MalPop (KR) は ONVIA Co., Ltd. の法人アカウントで ONE store に正式リリースしました。下のリンクからすぐに入手できます。",
      "oneCta": "ONE store で見る →",
      "s2Title": "Google Play · 12本のアプリ · 178か国で本番審査中",
      "s2Text": "ONVIA Co., Ltd. の法人アカウントで、12本のアプリを178か国に向けて本番審査に提出しています。承認されると、ここにストアのリンクが表示されます。",
      "s3Title": "App Store · 法人登録を審査中",
      "s3Text": "Apple Developerの法人登録を申請しました。承認後、順次リリースいたします。現在はSafariでホーム画面に追加して、そのままご利用いただけます。",
      "footKorean": "MalPop Korean — Web",
      "footMalpop": "말팝 (MalPop) — Web",
      "footPrivacyMalpop": "말팝 プライバシー",
      "footContact": "お問い合わせ · support@malpop.com",
      "c1F5": "スラング500 + Kシネマ630（K-Noir 30含む）+ K-POPファン＆コンサート100 + 文化のコツ1,500",
      "c1Langs": "学べる言語10 · EN, 日本語, 中文, ES, ID, VI, TH, PT, FR, DE",
      "c1Stat1": "10言語",
      "c1Stat2": "検索16,090",
      "c1Stat3": "パターン4,000",
      "c1Stat4": "単語6,000",
      "c1Stat5": "ビジネス200",
      "c1Stat6": "ユーモア300",
      "c2F5": "文化・ユーモア・裏の意味パック500（10か国 × 50）",
      "c2Langs": "学べる言語10 · EN, 中文, 日本語, ES, VI, TH, FR, DE, ID, PT",
      "c2Stat1": "10言語",
      "c2Stat2": "検索24,270",
      "c2Stat3": "14,000フレーズ",
      "c2Stat4": "パターン3,000",
      "c2Stat5": "単語5,000",
      "c2Stat6": "ユーモア500",
      "c1F6": "必須単語6,000（35テーマ）+ 単語ソング10曲",
      "c1F7": "K-POPミニアルバム100曲（Vol. 1・Vol. 2・Vol. 3）+ シングアロング曲4曲・クイズ120問",
      "c1F8": "Korea Survival Kit（Proボーナス）— 韓国必須アプリ12 + 緊急電話 112・119・1330・1339・114",
      "c1Stat7": "自然な言い換え200",
      "c1Stat8": "方言1,000",
      "c1Stat9": "生存1,800",
      "c1Stat10": "Kシネマ630",
      "c2F6": "10言語のリズム学習曲30曲",
      "c2F7": "1分実戦会話10種 — カフェ・空港・ホテル・ミーティング・ショッピング・レストラン・タクシー・病院・デート・電話",
      "c2F8": "AIチューター13人 — 英語・中国語・日本語6人 + スペイン語・ベトナム語・タイ語・フランス語・ドイツ語・インドネシア語・ポルトガル語7人",
      "c2Stat7": "矯正200",
      "c2Stat8": "ビジネス200",
      "c2Stat9": "温度100",
      "c1F9": "ヌンチ・温度スライダー — 100セット（タメ口 반말 ↔ 丁寧 해요체 ↔ 格式 합쇼체）+ Tone Labクイズ",
      "c1F10": "韓国名所TOP 30 — タクシー韓国語、Naver Map・Klookリンク付き",
      "c1F11": "K-FOOD 30 — 注文韓国語、辛さ🌶️ 0〜3、価格帯、Klookリンク付き",
      "c1Stat11": "K-POP 100",
      "c1Stat12": "スラング500",
      "c1Stat13": "Tone 100",
      "c2F9": "コングリッシュ・直訳矯正200組（10言語 × 20）— 言いがちな表現 vs ネイティブの表現",
      "c2F10": "海外旅行サバイバルキット10か国 — 公式アプリ60・現地のコツ40・到着1秒の生存フレーズ30・緊急番号",
      "c2F11": "ビジネスパック200（メール・ビデオ会議・雑談・丁寧な断り方・交渉）",
      "c2F12": "ヌンチ・温度スライダー100セット（10言語 × 10）— カジュアル ↔ 丁寧 ↔ 格式",
      "c2F13": "1分クイズ70問（毎日5問）",
      "c2Stat10": "学習曲30",
      "c2Stat11": "フラート1,000",
      "c2Stat12": "実会話10",
      "c2Stat13": "AIチューター13人",
      "c1F12": "💼 ビジネス200 + 😂 ユーモア300 + 🔄 自然な言い換え200（直訳 → ネイティブ韓国語）",
      "c1Stat14": "名所30",
      "c1Stat15": "K-FOOD 30",
      "c2F14": "🔥 毎日の3分クエスト＆炎カレンダー · 🔁 復習ノート（SRS）· 🌡️ ヌンチ温度クイズ",
      "c2Stat14": "旅行キット10か国",
      "c2Stat15": "🔗 つなぎ言葉 100",
      "c2Stat16": "🎬 ドラマ 600",
      "c3Tag": "日本語を学ぶ · v2.5",
      "c3Langs": "10 UI言語 · EN, 한국어, 繁體中文, ES, VI, TH, FR, DE, ID, PT",
      "c3Desc": "ひとつずつポップに学べるリアルな日本語 — かな92字表、必須単語7,000(50カテゴリ)、差し替え式の例文付きコアパターン4,000、旅の生存フレーズ3,000、方言比較500（大阪・京都・博多・北海道・名古屋・広島・沖縄・東北）、アニメvs現実カード300、Vibeスライダー100（Vibe Labクイズ付き）、Love & Rizz 200、日本名所TOP 30、J-FOOD 30、ビジネス200・ユーモア300・自然な言い換え200、復習ノート（SRS）、🎧 ハンズフリー連続再生、Proボイス検索🎙️、🎟️ Klook旅行予約リンク、緊急電話と9:16ロック画面壁紙 — 16タブ・全タブ検索16,060件、10言語で学べます。",
      "c3F1": "かな92字表（ひらがな46 + カタカナ46）",
      "c3F2": "必須単語7,000(50カテゴリ)",
      "c3F3": "差し替え式の例文付きコアパターン4,000",
      "c3F4": "旅の生存フレーズ3,000 — 検索・ブックマーク・TTS 1.0x / 0.8x",
      "c3F5": "方言比較500 — 東京 vs 大阪・京都・博多・北海道・名古屋・広島・沖縄・東北",
      "c3F6": "アニメvs現実カード300 — アニメの言い方と実際の言い方",
      "c3F7": "🌡️ Vibeスライダー — 100の丁寧さトリオ + Vibe Labクイズ + 💘 Love & Rizz 200",
      "c3F8": "🗾 日本名所TOP 30 + 🍜 J-FOOD 30",
      "c3Stat1": "かな92",
      "c3Stat2": "単語7,000",
      "c3Stat3": "パターン4,000",
      "c3Stat4": "生存3,000",
      "c3Stat5": "方言500",
      "c3Stat6": "アニメvs現実300",
      "c3Stat7": "Vibe 100",
      "c3Stat8": "💘 Love 200",
      "c3Stat9": "名所30 / J-FOOD 30",
      "c3Note": "どのスマホのブラウザでも動きます — Android・iPhone・PC。10 UI言語：EN · 한국어 · 繁體中文 · ES · VI · TH · FR · DE · ID · PT。",
      "c4Tag": "中国語を学ぶ · v2.3",
      "c4Langs": "10 UI言語 · EN, 한국어, 日本語, ES, VI, TH, FR, DE, ID, PT",
      "c4Desc": "ひとつずつポップに学べるリアルな中国語 — ピンイン＆4声調ガイド、必須単語7,000（30カテゴリ）、コアパターン4,000（基本1,000＋会話拡張3,000）、旅の生存フレーズ3,000、中国大陸 vs 台湾・地域比較400、教科書vs現実カード300、Vibeスライダー100 + Vibe Labクイズ、Love & Rizz 200、中国名所TOP 30、C-FOOD 30、ビジネス200・ユーモア300・自然な言い換え200、復習ノート（SRS）、🎧 ハンズフリー連続再生、Proボイス検索🎙️、🎟️ Klook旅行予約リンク、ワンタップ中国緊急電話（110・120・119・122）と9:16旅行緊急壁紙 — 16タブ・全タブ検索16,060件、10 UI言語で。",
      "c4F1": "ピンイン＆4声調ガイド — 声調カーブ5本 + 必須音節40",
      "c4F2": "必須単語7,000（30カテゴリ）",
      "c4F3": "コアパターン4,000（基本1,000＋会話拡張3,000）、差し替え式例文付き",
      "c4F4": "旅の生存フレーズ3,000 — 検索・ブックマーク・TTS 1.0x / 0.8x",
      "c4F5": "中国大陸 vs 台湾・地域比較400 — 台湾・広東語・上海・北京",
      "c4F6": "教科書vs現実カード300 — 教科書の教え方と実際の言い方",
      "c4F7": "🌡️ Vibeスライダー — 100の丁寧さトリオ + Vibe Labクイズ + 💘 Love & Rizz 200",
      "c4F8": "🏯 中国名所TOP 30 + 🥟 C-FOOD 30",
      "c4Stat1": "ピンイン＆4声調",
      "c4Stat2": "単語7,000",
      "c4Stat3": "パターン4,000",
      "c4Stat4": "生存3,000",
      "c4Stat5": "地域比較400",
      "c4Stat6": "教科書vs現実300",
      "c4Stat7": "Vibe 100",
      "c4Stat8": "💘 Love 200",
      "c4Stat9": "名所30 / C-FOOD 30",
      "c4Note": "どのスマホのブラウザでも動きます — Android・iPhone・PC。10 UI言語：EN · 한국어 · 日本語 · ES · VI · TH · FR · DE · ID · PT。",
      "footJapanese": "MalPop Japanese — Web",
      "footChinese": "MalPop Chinese — Web",
      "footEnglish": "MalPop English — Web",
      "c1F13": "グローバル検索 — 19タブすべてを16,090件から即検索。ハングル・ローマ字・あなたの言語で",
      "c1F14": "📱 9:16 旅の緊急壁紙（1080×1920）— 韓国の緊急電話と必須フレーズをロック画面に",
      "c1Stat16": "緊急電話 & 9:16壁紙",
      "c2F15": "統合検索 — 場面・パターン・単語・ドラマ・ユーモア・矯正・ビジネス・温度・旅行キット・学習曲の24,270件",
      "c2F16": "🔗 つなぎ言葉 100 — 接続詞・副詞・つなぎ表現・カジュアル↔丁寧（10言語 × 10）で文を自然につなぐ",
      "c2F17": "🎬 ドラマ実践フレーズ600 — 6ジャンル × 100のオリジナル口語（シットコム・職場・恋愛・対立・スリラー・コメディ）＋ やさしい韓国語発音・自然な韓国語の意味・ニュアンスのヒント（30サンプル / 570 Pro）",
      "c3F9": "👑 Pro 🎙️ 音声検索 · 🔁 復習ノート（SRS 1・3・7・14・30日）· 🎮 5レベル生存クイズ · 毎日3分クエスト",
      "c3F10": "🚨 緊急電話バー + 📱 9:16 旅の緊急壁紙（1080×1920）· 全タブ検索16,060件",
      "c3Stat10": "10 UI言語",
      "c3Stat11": "Pro 🎙️ 音声検索",
      "c3Stat12": "緊急電話 & 9:16壁紙",
      "c4F9": "🚨 ワンタップ中国緊急電話 110・120・119・122 + 📱 9:16 旅行緊急壁紙（1080×1920）",
      "c4F10": "🔁 復習ノート（SRS）· 5レベル生存クイズ · 毎日3分クエスト",
      "c4Stat10": "10 UI言語",
      "c4Stat11": "緊急電話 & 9:16壁紙",
      "c5Tag": "英語を学ぶ · v2.4",
      "c5Langs": "10 UI言語 · 한국어, 日本語, 中文, ES, VI, TH, FR, DE, ID, PT",
      "c5Desc": "ひとつずつポップに学べるリアルな英語 — 発音＆連結スピーチ150音、必須単語7,500(55カテゴリ)、Vibeスライダー100トリオ + Vibe Labクイズ、Love & Rizz 200、差し替え式の例文付きコアパターン3,735、旅の生存フレーズ2,000（16シーン）、US vs UK・地域比較400（ロンドン含む）、教科書vs現実カード300、ビジネス英語200、ユーモア＆裏の意味カード300、直訳→自然な英語200、ドラマ実践フレーズ600（6ジャンル × 100）、意味つき連結語315、復習ノート（SRS）、Proマイク音声検索、ハンズフリー連続再生、ワンタップ911・999・112緊急電話と9:16旅行緊急壁紙 — 14タブ・全タブ横断検索16,000項目、10言語で学べます。",
      "c5F1": "150音 — 母音・子音・TH・R/L・V/B・F/P・F/V ＋ 連結・短縮・強勢・US vs UK",
      "c5F2": "必須単語7,500(55カテゴリ)",
      "c5F3": "差し替え式の例文付きコアパターン3,735（初級・旅/日常・丁寧/ビジネス）",
      "c5F4": "旅の生存フレーズ2,000（16シーン・交通/電話含む）+ 911・999・112緊急電話",
      "c5F5": "US vs UK・地域比較400 — イギリス・オーストラリア・米南部・NYC・ロンドン",
      "c5F6": "教科書vs現実カード300 — 教科書の教え方と実際の言い方",
      "c5F7": "🌡️ Vibeスライダー — 100の丁寧さトリオ + Vibe Labクイズ + 💘 Love & Rizz 200",
      "c5F8": "🔁 復習ノート（SRS 1・3・7・14日）· 🎮 5レベル生存クイズ · 毎日3分クエスト",
      "c5F9": "🚨 911・999・112ワンタップ緊急電話バー + 📱 9:16旅行緊急壁紙（1080×1920）",
      "c5F10": "🔍 全14タブ横断の即時グローバル検索 — 16,000項目",
      "c5F11": "💼 ビジネス英語200 — メール・会議・スケジュール・交渉・肩書き（5カテゴリ × 40）、使い方のヒントをUI10言語で",
      "c5F12": "😂 ユーモア＆裏の意味300 — 言ったこと・表面の意味・本当の意味・空気を読むヒント",
      "c5F13": "🔄 直訳 vs 自然200 — 不自然な直訳 → ネイティブが本当に言う表現",
      "c5F14": "🔗 連結語315 — 接続詞・副詞・ヘッジ・つなぎ言葉・フレーズ（5カテゴリ × 63）、やさしい意味をUI10言語で",
      "c5F15": "🎙️ Proマイク音声検索 + 🎧 ハンズフリー連続再生",
      "c5F16": "🎟️ Klook旅行予約リンク + UI10言語 — 한국어 · 日本語 · 中文 · ES · VI · TH · FR · DE · ID · PT",
      "c5F17": "🎬 ドラマ実践フレーズ600 — シットコム・職場・恋愛・対立・捜査・リアクションの6ジャンル × 100のオリジナル口語（連結・発音のヒント、意味、場面のヒントを10言語で）",
      "c5Stat1": "150音",
      "c5Stat2": "単語7,500",
      "c5Stat3": "パターン3,735",
      "c5Stat4": "生存2,000",
      "c5Stat5": "US/UK 400",
      "c5Stat6": "教科書vs現実 300",
      "c5Stat7": "Vibe 100",
      "c5Stat8": "💘 Love 200",
      "c5Stat9": "ビジネス200",
      "c5Stat10": "ユーモア300",
      "c5Stat11": "自然200",
      "c5Stat12": "🔗 連結語315",
      "c5Stat13": "10 UI言語",
      "c5Stat14": "14タブ",
      "c5Stat15": "検索16,000",
      "c5Stat16": "Pro 🎙️ 音声検索",
      "c5Stat17": "🎧 ハンズフリー",
      "c5Stat18": "🔁 SRS · 5 LVクイズ",
      "c5Stat19": "緊急電話 & 9:16壁紙",
      "c5Stat20": "🎟️ Klook",
      "c5Stat21": "🎬 ドラマ 600",
      "c5Note": "どのスマホのブラウザでも動きます — Android・iPhone・PC。10 UI言語：한국어 · 日本語 · 中文 · ES · VI · TH · FR · DE · ID · PT。",
      "c1Stat17": "💘 Love 200",
      "c1Stat18": "🎧 ハンズフリー",
      "c1Stat19": "🔗 つなぎ言葉 100",
      "c1Stat20": "19タブ",
      "c1F15": "💘 Love & Rizz 200（PG級）+ 🎧 ハンズフリー連続再生 — 韓国語1.0x → 意味 → 0.8xスローを自動再生",
      "c1F16": "🔗 つなぎ言葉 100 — 接続詞・副詞・助詞・つなぎ表現・カジュアル↔丁寧ペア、カードごとにやさしい一行の意味",
      "c3Stat13": "16タブ",
      "c3Stat14": "検索16,060",
      "c3Stat15": "ビジネス200",
      "c3Stat16": "ユーモア300",
      "c3Stat17": "自然な言い換え200",
      "c3F11": "💼 ビジネス200 — メール・会議・敬語・雑談・やわらかい断り方・交渉",
      "c3F12": "😂 ユーモア・本音と建前300 — 空気を読む裏の意味・皮肉・控えめな表現",
      "c3F13": "🔄 自然な言い換え200 — 直訳っぽい日本語 → ネイティブの自然な言い方",
      "c3Stat18": "🎧 ハンズフリー",
      "c3Stat19": "🎟️ Klook",
      "c3Stat20": "🔗 つなぎ言葉 200",
      "c3F14": "🎧 ハンズフリー連続再生 — タブを切り替えても聴き続けられる固定ミニプレーヤー",
      "c3F15": "🎟️ Klook 旅行予約リンク — 名所カードから日本の観光・ツアー・チケットを予約",
      "c3F16": "🔗 つなぎ言葉 200 — 接続詞・副詞・助詞・つなぎ表現・カジュアル↔丁寧ペア（5カテゴリ × 40）、カードごとにやさしい一行の意味",
      "c4Stat12": "16タブ",
      "c4Stat13": "検索16,060",
      "c4Stat14": "ビジネス200",
      "c4Stat15": "ユーモア300",
      "c4Stat16": "自然な言い換え200",
      "c4Stat17": "🎧 ハンズフリー",
      "c4Stat18": "Pro 🎙️ 音声検索",
      "c4Stat19": "🎟️ Klook",
      "c4Stat20": "🔗 つなぎ言葉 300",
      "c4F11": "💼 ビジネス200 — メール・会議・やわらかい断り方・交渉",
      "c4F12": "😂 ユーモア300 — 裏の意味・皮肉・控えめな表現",
      "c4F13": "🔄 自然な言い換え200 — 教科書っぽい中国語 → ネイティブの実際の言い方",
      "c4F14": "🎧 ハンズフリー連続再生 + 🎙️ Pro音声検索",
      "c4F15": "🎟️ Klook 旅行予約リンク + 🌏 全タブ検索 16,060件",
      "c4F16": "🔗 つなぎ言葉 300 — 接続詞・副詞・助詞・つなぎ表現・カジュアル↔丁寧ペア（5カテゴリ × 60）、カードごとにやさしい一行の意味",
      "foldAppsSum": "12 / 12 LIVE · 検索201,830件 · ネイティブAI MP3 219,346",
      "gEsTag": "スペイン語 · 10言語UI",
      "gEsDesc": "MalPop Spanish — 一括検索16,050件：必須単語7,000、例文付きコアパターン4,300、旅の生存フレーズ3,000、地域比較400、教科書vs現実300。10言語UI・ネイティブAI MP3。",
      "gEsS1": "検索16,050",
      "gEsS2": "音50",
      "gEsS3": "単語7,000",
      "gEsS4": "パターン4,300",
      "gEsS5": "生存3,000",
      "gEsS6": "地域比較400",
      "gEsS7": "教科書vs現実300",
      "gEsS8": "Vibe100",
      "gEsS9": "💘 Love & Rizz 200",
      "gEsS10": "🔗 つなぎ言葉 200",
      "gEsS11": "ビジネス200",
      "gEsS12": "ユーモア300",
      "gEsS13": "13タブ",
      "gEsS14": "10言語UI",
      "gFrTag": "フランス語 · 10言語UI",
      "gFrDesc": "MalPop French — 一括検索16,200件：必須単語6,600、例文付きコアパターン4,400、旅の生存フレーズ4,000、地域比較400、教科書vs現実155。10言語UI・ネイティブAI MP3。",
      "gFrS1": "検索16,200",
      "gFrS2": "音45",
      "gFrS3": "単語6,600",
      "gFrS4": "パターン4,400",
      "gFrS5": "生存4,000",
      "gFrS6": "地域比較400",
      "gFrS7": "教科書vs現実155",
      "gFrS8": "Vibe100",
      "gFrS9": "💘 Love & Rizz 100",
      "gFrS10": "🔗 つなぎ言葉 200",
      "gFrS11": "ビジネス200",
      "gFrS12": "11タブ",
      "gFrS13": "10言語UI",
      "gDeTag": "ドイツ語 · 10言語UI",
      "gDeDesc": "MalPop German — 一括検索16,320件：必須単語7,000、例文付きコアパターン5,000、旅の生存フレーズ3,000、地域比較400、教科書vs現実275。10言語UI・ネイティブAI MP3。",
      "gDeS1": "検索16,320",
      "gDeS2": "音45",
      "gDeS3": "単語7,000",
      "gDeS4": "パターン5,000",
      "gDeS5": "生存3,000",
      "gDeS6": "地域比較400",
      "gDeS7": "教科書vs現実275",
      "gDeS8": "Vibe100",
      "gDeS9": "💘 Love & Rizz 100",
      "gDeS10": "🔗 つなぎ言葉 200",
      "gDeS11": "ビジネス200",
      "gDeS12": "11タブ",
      "gDeS13": "10言語UI",
      "gItTag": "イタリア語 · 10言語UI",
      "gItDesc": "MalPop Italian — 一括検索16,060件：必須単語6,600、例文付きコアパターン5,200、旅の生存フレーズ2,500、地域比較400、教科書vs現実300。10言語UI・ネイティブAI MP3。",
      "gItS1": "検索16,060",
      "gItS2": "音45",
      "gItS3": "単語6,600",
      "gItS4": "パターン5,200",
      "gItS5": "生存2,500",
      "gItS6": "地域比較400",
      "gItS7": "教科書vs現実300",
      "gItS8": "Vibe100",
      "gItS9": "💘 Love & Rizz 200",
      "gItS10": "🔗 つなぎ言葉 315",
      "gItS11": "ビジネス200",
      "gItS12": "ユーモア100",
      "gItS13": "🔄 自然な言い換え100",
      "gItS14": "13タブ",
      "gItS15": "10言語UI",
      "gTlTag": "タガログ語 · 10言語UI",
      "gTlDesc": "MalPop Tagalog — 一括検索16,320件：必須単語7,000、例文付きコアパターン5,000、旅の生存フレーズ3,000、地域比較400、教科書vs現実275。10言語UI・ネイティブAI MP3。",
      "gTlS1": "検索16,320",
      "gTlS2": "音45",
      "gTlS3": "単語7,000",
      "gTlS4": "パターン5,000",
      "gTlS5": "生存3,000",
      "gTlS6": "地域比較400",
      "gTlS7": "教科書vs現実275",
      "gTlS8": "Vibe100",
      "gTlS9": "💘 Love & Rizz 100",
      "gTlS10": "🔗 つなぎ言葉 200",
      "gTlS11": "ビジネス200",
      "gTlS12": "11タブ",
      "gTlS13": "10言語UI",
      "gViTag": "ベトナム語 · 10言語UI",
      "gViDesc": "MalPop Vietnamese — 一括検索16,200件：必須単語7,000、例文付きコアパターン4,000、旅の生存フレーズ4,000、地域比較400、教科書vs現実155。10言語UI・ネイティブAI MP3。",
      "gViS1": "検索16,200",
      "gViS2": "音45",
      "gViS3": "単語7,000",
      "gViS4": "パターン4,000",
      "gViS5": "生存4,000",
      "gViS6": "地域比較400",
      "gViS7": "教科書vs現実155",
      "gViS8": "Vibe100",
      "gViS9": "💘 Love & Rizz 100",
      "gViS10": "🔗 つなぎ言葉 200",
      "gViS11": "ビジネス200",
      "gViS12": "11タブ",
      "gViS13": "10言語UI",
      "gPtTag": "ポルトガル語 · 10言語UI",
      "gPtDesc": "MalPop Portuguese — 一括検索16,200件：必須単語7,000、例文付きコアパターン4,300、旅の生存フレーズ3,485、地域比較400、教科書vs現実270。10言語UI・ネイティブAI MP3。",
      "gPtS1": "検索16,200",
      "gPtS2": "音45",
      "gPtS3": "単語7,000",
      "gPtS4": "パターン4,300",
      "gPtS5": "生存3,485",
      "gPtS6": "地域比較400",
      "gPtS7": "教科書vs現実270",
      "gPtS8": "Vibe100",
      "gPtS9": "💘 Love & Rizz 200",
      "gPtS10": "🔗 つなぎ言葉 200",
      "gPtS11": "ビジネス200",
      "gPtS12": "11タブ",
      "gPtS13": "10言語UI"
    },
    "zh": {
      "docTitle": "MalPop — 用 10 種語言學真實韓語、日語、中文與英語，與 말팝 的 10 種語言每天 1 分鐘會話",
      "docDesc": "MalPop — 12 個網站，一個入口，12 / 12 LIVE・搜尋 201,830 筆・母語級 AI MP3 219,346・10 種 UI 語言：韓語（外國學習者）、韓語使用者 10 語言會話、日語、中文、英語、西班牙語、法語、德語、義大利語、他加祿語、越南語、葡萄牙語。免安裝、免註冊。",
      "tile1": "外國人用韓語",
      "tile2": "韓國人用10國語言",
      "tile3": "日語",
      "tile4": "中文",
      "tile5": "英語",
      "tile6": "西班牙語",
      "tile7": "法語",
      "tile8": "德語",
      "tile9": "義大利語",
      "tile10": "他加祿語",
      "tile11": "越南語",
      "tile12": "葡萄牙語",
      "heroH1": "不是單字本，<br><span class=\"hl\">而是為你下一幕準備的語言。</span>",
      "heroTrust": "201,830 句 · 母語級 AI MP3 219,346 · 10 種 UI 語言 · by ONVIA",
      "heroUi": "<span class='hero-ui-k'>10 種 UI 語言</span> — 用你的母語和母語發音直接學",
      "gUi": "10 種 UI 語言 · 用母語",
      "heroLive": "MalPop Edition",
      "gLive": "LIVE",
      "gEs": "西班牙 vs 墨西哥／拉丁美洲 400",
      "gFr": "巴黎 vs 魁北克・比利時・法國南部 400",
      "gDe": "德國 vs 奧地利 vs 瑞士 400",
      "gIt": "羅馬・米蘭・那不勒斯・西西里 400",
      "gTl": "塔加拉族語 vs Taglish・比薩亞語 400",
      "gVi": "河內 vs 西貢・峴港 400",
      "gPt": "巴西 vs 葡萄牙 400",
      "teaserKicker": "立即試聽 · 免安裝",
      "teaserTitle": "首爾 vs 釜山 vs 全羅道 vs 忠清道 vs 濟州",
      "teaserSub": "同一句話，五種口音。選一句、點地區、按播放 — 在 App 內建瀏覽器也能播放真實韓語語音。",
      "teaserPick1": "1 · 選一句",
      "teaserPick2": "2 · 選地區",
      "ttsNote": "真實韓語語音檔 — 在 App 內建瀏覽器也能播放。",
      "play1x": "1.0x 播放",
      "playSlow": "0.75x 慢速",
      "playing": "播放中…",
      "tapAgain": "再點一次即可播放語音",
      "ttsUnsupported": "此瀏覽器不支援語音播放 — 看著拼音大聲唸出來吧",
      "sPlay1x": "1.0x",
      "sPlaySlow": "0.75x",
      "slangKicker": "韓劇爆紅反應詞 · 點一下聽",
      "slangTitle": "韓劇爆紅反應詞 & 流行語 500 句",
      "slangSub": "每部韓劇和 Reels 都會出現的 500 句反應與流行語。點卡片，用 1.0x 或 0.75x 慢速聽真實韓語。",
      "cinemaKicker": "韓電影氛圍 · 原創台詞",
      "cinemaTitle": "K-Cinema Vibes — 600 句原創台詞",
      "cinemaSub": "六百句充滿韓劇感的原創台詞（不是真實電影台詞）。點一下，用主角的語氣說出來。",
      "randomTitle": "今天手氣如何？抽一句韓語試試看。",
      "randomSub": "點一下，從全部 1,220 句中（流行語 500・K電影台詞 600・K-POP 100・方言 20，其中 620 段有音檔，最新句子以瀏覽器語音唸出）隨機抽一句，立刻唸給你聽。",
      "randomBtn": "隨機抽一句",
      "slFilterAll": "全部 (500)",
      "slFilterOmg": "OMG",
      "slFilterFood": "美食・玩樂",
      "slFilterMood": "心情",
      "slFilterTrend": "潮流",
      "cnFilterAll": "全部 (600)",
      "cnFilterRomance": "浪漫",
      "cnFilterDrama": "戲劇",
      "cnFilterComfort": "療癒",
      "showAllSlang": "展開全部 500 句 ↓",
      "showAllCinema": "展開全部 600 句 ↓",
      "showLess": "收合 ↑",
      "spotKicker": "🎲 隨機抽一句",
      "spotKindSlang": "爆紅流行語",
      "spotKindCinema": "韓電影氛圍",
      "spotKindDialect": "方言片段",
      "spotAgain": "再抽一句",
      "spotPlay1x": "1.0x 播放",
      "spotPlaySlow": "0.75x 慢速",
      "appsKicker": "12 / 12 LIVE · 201,830",
      "appsTitle": "全球 12 個網站",
      "appsSub": "12 個網站今天全部上線 — 搜尋 201,830 筆 · 母語級 AI MP3 219,346 · 10 種 UI 語言。免安裝、免註冊。",
      "c1Tag": "給全球學習者",
      "c1Live": "開放中 · 網頁版",
      "c1Desc": "街頭真的聽得到的真實韓語 — 19 個分頁、全分頁搜尋 16,090：從首爾到濟州的 1,000 句地域方言、1,800 句旅遊生存、4,000 個核心句型（5,000 例句）、630 句 K 電影、100 句 K-POP 粉絲與演唱會、100 首 K-POP 迷你專輯、100 套讀空氣語氣滑桿、200 組商務、300 則幽默、200 組自然改寫、韓國必訪景點 Top 30、K-FOOD 30，還有一鍵緊急電話與 9:16 鎖屏桌布，支援 10 種學習語言。",
      "c1F1": "1,000 句地域方言（5 區 × 200）— 首爾・釜山・全羅・忠清・濟州",
      "c1F2": "1,800 句旅遊生存(26 個生活情境)",
      "c1F3": "4,000 個核心句型（5,000 例句）",
      "c1F4": "200 組地區比較（1,000 句）",
      "btnDemo": "開啟網頁版",
      "btnPrivacy": "隱私權政策",
      "c1Note": "用 iPhone？網頁版今天就能用，iOS App 即將推出。",
      "c2Tag": "給韓語使用者",
      "c2Desc": "給韓語使用者的 1 分鐘真實會話 — 10 種學習語言（EN、中文、日本語、ES、VI、TH、FR、DE、ID、PT）14,000 句情境會話、1,000 句全球撩人金句、3,000 個核心句型（6,000 例句）、5,000 個必備單字、500 則文化與幽默包、200 組直譯校正、10 國海外旅行生存包、200 組職場商務包、100 套讀空氣語氣滑桿、30 首節奏學習歌、10 種 1 分鐘實境對話、13 位 AI 家教、每日 3 分鐘任務、複習筆記本與 24,270 筆整合搜尋。",
      "c2F1": "10 種語言的 14,000 句情境會話",
      "c2F2": "1,000 句全球曖昧·約會撩人金句（10 種語言 × 100）",
      "c2F3": "3,000 個核心句型 · 6,000 個例句 · 3 步驟重複學習",
      "c2F4": "5,000 個必備單字（10 種語言 × 500 · 25 主題）+ 50 張插圖",
      "c2Note": "任何手機瀏覽器都能用 — Android、iPhone、電腦。",
      "statusKicker": "目前狀態",
      "statusTitle": "上線狀況",
      "s1Title": "12 種語言 · 網頁即刻使用",
      "s1Text": "無需安裝或註冊，直接在瀏覽器開始使用。",
      "oneTitle": "ONE store · MalPop (KR) 正式販售中",
      "oneText": "MalPop (KR) 已透過 ONVIA Co., Ltd. 法人帳號在 ONE store 正式上架。點下方連結即可取得。",
      "oneCta": "在 ONE store 查看 →",
      "s2Title": "Google Play · 12 款 App 於 178 國正式審核中",
      "s2Text": "我們已透過 ONVIA Co., Ltd. 法人帳號，將 12 款 App 提交至 178 國進行正式審核。審核通過後，商店連結將在這裡開放。",
      "s3Title": "App Store · 法人註冊審核中",
      "s3Text": "我們已申請 Apple Developer 法人註冊，核准後將陸續推出。目前可在 Safari 將網頁加入主畫面，立即使用。",
      "footKorean": "MalPop Korean — 網頁版",
      "footMalpop": "말팝 (MalPop) — 網頁版",
      "footPrivacyMalpop": "말팝 隱私權",
      "footContact": "聯絡我們 · support@malpop.com",
      "c1F5": "500 句流行語 + 630 句 K 電影（含 K-Noir 30）+ 100 句 K-POP 粉絲與演唱會 + 1,500 則文化小知識",
      "c1Langs": "學習語言 10 種 · EN, 日本語, 中文, ES, ID, VI, TH, PT, FR, DE",
      "c1Stat1": "10 種語言",
      "c1Stat2": "搜尋 16,090",
      "c1Stat3": "句型 4,000",
      "c1Stat4": "單字 6,000",
      "c1Stat5": "商務 200",
      "c1Stat6": "幽默 300",
      "c2F5": "文化、幽默與言外之意 500 則（10 國 × 50）",
      "c2Langs": "學習語言 10 種 · EN, 中文, 日本語, ES, VI, TH, FR, DE, ID, PT",
      "c2Stat1": "10 種語言",
      "c2Stat2": "搜尋 24,270",
      "c2Stat3": "14,000 句",
      "c2Stat4": "句型 3,000",
      "c2Stat5": "單字 5,000",
      "c2Stat6": "幽默 500",
      "c1F6": "6,000 個必須單字（35 主題）+ 10 首單字歌",
      "c1F7": "100 首 K-POP 迷你專輯（Vol. 1・Vol. 2・Vol. 3）+ 4 首跟唱歌曲・120 題測驗",
      "c1F8": "Korea Survival Kit（Pro 獎勵）— 12 個韓國必備 App + 緊急電話 112・119・1330・1339・114",
      "c1Stat7": "自然改寫 200",
      "c1Stat8": "方言 1,000",
      "c1Stat9": "生存 1,800",
      "c1Stat10": "K 電影 630",
      "c2F6": "10 種語言 30 首節奏學習歌",
      "c2F7": "10 種互動式 1 分鐘實戰對話 — 咖啡廳、機場、飯店、會議、購物、餐廳、計程車、醫院、約會、電話",
      "c2F8": "13 位 AI 家教 — 英／中／日 6 位 + 西／越／泰／法／德／印尼／葡 7 位",
      "c2Stat7": "校正 200",
      "c2Stat8": "商務 200",
      "c2Stat9": "語氣 100",
      "c1F9": "讀空氣語氣滑桿 — 100 套（半語 ↔ 敬語 해요체 ↔ 正式 합쇼체）+ Tone Lab 測驗",
      "c1F10": "韓國必訪景點 Top 30 — 計程車韓語、Naver Map 與 Klook 連結",
      "c1F11": "K-FOOD 30 必吃韓食 — 點餐韓語、辣度🌶️ 0–3、價格範圍與 Klook 連結",
      "c1Stat11": "K-POP 100",
      "c1Stat12": "流行語 500",
      "c1Stat13": "語氣 100",
      "c2F9": "200 組韓式英語·直譯校正（10 種語言 × 20）— 你常說的話 vs 母語人士的說法",
      "c2F10": "10 國海外旅遊生存包 — 60 個必備 App、40 個在地訣竅、30 句抵達生存句、緊急電話",
      "c2F11": "200 個職場·商務包（Email、視訊會議、寒暄、婉拒、談判）",
      "c2F12": "100 套讀空氣·語氣滑桿（10 種語言 × 10）— 隨性 ↔ 禮貌 ↔ 正式",
      "c2F13": "70 題 1 分鐘小測驗（每日 5 題）",
      "c2Stat10": "學習歌 30",
      "c2Stat11": "撩人金句 1,000",
      "c2Stat12": "實境對話 10",
      "c2Stat13": "AI 家教 13",
      "c1F12": "💼 商務 200 + 😂 幽默 300 + 🔄 自然改寫 200（生硬直譯 → 母語者韓語）",
      "c1Stat14": "景點 30",
      "c1Stat15": "K-FOOD 30",
      "c2F14": "🔥 每日 3 分鐘任務與火焰日曆 · 🔁 複習筆記本（SRS）· 🌡️ 讀空氣語氣測驗",
      "c2Stat14": "旅行包 10 國",
      "c2Stat15": "🔗 連接詞 100",
      "c2Stat16": "🎬 美劇 600",
      "c3Tag": "學日語 · v2.5",
      "c3Langs": "10 種介面語言 · EN, 한국어, 繁體中文, ES, VI, TH, FR, DE, ID, PT",
      "c3Desc": "用一口一口的節奏學會真實日語 — 92 字假名表、7,000 個必備單字(50 類)、4,000 個可套用例句的核心句型、3,000 句旅遊生存、500 組方言比較（大阪・京都・博多・北海道・名古屋・廣島・沖繩・東北）、300 張動漫vs現實卡、100 組 Vibe 語氣滑桿 + Vibe Lab 測驗、200 句 Love & Rizz、日本必訪景點 Top 30、J-FOOD 30、商務 200、幽默 300、自然改寫 200、複習筆記本（SRS）、🎧 免持連續播放、Pro 語音搜尋🎙️、🎟️ Klook 旅遊預訂連結、緊急電話列與 9:16 鎖屏桌布 — 16 個分頁、全分頁搜尋 16,060 筆，支援 10 種介面語言。",
      "c3F1": "92 字假名表（平假名 46 + 片假名 46）",
      "c3F2": "7,000 個必備單字(50 類)",
      "c3F3": "4,000 個核心句型，附可套用例句",
      "c3F4": "3,000 句旅遊生存 — 搜尋、收藏、TTS 1.0x / 0.8x",
      "c3F5": "500 組方言比較 — 東京 vs 大阪・京都・博多・北海道・名古屋・廣島・沖繩・東北",
      "c3F6": "300 張動漫vs現實 — 動漫怎麼說 vs 真人怎麼說",
      "c3F7": "🌡️ Vibe 滑桿 — 100 組禮貌語氣三連 + Vibe Lab 測驗 + 💘 Love & Rizz 200",
      "c3F8": "🗾 日本必訪景點 Top 30 + 🍜 J-FOOD 30",
      "c3Stat1": "92 假名",
      "c3Stat2": "單字 7,000",
      "c3Stat3": "句型 4,000",
      "c3Stat4": "生存 3,000",
      "c3Stat5": "方言 500",
      "c3Stat6": "動漫vs現實 300",
      "c3Stat7": "Vibe 100",
      "c3Stat8": "💘 Love 200",
      "c3Stat9": "景點 30 / J-FOOD 30",
      "c3Note": "任何手機瀏覽器都能用 — Android、iPhone、PC。10 種介面語言：EN · 한국어 · 繁體中文 · ES · VI · TH · FR · DE · ID · PT。",
      "c4Tag": "學中文 · v2.3",
      "c4Langs": "10 種介面語言 · EN, 한국어, 日本語, ES, VI, TH, FR, DE, ID, PT",
      "c4Desc": "用一口一口的節奏學會真實中文 — 互動拼音與四聲調指南、7,000 個必備單字（30 類）、4,000 個可套用例句的核心句型（1,000 基礎＋3,000 口語擴充）、3,000 句旅遊生存、400 組中國大陸 vs 台灣與地區比較、300 張教科書vs現實卡、100 組 Vibe 語氣滑桿 + Vibe Lab 測驗、200 句 Love & Rizz、中國必訪景點 Top 30、C-FOOD 30、商務 200、幽默 300、自然改寫 200、複習筆記本（SRS）、🎧 免持連續播放、Pro 語音搜尋🎙️、🎟️ Klook 旅遊預訂連結、一鍵中國緊急電話（110・120・119・122）與 9:16 旅遊緊急桌布 — 16 個分頁、全分頁搜尋 16,060 筆，支援 10 種介面語言。",
      "c4F1": "拼音與四聲調指南 — 5 條聲調曲線 + 40 個必有音節",
      "c4F2": "7,000 個必備單字（30 類）",
      "c4F3": "4,000 個核心句型（1,000 基礎＋3,000 口語擴充），附可套用例句",
      "c4F4": "3,000 句旅遊生存 — 搜尋、收藏、TTS 1.0x / 0.8x",
      "c4F5": "400 組中國大陸 vs 台灣與地區比較 — 台灣・粵語・上海・北京",
      "c4F6": "300 張教科書vs現實 — 課本怎麼教 vs 真人怎麼說",
      "c4F7": "🌡️ Vibe 滑桿 — 100 組禮貌語氣三連 + Vibe Lab 測驗 + 💘 Love & Rizz 200",
      "c4F8": "🏯 中國必訪景點 Top 30 + 🥟 C-FOOD 30",
      "c4Stat1": "拼音 & 4 聲調",
      "c4Stat2": "單字 7,000",
      "c4Stat3": "句型 4,000",
      "c4Stat4": "生存 3,000",
      "c4Stat5": "地區比較 400",
      "c4Stat6": "教科書vs現實 300",
      "c4Stat7": "Vibe 100",
      "c4Stat8": "💘 Love 200",
      "c4Stat9": "景點 30 / C-FOOD 30",
      "c4Note": "任何手機瀏覽器都能用 — Android、iPhone、PC。10 種介面語言：EN · 한국어 · 日本語 · ES · VI · TH · FR · DE · ID · PT。",
      "footJapanese": "MalPop Japanese — 網頁版",
      "footChinese": "MalPop Chinese — 網頁版",
      "footEnglish": "MalPop English — 網頁版",
      "c1F13": "全域搜尋 — 19 個分頁共 16,090 筆，即時搜尋：韓文、羅馬拼音或你的語言",
      "c1F14": "📱 9:16 旅遊緊急桌布（1080×1920）— 韓國緊急電話與常用句直接放上鎖屏",
      "c1Stat16": "緊急電話 & 9:16 桌布",
      "c2F15": "整合搜尋 — 情境、句型、單字、美劇、幽默、校正、商務、語氣、旅行包與學習歌共 24,270 筆",
      "c2F16": "🔗 連接詞 100 — 連接詞・副詞・語助詞・口語↔禮貌（10 種語言 × 10），讓句子自然接續",
      "c2F17": "🎬 美劇實戰表達 600 — 6 大題材 × 100 句原創口語（情景喜劇 · 職場 · 戀愛 · 衝突 · 驚悚 · 喜劇）＋ 簡易韓語發音、自然韓語釋義與語感提示（30 試閱 / 570 Pro）",
      "c3F9": "👑 Pro 🎙️ 語音搜尋 · 🔁 複習筆記本（SRS 1・3・7・14・30 天）· 🎮 5 級生存測驗 · 每日 3 分鐘任務",
      "c3F10": "🚨 緊急電話列 + 📱 9:16 旅遊緊急桌布（1080×1920）· 全分頁搜尋 16,060 筆",
      "c3Stat10": "10 種介面語言",
      "c3Stat11": "Pro 🎙️ 語音搜尋",
      "c3Stat12": "緊急電話 & 9:16 桌布",
      "c4F9": "🚨 一鍵中國緊急電話 110・120・119・122 + 📱 9:16 旅遊緊急桌布（1080×1920）",
      "c4F10": "🔁 複習筆記本（SRS）· 5 級生存測驗 · 每日 3 分鐘任務",
      "c4Stat10": "10 種介面語言",
      "c4Stat11": "緊急電話 & 9:16 桌布",
      "c5Tag": "學英語 · v2.4",
      "c5Langs": "10 種介面語言 · 한국어, 日本語, 中文, ES, VI, TH, FR, DE, ID, PT",
      "c5Desc": "用一口一口的節奏學會真實英語 — 150 音發音與連音、7,500 個必備單字(55 類)、100 組 Vibe 語氣滑桿 + Vibe Lab 測驗、200 句 Love & Rizz、3,735 個可套用例句的核心句型、2,000 句旅遊生存（16 情境）、400 組 US vs UK 與地區比較（含倫敦）、300 張教科書vs現實卡、200 句商務英語、300 張幽默與隱含意思卡、200 組直譯→自然英語、600 句美劇實戰表達（6 大題材 × 100）、315 個附簡易意思的連結詞、複習筆記本（SRS）、Pro 麥克風語音搜尋、免持連續播放、一鍵 911・999・112 緊急電話與 9:16 旅遊緊急桌布 — 14 個分頁、全域搜尋 16,000 項，支援 10 種介面語言。",
      "c5F1": "150 音 — 元音·辅音·TH·R/L·V/B·F/P·F/V ＋ 连读·缩略·重音·美式 vs 英式",
      "c5F2": "7,500 個必備單字(55 類)",
      "c5F3": "3,735 個核心句型，附可套用例句（初級・旅遊/日常・禮貌/商務）",
      "c5F4": "2,000 句旅遊生存（16 情境，含交通與電話）+ 911・999・112 緊急電話",
      "c5F5": "400 組 US vs UK 與地區比較 — 英國・澳洲・美國南部・紐約・倫敦",
      "c5F6": "300 張教科書vs現實 — 課本怎麼教 vs 真人怎麼說",
      "c5F7": "🌡️ Vibe 滑桿 — 100 組禮貌語氣三連 + Vibe Lab 測驗 + 💘 Love & Rizz 200",
      "c5F8": "🔁 複習筆記本（SRS 1・3・7・14 天）· 🎮 5 級生存測驗 · 每日 3 分鐘任務",
      "c5F9": "🚨 一鍵 911・999・112 緊急電話列 + 📱 9:16 旅遊緊急桌布（1080×1920）",
      "c5F10": "🔍 全 14 分頁即時全域搜尋 — 16,000 項",
      "c5F11": "💼 商務英語 200 — 郵件・會議・行程・談判・頭銜（5 類 × 40），附 10 種語言的用法提示",
      "c5F12": "😂 幽默與隱含意思 300 — 表面意思・真正意思・讀空氣提示",
      "c5F13": "🔄 直譯 vs 自然 200 — 生硬的直譯 → 母語者真正的說法",
      "c5F14": "🔗 連結詞 315 — 連接詞・副詞・緩和詞・口頭禪・連接短語（5 類 × 63），10 種介面語言簡易意思",
      "c5F15": "🎙️ Pro 麥克風語音搜尋 + 🎧 免持連續播放",
      "c5F16": "🎟️ Klook 旅遊預訂連結 + 10 種介面語言 — 한국어 · 日本語 · 中文 · ES · VI · TH · FR · DE · ID · PT",
      "c5F17": "🎬 美劇實戰表達 600 — 情景喜劇 · 職場 · 戀愛 · 衝突 · 偵查 · 反應 6 大題材 × 100 句原創口語（附連讀發音、釋義與場景提示，10 種介面語言）",
      "c5Stat1": "150 音",
      "c5Stat2": "單字 7,500",
      "c5Stat3": "句型 3,735",
      "c5Stat4": "生存 2,000",
      "c5Stat5": "US/UK 400",
      "c5Stat6": "教科書vs現實 300",
      "c5Stat7": "Vibe 100",
      "c5Stat8": "💘 Love 200",
      "c5Stat9": "商務 200",
      "c5Stat10": "幽默 300",
      "c5Stat11": "自然 200",
      "c5Stat12": "🔗 連結詞 315",
      "c5Stat13": "10 種介面語言",
      "c5Stat14": "14 個分頁",
      "c5Stat15": "搜尋 16,000",
      "c5Stat16": "Pro 🎙️ 語音搜尋",
      "c5Stat17": "🎧 免持",
      "c5Stat18": "🔁 SRS · 5 級測驗",
      "c5Stat19": "緊急電話 & 9:16 桌布",
      "c5Stat20": "🎟️ Klook",
      "c5Stat21": "🎬 美劇 600",
      "c5Note": "任何手機瀏覽器都能用 — Android、iPhone、PC。10 種介面語言：한국어 · 日本語 · 中文 · ES · VI · TH · FR · DE · ID · PT。",
      "c1Stat17": "💘 Love 200",
      "c1Stat18": "🎧 免持收聽",
      "c1Stat19": "🔗 連接詞 100",
      "c1Stat20": "19 個分頁",
      "c1F15": "💘 Love & Rizz 200（PG 分級）+ 🎧 免持連續播放 — 韓語 1.0x → 意思 → 慢速 0.8x 自動播放",
      "c1F16": "🔗 連接詞 100 — 連接詞・副詞・助詞・語助詞・口語↔禮貌配對，每張卡附一句白話意思",
      "c3Stat13": "16 個分頁",
      "c3Stat14": "搜尋 16,060",
      "c3Stat15": "商務 200",
      "c3Stat16": "幽默 300",
      "c3Stat17": "自然改寫 200",
      "c3F11": "💼 商務 200 — 電郵、會議、敬語、閒聊、婉拒與談判",
      "c3F12": "😂 幽默與真心話/場面話 300 — 讀空氣的隱含意思、反諷與含蓄說法",
      "c3F13": "🔄 自然改寫 200 — 生硬的直譯日語 → 母語者真正說法",
      "c3Stat18": "🎧 免持收聽",
      "c3Stat19": "🎟️ Klook",
      "c3Stat20": "🔗 連接詞 200",
      "c3F14": "🎧 免持連續播放 — 固定在底部的迷你播放器，切換分頁也能繼續聽",
      "c3F15": "🎟️ Klook 旅遊預訂連結 — 從景點卡直接預訂日本景點、行程與門票",
      "c3F16": "🔗 連接詞 200 — 連接詞・副詞・助詞・語助詞・口語↔禮貌配對（5 類 × 40），每張卡附一句白話意思",
      "c4Stat12": "16 個分頁",
      "c4Stat13": "搜尋 16,060",
      "c4Stat14": "商務 200",
      "c4Stat15": "幽默 300",
      "c4Stat16": "自然改寫 200",
      "c4Stat17": "🎧 免持收聽",
      "c4Stat18": "Pro 🎙️ 語音搜尋",
      "c4Stat19": "🎟️ Klook",
      "c4Stat20": "🔗 連接詞 300",
      "c4F11": "💼 商務 200 — 電郵、會議、婉拒與談判",
      "c4F12": "😂 幽默 300 — 隱含意思、反諷與含蓄說法",
      "c4F13": "🔄 自然改寫 200 — 生硬的課本中文 → 母語者真正說法",
      "c4F14": "🎧 免持連續播放 + 🎙️ Pro 語音搜尋",
      "c4F15": "🎟️ Klook 旅遊預訂連結 + 🌏 全分頁搜尋 16,060 筆",
      "c4F16": "🔗 連接詞 300 — 連接詞・副詞・助詞・語助詞・口語↔禮貌配對（5 類 × 60），每張卡附一句白話意思",
      "foldAppsSum": "12 / 12 LIVE · 搜尋 201,830 筆 · 母語級 AI MP3 219,346",
      "gEsTag": "西班牙語 · 10 種 UI 語言",
      "gEsDesc": "MalPop Spanish — 一鍵搜尋 16,050 筆：必備單字 7,000、附例句核心句型 4,300、旅遊生存 3,000、地區比較 400、課本 vs 現實 300。10 種 UI 語言・母語級 AI MP3。",
      "gEsS1": "搜尋 16,050",
      "gEsS2": "音 50",
      "gEsS3": "單字 7,000",
      "gEsS4": "句型 4,300",
      "gEsS5": "生存 3,000",
      "gEsS6": "地區比較 400",
      "gEsS7": "教科書vs現實 300",
      "gEsS8": "Vibe 100",
      "gEsS9": "💘 Love & Rizz 200",
      "gEsS10": "🔗 連接詞 200",
      "gEsS11": "商務 200",
      "gEsS12": "幽默 300",
      "gEsS13": "13 個分頁",
      "gEsS14": "10 種 UI 語言",
      "gFrTag": "法語 · 10 種 UI 語言",
      "gFrDesc": "MalPop French — 一鍵搜尋 16,200 筆：必備單字 6,600、附例句核心句型 4,400、旅遊生存 4,000、地區比較 400、課本 vs 現實 155。10 種 UI 語言・母語級 AI MP3。",
      "gFrS1": "搜尋 16,200",
      "gFrS2": "音 45",
      "gFrS3": "單字 6,600",
      "gFrS4": "句型 4,400",
      "gFrS5": "生存 4,000",
      "gFrS6": "地區比較 400",
      "gFrS7": "教科書vs現實 155",
      "gFrS8": "Vibe 100",
      "gFrS9": "💘 Love & Rizz 100",
      "gFrS10": "🔗 連接詞 200",
      "gFrS11": "商務 200",
      "gFrS12": "11 個分頁",
      "gFrS13": "10 種 UI 語言",
      "gDeTag": "德語 · 10 種 UI 語言",
      "gDeDesc": "MalPop German — 一鍵搜尋 16,320 筆：必備單字 7,000、附例句核心句型 5,000、旅遊生存 3,000、地區比較 400、課本 vs 現實 275。10 種 UI 語言・母語級 AI MP3。",
      "gDeS1": "搜尋 16,320",
      "gDeS2": "音 45",
      "gDeS3": "單字 7,000",
      "gDeS4": "句型 5,000",
      "gDeS5": "生存 3,000",
      "gDeS6": "地區比較 400",
      "gDeS7": "教科書vs現實 275",
      "gDeS8": "Vibe 100",
      "gDeS9": "💘 Love & Rizz 100",
      "gDeS10": "🔗 連接詞 200",
      "gDeS11": "商務 200",
      "gDeS12": "11 個分頁",
      "gDeS13": "10 種 UI 語言",
      "gItTag": "義大利語 · 10 種 UI 語言",
      "gItDesc": "MalPop Italian — 一鍵搜尋 16,060 筆：必備單字 6,600、附例句核心句型 5,200、旅遊生存 2,500、地區比較 400、課本 vs 現實 300。10 種 UI 語言・母語級 AI MP3。",
      "gItS1": "搜尋 16,060",
      "gItS2": "音 45",
      "gItS3": "單字 6,600",
      "gItS4": "句型 5,200",
      "gItS5": "生存 2,500",
      "gItS6": "地區比較 400",
      "gItS7": "教科書vs現實 300",
      "gItS8": "Vibe 100",
      "gItS9": "💘 Love & Rizz 200",
      "gItS10": "🔗 連接詞 315",
      "gItS11": "商務 200",
      "gItS12": "幽默 100",
      "gItS13": "🔄 自然改寫 100",
      "gItS14": "13 個分頁",
      "gItS15": "10 種 UI 語言",
      "gTlTag": "他加祿語 · 10 種 UI 語言",
      "gTlDesc": "MalPop Tagalog — 一鍵搜尋 16,320 筆：必備單字 7,000、附例句核心句型 5,000、旅遊生存 3,000、地區比較 400、課本 vs 現實 275。10 種 UI 語言・母語級 AI MP3。",
      "gTlS1": "搜尋 16,320",
      "gTlS2": "音 45",
      "gTlS3": "單字 7,000",
      "gTlS4": "句型 5,000",
      "gTlS5": "生存 3,000",
      "gTlS6": "地區比較 400",
      "gTlS7": "教科書vs現實 275",
      "gTlS8": "Vibe 100",
      "gTlS9": "💘 Love & Rizz 100",
      "gTlS10": "🔗 連接詞 200",
      "gTlS11": "商務 200",
      "gTlS12": "11 個分頁",
      "gTlS13": "10 種 UI 語言",
      "gViTag": "越南語 · 10 種 UI 語言",
      "gViDesc": "MalPop Vietnamese — 一鍵搜尋 16,200 筆：必備單字 7,000、附例句核心句型 4,000、旅遊生存 4,000、地區比較 400、課本 vs 現實 155。10 種 UI 語言・母語級 AI MP3。",
      "gViS1": "搜尋 16,200",
      "gViS2": "音 45",
      "gViS3": "單字 7,000",
      "gViS4": "句型 4,000",
      "gViS5": "生存 4,000",
      "gViS6": "地區比較 400",
      "gViS7": "教科書vs現實 155",
      "gViS8": "Vibe 100",
      "gViS9": "💘 Love & Rizz 100",
      "gViS10": "🔗 連接詞 200",
      "gViS11": "商務 200",
      "gViS12": "11 個分頁",
      "gViS13": "10 種 UI 語言",
      "gPtTag": "葡萄牙語 · 10 種 UI 語言",
      "gPtDesc": "MalPop Portuguese — 一鍵搜尋 16,200 筆：必備單字 7,000、附例句核心句型 4,300、旅遊生存 3,485、地區比較 400、課本 vs 現實 270。10 種 UI 語言・母語級 AI MP3。",
      "gPtS1": "搜尋 16,200",
      "gPtS2": "音 45",
      "gPtS3": "單字 7,000",
      "gPtS4": "句型 4,300",
      "gPtS5": "生存 3,485",
      "gPtS6": "地區比較 400",
      "gPtS7": "教科書vs現實 270",
      "gPtS8": "Vibe 100",
      "gPtS9": "💘 Love & Rizz 200",
      "gPtS10": "🔗 連接詞 200",
      "gPtS11": "商務 200",
      "gPtS12": "11 個分頁",
      "gPtS13": "10 種 UI 語言"
    },
    "es": {
      "docTitle": "MalPop — coreano, japonés, chino e inglés reales en 10 idiomas y 말팝: 10 idiomas en 1 minuto al día",
      "docDesc": "MalPop — 12 sitios en vivo, un solo hub — 12 / 12 LIVE, 201.830 elementos y 219.346 MP3 de IA nativa en 10 idiomas de interfaz: coreano, conversación en 10 idiomas para coreanos, japonés, chino, inglés, español, francés, alemán, italiano, tagalo, vietnamita y portugués. Sin instalar ni registrarte.",
      "tile1": "Coreano para extranjeros",
      "tile2": "10 idiomas para coreanos",
      "tile3": "Japonés",
      "tile4": "Chino",
      "tile5": "Inglés",
      "tile6": "Español",
      "tile7": "Francés",
      "tile8": "Alemán",
      "tile9": "Italiano",
      "tile10": "Tagalo",
      "tile11": "Vietnamita",
      "tile12": "Portugués",
      "heroH1": "No es un libro de vocabulario —<br><span class=\"hl\">es el idioma para tu próxima escena.</span>",
      "heroTrust": "201.830 elementos · MP3 de IA nativa 219.346 · 10 idiomas de interfaz · by ONVIA",
      "heroUi": "<span class='hero-ui-k'>10 idiomas de interfaz</span> — aprende en el tuyo, con tu propia pronunciación",
      "gUi": "10 idiomas de interfaz · en el tuyo",
      "heroLive": "MalPop Edition",
      "gLive": "LIVE",
      "gEs": "España vs México / LatAm 400",
      "gFr": "París vs Quebec · Bélgica · Sur 400",
      "gDe": "Alemania vs Austria vs Suiza 400",
      "gIt": "Roma · Milán · Nápoles · Sicilia 400",
      "gTl": "Tagalo vs Taglish · Bisaya 400",
      "gVi": "Hanói vs Saigón vs Da Nang 400",
      "gPt": "Brasil vs Portugal 400",
      "teaserKicker": "PRUÉBALO YA · SIN INSTALAR",
      "teaserTitle": "Seúl vs Busan vs Jeolla vs Chungcheong vs Jeju",
      "teaserSub": "La misma frase, cinco sabores. Elige una frase, toca una región y pulsa play — el audio en coreano real suena en cualquier navegador, incluso dentro de apps.",
      "teaserPick1": "1 · Elige una frase",
      "teaserPick2": "2 · Elige una región",
      "ttsNote": "Clips de audio en coreano real — suenan en cualquier navegador, incluso en navegadores integrados.",
      "play1x": "Escuchar 1.0x",
      "playSlow": "0.75x Lento",
      "playing": "Reproduciendo…",
      "tapAgain": "Toca otra vez para reproducir el audio",
      "ttsUnsupported": "Este navegador no puede reproducir audio — lee la fonética en voz alta",
      "sPlay1x": "1.0x",
      "sPlaySlow": "0.75x",
      "slangKicker": "SLANG VIRAL DE K-DRAMA · TOCA PARA OÍR",
      "slangTitle": "Reacciones virales de K-drama y slang (500)",
      "slangSub": "Las 500 reacciones y frases virales que aparecen en cada K-drama y Reel. Toca una tarjeta y escucha coreano real — a 1.0x o 0.75x lento.",
      "cinemaKicker": "VIBRA DE K-CINE · FRASES ORIGINALES",
      "cinemaTitle": "Vibra de K-cine — 600 frases originales",
      "cinemaSub": "Seiscientas frases originales con mucha energía de K-drama (no son de ninguna película real). Tócalas y suéltalas con tu mejor voz de protagonista.",
      "randomTitle": "¿Te sientes con suerte? Saca una frase en coreano.",
      "randomSub": "Un toque elige entre las 1.220 frases — 500 de jerga, 600 de K-cine, 100 de K-Pop y 20 clips de dialecto (620 con clip de audio, las más nuevas con la voz del navegador) — y la reproduce en voz alta.",
      "randomBtn": "Sorpréndeme",
      "slFilterAll": "Todo (500)",
      "slFilterOmg": "OMG",
      "slFilterFood": "Comida y diversión",
      "slFilterMood": "Ánimo",
      "slFilterTrend": "Tendencia",
      "cnFilterAll": "Todo (600)",
      "cnFilterRomance": "Romance",
      "cnFilterDrama": "Drama",
      "cnFilterComfort": "Consuelo",
      "showAllSlang": "Ver las 500 ↓",
      "showAllCinema": "Ver las 600 ↓",
      "showLess": "Ver menos ↑",
      "spotKicker": "🎲 Al azar",
      "spotKindSlang": "Slang viral",
      "spotKindCinema": "Vibra de K-cine",
      "spotKindDialect": "Clip de dialecto",
      "spotAgain": "Otra más",
      "spotPlay1x": "Escuchar 1.0x",
      "spotPlaySlow": "0.75x Lento",
      "appsKicker": "12 / 12 LIVE · 201.830",
      "appsTitle": "Los 12 sitios del mundo",
      "appsSub": "Los 12 sitios están en vivo hoy — 201.830 elementos · MP3 de IA nativa 219.346 · 10 idiomas de interfaz. Sin instalar ni registrarte.",
      "c1Tag": "PARA ESTUDIANTES GLOBALES",
      "c1Live": "EN VIVO · Web demo abierta",
      "c1Desc": "Coreano real, el que de verdad se oye en la calle — 19 pestañas con búsqueda global de 16.090 elementos: 1.000 dialectos regionales de Seúl a Jeju, 1.800 frases de supervivencia, 4.000 patrones con 5.000 ejemplos, 630 líneas de K-cine, 100 de fans de K-Pop, un miniálbum de K-Pop de 100 canciones, 100 sets de Nunchi Tone, 200 de negocios, 300 de humor, 200 reescrituras naturales, 30 lugares de Corea y 30 K-Food — además de números de emergencia con un toque y un fondo de bloqueo 9:16, en 10 idiomas.",
      "c1F1": "1.000 dialectos regionales (5 regiones × 200) — Seúl · Busan · Jeolla · Chungcheong · Jeju",
      "c1F2": "1.800 frases de supervivencia (26 categorías cotidianas)",
      "c1F3": "4.000 patrones de coreano con 5.000 ejemplos",
      "c1F4": "200 sets de comparación regional (1.000 frases)",
      "btnDemo": "Abrir web demo",
      "btnPrivacy": "Política de privacidad",
      "c1Note": "¿En iPhone? La web demo funciona hoy. La app iOS llegará pronto.",
      "c2Tag": "PARA HABLANTES DE COREANO",
      "c2Desc": "Conversación real de 1 minuto para hispanohablantes: 14.000 frases de situación y conversación en 10 idiomas (EN, 中文, 日本語, ES, VI, TH, FR, DE, ID, PT), 1.000 frases de flirteo, 3.000 patrones con 6.000 ejemplos, 5.000 palabras esenciales, 500 packs de cultura y humor, 200 correcciones de konglish y traducción literal, kit de supervivencia para 10 países, 200 packs de trabajo y negocios, 100 sets de Nunchi Tone Slider, 30 canciones rítmicas, 10 chats reales, 13 tutores de IA, misión diaria de 3 minutos, cuaderno de repaso y búsqueda integrada de 24.270 elementos.",
      "c2F1": "14.000 frases de situación y conversación en 10 idiomas",
      "c2F2": "1.000 frases de coqueteo y citas (10 idiomas × 100)",
      "c2F3": "3.000 patrones clave con 6.000 ejemplos · bucle de repetición en 3 pasos",
      "c2F4": "5.000 palabras esenciales (10 idiomas × 500 · 25 temas) + 50 ilustraciones",
      "c2Note": "Funciona en cualquier navegador de móvil — Android, iPhone, PC.",
      "statusKicker": "CÓMO VA TODO",
      "statusTitle": "Estado del lanzamiento",
      "s1Title": "12 idiomas · Ya en la web",
      "s1Text": "Empieza directamente en tu navegador, sin instalar ni registrarte.",
      "oneTitle": "ONE store · MalPop (KR) ya a la venta",
      "oneText": "MalPop (KR) ya está a la venta en ONE store, publicado con la cuenta corporativa de ONVIA Co., Ltd. Ábrelo desde el enlace de abajo.",
      "oneCta": "Ver en ONE store →",
      "s2Title": "Google Play · 12 apps en revisión de producción en 178 países",
      "s2Text": "Las 12 apps están en revisión de producción en 178 países con la cuenta corporativa de ONVIA Co., Ltd. Cuando se apruebe, el enlace a la tienda se abrirá aquí.",
      "s3Title": "App Store · Registro corporativo en revisión",
      "s3Text": "Hemos solicitado el registro corporativo de Apple Developer y publicaremos las apps de forma progresiva tras la aprobación. Por ahora, añade MalPop a tu pantalla de inicio desde Safari y úsalo ya.",
      "footKorean": "MalPop Korean — Web",
      "footMalpop": "말팝 (MalPop) — Web",
      "footPrivacyMalpop": "Privacidad de 말팝",
      "footContact": "Contacto · support@malpop.com",
      "c1F5": "500 de jerga + 630 líneas K-cine (incl. K-Noir 30) + 100 de fans de K-Pop + 1.500 consejos culturales",
      "c1Langs": "10 idiomas de estudio · EN, 日本語, 中文, ES, ID, VI, TH, PT, FR, DE",
      "c1Stat1": "10 idiomas",
      "c1Stat2": "Busca 16.090",
      "c1Stat3": "4.000 patrones",
      "c1Stat4": "6.000 palabras",
      "c1Stat5": "200 negocios",
      "c1Stat6": "300 humor",
      "c2F5": "500 packs de cultura, humor y doble sentido (10 países × 50)",
      "c2Langs": "10 idiomas de estudio · EN, 中文, 日本語, ES, VI, TH, FR, DE, ID, PT",
      "c2Stat1": "10 idiomas",
      "c2Stat2": "Busca 24.270",
      "c2Stat3": "14.000 frases",
      "c2Stat4": "3.000 patrones",
      "c2Stat5": "5.000 palabras",
      "c2Stat6": "500 humor",
      "c1F6": "6.000 palabras esenciales (35 temas) + 10 canciones de vocabulario",
      "c1F7": "Miniálbum de K-Pop con 100 canciones (Vol. 1 · Vol. 2 · Vol. 3) + 4 canciones para cantar · 120 preguntas de quiz",
      "c1F8": "Korea Survival Kit (bonus Pro) — 12 apps imprescindibles de Corea + emergencias 112 · 119 · 1330 · 1339 · 114",
      "c1Stat7": "200 naturales",
      "c1Stat8": "1.000 dialectos",
      "c1Stat9": "1.800 supervivencia",
      "c1Stat10": "630 K-cine",
      "c2F6": "30 canciones rítmicas para aprender en 10 idiomas",
      "c2F7": "10 charlas reales interactivas de 1 minuto — café, aeropuerto, hotel, reunión, compras, restaurante, taxi, hospital, cita, teléfono",
      "c2F8": "13 tutores de IA — 6 de inglés, chino y japonés + 7 de español, vietnamita, tailandés, francés, alemán, indonesio y portugués",
      "c2Stat7": "200 correcciones",
      "c2Stat8": "200 negocios",
      "c2Stat9": "100 sets de tono",
      "c1F9": "Nunchi · Tone Slider — 100 sets (반말 ↔ 해요체 ↔ 합쇼체) + Tone Lab Quiz",
      "c1F10": "Top 30 lugares de Corea — coreano para taxi, enlaces de Naver Map y Klook",
      "c1F11": "K-Food 30 platos — cómo pedir, nivel de picante 🌶️ 0–3, precio y enlaces de Klook",
      "c1Stat11": "100 K-Pop",
      "c1Stat12": "500 jerga",
      "c1Stat13": "Tono 100",
      "c2F9": "200 correcciones de konglish y traducción literal (10 idiomas × 20) — lo que dices vs. lo que dicen los nativos",
      "c2F10": "Kit de supervivencia de viaje al extranjero para 10 países — 60 apps imprescindibles, 40 consejos locales, 30 frases de llegada y números de emergencia",
      "c2F11": "200 packs de trabajo y negocios (correos, videollamadas, charla, negativas corteses, negociación)",
      "c2F12": "100 sets del deslizador de tono Nunchi (10 idiomas × 10) — informal ↔ cortés ↔ formal",
      "c2F13": "Quiz de 1 minuto con 70 preguntas (5 al día)",
      "c2Stat10": "30 canciones",
      "c2Stat11": "1.000 flirteo",
      "c2Stat12": "10 chats reales",
      "c2Stat13": "13 tutores IA",
      "c1F12": "💼 Negocios 200 + 😂 Humor 300 + 🔄 Natural 200 (traducción literal → coreano natural)",
      "c1Stat14": "30 lugares",
      "c1Stat15": "30 K-Food",
      "c2F14": "🔥 Misión diaria de 3 minutos y calendario de llamas · 🔁 Cuaderno de repaso (SRS) · 🌡️ Quiz de tono Nunchi",
      "c2Stat14": "10 kits de viaje",
      "c2Stat15": "🔗 Palabras de enlace 100",
      "c2Stat16": "🎬 Series 600",
      "c3Tag": "APRENDE JAPONÉS · v2.5",
      "c3Langs": "10 idiomas de interfaz · EN, 한국어, 繁體中文, ES, VI, TH, FR, DE, ID, PT",
      "c3Desc": "Habla japonés real, un pop a la vez — tabla de 92 kana, 7.000 palabras esenciales (50 categorías), 4.000 patrones con ejemplos intercambiables, 3.000 frases de supervivencia, 500 comparaciones de dialectos (Osaka · Kioto · Hakata · Hokkaido · Nagoya · Hiroshima · Okinawa · Tohoku), 300 tarjetas Anime vs Real, 100 tríos de cortesía Vibe Slider + Vibe Lab Quiz, 200 líneas Love & Rizz, Japan Top 30, J-Food 30, 200 de negocios, 300 de humor, 200 reescrituras naturales, cuaderno de repaso (SRS), 🎧 manos libres, búsqueda por voz Pro 🎙️, 🎟️ enlaces de viaje Klook, números de emergencia y fondo de bloqueo 9:16 — 16 pestañas con búsqueda global de 16.060 elementos, en 10 idiomas.",
      "c3F1": "Tabla de 92 kana (46 hiragana + 46 katakana)",
      "c3F2": "7.000 palabras esenciales (50 categorías)",
      "c3F3": "4.000 patrones con ejemplos intercambiables",
      "c3F4": "3.000 frases de supervivencia — búsqueda, favoritos, TTS 1.0x / 0.8x",
      "c3F5": "500 comparaciones de dialectos — Tokio vs Osaka · Kioto · Hakata · Hokkaido · Nagoya · Hiroshima · Okinawa · Tohoku",
      "c3F6": "300 tarjetas Anime vs Real — lo que dice el anime vs lo que realmente se dice",
      "c3F7": "🌡️ Vibe Slider — 100 tríos de cortesía + Vibe Lab Quiz + 💘 Love & Rizz 200",
      "c3F8": "🗾 Japan Top 30 lugares + 🍜 J-Food 30",
      "c3Stat1": "92 kana",
      "c3Stat2": "7.000 palabras",
      "c3Stat3": "4.000 patrones",
      "c3Stat4": "3.000 supervivencia",
      "c3Stat5": "500 dialectos",
      "c3Stat6": "300 anime vs real",
      "c3Stat7": "100 vibe",
      "c3Stat8": "💘 Love 200",
      "c3Stat9": "30 lugares / 30 J-Food",
      "c3Note": "Funciona en cualquier navegador de móvil — Android, iPhone, PC. 10 idiomas de interfaz: EN · 한국어 · 繁體中文 · ES · VI · TH · FR · DE · ID · PT.",
      "c4Tag": "APRENDE CHINO · v2.3",
      "c4Langs": "10 idiomas de interfaz · EN, 한국어, 日本語, ES, VI, TH, FR, DE, ID, PT",
      "c4Desc": "Habla mandarín real, un pop a la vez — guía interactiva de pinyin y 4 tonos, 7.000 palabras esenciales (30 categorías), 4.000 patrones (1.000 base + 3.000 de conversación) con ejemplos intercambiables, 3.000 frases de supervivencia, 400 comparaciones entre China continental, Taiwán y regiones, 300 tarjetas Libro vs Real, 100 tríos de cortesía Vibe Slider + Vibe Lab Quiz, 200 líneas Love & Rizz, China Top 30, C-Food 30, 200 de negocios, 300 de humor, 200 reescrituras naturales, cuaderno de repaso (SRS), 🎧 manos libres, voz Pro 🎙️, 🎟️ enlaces de viaje Klook, números de emergencia de China con un toque (110 · 120 · 119 · 122) y fondo de emergencia 9:16 — 16 pestañas con búsqueda global de 16.060 elementos, en 10 idiomas.",
      "c4F1": "Guía de pinyin y 4 tonos — 5 curvas de tono + 40 sílabas esenciales",
      "c4F2": "7.000 palabras esenciales (30 categorías)",
      "c4F3": "4.000 patrones (1.000 base + 3.000 de conversación) con ejemplos intercambiables",
      "c4F4": "3.000 frases de supervivencia — búsqueda, favoritos, TTS 1.0x / 0.8x",
      "c4F5": "400 comparaciones entre China continental, Taiwán y regiones — Taiwán · cantonés · Shanghái · Pekín",
      "c4F6": "300 tarjetas Libro vs Real — lo que enseña el libro vs lo que se dice de verdad",
      "c4F7": "🌡️ Vibe Slider — 100 tríos de cortesía + Vibe Lab Quiz + 💘 Love & Rizz 200",
      "c4F8": "🏯 China Top 30 lugares + 🥟 C-Food 30",
      "c4Stat1": "Pinyin & 4 tonos",
      "c4Stat2": "7.000 palabras",
      "c4Stat3": "4.000 patrones",
      "c4Stat4": "3.000 supervivencia",
      "c4Stat5": "400 regionales",
      "c4Stat6": "300 libro vs real",
      "c4Stat7": "100 vibe",
      "c4Stat8": "💘 Love 200",
      "c4Stat9": "30 lugares / 30 C-Food",
      "c4Note": "Funciona en cualquier navegador de móvil — Android, iPhone, PC. 10 idiomas de interfaz: EN · 한국어 · 日本語 · ES · VI · TH · FR · DE · ID · PT.",
      "footJapanese": "MalPop Japanese — Web",
      "footChinese": "MalPop Chinese — Web",
      "footEnglish": "MalPop English — Web",
      "c1F13": "Búsqueda global — 16.090 elementos en las 19 pestañas, instantánea, en hangul, romanización o tu idioma",
      "c1F14": "📱 Fondo de emergencia 9:16 (1080×1920) — números de emergencia de Corea y frases clave en tu bloqueo",
      "c1Stat16": "Emergencias & fondo 9:16",
      "c2F15": "Búsqueda integrada — 24.270 elementos entre situaciones, patrones, palabras, series, humor, correcciones, negocios, tono, kits de viaje y canciones",
      "c2F16": "🔗 Palabras de enlace 100 — conectores · adverbios · partículas · muletillas · informal↔formal (10 idiomas × 10) para enlazar frases con naturalidad",
      "c2F17": "🎬 Inglés de series 600 — 6 géneros × 100 frases originales (sitcom · oficina · romance · conflicto · thriller · comedia) con pronunciación fácil en coreano, significado natural en coreano y consejos de matiz (30 de muestra / 570 Pro)",
      "c3F9": "👑 Pro 🎙️ búsqueda por voz · 🔁 Cuaderno de repaso (SRS 1·3·7·14·30) · 🎮 Quiz de supervivencia de 5 niveles · misión diaria de 3 minutos",
      "c3F10": "🚨 Barra de emergencias + 📱 Fondo de emergencia 9:16 (1080×1920) · búsqueda global de 16.060 elementos",
      "c3Stat10": "10 idiomas UI",
      "c3Stat11": "Pro 🎙️ voz",
      "c3Stat12": "Emergencias & fondo 9:16",
      "c4F9": "🚨 Números de emergencia de China con un toque 110 · 120 · 119 · 122 + 📱 fondo de emergencia 9:16 (1080×1920)",
      "c4F10": "🔁 Cuaderno de repaso (SRS) · Quiz de supervivencia de 5 niveles · misión diaria de 3 minutos",
      "c4Stat10": "10 idiomas UI",
      "c4Stat11": "Emergencias & fondo 9:16",
      "c5Tag": "APRENDE INGLÉS · v2.4",
      "c5Langs": "10 idiomas de interfaz · 한국어, 日本語, 中文, ES, VI, TH, FR, DE, ID, PT",
      "c5Desc": "Habla inglés real, un pop a la vez — 150 sonidos de pronunciación y habla conectada, 7.500 palabras esenciales (55 categorías), 100 tríos de cortesía Vibe Slider + Vibe Lab Quiz, 200 líneas Love & Rizz, 3.735 patrones con ejemplos intercambiables, 2.000 frases de supervivencia (16 situaciones), 400 comparaciones US vs UK y regionales (incl. Londres), 300 tarjetas Libro vs Real, 200 líneas de inglés de negocios, 300 tarjetas de Humor y sentido oculto, 200 reescrituras Literal vs Natural, 600 frases de inglés de series (6 géneros × 100), 315 palabras de enlace con significados fáciles, cuaderno de repaso (SRS), búsqueda por voz de Pro, escucha manos libres, números de emergencia 911 · 999 · 112 con un toque y fondo de emergencia 9:16 — 14 pestañas con búsqueda global de 16.000 elementos, en 10 idiomas de interfaz.",
      "c5F1": "150 sonidos — vocales · consonantes · TH · R/L · V/B · F/P · F/V + enlace, reducciones, acento y EE. UU. vs Reino Unido",
      "c5F2": "7.500 palabras esenciales (55 categorías)",
      "c5F3": "3.735 patrones con ejemplos intercambiables (Principiante · Viaje/Día a día · Cortés/Negocios)",
      "c5F4": "2.000 frases de supervivencia (16 situaciones, incl. transporte y teléfono) + emergencias 911 · 999 · 112",
      "c5F5": "400 comparaciones US vs UK y regionales — Reino Unido · Australia · Sur de EE. UU. · NYC · Londres",
      "c5F6": "300 tarjetas Libro vs Real — lo que enseña el libro vs lo que se dice de verdad",
      "c5F7": "🌡️ Vibe Slider — 100 tríos de cortesía + Vibe Lab Quiz + 💘 Love & Rizz 200",
      "c5F8": "🔁 Cuaderno de repaso (SRS 1·3·7·14 días) · 🎮 Quiz de supervivencia de 5 niveles · misión diaria de 3 minutos",
      "c5F9": "🚨 Barra de emergencias 911 · 999 · 112 con un toque + 📱 fondo de emergencia 9:16 (1080×1920)",
      "c5F10": "🔍 Búsqueda global instantánea en las 14 pestañas — 16.000 elementos",
      "c5F11": "💼 Inglés de negocios 200 — correo, reunión, agenda, negociación y cargos (5 categorías × 40) con consejos localizados",
      "c5F12": "😂 Humor y sentido oculto 300 — lo que dicen, significado superficial, significado real y consejos de nunchi",
      "c5F13": "🔄 Literal vs Natural 200 — literal incómodo → lo que dicen de verdad los nativos",
      "c5F14": "🔗 Palabras de enlace 315 — conectores · adverbios · atenuadores · muletillas · frases de unión (5 categorías × 63), significado fácil en 10 idiomas",
      "c5F15": "🎙️ Búsqueda por voz de Pro + 🎧 escucha continua manos libres",
      "c5F16": "🎟️ Enlaces de reserva Klook + 10 idiomas de interfaz — 한국어 · 日本語 · 中文 · ES · VI · TH · FR · DE · ID · PT",
      "c5F17": "🎬 Inglés de series 600 — 6 géneros × 100 frases originales (sitcom · oficina · romance · conflicto · investigación · reacción) con consejos de pronunciación, significado y situación en 10 idiomas de interfaz",
      "c5Stat1": "150 sonidos",
      "c5Stat2": "7.500 palabras",
      "c5Stat3": "3.735 patrones",
      "c5Stat4": "2.000 supervivencia",
      "c5Stat5": "400 US vs UK",
      "c5Stat6": "300 libro vs real",
      "c5Stat7": "Vibe 100",
      "c5Stat8": "💘 Love 200",
      "c5Stat9": "200 negocios",
      "c5Stat10": "300 humor",
      "c5Stat11": "200 natural",
      "c5Stat12": "🔗 Enlace 315",
      "c5Stat13": "10 idiomas UI",
      "c5Stat14": "14 pestañas",
      "c5Stat15": "Búsqueda 16.000",
      "c5Stat16": "Pro 🎙️ voz",
      "c5Stat17": "🎧 Manos libres",
      "c5Stat18": "🔁 SRS · Quiz 5 LV",
      "c5Stat19": "Emergencias & fondo 9:16",
      "c5Stat20": "🎟️ Klook",
      "c5Stat21": "🎬 Series 600",
      "c5Note": "Funciona en cualquier navegador de móvil — Android, iPhone, PC. 10 idiomas de interfaz: 한국어 · 日本語 · 中文 · ES · VI · TH · FR · DE · ID · PT.",
      "c1Stat17": "💘 Love 200",
      "c1Stat18": "🎧 Manos libres",
      "c1Stat19": "🔗 Palabras de enlace 100",
      "c1Stat20": "19 pestañas",
      "c1F15": "💘 Love & Rizz 200 (apto para todos) + 🎧 Radio manos libres — coreano 1.0x → significado → 0.8x lento, reproducción automática",
      "c1F16": "🔗 Palabras de enlace 100 — conectores · adverbios · partículas · muletillas · pares informal↔formal, con un significado claro en cada tarjeta",
      "c3Stat13": "16 pestañas",
      "c3Stat14": "Busca 16.060",
      "c3Stat15": "200 negocios",
      "c3Stat16": "300 humor",
      "c3Stat17": "200 naturales",
      "c3F11": "💼 Negocios 200 — correos, reuniones, keigo, charla casual, negativas amables y negociación",
      "c3F12": "😂 Humor y honne/tatemae 300 — leer el ambiente, sarcasmo y sutilezas",
      "c3F13": "🔄 Natural 200 — japonés literal torpe → lo que de verdad dicen los nativos",
      "c3Stat18": "🎧 Manos libres",
      "c3Stat19": "🎟️ Klook",
      "c3Stat20": "🔗 Palabras de enlace 200",
      "c3F14": "🎧 Reproducción continua manos libres — mini reproductor fijo abajo que sigue sonando al cambiar de pestaña",
      "c3F15": "🎟️ Enlaces de viaje Klook — reserva atracciones, tours y entradas de Japón desde las tarjetas de lugares",
      "c3F16": "🔗 Palabras de enlace 200 — conectores · adverbios · partículas · muletillas · pares informal↔formal (5 categorías × 40), con su significado en una línea",
      "c4Stat12": "16 pestañas",
      "c4Stat13": "Busca 16.060",
      "c4Stat14": "200 negocios",
      "c4Stat15": "300 humor",
      "c4Stat16": "200 naturales",
      "c4Stat17": "🎧 Manos libres",
      "c4Stat18": "Pro 🎙️ voz",
      "c4Stat19": "🎟️ Klook",
      "c4Stat20": "🔗 Palabras de enlace 300",
      "c4F11": "💼 Negocios 200 — correos, reuniones, negativas amables y negociación",
      "c4F12": "😂 Humor 300 — dobles sentidos, ironía y sutilezas",
      "c4F13": "🔄 Natural 200 — chino de libro torpe → lo que de verdad dicen los nativos",
      "c4F14": "🎧 Reproducción continua manos libres + 🎙️ voz Pro",
      "c4F15": "🎟️ Enlaces de viaje Klook + 🌏 búsqueda global de 16.060 elementos",
      "c4F16": "🔗 Palabras de enlace 300 — conectores · adverbios · partículas · muletillas · pares informal↔formal (5 categorías × 60), con su significado en una línea",
      "foldAppsSum": "12 / 12 LIVE · 201.830 elementos · 219.346 MP3 de IA nativa",
      "gEsTag": "ESPAÑOL · 10 IDIOMAS DE INTERFAZ",
      "gEsDesc": "MalPop Spanish — 16.050 elementos en un toque: 7.000 palabras esenciales, 4.300 patrones con ejemplos, 3.000 frases de supervivencia, 400 comparaciones regionales, 300 de libro vs real. 10 idiomas de interfaz, MP3 de IA nativa.",
      "gEsS1": "Busca 16.050",
      "gEsS2": "50 sonidos",
      "gEsS3": "7.000 palabras",
      "gEsS4": "4.300 patrones",
      "gEsS5": "3.000 supervivencia",
      "gEsS6": "400 regionales",
      "gEsS7": "300 libro vs real",
      "gEsS8": "100 vibe",
      "gEsS9": "💘 Love & Rizz 200",
      "gEsS10": "🔗 Palabras de enlace 200",
      "gEsS11": "200 negocios",
      "gEsS12": "300 humor",
      "gEsS13": "13 pestañas",
      "gEsS14": "10 idiomas de interfaz",
      "gFrTag": "FRANCÉS · 10 IDIOMAS DE INTERFAZ",
      "gFrDesc": "MalPop French — 16.200 elementos en un toque: 6.600 palabras esenciales, 4.400 patrones con ejemplos, 4.000 frases de supervivencia, 400 comparaciones regionales, 155 de libro vs real. 10 idiomas de interfaz, MP3 de IA nativa.",
      "gFrS1": "Busca 16.200",
      "gFrS2": "45 sonidos",
      "gFrS3": "6.600 palabras",
      "gFrS4": "4.400 patrones",
      "gFrS5": "4.000 supervivencia",
      "gFrS6": "400 regionales",
      "gFrS7": "155 libro vs real",
      "gFrS8": "100 vibe",
      "gFrS9": "💘 Love & Rizz 100",
      "gFrS10": "🔗 Palabras de enlace 200",
      "gFrS11": "200 negocios",
      "gFrS12": "11 pestañas",
      "gFrS13": "10 idiomas de interfaz",
      "gDeTag": "ALEMÁN · 10 IDIOMAS DE INTERFAZ",
      "gDeDesc": "MalPop German — 16.320 elementos en un toque: 7.000 palabras esenciales, 5.000 patrones con ejemplos, 3.000 frases de supervivencia, 400 comparaciones regionales, 275 de libro vs real. 10 idiomas de interfaz, MP3 de IA nativa.",
      "gDeS1": "Busca 16.320",
      "gDeS2": "45 sonidos",
      "gDeS3": "7.000 palabras",
      "gDeS4": "5.000 patrones",
      "gDeS5": "3.000 supervivencia",
      "gDeS6": "400 regionales",
      "gDeS7": "275 libro vs real",
      "gDeS8": "100 vibe",
      "gDeS9": "💘 Love & Rizz 100",
      "gDeS10": "🔗 Palabras de enlace 200",
      "gDeS11": "200 negocios",
      "gDeS12": "11 pestañas",
      "gDeS13": "10 idiomas de interfaz",
      "gItTag": "ITALIANO · 10 IDIOMAS DE INTERFAZ",
      "gItDesc": "MalPop Italian — 16.060 elementos en un toque: 6.600 palabras esenciales, 5.200 patrones con ejemplos, 2.500 frases de supervivencia, 400 comparaciones regionales, 300 de libro vs real. 10 idiomas de interfaz, MP3 de IA nativa.",
      "gItS1": "Busca 16.060",
      "gItS2": "45 sonidos",
      "gItS3": "6.600 palabras",
      "gItS4": "5.200 patrones",
      "gItS5": "2.500 supervivencia",
      "gItS6": "400 regionales",
      "gItS7": "300 libro vs real",
      "gItS8": "100 vibe",
      "gItS9": "💘 Love & Rizz 200",
      "gItS10": "🔗 Palabras de enlace 315",
      "gItS11": "200 negocios",
      "gItS12": "100 humor",
      "gItS13": "100 🔄 Natural",
      "gItS14": "13 pestañas",
      "gItS15": "10 idiomas de interfaz",
      "gTlTag": "TAGALO · 10 IDIOMAS DE INTERFAZ",
      "gTlDesc": "MalPop Tagalog — 16.320 elementos en un toque: 7.000 palabras esenciales, 5.000 patrones con ejemplos, 3.000 frases de supervivencia, 400 comparaciones regionales, 275 de libro vs real. 10 idiomas de interfaz, MP3 de IA nativa.",
      "gTlS1": "Busca 16.320",
      "gTlS2": "45 sonidos",
      "gTlS3": "7.000 palabras",
      "gTlS4": "5.000 patrones",
      "gTlS5": "3.000 supervivencia",
      "gTlS6": "400 regionales",
      "gTlS7": "275 libro vs real",
      "gTlS8": "100 vibe",
      "gTlS9": "💘 Love & Rizz 100",
      "gTlS10": "🔗 Palabras de enlace 200",
      "gTlS11": "200 negocios",
      "gTlS12": "11 pestañas",
      "gTlS13": "10 idiomas de interfaz",
      "gViTag": "VIETNAMITA · 10 IDIOMAS DE INTERFAZ",
      "gViDesc": "MalPop Vietnamese — 16.200 elementos en un toque: 7.000 palabras esenciales, 4.000 patrones con ejemplos, 4.000 frases de supervivencia, 400 comparaciones regionales, 155 de libro vs real. 10 idiomas de interfaz, MP3 de IA nativa.",
      "gViS1": "Busca 16.200",
      "gViS2": "45 sonidos",
      "gViS3": "7.000 palabras",
      "gViS4": "4.000 patrones",
      "gViS5": "4.000 supervivencia",
      "gViS6": "400 regionales",
      "gViS7": "155 libro vs real",
      "gViS8": "100 vibe",
      "gViS9": "💘 Love & Rizz 100",
      "gViS10": "🔗 Palabras de enlace 200",
      "gViS11": "200 negocios",
      "gViS12": "11 pestañas",
      "gViS13": "10 idiomas de interfaz",
      "gPtTag": "PORTUGUÉS · 10 IDIOMAS DE INTERFAZ",
      "gPtDesc": "MalPop Portuguese — 16.200 elementos en un toque: 7.000 palabras esenciales, 4.300 patrones con ejemplos, 3.485 frases de supervivencia, 400 comparaciones regionales, 270 de libro vs real. 10 idiomas de interfaz, MP3 de IA nativa.",
      "gPtS1": "Busca 16.200",
      "gPtS2": "45 sonidos",
      "gPtS3": "7.000 palabras",
      "gPtS4": "4.300 patrones",
      "gPtS5": "3.485 supervivencia",
      "gPtS6": "400 regionales",
      "gPtS7": "270 libro vs real",
      "gPtS8": "100 vibe",
      "gPtS9": "💘 Love & Rizz 200",
      "gPtS10": "🔗 Palabras de enlace 200",
      "gPtS11": "200 negocios",
      "gPtS12": "11 pestañas",
      "gPtS13": "10 idiomas de interfaz"
    },
    "id": {
      "docTitle": "MalPop — Bahasa Korea, Jepang, Mandarin & Inggris Asli dalam 10 Bahasa & 말팝 10 Bahasa dalam 1 Menit Sehari",
      "docDesc": "MalPop — 12 situs live, satu hub — 12 / 12 LIVE, 201.830 item dan 219.346 MP3 AI penutur asli dalam 10 bahasa antarmuka: Korea, percakapan 10 bahasa untuk orang Korea, Jepang, China, Inggris, Spanyol, Prancis, Jerman, Italia, Tagalog, Vietnam, dan Portugis. Tanpa instal, tanpa daftar.",
      "tile1": "Korea untuk Orang Asing",
      "tile2": "10 Bahasa untuk Orang Korea",
      "tile3": "Jepang",
      "tile4": "Mandarin",
      "tile5": "Inggris",
      "tile6": "Spanyol",
      "tile7": "Prancis",
      "tile8": "Jerman",
      "tile9": "Italia",
      "tile10": "Tagalog",
      "tile11": "Vietnam",
      "tile12": "Portugal",
      "heroH1": "Bukan buku kosakata —<br><span class=\"hl\">bahasa untuk adegan berikutnya.</span>",
      "heroTrust": "201.830 item · MP3 AI penutur asli 219.346 · 10 bahasa antarmuka · by ONVIA",
      "heroUi": "<span class='hero-ui-k'>10 bahasa antarmuka</span> — belajar dalam bahasamu, dengan pengucapanmu sendiri",
      "gUi": "10 bahasa antarmuka · dalam bahasamu",
      "heroLive": "MalPop Edition",
      "gLive": "LIVE",
      "gEs": "Spanyol vs Meksiko / LatAm 400",
      "gFr": "Paris vs Québec · Belgia · Prancis Selatan 400",
      "gDe": "Jerman vs Austria vs Swiss 400",
      "gIt": "Roma · Milan · Napoli · Sisilia 400",
      "gTl": "Tagalog vs Taglish · Bisaya 400",
      "gVi": "Hanoi vs Saigon vs Da Nang 400",
      "gPt": "Brasil vs Portugal 400",
      "teaserKicker": "COBA SEKARANG · TANPA INSTAL",
      "teaserTitle": "Seoul vs Busan vs Jeolla vs Chungcheong vs Jeju",
      "teaserSub": "Kalimat sama, lima rasa. Pilih kalimat, ketuk daerah, lalu tekan play — audio bahasa Korea asli muter di semua browser, bahkan di browser dalam aplikasi.",
      "teaserPick1": "1 · Pilih kalimat",
      "teaserPick2": "2 · Pilih daerah",
      "ttsNote": "Klip audio bahasa Korea asli — muter di semua browser, termasuk browser dalam aplikasi.",
      "play1x": "Dengar 1.0x",
      "playSlow": "0.75x Pelan",
      "playing": "Memutar…",
      "tapAgain": "Ketuk lagi buat memutar audio",
      "ttsUnsupported": "Browser ini nggak bisa mutar audio — baca fonetiknya keras-keras ya",
      "sPlay1x": "1.0x",
      "sPlaySlow": "0.75x",
      "slangKicker": "SLANG VIRAL K-DRAMA · KETUK BUAT DENGAR",
      "slangTitle": "Reaksi Slang & K-Drama yang Viral (500)",
      "slangSub": "500 reaksi dan ungkapan viral yang selalu muncul di tiap K-drama dan Reel. Ketuk kartunya dan dengar bahasa Korea asli — 1.0x atau 0.75x pelan.",
      "cinemaKicker": "VIBE K-CINEMA · KALIMAT ORISINIL",
      "cinemaTitle": "Vibe K-Cinema — 600 Kalimat Orisinil",
      "cinemaSub": "Enam ratus kalimat orisinal penuh energi K-drama (bukan dari film beneran). Ketuk dan ucapkan dengan suara tokoh utama terbaikmu.",
      "randomTitle": "Lagi hoki? Coba cabut satu kalimat Korea.",
      "randomSub": "Sekali ketuk memilih dari semua 1.220 kalimat — 500 slang, 600 K-cinema, 100 K-Pop & 20 klip dialek (620 dengan klip audio, yang terbaru lewat suara browser) — lalu langsung dibacakan.",
      "randomBtn": "Kejutkan aku",
      "slFilterAll": "Semua (500)",
      "slFilterOmg": "OMG",
      "slFilterFood": "Makanan & Seru",
      "slFilterMood": "Mood",
      "slFilterTrend": "Tren",
      "cnFilterAll": "Semua (600)",
      "cnFilterRomance": "Romantis",
      "cnFilterDrama": "Drama",
      "cnFilterComfort": "Menenangkan",
      "showAllSlang": "Tampilkan 500 ↓",
      "showAllCinema": "Tampilkan 600 ↓",
      "showLess": "Lihat lebih sedikit ↑",
      "spotKicker": "🎲 Pilihan acak",
      "spotKindSlang": "Slang Viral",
      "spotKindCinema": "Vibe K-Cinema",
      "spotKindDialect": "Klip Dialek",
      "spotAgain": "Coba lagi",
      "spotPlay1x": "Dengar 1.0x",
      "spotPlaySlow": "0.75x Pelan",
      "appsKicker": "12 / 12 LIVE · 201.830",
      "appsTitle": "12 situs di seluruh dunia",
      "appsSub": "Semua 12 situs sudah live hari ini — 201.830 item · MP3 AI penutur asli 219.346 · 10 bahasa antarmuka. Tanpa instal, tanpa daftar.",
      "c1Tag": "UNTUK PELAJAR GLOBAL",
      "c1Live": "LIVE · Web demo terbuka",
      "c1Desc": "Bahasa Korea asli yang benar-benar terdengar di jalan — 19 tab dengan pencarian global 16.090 item: 1.000 dialek daerah dari Seoul sampai Jeju, 1.800 frasa survival, 4.000 pola inti dengan 5.000 contoh, 630 baris K-cinema, 100 baris K-Pop, album mini K-Pop 100 lagu, 100 set Nunchi Tone, 200 bisnis, 300 humor, 200 versi natural, 30 Tempat Korea dan 30 K-Food — plus nomor darurat sekali tap dan wallpaper kunci 9:16, dalam 10 bahasa pelajar.",
      "c1F1": "1.000 dialek daerah (5 wilayah × 200) — Seoul · Busan · Jeolla · Chungcheong · Jeju",
      "c1F2": "1.800 frasa survival (26 kategori sehari-hari)",
      "c1F3": "4.000 pola inti Korea dengan 5.000 contoh",
      "c1F4": "200 set perbandingan daerah (1.000 kalimat)",
      "btnDemo": "Buka Web Demo",
      "btnPrivacy": "Kebijakan Privasi",
      "c1Note": "Pakai iPhone? Web demo jalan hari ini. Aplikasi iOS segera hadir.",
      "c2Tag": "UNTUK PENUTUR BAHASA KOREA",
      "c2Desc": "Percakapan nyata 1 menit untuk penutur bahasa Korea — 14.000 kalimat situasi & percakapan dalam 10 bahasa belajar (EN, 中文, 日本語, ES, VI, TH, FR, DE, ID, PT), 1.000 kalimat godaan global, 3.000 pola inti dengan 6.000 contoh, 5.000 kosakata penting, 500 paket budaya & humor, 200 koreksi Konglish & terjemahan literal, kit survival luar negeri untuk 10 negara, 200 paket kerja & bisnis, 100 set Nunchi Tone Slider, 30 lagu ritme, 10 chat nyata, 13 tutor AI, misi harian 3 menit, buku catatan ulasan, dan pencarian terpadu 24.270 item.",
      "c2F1": "14.000 kalimat situasi & percakapan dalam 10 bahasa",
      "c2F2": "1.000 kalimat gombal & PDKT (10 bahasa × 100)",
      "c2F3": "3.000 pola inti dengan 6.000 contoh · loop ulang 3 langkah",
      "c2F4": "5.000 kosakata penting (10 bahasa × 500 · 25 topik) + 50 ilustrasi",
      "c2Note": "Jalan di browser HP apa aja — Android, iPhone, PC.",
      "statusKicker": "POSISI SEKARANG",
      "statusTitle": "Status Peluncuran",
      "s1Title": "12 bahasa · Langsung di web",
      "s1Text": "Mulai langsung di browser, tanpa instalasi atau pendaftaran.",
      "oneTitle": "ONE store · MalPop (KR) sudah resmi dijual",
      "oneText": "MalPop (KR) sudah resmi dirilis di ONE store lewat akun korporat ONVIA Co., Ltd. Buka tautan di bawah untuk mendapatkannya.",
      "oneCta": "Lihat di ONE store →",
      "s2Title": "Google Play · 12 aplikasi dalam peninjauan produksi di 178 negara",
      "s2Text": "Ke-12 aplikasi sedang dalam peninjauan produksi di 178 negara lewat akun korporat ONVIA Co., Ltd. Setelah disetujui, tautan toko akan terbuka di sini.",
      "s3Title": "App Store · Pendaftaran korporat dalam peninjauan",
      "s3Text": "Kami sudah mengajukan pendaftaran korporat Apple Developer dan akan merilis aplikasi secara bertahap setelah disetujui. Sementara itu, tambahkan MalPop ke layar utama dari Safari dan gunakan sekarang.",
      "footKorean": "MalPop Korean — Web",
      "footMalpop": "말팝 (MalPop) — Web",
      "footPrivacyMalpop": "Privasi 말팝",
      "footContact": "Kontak · support@malpop.com",
      "c1F5": "500 slang + 630 baris K-cinema (termasuk K-Noir 30) + 100 baris K-Pop + 1.500 tips budaya",
      "c1Langs": "10 bahasa belajar · EN, 日本語, 中文, ES, ID, VI, TH, PT, FR, DE",
      "c1Stat1": "10 bahasa",
      "c1Stat2": "Cari 16.090",
      "c1Stat3": "4.000 pola",
      "c1Stat4": "6.000 kata",
      "c1Stat5": "200 bisnis",
      "c1Stat6": "300 humor",
      "c2F5": "500 pak budaya, humor & makna tersirat (10 negara × 50)",
      "c2Langs": "10 bahasa belajar · EN, 中文, 日本語, ES, VI, TH, FR, DE, ID, PT",
      "c2Stat1": "10 bahasa",
      "c2Stat2": "Cari 24.270",
      "c2Stat3": "14.000 kalimat",
      "c2Stat4": "3.000 pola",
      "c2Stat5": "5.000 kata",
      "c2Stat6": "500 humor",
      "c1F6": "6.000 kosakata penting (35 topik) + 10 lagu kosakata",
      "c1F7": "Album mini K-Pop 100 lagu (Vol. 1 · Vol. 2 · Vol. 3) + 4 lagu nyanyi bersama · 120 soal kuis",
      "c1F8": "Korea Survival Kit (bonus Pro) — 12 app wajib Korea + nomor darurat 112 · 119 · 1330 · 1339 · 114",
      "c1Stat7": "200 natural",
      "c1Stat8": "1.000 dialek",
      "c1Stat9": "1.800 survival",
      "c1Stat10": "630 K-cinema",
      "c2F6": "30 lagu belajar berirama dalam 10 bahasa",
      "c2F7": "10 obrolan nyata interaktif 1 menit — kafe, bandara, hotel, rapat, belanja, restoran, taksi, rumah sakit, kencan, telepon",
      "c2F8": "13 tutor AI — 6 untuk Inggris, Mandarin & Jepang + 7 untuk Spanyol, Vietnam, Thailand, Prancis, Jerman, Indonesia & Portugal",
      "c2Stat7": "200 koreksi",
      "c2Stat8": "200 bisnis",
      "c2Stat9": "100 set nada",
      "c1F9": "Nunchi · Tone Slider — 100 set (반말 ↔ 해요체 ↔ 합쇼체) + Tone Lab Quiz",
      "c1F10": "30 Tempat Wajib Dikunjungi di Korea — bahasa Korea taksi, link Naver Map & Klook",
      "c1F11": "30 Makanan K-Food — cara pesan, level pedas 🌶️ 0–3, kisaran harga & link Klook",
      "c1Stat11": "100 K-Pop",
      "c1Stat12": "500 slang",
      "c1Stat13": "Tone 100",
      "c2F9": "200 koreksi konglish & terjemahan harfiah (10 bahasa × 20) — yang kamu bilang vs yang bilang penutur asli",
      "c2F10": "Kit bertahan hidup wisata luar negeri 10 negara — 60 aplikasi wajib, 40 tips lokal, 30 kalimat tiba-tiba & nomor darurat",
      "c2F11": "200 paket kerja & bisnis (email, video meeting, basa-basi, menolak sopan, negosiasi)",
      "c2F12": "100 set pengatur nada Nunchi (10 bahasa × 10) — santai ↔ sopan ↔ formal",
      "c2F13": "Kuis 1 menit 70 soal (5 soal per hari)",
      "c2Stat10": "30 lagu",
      "c2Stat11": "1.000 godaan",
      "c2Stat12": "10 chat nyata",
      "c2Stat13": "13 tutor AI",
      "c1F12": "💼 Bisnis 200 + 😂 Humor 300 + 🔄 Natural 200 (terjemahan literal → Korea natural)",
      "c1Stat14": "30 tempat",
      "c1Stat15": "30 K-Food",
      "c2F14": "🔥 Misi harian 3 menit & kalender api · 🔁 Buku catatan ulasan (SRS) · 🌡️ Kuis Nada Nunchi",
      "c2Stat14": "10 kit perjalanan",
      "c2Stat15": "🔗 Kata Sambung 100",
      "c2Stat16": "🎬 Drama 600",
      "c3Tag": "BELAJAR BAHASA JEPANG · v2.5",
      "c3Langs": "10 bahasa UI · EN, 한국어, 繁體中文, ES, VI, TH, FR, DE, ID, PT",
      "c3Desc": "Bicara bahasa Jepang asli, satu pop tiap kali — tabel 92 kana, 7.000 kosakata penting (50 kategori), 4.000 pola inti dengan contoh siap pakai, 3.000 frasa survival, 500 perbandingan dialek (Osaka · Kyoto · Hakata · Hokkaido · Nagoya · Hiroshima · Okinawa · Tohoku), 300 kartu Anime vs Nyata, 100 trio kesopanan Vibe Slider + Vibe Lab Quiz, 200 baris Love & Rizz, 30 Tempat Jepang, 30 J-Food, 200 bisnis, 300 humor, 200 versi natural, buku catatan ulasan (SRS), 🎧 bebas tangan, pencarian suara Pro 🎙️, 🎟️ tautan perjalanan Klook, nomor darurat dan wallpaper kunci 9:16 — 16 tab dengan pencarian global 16.060 item, dalam 10 bahasa UI.",
      "c3F1": "Tabel 92 kana (46 hiragana + 46 katakana)",
      "c3F2": "7.000 kosakata penting (50 kategori)",
      "c3F3": "4.000 pola inti dengan contoh siap pakai",
      "c3F4": "3.000 frasa survival — cari, simpan, TTS 1.0x / 0.8x",
      "c3F5": "500 perbandingan dialek — Tokyo vs Osaka · Kyoto · Hakata · Hokkaido · Nagoya · Hiroshima · Okinawa · Tohoku",
      "c3F6": "300 kartu Anime vs Nyata — kata anime vs kata orang sungguhan",
      "c3F7": "🌡️ Vibe Slider — 100 trio kesopanan + Vibe Lab Quiz + 💘 Love & Rizz 200",
      "c3F8": "🗾 30 Tempat Wajib Jepang + 🍜 J-Food 30",
      "c3Stat1": "92 kana",
      "c3Stat2": "7.000 kata",
      "c3Stat3": "4.000 pola",
      "c3Stat4": "3.000 survival",
      "c3Stat5": "500 dialek",
      "c3Stat6": "300 anime vs nyata",
      "c3Stat7": "100 vibe",
      "c3Stat8": "💘 Love 200",
      "c3Stat9": "30 tempat / 30 J-Food",
      "c3Note": "Jalan di browser ponsel apa pun — Android, iPhone, PC. 10 bahasa UI: EN · 한국어 · 繁體中文 · ES · VI · TH · FR · DE · ID · PT.",
      "c4Tag": "BELAJAR BAHASA MANDARIN · v2.3",
      "c4Langs": "10 bahasa UI · EN, 한국어, 日本語, ES, VI, TH, FR, DE, ID, PT",
      "c4Desc": "Bicara Mandarin asli, satu pop tiap kali — panduan pinyin & 4 nada interaktif, 7.000 kosakata penting (30 kategori), 4.000 pola inti (1.000 dasar + 3.000 percakapan) dengan contoh siap pakai, 3.000 frasa survival, 400 perbandingan Tiongkok vs Taiwan & daerah, 300 kartu Buku vs Nyata, 100 trio kesopanan Vibe Slider + Vibe Lab Quiz, 200 baris Love & Rizz, 30 Tempat Tiongkok, 30 C-Food, 200 bisnis, 300 humor, 200 versi natural, buku catatan ulasan (SRS), 🎧 bebas tangan, pencarian suara Pro 🎙️, 🎟️ tautan perjalanan Klook, nomor darurat Tiongkok sekali tap (110 · 120 · 119 · 122) dan wallpaper darurat 9:16 — 16 tab dengan pencarian global 16.060 item, dalam 10 bahasa UI.",
      "c4F1": "Panduan pinyin & 4 nada — 5 kurva nada + 40 suku kata penting",
      "c4F2": "7.000 kosakata penting (30 kategori)",
      "c4F3": "4.000 pola inti (1.000 dasar + 3.000 percakapan) dengan contoh siap pakai",
      "c4F4": "3.000 frasa survival — cari, simpan, TTS 1.0x / 0.8x",
      "c4F5": "400 perbandingan Tiongkok vs Taiwan & daerah — Taiwan · Kanton · Shanghai · Beijing",
      "c4F6": "300 kartu Buku vs Nyata — kata buku pelajaran vs kata orang sungguhan",
      "c4F7": "🌡️ Vibe Slider — 100 trio kesopanan + Vibe Lab Quiz + 💘 Love & Rizz 200",
      "c4F8": "🏯 30 Tempat Wajib Tiongkok + 🥟 C-Food 30",
      "c4Stat1": "Pinyin & 4 nada",
      "c4Stat2": "7.000 kata",
      "c4Stat3": "4.000 pola",
      "c4Stat4": "3.000 survival",
      "c4Stat5": "400 regional",
      "c4Stat6": "300 buku vs nyata",
      "c4Stat7": "100 vibe",
      "c4Stat8": "💘 Love 200",
      "c4Stat9": "30 tempat / 30 C-Food",
      "c4Note": "Jalan di browser ponsel apa pun — Android, iPhone, PC. 10 bahasa UI: EN · 한국어 · 日本語 · ES · VI · TH · FR · DE · ID · PT.",
      "footJapanese": "MalPop Japanese — Web",
      "footChinese": "MalPop Chinese — Web",
      "footEnglish": "MalPop English — Web",
      "c1F13": "Pencarian global — 16.090 item di 19 tab, instan, dalam hangul, romanisasi, atau bahasamu",
      "c1F14": "📱 Wallpaper darurat perjalanan 9:16 (1080×1920) — nomor darurat Korea & frasa penting di layar kunci",
      "c1Stat16": "Darurat & wallpaper 9:16",
      "c2F15": "Pencarian terpadu — 24.270 item di situasi, pola, kata, drama, humor, koreksi, bisnis, nada, kit perjalanan & lagu",
      "c2F16": "🔗 Kata Sambung 100 — penghubung · kata keterangan · partikel · pengisi · santai↔sopan (10 bahasa × 10) agar kalimat mengalir alami",
      "c2F17": "🎬 Bahasa Inggris drama 600 — 6 genre × 100 kalimat lisan orisinal (sitcom · kantor · cinta · konflik · thriller · komedi) dengan pelafalan Korea mudah, arti Korea alami & tips nuansa (30 sampel / 570 Pro)",
      "c3F9": "👑 Pro 🎙️ pencarian suara · 🔁 Buku catatan ulasan (SRS 1·3·7·14·30) · 🎮 Kuis survival 5 level · misi harian 3 menit",
      "c3F10": "🚨 Bar nomor darurat + 📱 Wallpaper darurat 9:16 (1080×1920) · pencarian global 16.060 item",
      "c3Stat10": "10 bahasa UI",
      "c3Stat11": "Pro 🎙️ suara",
      "c3Stat12": "Darurat & wallpaper 9:16",
      "c4F9": "🚨 Nomor darurat Tiongkok sekali tap 110 · 120 · 119 · 122 + 📱 wallpaper darurat 9:16 (1080×1920)",
      "c4F10": "🔁 Buku catatan ulasan (SRS) · Kuis survival 5 level · misi harian 3 menit",
      "c4Stat10": "10 bahasa UI",
      "c4Stat11": "Darurat & wallpaper 9:16",
      "c5Tag": "BELAJAR BAHASA INGGRIS · v2.4",
      "c5Langs": "10 bahasa UI · 한국어, 日本語, 中文, ES, VI, TH, FR, DE, ID, PT",
      "c5Desc": "Bicara bahasa Inggris asli, satu pop tiap kali — 150 bunyi pelafalan & connected speech, 7.500 kosakata penting (55 kategori), 100 trio kesopanan Vibe Slider + Vibe Lab Quiz, 200 baris Love & Rizz, 3.735 pola inti dengan contoh siap pakai, 2.000 frasa survival (16 situasi), 400 perbandingan US vs UK & regional (termasuk London), 300 kartu Buku vs Nyata, 200 baris bahasa Inggris bisnis, 300 kartu Humor & makna tersirat, 200 tulis ulang Literal vs Natural, 600 kalimat bahasa Inggris drama (6 genre × 100), 315 kata penghubung dengan arti mudah, buku catatan ulasan (SRS), pencarian suara Pro, mendengarkan bebas tangan, nomor darurat 911 · 999 · 112 sekali tap dan wallpaper darurat 9:16 — 14 tab dengan pencarian global 16.000 item, dalam 10 bahasa UI.",
      "c5F1": "150 bunyi — vokal · konsonan · TH · R/L · V/B · F/P · F/V + penyambungan, pemendekan, tekanan, dan AS vs Inggris",
      "c5F2": "7.500 kosakata penting (55 kategori)",
      "c5F3": "3.735 pola inti dengan contoh siap pakai (Pemula · Travel/Harian · Sopan/Bisnis)",
      "c5F4": "2.000 frasa survival (16 situasi, termasuk transportasi & telepon) + nomor darurat 911 · 999 · 112",
      "c5F5": "400 perbandingan US vs UK & regional — Inggris · Australia · AS Selatan · NYC · London",
      "c5F6": "300 kartu Buku vs Nyata — kata buku pelajaran vs kata orang sungguhan",
      "c5F7": "🌡️ Vibe Slider — 100 trio kesopanan + Vibe Lab Quiz + 💘 Love & Rizz 200",
      "c5F8": "🔁 Buku catatan ulasan (SRS 1·3·7·14 hari) · 🎮 Kuis survival 5 level · misi harian 3 menit",
      "c5F9": "🚨 Bar nomor darurat 911 · 999 · 112 sekali tap + 📱 wallpaper darurat 9:16 (1080×1920)",
      "c5F10": "🔍 Pencarian global instan di semua 14 tab — 16.000 item",
      "c5F11": "💼 Bahasa Inggris bisnis 200 — email, rapat, jadwal, negosiasi & jabatan (5 kategori × 40) dengan tips pemakaian terlokalisasi",
      "c5F12": "😂 Humor & makna tersirat 300 — kata mereka, arti permukaan, arti sebenarnya & tips nunchi",
      "c5F13": "🔄 Literal vs Natural 200 — literal kaku → kata natives yang sebenarnya",
      "c5F14": "🔗 Kata penghubung 315 — konektor · adverbia · hedge · pengisi · frasa penghubung (5 kategori × 63), arti mudah dalam 10 bahasa UI",
      "c5F15": "🎙️ Pencarian suara Pro + 🎧 mendengarkan bebas tangan terus-menerus",
      "c5F16": "🎟️ Tautan pemesanan Klook + 10 bahasa UI — 한국어 · 日本語 · 中文 · ES · VI · TH · FR · DE · ID · PT",
      "c5F17": "🎬 Bahasa Inggris drama 600 — 6 genre × 100 kalimat lisan orisinal (sitcom · kantor · cinta · konflik · investigasi · reaksi) dengan tips pelafalan, arti & situasi dalam 10 bahasa UI",
      "c5Stat1": "150 bunyi",
      "c5Stat2": "7.500 kata",
      "c5Stat3": "3.735 pola",
      "c5Stat4": "2.000 survival",
      "c5Stat5": "400 US vs UK",
      "c5Stat6": "300 buku vs nyata",
      "c5Stat7": "Vibe 100",
      "c5Stat8": "💘 Love 200",
      "c5Stat9": "200 bisnis",
      "c5Stat10": "300 humor",
      "c5Stat11": "200 natural",
      "c5Stat12": "🔗 Penghubung 315",
      "c5Stat13": "10 bahasa UI",
      "c5Stat14": "14 tab",
      "c5Stat15": "Pencarian 16.000",
      "c5Stat16": "Pro 🎙️ suara",
      "c5Stat17": "🎧 Bebas tangan",
      "c5Stat18": "🔁 SRS · Kuis 5 LV",
      "c5Stat19": "Darurat & wallpaper 9:16",
      "c5Stat20": "🎟️ Klook",
      "c5Stat21": "🎬 Drama 600",
      "c5Note": "Jalan di browser ponsel apa pun — Android, iPhone, PC. 10 bahasa UI: 한국어 · 日本語 · 中文 · ES · VI · TH · FR · DE · ID · PT.",
      "c1Stat17": "💘 Love 200",
      "c1Stat18": "🎧 Bebas tangan",
      "c1Stat19": "🔗 Kata Sambung 100",
      "c1Stat20": "19 tab",
      "c1F15": "💘 Love & Rizz 200 (PG) + 🎧 Radio bebas tangan — Korea 1.0x → arti → 0.8x lambat, putar otomatis",
      "c1F16": "🔗 Kata Sambung 100 — penghubung · kata keterangan · partikel · pengisi · pasangan santai↔sopan, arti mudah satu baris di tiap kartu",
      "c3Stat13": "16 tab",
      "c3Stat14": "Cari 16.060",
      "c3Stat15": "200 bisnis",
      "c3Stat16": "300 humor",
      "c3Stat17": "200 natural",
      "c3F11": "💼 Bisnis 200 — email, rapat, keigo, obrolan ringan, penolakan sopan & negosiasi",
      "c3F12": "😂 Humor & Honne/Tatemae 300 — membaca suasana, sarkasme & sindiran halus",
      "c3F13": "🔄 Natural 200 — bahasa Jepang terjemahan kaku → ucapan asli penutur",
      "c3Stat18": "🎧 Bebas tangan",
      "c3Stat19": "🎟️ Klook",
      "c3Stat20": "🔗 Kata Sambung 200",
      "c3F14": "🎧 Pemutaran berkelanjutan bebas tangan — pemutar mini tetap di bawah yang terus berbunyi saat berpindah tab",
      "c3F15": "🎟️ Tautan perjalanan Klook — pesan atraksi, tur & tiket Jepang langsung dari kartu tempat",
      "c3F16": "🔗 Kata Sambung 200 — penghubung · kata keterangan · partikel · pengisi · pasangan santai↔sopan (5 kategori × 40), arti mudah satu baris",
      "c4Stat12": "16 tab",
      "c4Stat13": "Cari 16.060",
      "c4Stat14": "200 bisnis",
      "c4Stat15": "300 humor",
      "c4Stat16": "200 natural",
      "c4Stat17": "🎧 Bebas tangan",
      "c4Stat18": "Pro 🎙️ suara",
      "c4Stat19": "🎟️ Klook",
      "c4Stat20": "🔗 Kata Sambung 300",
      "c4F11": "💼 Bisnis 200 — email, rapat, penolakan sopan & negosiasi",
      "c4F12": "😂 Humor 300 — makna tersembunyi, sarkasme & pernyataan halus",
      "c4F13": "🔄 Natural 200 — bahasa Mandarin buku yang kaku → ucapan asli penutur",
      "c4F14": "🎧 Pemutaran berkelanjutan bebas tangan + 🎙️ suara Pro",
      "c4F15": "🎟️ Tautan perjalanan Klook + 🌏 pencarian global 16.060 item",
      "c4F16": "🔗 Kata Sambung 300 — penghubung · kata keterangan · partikel · pengisi · pasangan santai↔sopan (5 kategori × 60), arti mudah satu baris",
      "foldAppsSum": "12 / 12 LIVE · 201.830 item · 219.346 MP3 AI penutur asli",
      "gEsTag": "SPANYOL · 10 BAHASA ANTARMUKA",
      "gEsDesc": "MalPop Spanish — 16.050 item sekali cari: 7.000 kata penting, 4.300 pola inti dengan contoh, 3.000 frasa survival, 400 perbandingan regional, 300 buku vs nyata. 10 bahasa antarmuka, MP3 AI penutur asli.",
      "gEsS1": "Cari 16.050",
      "gEsS2": "50 bunyi",
      "gEsS3": "7.000 kata",
      "gEsS4": "4.300 pola",
      "gEsS5": "3.000 survival",
      "gEsS6": "400 regional",
      "gEsS7": "300 buku vs nyata",
      "gEsS8": "100 vibe",
      "gEsS9": "💘 Love & Rizz 200",
      "gEsS10": "🔗 Kata Sambung 200",
      "gEsS11": "200 bisnis",
      "gEsS12": "300 humor",
      "gEsS13": "13 tab",
      "gEsS14": "10 bahasa antarmuka",
      "gFrTag": "PRANCIS · 10 BAHASA ANTARMUKA",
      "gFrDesc": "MalPop French — 16.200 item sekali cari: 6.600 kata penting, 4.400 pola inti dengan contoh, 4.000 frasa survival, 400 perbandingan regional, 155 buku vs nyata. 10 bahasa antarmuka, MP3 AI penutur asli.",
      "gFrS1": "Cari 16.200",
      "gFrS2": "45 bunyi",
      "gFrS3": "6.600 kata",
      "gFrS4": "4.400 pola",
      "gFrS5": "4.000 survival",
      "gFrS6": "400 regional",
      "gFrS7": "155 buku vs nyata",
      "gFrS8": "100 vibe",
      "gFrS9": "💘 Love & Rizz 100",
      "gFrS10": "🔗 Kata Sambung 200",
      "gFrS11": "200 bisnis",
      "gFrS12": "11 tab",
      "gFrS13": "10 bahasa antarmuka",
      "gDeTag": "JERMAN · 10 BAHASA ANTARMUKA",
      "gDeDesc": "MalPop German — 16.320 item sekali cari: 7.000 kata penting, 5.000 pola inti dengan contoh, 3.000 frasa survival, 400 perbandingan regional, 275 buku vs nyata. 10 bahasa antarmuka, MP3 AI penutur asli.",
      "gDeS1": "Cari 16.320",
      "gDeS2": "45 bunyi",
      "gDeS3": "7.000 kata",
      "gDeS4": "5.000 pola",
      "gDeS5": "3.000 survival",
      "gDeS6": "400 regional",
      "gDeS7": "275 buku vs nyata",
      "gDeS8": "100 vibe",
      "gDeS9": "💘 Love & Rizz 100",
      "gDeS10": "🔗 Kata Sambung 200",
      "gDeS11": "200 bisnis",
      "gDeS12": "11 tab",
      "gDeS13": "10 bahasa antarmuka",
      "gItTag": "ITALIA · 10 BAHASA ANTARMUKA",
      "gItDesc": "MalPop Italian — 16.060 item sekali cari: 6.600 kata penting, 5.200 pola inti dengan contoh, 2.500 frasa survival, 400 perbandingan regional, 300 buku vs nyata. 10 bahasa antarmuka, MP3 AI penutur asli.",
      "gItS1": "Cari 16.060",
      "gItS2": "45 bunyi",
      "gItS3": "6.600 kata",
      "gItS4": "5.200 pola",
      "gItS5": "2.500 survival",
      "gItS6": "400 regional",
      "gItS7": "300 buku vs nyata",
      "gItS8": "100 vibe",
      "gItS9": "💘 Love & Rizz 200",
      "gItS10": "🔗 Kata Sambung 315",
      "gItS11": "200 bisnis",
      "gItS12": "100 humor",
      "gItS13": "100 🔄 Alami",
      "gItS14": "13 tab",
      "gItS15": "10 bahasa antarmuka",
      "gTlTag": "TAGALOG · 10 BAHASA ANTARMUKA",
      "gTlDesc": "MalPop Tagalog — 16.320 item sekali cari: 7.000 kata penting, 5.000 pola inti dengan contoh, 3.000 frasa survival, 400 perbandingan regional, 275 buku vs nyata. 10 bahasa antarmuka, MP3 AI penutur asli.",
      "gTlS1": "Cari 16.320",
      "gTlS2": "45 bunyi",
      "gTlS3": "7.000 kata",
      "gTlS4": "5.000 pola",
      "gTlS5": "3.000 survival",
      "gTlS6": "400 regional",
      "gTlS7": "275 buku vs nyata",
      "gTlS8": "100 vibe",
      "gTlS9": "💘 Love & Rizz 100",
      "gTlS10": "🔗 Kata Sambung 200",
      "gTlS11": "200 bisnis",
      "gTlS12": "11 tab",
      "gTlS13": "10 bahasa antarmuka",
      "gViTag": "VIETNAM · 10 BAHASA ANTARMUKA",
      "gViDesc": "MalPop Vietnamese — 16.200 item sekali cari: 7.000 kata penting, 4.000 pola inti dengan contoh, 4.000 frasa survival, 400 perbandingan regional, 155 buku vs nyata. 10 bahasa antarmuka, MP3 AI penutur asli.",
      "gViS1": "Cari 16.200",
      "gViS2": "45 bunyi",
      "gViS3": "7.000 kata",
      "gViS4": "4.000 pola",
      "gViS5": "4.000 survival",
      "gViS6": "400 regional",
      "gViS7": "155 buku vs nyata",
      "gViS8": "100 vibe",
      "gViS9": "💘 Love & Rizz 100",
      "gViS10": "🔗 Kata Sambung 200",
      "gViS11": "200 bisnis",
      "gViS12": "11 tab",
      "gViS13": "10 bahasa antarmuka",
      "gPtTag": "PORTUGAL · 10 BAHASA ANTARMUKA",
      "gPtDesc": "MalPop Portuguese — 16.200 item sekali cari: 7.000 kata penting, 4.300 pola inti dengan contoh, 3.485 frasa survival, 400 perbandingan regional, 270 buku vs nyata. 10 bahasa antarmuka, MP3 AI penutur asli.",
      "gPtS1": "Cari 16.200",
      "gPtS2": "45 bunyi",
      "gPtS3": "7.000 kata",
      "gPtS4": "4.300 pola",
      "gPtS5": "3.485 survival",
      "gPtS6": "400 regional",
      "gPtS7": "270 buku vs nyata",
      "gPtS8": "100 vibe",
      "gPtS9": "💘 Love & Rizz 200",
      "gPtS10": "🔗 Kata Sambung 200",
      "gPtS11": "200 bisnis",
      "gPtS12": "11 tab",
      "gPtS13": "10 bahasa antarmuka"
    },
    "vi": {
      "docTitle": "MalPop — Tiếng Hàn, Nhật, Trung & Anh thật bằng 10 ngôn ngữ & 말팝: 10 ngôn ngữ mỗi ngày 1 phút",
      "docDesc": "MalPop — 12 trang đang mở, một hub — 12 / 12 LIVE, 201.830 mục và 219.346 MP3 AI giọng bản xứ trong 10 ngôn ngữ giao diện: Hàn, hội thoại 10 ngôn ngữ cho người Hàn, Nhật, Trung, Anh, Tây Ban Nha, Pháp, Đức, Ý, Tagalog, Việt, Bồ Đào Nha. Không cần cài, không đăng ký.",
      "tile1": "Tiếng Hàn cho người nước ngoài",
      "tile2": "10 ngôn ngữ cho người Hàn",
      "tile3": "Tiếng Nhật",
      "tile4": "Tiếng Trung",
      "tile5": "Tiếng Anh",
      "tile6": "Tây Ban Nha",
      "tile7": "Tiếng Pháp",
      "tile8": "Tiếng Đức",
      "tile9": "Tiếng Ý",
      "tile10": "Tagalog",
      "tile11": "Tiếng Việt",
      "tile12": "Bồ Đào Nha",
      "heroH1": "Không phải sổ từ vựng —<br><span class=\"hl\">ngôn ngữ cho cảnh tiếp theo của bạn.</span>",
      "heroTrust": "201.830 mục · MP3 AI giọng bản xứ 219.346 · 10 ngôn ngữ giao diện · by ONVIA",
      "heroUi": "<span class='hero-ui-k'>10 ngôn ngữ giao diện</span> — học bằng tiếng của bạn, với cách phát âm của bạn",
      "gUi": "10 ngôn ngữ giao diện · bằng tiếng bạn",
      "heroLive": "MalPop Edition",
      "gLive": "LIVE",
      "gEs": "Tây Ban Nha vs Mexico / Mỹ Latinh 400",
      "gFr": "Paris vs Québec · Bỉ · miền Nam 400",
      "gDe": "Đức vs Áo vs Thụy Sĩ 400",
      "gIt": "Rome · Milan · Naples · Sicily 400",
      "gTl": "Tagalog vs Taglish · Bisaya 400",
      "gVi": "Hà Nội vs Sài Gòn vs Đà Nẵng 400",
      "gPt": "Brazil vs Bồ Đào Nha 400",
      "teaserKicker": "THỬ NGAY · KHÔNG CẦN CÀI ĐẶT",
      "teaserTitle": "Seoul vs Busan vs Jeolla vs Chungcheong vs Jeju",
      "teaserSub": "Cùng một câu, năm sắc thái. Chọn một câu, chạm một vùng và nhấn phát — âm thanh tiếng Hàn thật phát được trên mọi trình duyệt, kể cả trình duyệt trong ứng dụng.",
      "teaserPick1": "1 · Chọn một câu",
      "teaserPick2": "2 · Chọn một vùng",
      "ttsNote": "Đoạn âm thanh tiếng Hàn thật — phát được trên mọi trình duyệt, kể cả trình duyệt trong ứng dụng.",
      "play1x": "Nghe 1.0x",
      "playSlow": "0.75x Chậm",
      "playing": "Đang phát…",
      "tapAgain": "Chạm lại để phát âm thanh",
      "ttsUnsupported": "Trình duyệt này không phát được âm thanh — hãy đọc to phần phiên âm lên nhé",
      "sPlay1x": "1.0x",
      "sPlaySlow": "0.75x",
      "slangKicker": "TIẾNG LÓNG K-DRAMA VIRAL · CHẠM ĐỂ NGHE",
      "slangTitle": "Phản ứng tiếng lóng & K-drama gây sốt (500)",
      "slangSub": "500 phản ứng và câu nói viral luôn xuất hiện trong mọi K-drama và Reel. Chạm vào thẻ và nghe tiếng Hàn thật — 1.0x hoặc 0.75x chậm.",
      "cinemaKicker": "CHẤT K-CINEMA · LỜI THOẠI GỐC",
      "cinemaTitle": "Chất K-Cinema — 600 câu thoại gốc",
      "cinemaSub": "Sáu trăm câu thoại gốc đậm chất K-drama (không lấy từ phim thật nào). Chạm và thả hồn với giọng nhân vật chính đỉnh nhất của bạn.",
      "randomTitle": "Hôm nay gặp may? Bốc thăm một câu tiếng Hàn nào.",
      "randomSub": "Một chạm chọn từ tất cả 1.220 câu — 500 tiếng lóng, 600 lời thoại K-cinema, 100 câu fan K-Pop & 20 đoạn phương ngữ (620 câu có clip âm thanh, câu mới nhất đọc bằng giọng trình duyệt) — và đọc to lên.",
      "randomBtn": "Cho tôi bất ngờ",
      "slFilterAll": "Tất cả (500)",
      "slFilterOmg": "OMG",
      "slFilterFood": "Ăn uống & Vui chơi",
      "slFilterMood": "Tâm trạng",
      "slFilterTrend": "Xu hướng",
      "cnFilterAll": "Tất cả (600)",
      "cnFilterRomance": "Lãng mạn",
      "cnFilterDrama": "Chính kịch",
      "cnFilterComfort": "Chữa lành",
      "showAllSlang": "Xem tất cả 500 ↓",
      "showAllCinema": "Xem tất cả 600 ↓",
      "showLess": "Thu gọn ↑",
      "spotKicker": "🎲 Bốc thăm",
      "spotKindSlang": "Tiếng lóng viral",
      "spotKindCinema": "Chất K-Cinema",
      "spotKindDialect": "Đoạn phương ngữ",
      "spotAgain": "Câu khác",
      "spotPlay1x": "Nghe 1.0x",
      "spotPlaySlow": "0.75x Chậm",
      "appsKicker": "12 / 12 LIVE · 201.830",
      "appsTitle": "12 trang trên toàn thế giới",
      "appsSub": "Cả 12 trang đã mở hôm nay — 201.830 mục · MP3 AI giọng bản xứ 219.346 · 10 ngôn ngữ giao diện. Không cần cài, không đăng ký.",
      "c1Tag": "CHO NGƯỜI HỌC TOÀN CẦU",
      "c1Live": "ĐANG MỞ · Web demo",
      "c1Desc": "Tiếng Hàn thật sự nghe thấy trên phố — 19 tab với tìm kiếm toàn cục 16.090 mục: 1.000 phương ngữ từ Seoul đến Jeju, 1.800 câu sinh tồn, 4.000 mẫu câu cốt lõi với 5.000 ví dụ, 630 câu K-cinema, 100 câu K-Pop, album mini K-Pop 100 bài, 100 bộ Nunchi Tone, 200 kinh doanh, 300 hài hước, 200 câu tự nhiên, 30 địa điểm Hàn Quốc và 30 K-Food — kèm số khẩn cấp một chạm và hình nền khóa 9:16, bằng 10 ngôn ngữ.",
      "c1F1": "1.000 phương ngữ vùng (5 vùng × 200) — Seoul · Busan · Jeolla · Chungcheong · Jeju",
      "c1F2": "1.800 câu sinh tồn du lịch (26 tình huống hằng ngày)",
      "c1F3": "4.000 mẫu câu Hàn cốt lõi với 5.000 ví dụ",
      "c1F4": "200 bộ so sánh vùng miền (1.000 câu)",
      "btnDemo": "Mở Web Demo",
      "btnPrivacy": "Chính sách bảo mật",
      "c1Note": "Dùng iPhone? Web demo dùng được ngay. Ứng dụng iOS sắp ra mắt.",
      "c2Tag": "CHO NGƯỜI NÓI TIẾNG HÀN",
      "c2Desc": "Hội thoại thật 1 phút cho người nói tiếng Hàn — 14.000 câu tình huống & hội thoại trong 10 ngôn ngữ học (EN, 中文, 日本語, ES, VI, TH, FR, DE, ID, PT), 1.000 câu tán tỉnh toàn cầu, 3.000 mẫu câu cốt lõi với 6.000 ví dụ, 5.000 từ thiết yếu, 500 gói văn hóa & hài hước, 200 cặp sửa Konglish & dịch sát nghĩa, bộ sinh tồn du lịch nước ngoài 10 quốc gia, 200 gói công việc & kinh doanh, 100 bộ Nunchi Tone Slider, 30 bài hát nhịp điệu, 10 cuộc trò chuyện thật, 13 gia sư AI, nhiệm vụ 3 phút mỗi ngày, sổ ôn tập và tìm kiếm tích hợp 24.270 mục.",
      "c2F1": "14.000 câu tình huống & hội thoại trong 10 ngôn ngữ",
      "c2F2": "1.000 câu thả thính & hẹn hò toàn cầu (10 ngôn ngữ × 100)",
      "c2F3": "3.000 mẫu câu cốt lõi với 6.000 ví dụ · vòng lặp 3 bước",
      "c2F4": "5.000 từ vựng thiết yếu (10 ngôn ngữ × 500 · 25 chủ đề) + 50 minh họa",
      "c2Note": "Chạy trên mọi trình duyệt điện thoại — Android, iPhone, PC.",
      "statusKicker": "TÌNH HÌNH HIỆN TẠI",
      "statusTitle": "Tình trạng phát hành",
      "s1Title": "12 ngôn ngữ · Dùng ngay trên web",
      "s1Text": "Bắt đầu ngay trên trình duyệt, không cần cài đặt hay đăng ký.",
      "oneTitle": "ONE store · MalPop (KR) đang chính thức bán",
      "oneText": "MalPop (KR) đã chính thức phát hành trên ONE store bằng tài khoản doanh nghiệp ONVIA Co., Ltd. Mở liên kết bên dưới để nhận ngay.",
      "oneCta": "Xem trên ONE store →",
      "s2Title": "Google Play · 12 ứng dụng đang được duyệt sản xuất tại 178 quốc gia",
      "s2Text": "12 ứng dụng đang được duyệt sản xuất tại 178 quốc gia bằng tài khoản doanh nghiệp ONVIA Co., Ltd. Khi được duyệt, liên kết cửa hàng sẽ mở tại đây.",
      "s3Title": "App Store · Đang xét duyệt đăng ký doanh nghiệp",
      "s3Text": "Chúng tôi đã nộp đăng ký doanh nghiệp Apple Developer và sẽ phát hành lần lượt sau khi được duyệt. Hiện tại, bạn có thể thêm MalPop vào màn hình chính từ Safari và dùng ngay.",
      "footKorean": "MalPop Korean — Web",
      "footMalpop": "말팝 (MalPop) — Web",
      "footPrivacyMalpop": "Quyền riêng tư 말팝",
      "footContact": "Liên hệ · support@malpop.com",
      "c1F5": "500 tiếng lóng + 630 câu K-cinema (gồm K-Noir 30) + 100 câu K-Pop + 1.500 mẹo văn hóa",
      "c1Langs": "10 ngôn ngữ học · EN, 日本語, 中文, ES, ID, VI, TH, PT, FR, DE",
      "c1Stat1": "10 ngôn ngữ",
      "c1Stat2": "Tìm 16.090",
      "c1Stat3": "4.000 mẫu câu",
      "c1Stat4": "6.000 từ",
      "c1Stat5": "200 kinh doanh",
      "c1Stat6": "300 hài hước",
      "c2F5": "500 gói văn hóa, hài hước & ý hàm (10 quốc gia × 50)",
      "c2Langs": "10 ngôn ngữ học · EN, 中文, 日本語, ES, VI, TH, FR, DE, ID, PT",
      "c2Stat1": "10 ngôn ngữ",
      "c2Stat2": "Tìm 24.270",
      "c2Stat3": "14.000 câu",
      "c2Stat4": "3.000 mẫu câu",
      "c2Stat5": "5.000 từ",
      "c2Stat6": "500 hài hước",
      "c1F6": "6.000 từ vựng thiết yếu (35 chủ đề) + 10 bài hát từ vựng",
      "c1F7": "Album mini K-Pop 100 bài (Vol. 1 · Vol. 2 · Vol. 3) + 4 bài hát cùng hát · 120 câu quiz",
      "c1F8": "Korea Survival Kit (thưởng Pro) — 12 app thiết yếu ở Hàn + số khẩn cấp 112 · 119 · 1330 · 1339 · 114",
      "c1Stat7": "200 tự nhiên",
      "c1Stat8": "1.000 phương ngữ",
      "c1Stat9": "1.800 sinh tồn",
      "c1Stat10": "630 K-cinema",
      "c2F6": "30 bài hát học nhịp điệu bằng 10 ngôn ngữ",
      "c2F7": "10 cuộc hội thoại thực tế 1 phút — quán cà phê, sân bay, khách sạn, cuộc họp, mua sắm, nhà hàng, taxi, bệnh viện, hẹn hò, điện thoại",
      "c2F8": "13 gia sư AI — 6 cho tiếng Anh, Trung, Nhật + 7 cho tiếng Tây Ban Nha, Việt, Thái, Pháp, Đức, Indonesia, Bồ Đào Nha",
      "c2Stat7": "200 sửa lỗi",
      "c2Stat8": "200 kinh doanh",
      "c2Stat9": "100 bộ sắc thái",
      "c1F9": "Nunchi · Tone Slider — 100 bộ (반말 ↔ 해요체 ↔ 합쇼체) + Tone Lab Quiz",
      "c1F10": "30 địa điểm nhất định phải ghé ở Hàn — tiếng Hàn đi taxi, link Naver Map & Klook",
      "c1F11": "30 món K-Food — cách gọi món, độ cay 🌶️ 0–3, khoảng giá & link Klook",
      "c1Stat11": "100 K-Pop",
      "c1Stat12": "500 tiếng lóng",
      "c1Stat13": "Tone 100",
      "c2F9": "200 cặp sửa lỗi Konglish & dịch sát nghĩa (10 ngôn ngữ × 20) — bạn hay nói vs người bản xứ nói",
      "c2F10": "Bộ sinh tồn du lịch nước ngoài 10 quốc gia — 60 ứng dụng thiết yếu, 40 mẹo địa phương, 30 câu sinh tồn khi đến & số khẩn cấp",
      "c2F11": "200 gói công sở & kinh doanh (email, họp video, chuyện phiếm, từ chối lịch sự, đàm phán)",
      "c2F12": "100 bộ thanh trượt giọng điệu Nunchi (10 ngôn ngữ × 10) — thân mật ↔ lịch sự ↔ trang trọng",
      "c2F13": "Quiz 1 phút 70 câu (5 câu mỗi ngày)",
      "c2Stat10": "30 bài hát",
      "c2Stat11": "1.000 tán tỉnh",
      "c2Stat12": "10 trò chuyện thật",
      "c2Stat13": "13 gia sư AI",
      "c1F12": "💼 Kinh doanh 200 + 😂 Hài hước 300 + 🔄 Tự nhiên 200 (dịch sát nghĩa → tiếng Hàn tự nhiên)",
      "c1Stat14": "30 địa điểm",
      "c1Stat15": "30 K-Food",
      "c2F14": "🔥 Nhiệm vụ 3 phút mỗi ngày & lịch ngọn lửa · 🔁 Sổ ôn tập (SRS) · 🌡️ Quiz sắc thái Nunchi",
      "c2Stat14": "10 bộ du lịch",
      "c2Stat15": "🔗 Từ nối 100",
      "c2Stat16": "🎬 Phim Mỹ 600",
      "c3Tag": "HỌC TIẾNG NHẬT · v2.5",
      "c3Langs": "10 ngôn ngữ giao diện · EN, 한국어, 繁體中文, ES, VI, TH, FR, DE, ID, PT",
      "c3Desc": "Nói tiếng Nhật thật, từng pop một — bảng 92 kana, 7.000 từ vựng thiết yếu (50 nhóm), 4.000 mẫu câu cốt lõi với ví dụ thay thế linh hoạt, 3.000 câu sinh tồn, 500 so sánh phương ngữ (Osaka · Kyoto · Hakata · Hokkaido · Nagoya · Hiroshima · Okinawa · Tohoku), 300 thẻ Anime vs Thực tế, 100 bộ ba lịch sự Vibe Slider + Vibe Lab Quiz, 200 câu Love & Rizz, 30 địa điểm Nhật, 30 J-Food, 200 kinh doanh, 300 hài hước, 200 tự nhiên, sổ ôn tập (SRS), 🎧 rảnh tay, tìm kiếm giọng nói Pro 🎙️, 🎟️ liên kết du lịch Klook, số khẩn cấp và hình nền khóa 9:16 — 16 tab với tìm kiếm toàn cục 16.060 mục, bằng 10 ngôn ngữ giao diện.",
      "c3F1": "Bảng 92 kana (46 hiragana + 46 katakana)",
      "c3F2": "7.000 từ vựng thiết yếu (50 nhóm)",
      "c3F3": "4.000 mẫu câu cốt lõi với ví dụ thay thế linh hoạt",
      "c3F4": "3.000 câu sinh tồn du lịch — tìm, lưu, TTS 1.0x / 0.8x",
      "c3F5": "500 so sánh phương ngữ — Tokyo vs Osaka · Kyoto · Hakata · Hokkaido · Nagoya · Hiroshima · Okinawa · Tohoku",
      "c3F6": "300 thẻ Anime vs Thực tế — anime nói gì vs người thật nói gì",
      "c3F7": "🌡️ Vibe Slider — 100 bộ ba lịch sự + Vibe Lab Quiz + 💘 Love & Rizz 200",
      "c3F8": "🗾 30 địa điểm Nhật + 🍜 J-Food 30",
      "c3Stat1": "92 kana",
      "c3Stat2": "7.000 từ",
      "c3Stat3": "4.000 mẫu câu",
      "c3Stat4": "3.000 sinh tồn",
      "c3Stat5": "500 phương ngữ",
      "c3Stat6": "300 anime vs thực tế",
      "c3Stat7": "100 vibe",
      "c3Stat8": "💘 Love 200",
      "c3Stat9": "30 địa điểm / 30 J-Food",
      "c3Note": "Chạy trên trình duyệt điện thoại nào cũng được — Android, iPhone, PC. 10 ngôn ngữ giao diện: EN · 한국어 · 繁體中文 · ES · VI · TH · FR · DE · ID · PT.",
      "c4Tag": "HỌC TIẾNG TRUNG · v2.3",
      "c4Langs": "10 ngôn ngữ giao diện · EN, 한국어, 日本語, ES, VI, TH, FR, DE, ID, PT",
      "c4Desc": "Nói tiếng Phổ thông thật, từng pop một — hướng dẫn pinyin & 4 thanh tương tác, 7.000 từ vựng thiết yếu (30 nhóm), 4.000 mẫu câu cốt lõi (1.000 gốc + 3.000 mở rộng khẩu ngữ) với ví dụ thay thế linh hoạt, 3.000 câu sinh tồn, 400 so sánh Trung Quốc đại lục vs Đài Loan & vùng miền, 300 thẻ Giáo trình vs Thực tế, 100 bộ ba lịch sự Vibe Slider + Vibe Lab Quiz, 200 câu Love & Rizz, 30 địa điểm Trung Quốc, 30 C-Food, 200 kinh doanh, 300 hài hước, 200 tự nhiên, sổ ôn tập (SRS), 🎧 rảnh tay, tìm kiếm giọng nói Pro 🎙️, 🎟️ liên kết du lịch Klook, số khẩn cấp Trung Quốc một chạm (110 · 120 · 119 · 122) và hình nền khẩn cấp 9:16 — 16 tab với tìm kiếm toàn cục 16.060 mục, bằng 10 ngôn ngữ giao diện.",
      "c4F1": "Hướng dẫn pinyin & 4 thanh — 5 đường cong thanh điệu + 40 âm tiết thiết yếu",
      "c4F2": "7.000 từ vựng thiết yếu (30 nhóm)",
      "c4F3": "4.000 mẫu câu cốt lõi (1.000 gốc + 3.000 mở rộng khẩu ngữ) với ví dụ thay thế linh hoạt",
      "c4F4": "3.000 câu sinh tồn du lịch — tìm, lưu, TTS 1.0x / 0.8x",
      "c4F5": "400 so sánh Trung Quốc đại lục vs Đài Loan & vùng miền — Đài Loan · Quảng Đông · Thượng Hải · Bắc Kinh",
      "c4F6": "300 thẻ Giáo trình vs Thực tế — giáo trình dạy gì vs người thật nói gì",
      "c4F7": "🌡️ Vibe Slider — 100 bộ ba lịch sự + Vibe Lab Quiz + 💘 Love & Rizz 200",
      "c4F8": "🏯 30 địa điểm Trung Quốc + 🥟 C-Food 30",
      "c4Stat1": "Pinyin & 4 thanh",
      "c4Stat2": "7.000 từ",
      "c4Stat3": "4.000 mẫu câu",
      "c4Stat4": "3.000 sinh tồn",
      "c4Stat5": "400 vùng miền",
      "c4Stat6": "300 giáo trình vs thực tế",
      "c4Stat7": "100 vibe",
      "c4Stat8": "💘 Love 200",
      "c4Stat9": "30 địa điểm / 30 C-Food",
      "c4Note": "Chạy trên trình duyệt điện thoại nào cũng được — Android, iPhone, PC. 10 ngôn ngữ giao diện: EN · 한국어 · 日本語 · ES · VI · TH · FR · DE · ID · PT.",
      "footJapanese": "MalPop Japanese — Web",
      "footChinese": "MalPop Chinese — Web",
      "footEnglish": "MalPop English — Web",
      "c1F13": "Tìm kiếm toàn cục — 16.090 mục trong 19 tab, tức thì, bằng hangul, phiên âm hoặc tiếng của bạn",
      "c1F14": "📱 Hình nền khẩn cấp du lịch 9:16 (1080×1920) — số khẩn cấp Hàn Quốc và câu cần thiết trên màn hình khóa",
      "c1Stat16": "Khẩn cấp & nền 9:16",
      "c2F15": "Tìm kiếm tích hợp — 24.270 mục gồm tình huống, mẫu câu, từ, phim Mỹ, hài hước, sửa lỗi, kinh doanh, sắc thái, bộ du lịch & bài hát",
      "c2F16": "🔗 Từ nối 100 — liên từ · trạng từ · trợ từ · từ đệm · thân mật↔lịch sự (10 ngôn ngữ × 10) nối câu tự nhiên",
      "c2F17": "🎬 Tiếng Anh phim Mỹ 600 — 6 thể loại × 100 câu khẩu ngữ nguyên bản (sitcom · công sở · tình yêu · xung đột · giật gân · hài) kèm phát âm Hàn dễ, nghĩa Hàn tự nhiên & mẹo sắc thái (30 mẫu / 570 Pro)",
      "c3F9": "👑 Pro 🎙️ tìm kiếm giọng nói · 🔁 Sổ ôn tập (SRS 1·3·7·14·30) · 🎮 Quiz sinh tồn 5 cấp · nhiệm vụ 3 phút mỗi ngày",
      "c3F10": "🚨 Thanh số khẩn cấp + 📱 Hình nền khẩn cấp 9:16 (1080×1920) · tìm kiếm toàn cục 16.060 mục",
      "c3Stat10": "10 ngôn ngữ UI",
      "c3Stat11": "Pro 🎙️ giọng nói",
      "c3Stat12": "Khẩn cấp & nền 9:16",
      "c4F9": "🚨 Số khẩn cấp Trung Quốc một chạm 110 · 120 · 119 · 122 + 📱 hình nền khẩn cấp 9:16 (1080×1920)",
      "c4F10": "🔁 Sổ ôn tập (SRS) · Quiz sinh tồn 5 cấp · nhiệm vụ 3 phút mỗi ngày",
      "c4Stat10": "10 ngôn ngữ UI",
      "c4Stat11": "Khẩn cấp & nền 9:16",
      "c5Tag": "HỌC TIẾNG ANH · v2.4",
      "c5Langs": "10 ngôn ngữ giao diện · 한국어, 日本語, 中文, ES, VI, TH, FR, DE, ID, PT",
      "c5Desc": "Nói tiếng Anh thật, từng pop một — 150 âm phát âm & nối âm, 7.500 từ vựng thiết yếu (55 nhóm), 100 bộ ba lịch sự Vibe Slider + Vibe Lab Quiz, 200 câu Love & Rizz, 3.735 mẫu câu cốt lõi với ví dụ thay thế linh hoạt, 2.000 câu sinh tồn (16 tình huống), 400 so sánh US vs UK & vùng miền (gồm London), 300 thẻ Giáo trình vs Thực tế, 200 câu tiếng Anh công sở, 300 thẻ Hài hước & nghĩa ẩn, 200 cặp Literal vs Natural, 600 câu tiếng Anh phim Mỹ (6 thể loại × 100), 315 từ nối với nghĩa dễ hiểu, sổ ôn tập (SRS), tìm kiếm bằng giọng nói Pro, nghe rảnh tay, số khẩn cấp 911 · 999 · 112 một chạm và hình nền khẩn cấp 9:16 — 14 tab với tìm kiếm toàn cục 16.000 mục, bằng 10 ngôn ngữ giao diện.",
      "c5F1": "150 âm — nguyên âm · phụ âm · TH · R/L · V/B · F/P · F/V + nối âm, rút gọn, trọng âm và Mỹ vs Anh",
      "c5F2": "7.500 từ vựng thiết yếu (55 nhóm)",
      "c5F3": "3.735 mẫu câu cốt lõi với ví dụ thay thế linh hoạt (Sơ cấp · Du lịch/Hằng ngày · Lịch sự/Công việc)",
      "c5F4": "2.000 câu sinh tồn du lịch (16 tình huống, gồm giao thông & điện thoại) + số khẩn cấp 911 · 999 · 112",
      "c5F5": "400 so sánh US vs UK & vùng miền — Anh · Úc · Nam Hoa Kỳ · NYC · London",
      "c5F6": "300 thẻ Giáo trình vs Thực tế — giáo trình dạy gì vs người thật nói gì",
      "c5F7": "🌡️ Vibe Slider — 100 bộ ba lịch sự + Vibe Lab Quiz + 💘 Love & Rizz 200",
      "c5F8": "🔁 Sổ ôn tập (SRS 1·3·7·14 ngày) · 🎮 Quiz sinh tồn 5 cấp · nhiệm vụ 3 phút mỗi ngày",
      "c5F9": "🚨 Thanh số khẩn cấp 911 · 999 · 112 một chạm + 📱 hình nền khẩn cấp 9:16 (1080×1920)",
      "c5F10": "🔍 Tìm kiếm toàn cục tức thì trên cả 14 tab — 16.000 mục",
      "c5F11": "💼 Tiếng Anh công sở 200 — email, họp, lịch, đàm phán & chức danh (5 nhóm × 40) kèm mẹo dùng đã bản địa hóa",
      "c5F12": "😂 Hài hước & nghĩa ẩn 300 — lời nói, nghĩa bề mặt, nghĩa thật & mẹo đọc ý",
      "c5F13": "🔄 Literal vs Natural 200 — câu dịch sượng → người bản xứ nói thế nào",
      "c5F14": "🔗 Từ nối 315 — liên từ · trạng từ · từ giảm nhẹ · từ đệm · cụm nối (5 nhóm × 63), nghĩa dễ hiểu trong 10 ngôn ngữ UI",
      "c5F15": "🎙️ Tìm kiếm bằng giọng nói Pro + 🎧 nghe liên tục rảnh tay",
      "c5F16": "🎟️ Liên kết đặt chỗ Klook + 10 ngôn ngữ giao diện — 한국어 · 日本語 · 中文 · ES · VI · TH · FR · DE · ID · PT",
      "c5F17": "🎬 Tiếng Anh phim Mỹ 600 — 6 thể loại × 100 câu khẩu ngữ nguyên bản (sitcom · công sở · tình yêu · xung đột · điều tra · phản ứng) kèm mẹo nối âm, nghĩa & ngữ cảnh trong 10 ngôn ngữ giao diện",
      "c5Stat1": "150 âm",
      "c5Stat2": "7.500 từ",
      "c5Stat3": "3.735 mẫu câu",
      "c5Stat4": "2.000 sinh tồn",
      "c5Stat5": "400 US vs UK",
      "c5Stat6": "300 giáo trình vs thực tế",
      "c5Stat7": "Vibe 100",
      "c5Stat8": "💘 Love 200",
      "c5Stat9": "200 công sở",
      "c5Stat10": "300 hài hước",
      "c5Stat11": "200 tự nhiên",
      "c5Stat12": "🔗 Từ nối 315",
      "c5Stat13": "10 ngôn ngữ UI",
      "c5Stat14": "14 tab",
      "c5Stat15": "Tìm kiếm 16.000",
      "c5Stat16": "Pro 🎙️ giọng nói",
      "c5Stat17": "🎧 Rảnh tay",
      "c5Stat18": "🔁 SRS · Quiz 5 cấp",
      "c5Stat19": "Khẩn cấp & nền 9:16",
      "c5Stat20": "🎟️ Klook",
      "c5Stat21": "🎬 Phim Mỹ 600",
      "c5Note": "Chạy trên trình duyệt điện thoại nào cũng được — Android, iPhone, PC. 10 ngôn ngữ giao diện: 한국어 · 日本語 · 中文 · ES · VI · TH · FR · DE · ID · PT.",
      "c1Stat17": "💘 Love 200",
      "c1Stat18": "🎧 Rảnh tay",
      "c1Stat19": "🔗 Từ nối 100",
      "c1Stat20": "19 tab",
      "c1F15": "💘 Love & Rizz 200 (PG) + 🎧 Nghe rảnh tay — tiếng Hàn 1.0x → nghĩa → 0.8x chậm, tự động phát",
      "c1F16": "🔗 Từ nối 100 — liên từ · trạng từ · trợ từ · từ đệm · cặp thân mật↔lịch sự, mỗi thẻ một dòng nghĩa dễ hiểu",
      "c3Stat13": "16 tab",
      "c3Stat14": "Tìm 16.060",
      "c3Stat15": "200 kinh doanh",
      "c3Stat16": "300 hài hước",
      "c3Stat17": "200 tự nhiên",
      "c3F11": "💼 Kinh doanh 200 — email, họp, keigo, chuyện phiếm, từ chối lịch sự & đàm phán",
      "c3F12": "😂 Hài hước & Honne/Tatemae 300 — đọc không khí, châm biếm & nói giảm",
      "c3F13": "🔄 Tự nhiên 200 — tiếng Nhật dịch sát nghĩa → cách người bản xứ nói thật",
      "c3Stat18": "🎧 Rảnh tay",
      "c3Stat19": "🎟️ Klook",
      "c3Stat20": "🔗 Từ nối 200",
      "c3F14": "🎧 Nghe liên tục rảnh tay — trình phát mini cố định ở đáy, vẫn phát khi chuyển tab",
      "c3F15": "🎟️ Liên kết du lịch Klook — đặt điểm tham quan, tour & vé Nhật ngay từ thẻ địa điểm",
      "c3F16": "🔗 Từ nối 200 — liên từ · trạng từ · trợ từ · từ đệm · cặp thân mật↔lịch sự (5 nhóm × 40), một dòng nghĩa dễ hiểu",
      "c4Stat12": "16 tab",
      "c4Stat13": "Tìm 16.060",
      "c4Stat14": "200 kinh doanh",
      "c4Stat15": "300 hài hước",
      "c4Stat16": "200 tự nhiên",
      "c4Stat17": "🎧 Rảnh tay",
      "c4Stat18": "Pro 🎙️ giọng nói",
      "c4Stat19": "🎟️ Klook",
      "c4Stat20": "🔗 Từ nối 300",
      "c4F11": "💼 Kinh doanh 200 — email, họp, từ chối lịch sự & đàm phán",
      "c4F12": "😂 Hài hước 300 — ý ngầm, châm biếm & nói giảm",
      "c4F13": "🔄 Tự nhiên 200 — tiếng Trung sách vở gượng gạo → cách người bản xứ nói thật",
      "c4F14": "🎧 Nghe liên tục rảnh tay + 🎙️ giọng nói Pro",
      "c4F15": "🎟️ Liên kết du lịch Klook + 🌏 tìm kiếm toàn cục 16.060 mục",
      "c4F16": "🔗 Từ nối 300 — liên từ · trạng từ · trợ từ · từ đệm · cặp thân mật↔lịch sự (5 nhóm × 60), một dòng nghĩa dễ hiểu",
      "foldAppsSum": "12 / 12 LIVE · 201.830 mục · 219.346 MP3 AI giọng bản xứ",
      "gEsTag": "TÂY BAN NHA · 10 NGÔN NGỮ GIAO DIỆN",
      "gEsDesc": "MalPop Spanish — 16.050 mục trong một lần tìm: 7.000 từ cần thiết, 4.300 mẫu câu cốt lõi kèm ví dụ, 3.000 câu sinh tồn, 400 so sánh vùng miền, 300 sách giáo khoa vs thực tế. 10 ngôn ngữ giao diện, MP3 AI giọng bản xứ.",
      "gEsS1": "Tìm 16.050",
      "gEsS2": "50 âm",
      "gEsS3": "7.000 từ",
      "gEsS4": "4.300 mẫu câu",
      "gEsS5": "3.000 sinh tồn",
      "gEsS6": "400 vùng miền",
      "gEsS7": "300 giáo trình vs thực tế",
      "gEsS8": "100 vibe",
      "gEsS9": "💘 Love & Rizz 200",
      "gEsS10": "🔗 Từ nối 200",
      "gEsS11": "200 kinh doanh",
      "gEsS12": "300 hài",
      "gEsS13": "13 tab",
      "gEsS14": "10 ngôn ngữ giao diện",
      "gFrTag": "TIẾNG PHÁP · 10 NGÔN NGỮ GIAO DIỆN",
      "gFrDesc": "MalPop French — 16.200 mục trong một lần tìm: 6.600 từ cần thiết, 4.400 mẫu câu cốt lõi kèm ví dụ, 4.000 câu sinh tồn, 400 so sánh vùng miền, 155 sách giáo khoa vs thực tế. 10 ngôn ngữ giao diện, MP3 AI giọng bản xứ.",
      "gFrS1": "Tìm 16.200",
      "gFrS2": "45 âm",
      "gFrS3": "6.600 từ",
      "gFrS4": "4.400 mẫu câu",
      "gFrS5": "4.000 sinh tồn",
      "gFrS6": "400 vùng miền",
      "gFrS7": "155 giáo trình vs thực tế",
      "gFrS8": "100 vibe",
      "gFrS9": "💘 Love & Rizz 100",
      "gFrS10": "🔗 Từ nối 200",
      "gFrS11": "200 kinh doanh",
      "gFrS12": "11 tab",
      "gFrS13": "10 ngôn ngữ giao diện",
      "gDeTag": "TIẾNG ĐỨC · 10 NGÔN NGỮ GIAO DIỆN",
      "gDeDesc": "MalPop German — 16.320 mục trong một lần tìm: 7.000 từ cần thiết, 5.000 mẫu câu cốt lõi kèm ví dụ, 3.000 câu sinh tồn, 400 so sánh vùng miền, 275 sách giáo khoa vs thực tế. 10 ngôn ngữ giao diện, MP3 AI giọng bản xứ.",
      "gDeS1": "Tìm 16.320",
      "gDeS2": "45 âm",
      "gDeS3": "7.000 từ",
      "gDeS4": "5.000 mẫu câu",
      "gDeS5": "3.000 sinh tồn",
      "gDeS6": "400 vùng miền",
      "gDeS7": "275 giáo trình vs thực tế",
      "gDeS8": "100 vibe",
      "gDeS9": "💘 Love & Rizz 100",
      "gDeS10": "🔗 Từ nối 200",
      "gDeS11": "200 kinh doanh",
      "gDeS12": "11 tab",
      "gDeS13": "10 ngôn ngữ giao diện",
      "gItTag": "TIẾNG Ý · 10 NGÔN NGỮ GIAO DIỆN",
      "gItDesc": "MalPop Italian — 16.060 mục trong một lần tìm: 6.600 từ cần thiết, 5.200 mẫu câu cốt lõi kèm ví dụ, 2.500 câu sinh tồn, 400 so sánh vùng miền, 300 sách giáo khoa vs thực tế. 10 ngôn ngữ giao diện, MP3 AI giọng bản xứ.",
      "gItS1": "Tìm 16.060",
      "gItS2": "45 âm",
      "gItS3": "6.600 từ",
      "gItS4": "5.200 mẫu câu",
      "gItS5": "2.500 sinh tồn",
      "gItS6": "400 vùng miền",
      "gItS7": "300 giáo trình vs thực tế",
      "gItS8": "100 vibe",
      "gItS9": "💘 Love & Rizz 200",
      "gItS10": "🔗 Từ nối 315",
      "gItS11": "200 kinh doanh",
      "gItS12": "100 hài",
      "gItS13": "100 🔄 Tự nhiên",
      "gItS14": "13 tab",
      "gItS15": "10 ngôn ngữ giao diện",
      "gTlTag": "TAGALOG · 10 NGÔN NGỮ GIAO DIỆN",
      "gTlDesc": "MalPop Tagalog — 16.320 mục trong một lần tìm: 7.000 từ cần thiết, 5.000 mẫu câu cốt lõi kèm ví dụ, 3.000 câu sinh tồn, 400 so sánh vùng miền, 275 sách giáo khoa vs thực tế. 10 ngôn ngữ giao diện, MP3 AI giọng bản xứ.",
      "gTlS1": "Tìm 16.320",
      "gTlS2": "45 âm",
      "gTlS3": "7.000 từ",
      "gTlS4": "5.000 mẫu câu",
      "gTlS5": "3.000 sinh tồn",
      "gTlS6": "400 vùng miền",
      "gTlS7": "275 giáo trình vs thực tế",
      "gTlS8": "100 vibe",
      "gTlS9": "💘 Love & Rizz 100",
      "gTlS10": "🔗 Từ nối 200",
      "gTlS11": "200 kinh doanh",
      "gTlS12": "11 tab",
      "gTlS13": "10 ngôn ngữ giao diện",
      "gViTag": "TIẾNG VIỆT · 10 NGÔN NGỮ GIAO DIỆN",
      "gViDesc": "MalPop Vietnamese — 16.200 mục trong một lần tìm: 7.000 từ cần thiết, 4.000 mẫu câu cốt lõi kèm ví dụ, 4.000 câu sinh tồn, 400 so sánh vùng miền, 155 sách giáo khoa vs thực tế. 10 ngôn ngữ giao diện, MP3 AI giọng bản xứ.",
      "gViS1": "Tìm 16.200",
      "gViS2": "45 âm",
      "gViS3": "7.000 từ",
      "gViS4": "4.000 mẫu câu",
      "gViS5": "4.000 sinh tồn",
      "gViS6": "400 vùng miền",
      "gViS7": "155 giáo trình vs thực tế",
      "gViS8": "100 vibe",
      "gViS9": "💘 Love & Rizz 100",
      "gViS10": "🔗 Từ nối 200",
      "gViS11": "200 kinh doanh",
      "gViS12": "11 tab",
      "gViS13": "10 ngôn ngữ giao diện",
      "gPtTag": "BỒ ĐÀO NHA · 10 NGÔN NGỮ GIAO DIỆN",
      "gPtDesc": "MalPop Portuguese — 16.200 mục trong một lần tìm: 7.000 từ cần thiết, 4.300 mẫu câu cốt lõi kèm ví dụ, 3.485 câu sinh tồn, 400 so sánh vùng miền, 270 sách giáo khoa vs thực tế. 10 ngôn ngữ giao diện, MP3 AI giọng bản xứ.",
      "gPtS1": "Tìm 16.200",
      "gPtS2": "45 âm",
      "gPtS3": "7.000 từ",
      "gPtS4": "4.300 mẫu câu",
      "gPtS5": "3.485 sinh tồn",
      "gPtS6": "400 vùng miền",
      "gPtS7": "270 giáo trình vs thực tế",
      "gPtS8": "100 vibe",
      "gPtS9": "💘 Love & Rizz 200",
      "gPtS10": "🔗 Từ nối 200",
      "gPtS11": "200 kinh doanh",
      "gPtS12": "11 tab",
      "gPtS13": "10 ngôn ngữ giao diện"
    },
    "ko": {
      "docTitle": "MalPop — 10개 언어로 배우는 진짜 한국어·일본어·중국어·영어와 말팝 10개 언어 회화, 하루 1분",
      "docDesc": "말팝 — 12개 사이트를 한 곳에서, 12 / 12 LIVE · 통합 검색 201,830개 · 원어민 AI MP3 219,346개 · 10개국어 UI: 외국인용 한국어, 한국인용 10개국어 회화, 일본어, 중국어, 영어, 스페인어, 프랑스어, 독일어, 이탈리아어, 타갈로그어, 베트남어, 포르투갈어. 설치·가입 없이 바로.",
      "tile1": "외국인용 한국어",
      "tile2": "한국인용 10개국어",
      "tile3": "일본어",
      "tile4": "중국어",
      "tile5": "영어",
      "tile6": "스페인어",
      "tile7": "프랑스어",
      "tile8": "독일어",
      "tile9": "이탈리아어",
      "tile10": "타갈로그어",
      "tile11": "베트남어",
      "tile12": "포르투갈어",
      "heroH1": "단어장이 아니라,<br><span class=\"hl\">당신의 다음 장면을 위한 언어.</span>",
      "heroTrust": "201,830개 · 원어민 AI MP3 219,346개 · 10개국어 UI · by ONVIA",
      "heroUi": "<span class='hero-ui-k'>10개국어 UI</span> — 내 나라 말과 내 나라 발음으로 바로",
      "gUi": "10개국어 UI · 내 나라 말로",
      "heroLive": "말팝 에디션",
      "gLive": "LIVE",
      "gEs": "스페인 vs 멕시코·중남미 400",
      "gFr": "파리 vs 퀘벡·벨기에·남부 400",
      "gDe": "독일 vs 오스트리아 vs 스위스 400",
      "gIt": "로마·밀라노·나폴리·시칠리아 400",
      "gTl": "타갈로그 vs 타글리시·비사야 400",
      "gVi": "하노이 vs 사이공·다낭 400",
      "gPt": "브라질 vs 포르투갈 400",
      "teaserKicker": "설치 없이 지금 바로 들어 보세요",
      "teaserTitle": "서울 vs 부산 vs 전라 vs 충청 vs 제주",
      "teaserSub": "같은 말도 지역마다 다섯 가지 맛. 문장을 고르고 지역을 누른 뒤 재생만 누르면, 인앱 브라우저에서도 바로 한국어 음성이 나옵니다.",
      "teaserPick1": "1 · 문장 고르기",
      "teaserPick2": "2 · 지역 고르기",
      "ttsNote": "진짜 한국어 음성 파일 — 인앱 브라우저에서도 바로 재생돼요.",
      "play1x": "1.0x 듣기",
      "playSlow": "0.75x 느리게",
      "playing": "재생 중…",
      "tapAgain": "한 번 더 누르면 소리가 나요",
      "ttsUnsupported": "이 브라우저는 음성 재생을 지원하지 않아요 — 발음을 소리 내어 읽어 보세요",
      "sPlay1x": "1.0x",
      "sPlaySlow": "0.75x",
      "slangKicker": "K드라마·밈 리액션 · 눌러서 듣기",
      "slangTitle": "K드라마·신조어 리액션 500종",
      "slangSub": "K드라마와 릴스에서 매번 보이는 신조어·리액션 500종. 카드를 눌러 1.0x 또는 0.75x로 들어 보세요.",
      "cinemaKicker": "K-시네마 바이브 · 오리지널 대사",
      "cinemaTitle": "K-시네마 바이브 — 오리지널 600선",
      "cinemaSub": "실제 영화 대사가 아닌, K드라마 감성의 오리지널 600문장. 카드를 눌러 주인공처럼 말해 보세요.",
      "randomTitle": "오늘의 한마디, 랜덤으로 뽑아 볼까요?",
      "randomSub": "한 번 누르면 전체 1,220줄 — 신조어 500 · K-시네마 600 · K-POP 덕질 100 · 지역 사투리 20(음성 클립 620개, 새 문장은 브라우저 음성) — 중 하나를 골라 바로 들려줘요.",
      "randomBtn": "랜덤 한마디 뽑기",
      "slFilterAll": "전체 (500)",
      "slFilterOmg": "OMG",
      "slFilterFood": "먹방·놀거리",
      "slFilterMood": "기분",
      "slFilterTrend": "트렌드",
      "cnFilterAll": "전체 (600)",
      "cnFilterRomance": "로맨스",
      "cnFilterDrama": "드라마",
      "cnFilterComfort": "위로",
      "showAllSlang": "500개 모두 보기 ↓",
      "showAllCinema": "600개 모두 보기 ↓",
      "showLess": "접기 ↑",
      "spotKicker": "🎲 랜덤 한마디",
      "spotKindSlang": "신조어 리액션",
      "spotKindCinema": "K-시네마 바이브",
      "spotKindDialect": "지역 사투리",
      "spotAgain": "다른 거 뽑기",
      "spotPlay1x": "1.0x 듣기",
      "spotPlaySlow": "0.75x 느리게",
      "appsKicker": "12 / 12 LIVE · 201,830",
      "appsTitle": "전 세계 12개 사이트",
      "appsSub": "12개 사이트가 오늘 모두 열려 있어요 — 통합 검색 201,830개 · 원어민 AI MP3 219,346개 · 10개국어 UI. 설치·가입 없음.",
      "c1Tag": "해외 학습자용",
      "c1Live": "운영 중 · 웹 데모",
      "c1Desc": "길에서 정말 듣는 리얼 한국어 — 19개 탭 · 전체 검색 16,090개: 서울부터 제주까지 지역 사투리 1,000, 여행 생존 회화 1,800, 예문 5,000개 딸린 핵심 패턴 4,000, K-시네마 630, K-POP 팬·콘서트 100, 100곡 K-POP 미니앨범, 눈치·온도 슬라이더 100세트, 비즈니스 200, 유머 300, 자연스러운 표현 200, 한국 명소 TOP 30, K-FOOD 30까지 — 원터치 긴급전화와 9:16 잠금화면 배경화면을 10개 언어로 만나요.",
      "c1F1": "지역 사투리 1,000 (5개 지역 × 200) — 서울 · 부산 · 전라 · 충청 · 제주",
      "c1F2": "여행 생존 회화 1,800 (일상 상황 26개)",
      "c1F3": "예문 5,000개 딸린 핵심 한국어 패턴 4,000",
      "c1F4": "지역 비교 200세트 (1,000문장)",
      "btnDemo": "웹 데모 열기",
      "btnPrivacy": "개인정보처리방침",
      "c1Note": "아이폰이어도 웹 데모는 지금 바로 돼요. iOS 앱은 곧 나옵니다.",
      "c2Tag": "한국인 사용자용",
      "c2Desc": "한국어 사용자를 위한 하루 1분 리얼 회화 — 10개 학습 언어(EN, 中文, 日本語, ES, VI, TH, FR, DE, ID, PT)로 14,000개 상황·회화 문장, 1,000개 설렘·플러팅 문장, 예문 6,000개 딸린 핵심 패턴 3,000, 필수 단어 5,000, 문화·유머 팩 500, 콩글리시·직역 교정 200, 10개국 해외여행 생존 키트, 직장·비즈니스 팩 200, 눈치·온도 슬라이더 100세트, 리듬 학습곡 30, 1분 실전 대화 10종, AI 튜터 13명, 오늘의 3분 코스, 복습 노트, 24,270개 통합 검색.",
      "c2F1": "10개 언어 상황·회화 14,000문장",
      "c2F2": "세계 플러팅·작업 멘트 1,000개 (10개 언어 × 100)",
      "c2F3": "핵심 패턴 3,000개 · 예문 6,000개 · 3단계 반복 루프",
      "c2F4": "필수 단어 5,000개 (10개 언어 × 500 · 25개 주제) + 일러스트 50장",
      "c2Note": "안드로이드·아이폰·PC 브라우저 어디서든 바로 돼요.",
      "statusKicker": "현재 상황",
      "statusTitle": "출시 현황",
      "s1Title": "12개 언어 · 웹 즉시 이용",
      "s1Text": "설치·가입 없이 브라우저에서 바로 시작할 수 있습니다.",
      "oneTitle": "원스토어 · 말팝 (KR) 정식 판매 중",
      "oneText": "(주) 온비아 법인 계정으로 원스토어에 정식 출시했습니다. 아래 링크에서 말팝 (KR)을 바로 받을 수 있습니다.",
      "oneCta": "원스토어에서 보기 →",
      "s2Title": "Google Play · 12개 앱 178개국 프로덕션 심사 중",
      "s2Text": "(주) 온비아 법인 계정으로 12개 앱을 178개국에 제출해 프로덕션 심사를 받고 있습니다. 승인되면 이곳에 스토어 링크가 열립니다.",
      "s3Title": "App Store · 법인 등록 심사 중",
      "s3Text": "Apple Developer 법인 등록을 신청했으며, 승인 후 순차 출시합니다. 지금은 Safari에서 홈 화면에 추가해 사용하실 수 있습니다.",
      "footKorean": "MalPop Korean — 웹",
      "footMalpop": "말팝 (MalPop) — 웹",
      "footPrivacyMalpop": "말팝 개인정보",
      "footContact": "문의 · support@malpop.com",
      "c1F5": "슬랭 500 + K-시네마 630 (K-Noir 30 포함) + K-POP 팬·콘서트 100 + 문화 팁 1,500",
      "c1Langs": "배우는 언어 10개 · EN, 日本語, 中文, ES, ID, VI, TH, PT, FR, DE",
      "c1Stat1": "10개 언어",
      "c1Stat2": "검색 16,090",
      "c1Stat3": "패턴 4,000",
      "c1Stat4": "단어 6,000",
      "c1Stat5": "비즈니스 200",
      "c1Stat6": "유머 300",
      "c2F5": "문화·유머·속뜻 팩 500 (10개국 × 50)",
      "c2Langs": "배우는 언어 10개 · EN, 中文, 日本語, ES, VI, TH, FR, DE, ID, PT",
      "c2Stat1": "10개 언어",
      "c2Stat2": "검색 24,270",
      "c2Stat3": "상황 14,000",
      "c2Stat4": "패턴 3,000",
      "c2Stat5": "단어 5,000",
      "c2Stat6": "유머 500",
      "c1F6": "필수 단어 6,000 (35개 주제) + 단어 송 10곡",
      "c1F7": "100곡 K-POP 미니앨범 (Vol. 1 · Vol. 2 · Vol. 3) + 싱어롱 4곡 · 퀴즈 120문제",
      "c1F8": "Korea Survival Kit (Pro 보너스) — 한국 필수 앱 12개 + 긴급전화 112 · 119 · 1330 · 1339 · 114",
      "c1Stat7": "직역 200",
      "c1Stat8": "사투리 1,000",
      "c1Stat9": "생존 1,800",
      "c1Stat10": "K-시네마 630",
      "c2F6": "10개국 리듬 학습곡 30곡",
      "c2F7": "1분 실전 대화 10종 — 카페, 공항, 호텔, 미팅, 쇼핑, 식당, 택시, 병원, 데이트, 전화",
      "c2F8": "AI 튜터 13명 — 영·중·일 6명 + 스·베·태·프·독·인니·포 7명",
      "c2Stat7": "교정 200",
      "c2Stat8": "비즈니스 200",
      "c2Stat9": "온도 100",
      "c1F9": "눈치·온도 슬라이더 — 100세트 (반말 ↔ 해요체 ↔ 합쇼체) + Tone Lab 퀴즈",
      "c1F10": "한국 명소 TOP 30 — 택시·길 묻기 한국어, Naver Map·Klook 링크",
      "c1F11": "K-FOOD 30 — 주문 한국어, 매운맛 🌶️ 0~3, 가격대, Klook 링크",
      "c1Stat11": "K-POP 100",
      "c1Stat12": "슬랭 500",
      "c1Stat13": "Tone 100",
      "c2F9": "콩글리시·직역 교정 200쌍 (10개 언어 × 20) — 내가 하던 말 vs 원어민 표현",
      "c2F10": "해외여행 생존 키트 10개국 — 공식 앱 60개 · 현지 꿀팁 40 · 도착 1초 생존 문장 30 · 긴급번호",
      "c2F11": "직장·비즈니스 팩 200 (이메일 · 화상회의 · 스몰토크 · 정중한 거절 · 협상)",
      "c2F12": "눈치·온도 슬라이더 100세트 (10개 언어 × 10) — 캐주얼 ↔ 정중 ↔ 격식",
      "c2F13": "오늘의 1분 퀴즈 70문제 (매일 5문제)",
      "c2Stat10": "학습곡 30",
      "c2Stat11": "플러팅 1,000",
      "c2Stat12": "실전 대화 10",
      "c2Stat13": "AI 튜터 13",
      "c1F12": "💼 비즈니스 200 + 😂 유머 300 + 🔄 자연스러운 표현 200 (어색한 직역 → 원어민 한국어)",
      "c1Stat14": "명소 30",
      "c1Stat15": "K-FOOD 30",
      "c2F14": "🔥 오늘의 3분 코스 & 불꽃 달력 · 🔁 다시 만날 날(SRS) · 🌡️ 눈치·온도 퀴즈",
      "c2Stat14": "여행 키트 10개국",
      "c2Stat15": "🔗 연결어 100",
      "c2Stat16": "🎬 미드 600",
      "c3Tag": "일본어 배우기 · v2.5",
      "c3Langs": "UI 언어 10개 · EN, 한국어, 繁體中文, ES, VI, TH, FR, DE, ID, PT",
      "c3Desc": "한 팝씩 배우는 리얼 일본어 — 가나 92자 표, 필수 단어 7,000 (50개 분류), 예문을 바꿔 끼우는 핵심 패턴 4,000, 여행 생존 회화 3,000, 사투리 비교 500(오사카·교토·하카타·홋카이도·나고야·히로시마·오키나와·도호쿠), 애니 vs 현실 카드 300, Vibe 슬라이더 100 + Vibe Lab 퀴즈, Love & Rizz 200, 일본 명소 TOP 30, J-FOOD 30, 비즈니스 200, 유머 300, 직역 200, 복습 노트(SRS), 🎧 핸즈프리 연속 듣기, Pro 음성 검색 🎙️, 🎟️ Klook 여행 예약 링크, 긴급전화와 9:16 잠금화면 배경화면 — 16개 탭 · 통합 검색 16,060개, 10개 UI 언어로.",
      "c3F1": "가나 92자 표 (히라가나 46 + 가타카나 46)",
      "c3F2": "필수 단어 7,000 (50개 분류)",
      "c3F3": "예문을 바꿔 끼우는 핵심 패턴 4,000",
      "c3F4": "여행 생존 회화 3,000 — 검색·북마크·TTS 1.0x / 0.8x",
      "c3F5": "사투리 비교 500 — 도쿄 vs 오사카·교토·하카타·홋카이도·나고야·히로시마·오키나와·도호쿠",
      "c3F6": "애니 vs 현실 카드 300 — 애니에서 하는 말 vs 실제로 하는 말",
      "c3F7": "🌡️ Vibe 슬라이더 — 공손함 3단 100세트 + Vibe Lab 퀴즈 + 💘 Love & Rizz 200",
      "c3F8": "🗾 일본 명소 TOP 30 + 🍜 J-FOOD 30",
      "c3Stat1": "가나 92",
      "c3Stat2": "단어 7,000",
      "c3Stat3": "패턴 4,000",
      "c3Stat4": "생존 3,000",
      "c3Stat5": "사투리 500",
      "c3Stat6": "애니 vs 현실 300",
      "c3Stat7": "Vibe 100",
      "c3Stat8": "💘 Love 200",
      "c3Stat9": "명소 30 / J-FOOD 30",
      "c3Note": "어떤 휴대폰 브라우저에서도 동작 — Android·iPhone·PC. UI 언어 10개: EN · 한국어 · 繁體中文 · ES · VI · TH · FR · DE · ID · PT.",
      "c4Tag": "중국어 배우기 · v2.3",
      "c4Langs": "UI 언어 10개 · EN, 한국어, 日本語, ES, VI, TH, FR, DE, ID, PT",
      "c4Desc": "한 팝씩 배우는 리얼 중국어 — 인터랙티브 병음·4성 조 가이드, 필수 단어 7,000 (30개 분류), 예문을 바꿔 끼우는 핵심 패턴 4,000(기본 1,000 + 회화 확장 3,000), 여행 생존 회화 3,000, 중국 대륙 vs 대만·지역 비교 400, 교과서 vs 현실 카드 300, Vibe 슬라이더 100 + Vibe Lab 퀴즈, Love & Rizz 200, 중국 명소 TOP 30, C-FOOD 30, 비즈니스 200·유머 300·직역 200, 복습 노트(SRS), 🎧 핸즈프리 연속 듣기, Pro 음성 검색 🎙️, 🎟️ Klook 여행 예약 링크, 원터치 중국 긴급전화(110·120·119·122)와 9:16 여행 비상 배경화면 — 16개 탭 · 통합 검색 16,060개, 10개 UI 언어로.",
      "c4F1": "병음·4성 조 가이드 — 5개 성조 곡선 + 필수 음절 40",
      "c4F2": "필수 단어 7,000 (30개 분류)",
      "c4F3": "예문을 바꿔 끼우는 핵심 패턴 4,000(기본 1,000 + 회화 확장 3,000)",
      "c4F4": "여행 생존 회화 3,000 — 검색·북마크·TTS 1.0x / 0.8x",
      "c4F5": "중국 대륙 vs 대만·지역 비교 400 — 대만·광둥어·상하이·베이징",
      "c4F6": "교과서 vs 현실 카드 300 — 교과서가 가르치는 말 vs 실제로 하는 말",
      "c4F7": "🌡️ Vibe 슬라이더 — 공손함 3단 100세트 + Vibe Lab 퀴즈 + 💘 Love & Rizz 200",
      "c4F8": "🏯 중국 명소 TOP 30 + 🥟 C-FOOD 30",
      "c4Stat1": "병음 & 4성",
      "c4Stat2": "단어 7,000",
      "c4Stat3": "패턴 4,000",
      "c4Stat4": "생존 3,000",
      "c4Stat5": "지역 비교 400",
      "c4Stat6": "교과서 vs 현실 300",
      "c4Stat7": "Vibe 100",
      "c4Stat8": "💘 Love 200",
      "c4Stat9": "명소 30 / C-FOOD 30",
      "c4Note": "어떤 휴대폰 브라우저에서도 동작 — Android·iPhone·PC. UI 언어 10개: EN · 한국어 · 日本語 · ES · VI · TH · FR · DE · ID · PT.",
      "footJapanese": "MalPop Japanese — 웹",
      "footChinese": "MalPop Chinese — 웹",
      "footEnglish": "MalPop English — 웹",
      "c1F13": "통합 검색 — 19개 탭 전체 16,090개를 한글·로마자·내 언어로 즉시 검색",
      "c1F14": "📱 9:16 여행 비상 배경화면 (1080×1920) — 한국 긴급전화와 필수 문장을 잠금화면에",
      "c1Stat16": "긴급전화 & 9:16 배경",
      "c2F15": "통합 검색 — 상황·패턴·단어·미드·유머·교정·비즈니스·온도·여행 키트·학습곡 24,270개",
      "c2F16": "🔗 연결어·접속사·부사 100팩 — 연결어·접속사·부사·추임새·반말↔존댓말 (10개 언어 × 10)으로 문장을 자연스럽게 잇기",
      "c2F17": "🎬 미드 실전 표현 600 — 일상·시트콤 · 직장 · 연애 · 갈등 · 스릴러 · 코미디 6개 장르 × 100문장, 100% 오리지널 (쉬운 한글 발음 · 자연스러운 한국어 뜻 · 뉘앙스 팁 · 30개 맛보기 / 570개 Pro)",
      "c3F9": "👑 Pro 🎙️ 음성 검색 · 🔁 복습 노트(SRS 1·3·7·14·30일) · 🎮 5단계 생존 퀴즈 · 매일 3분 퀘스트",
      "c3F10": "🚨 긴급전화 바 + 📱 9:16 여행 비상 배경화면(1080×1920) · 전체 검색 16,060개",
      "c3Stat10": "UI 언어 10",
      "c3Stat11": "Pro 🎙️ 음성 검색",
      "c3Stat12": "긴급전화 & 9:16 배경",
      "c4F9": "🚨 원터치 중국 긴급전화 110·120·119·122 + 📱 9:16 여행 비상 배경화면(1080×1920)",
      "c4F10": "🔁 복습 노트(SRS) · 5단계 생존 퀴즈 · 매일 3분 퀘스트",
      "c4Stat10": "UI 언어 10",
      "c4Stat11": "긴급전화 & 9:16 배경",
      "c5Tag": "영어 배우기 · v2.4",
      "c5Langs": "UI 언어 10개 · 한국어, 日本語, 中文, ES, VI, TH, FR, DE, ID, PT",
      "c5Desc": "한 팝씩 배우는 리얼 영어 — 발음·연음 150개 소리, 필수 단어 7,500 (55개 분류), Vibe 슬라이더 100세트 + Vibe Lab 퀴즈, Love & Rizz 200, 예문을 바꿔 끼우는 핵심 패턴 3,735, 여행 생존 회화 2,000(16개 상황), US vs UK·지역 비교 400(런던 포함), 교과서 vs 현실 카드 300, 비즈니스 영어 200, 유머·숨은 뜻 카드 300, 직역→자연스러운 영어 200, 미드 실전 표현 600(6개 장르 × 100), 뜻이 쉬운 연결어 315, 복습 노트(SRS), Pro 마이크 음성 검색, 핸즈프리 연속 듣기, 원터치 911·999·112 긴급전화와 9:16 여행 비상 배경화면 — 14개 탭·통합 검색 16,000개, 10개 UI 언어로.",
      "c5F1": "150개 소리 — 모음·자음·TH·R/L·V/B·F/P·F/V + 연음·축약·강세·미국 vs 영국 발음",
      "c5F2": "필수 단어 7,500 (55개 분류)",
      "c5F3": "예문을 바꿔 끼우는 핵심 패턴 3,735 (초급·여행/일상·정중/비즈니스)",
      "c5F4": "여행 생존 회화 2,000 (16개 상황, 교통·전화 포함) + 911·999·112 긴급전화",
      "c5F5": "US vs UK·지역 비교 400 — 영국·호주·미국 남부·NYC·런던",
      "c5F6": "교과서 vs 현실 카드 300 — 교과서가 가르치는 말 vs 실제로 하는 말",
      "c5F7": "🌡️ Vibe 슬라이더 — 공손함 3단 100세트 + Vibe Lab 퀴즈 + 💘 Love & Rizz 200",
      "c5F8": "🔁 복습 노트(SRS 1·3·7·14일) · 🎮 5단계 생존 퀴즈 · 매일 3분 퀘스트",
      "c5F9": "🚨 911·999·112 원터치 긴급전화 바 + 📱 9:16 여행 비상 배경화면(1080×1920)",
      "c5F10": "🔍 14개 탭 전체를 즉시 찾는 글로벌 검색 — 16,000개",
      "c5F11": "💼 비즈니스 영어 200 — 이메일·회의·일정·협상·직함(5개 분류 × 40), UI 10개 언어 사용 팁",
      "c5F12": "😂 유머·숨은 뜻 300 — 겉말·표면 뜻·진짜 뜻·눈치 팁",
      "c5F13": "🔄 직역 vs 자연 200 — 어색한 직역 → 원어민이 실제로 하는 말",
      "c5F14": "🔗 연결어 315 — 연결사·부사·헤지·필러·연결 구(5개 분류 × 63), UI 10개 언어 쉬운 뜻",
      "c5F15": "🎙️ Pro 마이크 음성 검색 + 🎧 핸즈프리 연속 듣기",
      "c5F16": "🎟️ Klook 여행 예약 링크 + UI 10개 언어 — 한국어 · 日本語 · 中文 · ES · VI · TH · FR · DE · ID · PT",
      "c5F17": "🎬 미드 실전 표현 600 — 시트콤 · 직장 · 연애 · 갈등 · 수사 · 리액션 6개 장르 × 100문장, 100% 오리지널 구어체 (연음·발음 팁, 뜻, 상황 팁을 10개 UI 언어로)",
      "c5Stat1": "발음 150",
      "c5Stat2": "단어 7,500",
      "c5Stat3": "패턴 3,735",
      "c5Stat4": "생존 2,000",
      "c5Stat5": "US/UK 400",
      "c5Stat6": "교과서 vs 현실 300",
      "c5Stat7": "Vibe 100",
      "c5Stat8": "💘 Love 200",
      "c5Stat9": "비즈니스 200",
      "c5Stat10": "유머 300",
      "c5Stat11": "자연 200",
      "c5Stat12": "🔗 연결어 315",
      "c5Stat13": "UI 언어 10",
      "c5Stat14": "14개 탭",
      "c5Stat15": "검색 16,000",
      "c5Stat16": "Pro 🎙️ 음성 검색",
      "c5Stat17": "🎧 핸즈프리",
      "c5Stat18": "🔁 SRS · 5단계 퀴즈",
      "c5Stat19": "긴급전화 & 9:16 배경",
      "c5Stat20": "🎟️ Klook",
      "c5Stat21": "🎬 미드 600",
      "c5Note": "어떤 휴대폰 브라우저에서도 동작 — Android·iPhone·PC. UI 언어 10개: 한국어 · 日本語 · 中文 · ES · VI · TH · FR · DE · ID · PT.",
      "c1Stat17": "💘 Love 200",
      "c1Stat18": "🎧 핸즈프리",
      "c1Stat19": "🔗 연결어 100",
      "c1Stat20": "19개 탭",
      "c1F15": "💘 Love & Rizz 200 (PG 등급) + 🎧 핸즈프리 연속 듣기 — 한국어 1.0x → 뜻 → 0.8x 느리게 자동 재생",
      "c1F16": "🔗 연결어 100 — 연결어·부사·조사·추임새·반말↔존댓말 쌍, 카드마다 쉬운 한 줄 뜻풀이",
      "c3Stat13": "16개 탭",
      "c3Stat14": "검색 16,060",
      "c3Stat15": "비즈니스 200",
      "c3Stat16": "유머 300",
      "c3Stat17": "직역 200",
      "c3F11": "💼 비즈니스 200 — 이메일·회의·경어·스몰토크·정중한 거절·협상",
      "c3F12": "😂 유머·혼네/다테마에 300 — 눈치 읽기·빈정·완곡 표현",
      "c3F13": "🔄 자연스러운 표현 200 — 어색한 직역 일본어 → 원어민이 실제로 쓰는 말",
      "c3Stat18": "🎧 핸즈프리",
      "c3Stat19": "🎟️ Klook",
      "c3Stat20": "🔗 연결어 200",
      "c3F14": "🎧 핸즈프리 연속 듣기 — 탭을 옮겨도 계속 재생되는 하단 고정 미니 플레이어",
      "c3F15": "🎟️ Klook 여행 예약 링크 — 명소 카드에서 일본 관광지·투어·티켓 바로 예약",
      "c3F16": "🔗 연결어 200 — 연결어·부사·조사·추임새·반말↔존댓말 쌍 (5개 분류 × 40), 카드마다 쉬운 한 줄 뜻풀이",
      "c4Stat12": "16개 탭",
      "c4Stat13": "검색 16,060",
      "c4Stat14": "비즈니스 200",
      "c4Stat15": "유머 300",
      "c4Stat16": "직역 200",
      "c4Stat17": "🎧 핸즈프리",
      "c4Stat18": "Pro 🎙️ 음성 검색",
      "c4Stat19": "🎟️ Klook",
      "c4Stat20": "🔗 연결어 300",
      "c4F11": "💼 비즈니스 200 — 이메일·회의·정중한 거절·협상",
      "c4F12": "😂 유머 300 — 숨은 뜻·빈정·완곡 표현",
      "c4F13": "🔄 직역 200 — 어색한 교과서 중국어 → 원어민이 실제로 쓰는 말",
      "c4F14": "🎧 핸즈프리 연속 듣기 + 🎙️ Pro 음성 검색",
      "c4F15": "🎟️ Klook 여행 예약 링크 + 🌏 전체 검색 16,060개",
      "c4F16": "🔗 연결어 300 — 연결어·부사·조사·추임새·반말↔존댓말 쌍 (5개 분류 × 60), 카드마다 쉬운 한 줄 뜻풀이",
      "foldAppsSum": "12 / 12 LIVE · 검색 201,830개 · 원어민 AI MP3 219,346개",
      "gEsTag": "스페인어 · 10개국어 UI",
      "gEsDesc": "MalPop Spanish — 통합 검색 16,050개: 필수 단어 7,000, 예문 딸린 핵심 패턴 4,300, 여행 생존 회화 3,000, 지역 비교 400, 교과서 vs 현실 300. 10개국어 UI · 원어민 AI MP3.",
      "gEsS1": "검색 16,050",
      "gEsS2": "발음 50",
      "gEsS3": "단어 7,000",
      "gEsS4": "패턴 4,300",
      "gEsS5": "생존 3,000",
      "gEsS6": "지역 비교 400",
      "gEsS7": "교과서 vs 현실 300",
      "gEsS8": "Vibe 100",
      "gEsS9": "💘 Love & Rizz 200",
      "gEsS10": "🔗 연결어 200",
      "gEsS11": "비즈니스 200",
      "gEsS12": "유머 300",
      "gEsS13": "13개 탭",
      "gEsS14": "10개국어 UI",
      "gFrTag": "프랑스어 · 10개국어 UI",
      "gFrDesc": "MalPop French — 통합 검색 16,200개: 필수 단어 6,600, 예문 딸린 핵심 패턴 4,400, 여행 생존 회화 4,000, 지역 비교 400, 교과서 vs 현실 155. 10개국어 UI · 원어민 AI MP3.",
      "gFrS1": "검색 16,200",
      "gFrS2": "발음 45",
      "gFrS3": "단어 6,600",
      "gFrS4": "패턴 4,400",
      "gFrS5": "생존 4,000",
      "gFrS6": "지역 비교 400",
      "gFrS7": "교과서 vs 현실 155",
      "gFrS8": "Vibe 100",
      "gFrS9": "💘 Love & Rizz 100",
      "gFrS10": "🔗 연결어 200",
      "gFrS11": "비즈니스 200",
      "gFrS12": "11개 탭",
      "gFrS13": "10개국어 UI",
      "gDeTag": "독일어 · 10개국어 UI",
      "gDeDesc": "MalPop German — 통합 검색 16,320개: 필수 단어 7,000, 예문 딸린 핵심 패턴 5,000, 여행 생존 회화 3,000, 지역 비교 400, 교과서 vs 현실 275. 10개국어 UI · 원어민 AI MP3.",
      "gDeS1": "검색 16,320",
      "gDeS2": "발음 45",
      "gDeS3": "단어 7,000",
      "gDeS4": "패턴 5,000",
      "gDeS5": "생존 3,000",
      "gDeS6": "지역 비교 400",
      "gDeS7": "교과서 vs 현실 275",
      "gDeS8": "Vibe 100",
      "gDeS9": "💘 Love & Rizz 100",
      "gDeS10": "🔗 연결어 200",
      "gDeS11": "비즈니스 200",
      "gDeS12": "11개 탭",
      "gDeS13": "10개국어 UI",
      "gItTag": "이탈리아어 · 10개국어 UI",
      "gItDesc": "MalPop Italian — 통합 검색 16,060개: 필수 단어 6,600, 예문 딸린 핵심 패턴 5,200, 여행 생존 회화 2,500, 지역 비교 400, 교과서 vs 현실 300. 10개국어 UI · 원어민 AI MP3.",
      "gItS1": "검색 16,060",
      "gItS2": "발음 45",
      "gItS3": "단어 6,600",
      "gItS4": "패턴 5,200",
      "gItS5": "생존 2,500",
      "gItS6": "지역 비교 400",
      "gItS7": "교과서 vs 현실 300",
      "gItS8": "Vibe 100",
      "gItS9": "💘 Love & Rizz 200",
      "gItS10": "🔗 연결어 315",
      "gItS11": "비즈니스 200",
      "gItS12": "유머 100",
      "gItS13": "🔄 직역→자연 100",
      "gItS14": "13개 탭",
      "gItS15": "10개국어 UI",
      "gTlTag": "타갈로그어 · 10개국어 UI",
      "gTlDesc": "MalPop Tagalog — 통합 검색 16,320개: 필수 단어 7,000, 예문 딸린 핵심 패턴 5,000, 여행 생존 회화 3,000, 지역 비교 400, 교과서 vs 현실 275. 10개국어 UI · 원어민 AI MP3.",
      "gTlS1": "검색 16,320",
      "gTlS2": "발음 45",
      "gTlS3": "단어 7,000",
      "gTlS4": "패턴 5,000",
      "gTlS5": "생존 3,000",
      "gTlS6": "지역 비교 400",
      "gTlS7": "교과서 vs 현실 275",
      "gTlS8": "Vibe 100",
      "gTlS9": "💘 Love & Rizz 100",
      "gTlS10": "🔗 연결어 200",
      "gTlS11": "비즈니스 200",
      "gTlS12": "11개 탭",
      "gTlS13": "10개국어 UI",
      "gViTag": "베트남어 · 10개국어 UI",
      "gViDesc": "MalPop Vietnamese — 통합 검색 16,200개: 필수 단어 7,000, 예문 딸린 핵심 패턴 4,000, 여행 생존 회화 4,000, 지역 비교 400, 교과서 vs 현실 155. 10개국어 UI · 원어민 AI MP3.",
      "gViS1": "검색 16,200",
      "gViS2": "발음 45",
      "gViS3": "단어 7,000",
      "gViS4": "패턴 4,000",
      "gViS5": "생존 4,000",
      "gViS6": "지역 비교 400",
      "gViS7": "교과서 vs 현실 155",
      "gViS8": "Vibe 100",
      "gViS9": "💘 Love & Rizz 100",
      "gViS10": "🔗 연결어 200",
      "gViS11": "비즈니스 200",
      "gViS12": "11개 탭",
      "gViS13": "10개국어 UI",
      "gPtTag": "포르투갈어 · 10개국어 UI",
      "gPtDesc": "MalPop Portuguese — 통합 검색 16,200개: 필수 단어 7,000, 예문 딸린 핵심 패턴 4,300, 여행 생존 회화 3,485, 지역 비교 400, 교과서 vs 현실 270. 10개국어 UI · 원어민 AI MP3.",
      "gPtS1": "검색 16,200",
      "gPtS2": "발음 45",
      "gPtS3": "단어 7,000",
      "gPtS4": "패턴 4,300",
      "gPtS5": "생존 3,485",
      "gPtS6": "지역 비교 400",
      "gPtS7": "교과서 vs 현실 270",
      "gPtS8": "Vibe 100",
      "gPtS9": "💘 Love & Rizz 200",
      "gPtS10": "🔗 연결어 200",
      "gPtS11": "비즈니스 200",
      "gPtS12": "11개 탭",
      "gPtS13": "10개국어 UI"
    },
    "th": {
      "docTitle": "MalPop — ภาษาเกาหลี ญี่ปุ่น จีน และอังกฤษจริงใน 10 ภาษา และ 말팝: 10 ภาษา วันละ 1 นาที",
      "docDesc": "MalPop — 12 เว็บในที่เดียว 12 / 12 LIVE · 201,830 รายการ · MP3 AI เสียงเจ้าของภาษา 219,346 · 10 ภาษา UI: เกาหลีสำหรับชาวต่างชาติ สนทนา 10 ภาษาสำหรับคนเกาหลี ญี่ปุ่น จีน อังกฤษ สเปน ฝรั่งเศส เยอรมัน อิตาลี ฟิลิปปินส์ เวียดนาม โปรตุเกส ไม่ต้องติดตั้ง ไม่ต้องสมัคร",
      "tile1": "ภาษาเกาหลี (ต่างชาติ)",
      "tile2": "10 ภาษา (คนเกาหลี)",
      "tile3": "ญี่ปุ่น",
      "tile4": "จีน",
      "tile5": "อังกฤษ",
      "tile6": "สเปน",
      "tile7": "ฝรั่งเศส",
      "tile8": "เยอรมัน",
      "tile9": "อิตาลี",
      "tile10": "ฟิลิปปินส์",
      "tile11": "เวียดนาม",
      "tile12": "โปรตุเกส",
      "heroH1": "ไม่ใช่สมุดคำศัพท์ —<br><span class=\"hl\">แต่คือภาษาสำหรับฉากถัดไปของคุณ</span>",
      "heroTrust": "201,830 รายการ · MP3 AI เสียงเจ้าของภาษา 219,346 · 10 ภาษา UI · by ONVIA",
      "heroUi": "<span class='hero-ui-k'>10 ภาษา UI</span> — เรียนด้วยภาษาของคุณ พร้อมเสียงอ่านแบบภาษาของคุณ",
      "gUi": "10 ภาษา UI · ด้วยภาษาของคุณ",
      "heroLive": "MalPop Edition",
      "gLive": "LIVE",
      "gEs": "สเปน vs เม็กซิโก / ลาตินอเมริกา 400",
      "gFr": "ปารีส vs ควิเบก · เบลเยียม · ฝรั่งเศสใต้ 400",
      "gDe": "เยอรมนี vs ออสเตรีย vs สวิตเซอร์แลนด์ 400",
      "gIt": "โรม · มิลาน · เนเปิลส์ · ซิซิลี 400",
      "gTl": "ตากาล็อก vs Taglish · บีซายา 400",
      "gVi": "ฮานอย vs ไซ่ง่อน vs ดานัง 400",
      "gPt": "บราซิล vs โปรตุเกส 400",
      "teaserKicker": "ลองเลยตอนนี้ · ไม่ต้องติดตั้ง",
      "teaserTitle": "โซล vs ปูซาน vs ชอลลา vs ชุงชอง vs เชจู",
      "teaserSub": "ประโยคเดียวกัน ห้ารสชาติ เลือกประโยค แตะภูมิภาค แล้วกดเล่น — เสียงภาษาเกาหลีจริง ๆ ดังในทุกเบราว์เซอร์ แม้อยู่ในแอป",
      "teaserPick1": "1 · เลือกประโยค",
      "teaserPick2": "2 · เลือกภูมิภาค",
      "ttsNote": "คลิปเสียงภาษาเกาหลีจริง — เล่นได้ในทุกเบราว์เซอร์ แม้ในเบราว์เซอร์ในแอป",
      "play1x": "ฟัง 1.0x",
      "playSlow": "ช้า 0.75x",
      "playing": "กำลังเล่น…",
      "tapAgain": "แตะอีกครั้งเพื่อเล่นเสียง",
      "ttsUnsupported": "เบราว์เซอร์นี้เล่นเสียงไม่ได้ — ลองอ่านคำอ่านออกเสียงดูสิ",
      "sPlay1x": "1.0x",
      "sPlaySlow": "0.75x",
      "slangKicker": "สแลงไวรัลจาก K-DRAMA · แตะเพื่อฟัง",
      "slangTitle": "รีแอ็กชันและสแลงไวรัลจาก K-Drama (500)",
      "slangSub": "500 รีแอ็กชันและประโยคยอดฮิตที่โผล่ในทุก K-Drama และ Reel แตะการ์ดเพื่อฟังภาษาเกาหลีจริง — 1.0x หรือ 0.75x ช้า",
      "cinemaKicker": "อารมณ์ K-CINEMA · บทพูดออริจินัล",
      "cinemaTitle": "อารมณ์ K-Cinema — 600 บทออริจินัล",
      "cinemaSub": "600 บทออริจินัลที่เต็มไปด้วยพลังแบบ K-Drama (ไม่ใช่บทจากภาพยนตร์จริง) แตะแล้วพูดด้วยเสียงพระเอกนางเอกของคุณ",
      "randomTitle": "วันนี้ดวงดีไหม? สุ่มประโยคเกาหลีกัน",
      "randomSub": "แตะครั้งเดียวสุ่มจากทั้งหมด 1,220 บรรทัด — สแลง 500 · K-Cinema 600 · K-Pop 100 · สำเนียงท้องถิ่น 20 (620 บรรทัดมีคลิปเสียง ส่วนบรรทัดใหม่ใช้เสียงเบราว์เซอร์) — แล้วเล่นให้ฟัง",
      "randomBtn": "เซอร์ไพรส์ฉัน",
      "slFilterAll": "ทั้งหมด (500)",
      "slFilterOmg": "OMG",
      "slFilterFood": "อาหาร · ของอร่อย",
      "slFilterMood": "อารมณ์",
      "slFilterTrend": "เทรนด์",
      "cnFilterAll": "ทั้งหมด (600)",
      "cnFilterRomance": "โรแมนซ์",
      "cnFilterDrama": "ดราม่า",
      "cnFilterComfort": "ปลอบใจ",
      "showAllSlang": "ดูทั้งหมด 500 ↓",
      "showAllCinema": "ดูทั้งหมด 600 ↓",
      "showLess": "ย่อ ↑",
      "spotKicker": "🎲 สุ่มวันนี้",
      "spotKindSlang": "สแลงไวรัล",
      "spotKindCinema": "อารมณ์ K-Cinema",
      "spotKindDialect": "คลิปสำเนียงถิ่น",
      "spotAgain": "ลองอีกอัน",
      "spotPlay1x": "ฟัง 1.0x",
      "spotPlaySlow": "ช้า 0.75x",
      "appsKicker": "12 / 12 LIVE · 201,830",
      "appsTitle": "12 เว็บทั่วโลก",
      "appsSub": "ทั้ง 12 เว็บเปิดแล้ววันนี้ — 201,830 รายการ · MP3 AI เสียงเจ้าของภาษา 219,346 · 10 ภาษา UI ไม่ต้องติดตั้ง ไม่ต้องสมัคร",
      "c1Tag": "สำหรับผู้เรียนทั่วโลก",
      "c1Live": "สด · เปิดเว็บเดโม",
      "c1Desc": "ภาษาเกาหลีจริงที่ได้ยินบนถนน — 19 แท็บ ค้นหารวม 16,090 รายการ: สำเนียงท้องถิ่น 1,000 จากโซลถึงเชจู ประโยคเอาตัวรอด 1,800 แพตเทิร์นหลัก 4,000 พร้อมตัวอย่าง 5,000 K-cinema 630 ประโยค K-Pop 100 ประโยค อัลบั้มมินิ K-Pop 100 เพลง ชุด Nunchi Tone 100 ชุด ธุรกิจ 200 อารมณ์ขัน 300 ภาษาเป็นธรรมชาติ 200 สถานที่ 30 แห่ง และ K-Food 30 — พร้อมเบอร์ฉุกเฉินแตะครั้งเดียวและวอลเปเปอร์หน้าจอล็อก 9:16 ใน 10 ภาษาเรียน",
      "c1F1": "สำเนียงท้องถิ่น 1,000 (5 ภาค × 200) — โซล · ปูซาน · ชอลลา · ชุงชอง · เชจู",
      "c1F2": "ประโยคเอาตัวรอด 1,800 (26 หมวดในชีวิตประจำวัน)",
      "c1F3": "แพตเทิร์นเกาหลีหลัก 4,000 พร้อมตัวอย่าง 5,000",
      "c1F4": "ชุดเปรียบเทียบภูมิภาค 200 (1,000 ประโยค)",
      "btnDemo": "เปิดเว็บเดโม",
      "btnPrivacy": "นโยบายความเป็นส่วนตัว",
      "c1Note": "ใช้ iPhone อยู่เหรอ? เว็บเดโมใช้ได้แล้ววันนี้ แอป iOS กำลังจะมาอีกไม่นาน",
      "c2Tag": "สำหรับคนเกาหลี",
      "c2Desc": "บทสนทนาจริง 1 นาทีสำหรับคนเกาหลี — 14,000 ประโยคสถานการณ์และบทสนทนาใน 10 ภาษาเรียน (EN, 中文, 日本語, ES, VI, TH, FR, DE, ID, PT), 1,000 ประโยคจีบทั่วโลก, 3,000 แพตเทิร์นหลักพร้อมตัวอย่าง 6,000, คำศัพท์จำเป็น 5,000, แพ็กวัฒนธรรมและอารมณ์ขัน 500, แก้คำ Konglish และแปลตรงตัว 200, ชุดเอาตัวรอดต่างประเทศ 10 ประเทศ, แพ็กงานและธุรกิจ 200, Nunchi Tone Slider 100 ชุด, เพลงจังหวะ 30 เพลง, แชตจริง 10 แบบ, ติวเตอร์ AI 13 คน, ภารกิจ 3 นาทีทุกวัน, สมุดทบทวน และค้นหารวม 24,270 รายการ",
      "c2F1": "14,000 ประโยคตามสถานการณ์และการสนทนาใน 10 ภาษา",
      "c2F2": "1,000 ประโยคจีบ·เดททั่วโลก (10 ภาษา × 100)",
      "c2F3": "3,000 แพตเทิร์นหลัก · 6,000 ตัวอย่าง · ลูปทวน 3 ขั้น",
      "c2F4": "คำศัพท์สำคัญ 5,000 คำ (10 ภาษา × 500 · 25 หัวข้อ) + ภาพประกอบ 50 ภาพ",
      "c2Note": "ใช้ได้บนเบราว์เซอร์มือถือทุกเครื่อง — Android, iPhone, PC",
      "statusKicker": "สถานะตอนนี้",
      "statusTitle": "สถานะการเปิดตัว",
      "s1Title": "12 ภาษา · ใช้บนเว็บได้ทันที",
      "s1Text": "เริ่มได้ทันทีในเบราว์เซอร์ โดยไม่ต้องติดตั้งหรือสมัครสมาชิก",
      "oneTitle": "ONE store · MalPop (KR) เปิดขายอย่างเป็นทางการแล้ว",
      "oneText": "MalPop (KR) เปิดตัวอย่างเป็นทางการบน ONE store ผ่านบัญชีนิติบุคคลของ ONVIA Co., Ltd. เปิดลิงก์ด้านล่างเพื่อดาวน์โหลดได้เลย",
      "oneCta": "ดูบน ONE store →",
      "s2Title": "Google Play · 12 แอปอยู่ระหว่างตรวจสอบฉบับจริงใน 178 ประเทศ",
      "s2Text": "ทั้ง 12 แอปอยู่ระหว่างการตรวจสอบฉบับจริงใน 178 ประเทศ ผ่านบัญชีนิติบุคคลของ ONVIA Co., Ltd. เมื่อได้รับอนุมัติ ลิงก์ร้านค้าจะเปิดที่นี่",
      "s3Title": "App Store · กำลังตรวจสอบการลงทะเบียนนิติบุคคล",
      "s3Text": "เราได้ยื่นขอลงทะเบียน Apple Developer แบบนิติบุคคลแล้ว และจะเปิดตัวตามลำดับเมื่อได้รับอนุมัติ ระหว่างนี้คุณสามารถเพิ่ม MalPop ไปที่หน้าจอโฮมจาก Safari แล้วใช้งานได้ทันที",
      "footKorean": "MalPop Korean — เว็บ",
      "footMalpop": "말팝 (MalPop) — เว็บ",
      "footPrivacyMalpop": "ความเป็นส่วนตัว 말팝",
      "footContact": "ติดต่อ · support@malpop.com",
      "c1F5": "สแลง 500 + K-cinema 630 (รวม K-Noir 30) + K-Pop 100 + เคล็ดลับวัฒนธรรม 1,500",
      "c1Langs": "10 ภาษาที่เรียนได้ · EN, 日本語, 中文, ES, ID, VI, TH, PT, FR, DE",
      "c1Stat1": "10 ภาษา",
      "c1Stat2": "ค้นหา 16,090",
      "c1Stat3": "4,000 แพตเทิร์น",
      "c1Stat4": "6,000 คำ",
      "c1Stat5": "200 ธุรกิจ",
      "c1Stat6": "300 อารมณ์ขัน",
      "c2F5": "แพ็กวัฒนธรรม อารมณ์ขัน และความหมายแฝง 500 (10 ประเทศ × 50)",
      "c2Langs": "10 ภาษาที่เรียนได้ · EN, 中文, 日本語, ES, VI, TH, FR, DE, ID, PT",
      "c2Stat1": "10 ภาษา",
      "c2Stat2": "ค้นหา 24,270",
      "c2Stat3": "14,000 ประโยค",
      "c2Stat4": "3,000 แพตเทิร์น",
      "c2Stat5": "5,000 คำ",
      "c2Stat6": "500 อารมณ์ขัน",
      "c1F6": "คำศัพท์จำเป็น 6,000 (35 หัวข้อ) + เพลงคำศัพท์ 10 เพลง",
      "c1F7": "อัลบั้มมินิ K-Pop 100 เพลง (Vol. 1 · Vol. 2 · Vol. 3) + เพลงร้องตาม 4 เพลง · ข้อสอบ 120 ข้อ",
      "c1F8": "Korea Survival Kit (โบนัส Pro) — แอปจำเป็นในเกาหลี 12 แอป + เบอร์ฉุกเฉิน 112 · 119 · 1330 · 1339 · 114",
      "c1Stat7": "200 ธรรมชาติ",
      "c1Stat8": "1,000 สำเนียง",
      "c1Stat9": "1,800 เอาตัวรอด",
      "c1Stat10": "630 K-cinema",
      "c2F6": "30 เพลงจังหวะเพื่อการเรียนรู้ใน 10 ภาษา",
      "c2F7": "10 บทสนทนาจริงโต้ตอบ 1 นาที — คาเฟ่ สนามบิน โรงแรม ประชุม ช้อปปิ้ง ร้านอาหาร แท็กซี่ โรงพยาบาล เดท โทรศัพท์",
      "c2F8": "AI ติวเตอร์ 13 คน — อังกฤษ/จีน/ญี่ปุ่น 6 + สเปน/เวียดนาม/ไทย/ฝรั่งเศส/เยอรมัน/อินโดนีเซีย/โปรตุเกส 7",
      "c2Stat7": "200 แก้คำ",
      "c2Stat8": "200 ธุรกิจ",
      "c2Stat9": "100 น้ำเสียง",
      "c1F9": "Nunchi · Tone Slider — 100 ชุด (반말 ↔ 해요체 ↔ 합쇼체) + Tone Lab Quiz",
      "c1F10": "30 สถานที่ต้องไปในเกาหลี — ภาษาเกาหลีสำหรับแท็กซี่ ลิงก์ Naver Map และ Klook",
      "c1F11": "K-Food 30 เมนู — วิธีสั่ง ระดับความเผ็ด 🌶️ 0–3 ช่วงราคา และลิงก์ Klook",
      "c1Stat11": "100 K-Pop",
      "c1Stat12": "500 สแลง",
      "c1Stat13": "Tone 100",
      "c2F9": "200 คู่แก้คำคองลิชและการแปลตรงตัว (10 ภาษา × 20) — ที่คุณพูด vs ที่เจ้าของภาษาพูด",
      "c2F10": "ชุดเอาตัวรอดเที่ยวต่างประเทศ 10 ประเทศ — แอปจำเป็น 60 · เคล็ดลับท้องถิ่น 40 · ประโยคเอาตัวรอดถึงที่หมาย 30 · เบอร์ฉุกเฉิน",
      "c2F11": "แพ็กงานและธุรกิจ 200 (อีเมล · วิดีโอคอล · สมอลทอล์ก · ปฏิเสธอย่างสุภาพ · เจรจา)",
      "c2F12": "สไลเดอร์โทนเสียงนุนชิ 100 ชุด (10 ภาษา × 10) — เป็นกันเอง ↔ สุภาพ ↔ ทางการ",
      "c2F13": "ควิซ 1 นาที 70 ข้อ (วันละ 5 ข้อ)",
      "c2Stat10": "30 เพลง",
      "c2Stat11": "1,000 จีบ",
      "c2Stat12": "10 แชตจริง",
      "c2Stat13": "13 ติวเตอร์ AI",
      "c1F12": "💼 ธุรกิจ 200 + 😂 อารมณ์ขัน 300 + 🔄 ธรรมชาติ 200 (แปลตรงตัว → เกาหลีธรรมชาติ)",
      "c1Stat14": "30 สถานที่",
      "c1Stat15": "K-FOOD 30",
      "c2F14": "🔥 ภารกิจ 3 นาทีทุกวัน & ปฏิทินเปลวไฟ · 🔁 สมุดทบทวน (SRS) · 🌡️ แบบทดสอบน้ำเสียง Nunchi",
      "c2Stat14": "10 ชุดเดินทาง",
      "c2Stat15": "🔗 คำเชื่อม 100",
      "c2Stat16": "🎬 ซีรีส์ 600",
      "c3Tag": "เรียนภาษาญี่ปุ่น · v2.5",
      "c3Langs": "10 ภาษา UI · EN, 한국어, 繁體中文, ES, VI, TH, FR, DE, ID, PT",
      "c3Desc": "พูดภาษาญี่ปุ่นจริง ทีละป๊อป — ตารางคานะ 92 ตัว คำศัพท์จำเป็น 7,000 (50 หมวด) แพตเทิร์นหลัก 4,000 พร้อมตัวอย่างสลับได้ ประโยคเอาตัวรอด 3,000 เปรียบเทียบสำเนียง 500 (โอซาก้า · เกียวโต · ฮากาตะ · ฮอกไกโด · นาโงยะ · ฮิโรชิมา · โอกินาวา · โทโฮคุ) การ์ดอนิเมะ vs จริง 300 Vibe Slider 100 พร้อม Vibe Lab Quiz Love & Rizz 200 สถานที่ญี่ปุ่น 30 J-Food 30 ธุรกิจ 200 อารมณ์ขัน 300 ภาษาเป็นธรรมชาติ 200 สมุดทบทวน (SRS) 🎧 แฮนด์ฟรีฟังต่อเนื่อง ค้นหาด้วยเสียง Pro 🎙️ 🎟️ ลิงก์จองเที่ยว Klook เบอร์ฉุกเฉินและวอลเปเปอร์หน้าจอล็อก 9:16 — 16 แท็บ ค้นหารวม 16,060 รายการ ใน 10 ภาษา UI",
      "c3F1": "ตารางคานะ 92 ตัว (ฮิรางานะ 46 + คาตากานะ 46)",
      "c3F2": "คำศัพท์จำเป็น 7,000 (50 หมวด)",
      "c3F3": "แพตเทิร์นหลัก 4,000 พร้อมตัวอย่างที่สลับได้",
      "c3F4": "ประโยคเอาตัวรอด 3,000 — ค้นหา บุ๊กมาร์ก TTS 1.0x / 0.8x",
      "c3F5": "เปรียบเทียบสำเนียง 500 — โตเกียว vs โอซาก้า · เกียวโต · ฮากาตะ · ฮอกไกโด · นาโงยะ · ฮิโรชิมา · โอกินาวา · โทโฮคุ",
      "c3F6": "การ์ดอนิเมะ vs จริง 300 — อนิเมะพูดแบบไหน vs คนจริงพูดแบบไหน",
      "c3F7": "🌡️ Vibe Slider — 100 ชุดสามระดับความสุภาพ + Vibe Lab Quiz + 💘 Love & Rizz 200",
      "c3F8": "🗾 30 สถานที่ต้องไปในญี่ปุ่น + 🍜 J-Food 30",
      "c3Stat1": "92 คานะ",
      "c3Stat2": "7,000 คำ",
      "c3Stat3": "4,000 แพตเทิร์น",
      "c3Stat4": "3,000 เอาตัวรอด",
      "c3Stat5": "500 สำเนียง",
      "c3Stat6": "300 อนิเมะ vs จริง",
      "c3Stat7": "Vibe 100",
      "c3Stat8": "💘 Love 200",
      "c3Stat9": "30 สถานที่ / J-Food 30",
      "c3Note": "ใช้ได้บนเบราว์เซอร์มือถือทุกเครื่อง — Android, iPhone, PC 10 ภาษา UI: EN · 한국어 · 繁體中文 · ES · VI · TH · FR · DE · ID · PT",
      "c4Tag": "เรียนภาษาจีน · v2.3",
      "c4Langs": "10 ภาษา UI · EN, 한국어, 日本語, ES, VI, TH, FR, DE, ID, PT",
      "c4Desc": "พูดภาษาจีนกลางจริง ทีละป๊อป — คู่มือพินอินและ 4 เสียงแบบอินเทอร์แอกทีฟ คำศัพท์จำเป็น 7,000 (30 หมวด) แพตเทิร์นหลัก 4,000 (1,000 ฐาน + 3,000 ต่อยอดสนทนา) พร้อมตัวอย่างสลับได้ ประโยคเอาตัวรอด 3,000 เปรียบเทียบจีนแผ่นดินใหญ่ vs ไต้หวันและภูมิภาค 400 การ์ดตำราเรียน vs จริง 300 Vibe Slider 100 พร้อม Vibe Lab Quiz Love & Rizz 200 สถานที่จีน 30 C-Food 30 ธุรกิจ 200 อารมณ์ขัน 300 ธรรมชาติ 200 สมุดทบทวน (SRS) 🎧 แฮนด์ฟรีฟังต่อเนื่อง ค้นหาด้วยเสียง Pro 🎙️ 🎟️ ลิงก์จองเที่ยว Klook เบอร์ฉุกเฉินจีนแตะครั้งเดียว (110 · 120 · 119 · 122) และวอลเปเปอร์ฉุกเฉิน 9:16 — 16 แท็บ ค้นหารวม 16,060 รายการ ใน 10 ภาษา UI",
      "c4F1": "คู่มือพินอินและ 4 เสียง — เส้นเสียง 5 แบบ + พยางค์จำเป็น 40",
      "c4F2": "คำศัพท์จำเป็น 7,000 (30 หมวด)",
      "c4F3": "แพตเทิร์นหลัก 4,000 (1,000 ฐาน + 3,000 ต่อยอดสนทนา) พร้อมตัวอย่างที่สลับได้",
      "c4F4": "ประโยคเอาตัวรอด 3,000 — ค้นหา บุ๊กมาร์ก TTS 1.0x / 0.8x",
      "c4F5": "เปรียบเทียบจีนแผ่นดินใหญ่ vs ไต้หวันและภูมิภาค 400 — ไต้หวัน · กวางตุ้ง · เซี่ยงไฮ้ · ปักกิ่ง",
      "c4F6": "การ์ดตำราเรียน vs จริง 300 — ตำราเรียนสอนอย่างไร vs คนจริงพูดอย่างไร",
      "c4F7": "🌡️ Vibe Slider — 100 ชุดสามระดับความสุภาพ + Vibe Lab Quiz + 💘 Love & Rizz 200",
      "c4F8": "🏯 30 สถานที่ต้องไปในจีน + 🥟 C-Food 30",
      "c4Stat1": "พินอิน & 4 เสียง",
      "c4Stat2": "7,000 คำ",
      "c4Stat3": "4,000 แพตเทิร์น",
      "c4Stat4": "3,000 เอาตัวรอด",
      "c4Stat5": "400 ภูมิภาค",
      "c4Stat6": "300 ตำรา vs จริง",
      "c4Stat7": "Vibe 100",
      "c4Stat8": "💘 Love 200",
      "c4Stat9": "30 สถานที่ / C-Food 30",
      "c4Note": "ใช้ได้บนเบราว์เซอร์มือถือทุกเครื่อง — Android, iPhone, PC 10 ภาษา UI: EN · 한국어 · 日本語 · ES · VI · TH · FR · DE · ID · PT",
      "footJapanese": "MalPop Japanese — เว็บ",
      "footChinese": "MalPop Chinese — เว็บ",
      "footEnglish": "MalPop English — เว็บ",
      "c1F13": "ค้นหารวม — 16,090 รายการใน 19 แท็บ ทันที ด้วยฮันกึล ตัวสะกด หรือภาษาของคุณ",
      "c1F14": "📱 วอลเปเปอร์ฉุกเฉินเดินทาง 9:16 (1080×1920) — เบอร์ฉุกเฉินเกาหลีและวลีสำคัญบนหน้าจอล็อก",
      "c1Stat16": "ฉุกเฉิน & วอลเปเปอร์ 9:16",
      "c2F15": "ค้นหารวม — 24,270 รายการจากสถานการณ์ แพตเทิร์น คำ ซีรีส์ อารมณ์ขัน การแก้คำ ธุรกิจ น้ำเสียง ชุดเดินทาง และเพลง",
      "c2F16": "🔗 คำเชื่อม 100 — คำเชื่อม · คำวิเศษณ์ · คำช่วย · คำเติม · กันเอง↔สุภาพ (10 ภาษา × 10) เชื่อมประโยคให้เป็นธรรมชาติ",
      "c2F17": "🎬 ภาษาอังกฤษจากซีรีส์ 600 — 6 แนว × 100 ประโยคออริจินัล (ซิทคอม · ที่ทำงาน · ความรัก · ความขัดแย้ง · ระทึกขวัญ · ตลก) พร้อมคำอ่านเกาหลีง่าย ๆ ความหมายเกาหลีธรรมชาติ และทริปน้ำเสียง (ตัวอย่าง 30 / Pro 570)",
      "c3F9": "👑 Pro 🎙️ ค้นหาด้วยเสียง · 🔁 สมุดทบทวน (SRS 1·3·7·14·30) · 🎮 แบบทดสอบเอาตัวรอด 5 ระดับ · ภารกิจ 3 นาทีทุกวัน",
      "c3F10": "🚨 แถบเบอร์ฉุกเฉิน + 📱 วอลเปเปอร์ฉุกเฉิน 9:16 (1080×1920) · ค้นหารวม 16,060 รายการ",
      "c3Stat10": "10 ภาษา UI",
      "c3Stat11": "Pro 🎙️ เสียง",
      "c3Stat12": "ฉุกเฉิน & วอลเปเปอร์ 9:16",
      "c4F9": "🚨 เบอร์ฉุกเฉินจีนแตะครั้งเดียว 110 · 120 · 119 · 122 + 📱 วอลเปเปอร์ฉุกเฉิน 9:16 (1080×1920)",
      "c4F10": "🔁 สมุดทบทวน (SRS) · แบบทดสอบเอาตัวรอด 5 ระดับ · ภารกิจ 3 นาทีทุกวัน",
      "c4Stat10": "10 ภาษา UI",
      "c4Stat11": "ฉุกเฉิน & วอลเปเปอร์ 9:16",
      "c5Tag": "เรียนภาษาอังกฤษ · v2.4",
      "c5Langs": "10 ภาษา UI · 한국어, 日本語, 中文, ES, VI, TH, FR, DE, ID, PT",
      "c5Desc": "พูดภาษาอังกฤษจริง ทีละป๊อป — 150 เสียงการออกเสียงและ connected speech, คำศัพท์จำเป็น 7,500 (55 หมวด), Vibe Slider 100 ชุด + Vibe Lab Quiz, Love & Rizz 200, แพตเทิร์นหลัก 3,735 พร้อมตัวอย่างสลับได้, ประโยคเอาตัวรอด 2,000 (16 สถานการณ์), เปรียบเทียบ US vs UK และภูมิภาค 400 (รวมลอนดอน), การ์ดตำราเรียน vs จริง 300, ภาษาอังกฤษธุรกิจ 200, การ์ดอารมณ์ขันและความหมายแฝง 300, เขียนใหม่ Literal vs Natural 200, ภาษาอังกฤษจากซีรีส์ 600 (6 แนว × 100), คำเชื่อม 315 พร้อมความหมายง่าย ๆ, สมุดทบทวน (SRS), ค้นหาด้วยเสียง Pro, ฟังแบบไม่ใช้มือ, เบอร์ฉุกเฉิน 911 · 999 · 112 แตะครั้งเดียวและวอลเปเปอร์ฉุกเฉิน 9:16 — 14 แท็บ พร้อมค้นหารวม 16,000 รายการ ใน 10 ภาษา UI",
      "c5F1": "150 เสียง — สระ · พยัญชนะ · TH · R/L · V/B · F/P · F/V + การเชื่อมเสียง การย่อคำ การเน้นเสียง และอเมริกา vs อังกฤษ",
      "c5F2": "คำศัพท์จำเป็น 7,500 (55 หมวด)",
      "c5F3": "แพตเทิร์นหลัก 3,735 พร้อมตัวอย่างที่สลับได้ (เริ่มต้น · เดินทาง/ชีวิตประจำวัน · สุภาพ/ธุรกิจ)",
      "c5F4": "ประโยคเอาตัวรอด 2,000 (16 สถานการณ์ รวมขนส่งและโทรศัพท์) + เบอร์ฉุกเฉิน 911 · 999 · 112",
      "c5F5": "เปรียบเทียบ US vs UK และภูมิภาค 400 — อังกฤษ · ออสเตรเลีย · สหรัฐฯ ใต้ · NYC · ลอนดอน",
      "c5F6": "การ์ดตำราเรียน vs จริง 300 — ตำราเรียนสอนอย่างไร vs คนจริงพูดอย่างไร",
      "c5F7": "🌡️ Vibe Slider — 100 ชุดสามระดับความสุภาพ + Vibe Lab Quiz + 💘 Love & Rizz 200",
      "c5F8": "🔁 สมุดทบทวน (SRS 1·3·7·14 วัน) · 🎮 แบบทดสอบเอาตัวรอด 5 ระดับ · ภารกิจ 3 นาทีทุกวัน",
      "c5F9": "🚨 แถบเบอร์ฉุกเฉิน 911 · 999 · 112 แตะครั้งเดียว + 📱 วอลเปเปอร์ฉุกเฉิน 9:16 (1080×1920)",
      "c5F10": "🔍 ค้นหารวมทันทีในทั้ง 14 แท็บ — 16,000 รายการ",
      "c5F11": "💼 ภาษาอังกฤษธุรกิจ 200 — อีเมล ประชุม ตารางเวลา เจรจา ตำแหน่ง (5 หมวด × 40) พร้อมคำแนะนำการใช้ใน 10 ภาษา UI",
      "c5F12": "😂 อารมณ์ขันและความหมายแฝง 300 — สิ่งที่พูด ความหมายผิวเผิน ความหมายจริง และทิปอ่านบรรยากาศ",
      "c5F13": "🔄 Literal vs Natural 200 — แปลตรงตัวแข็ง ๆ → เจ้าของภาษาพูดอย่างไรจริง",
      "c5F14": "🔗 คำเชื่อม 315 — คำเชื่อม · กริยาวิเศษณ์ · คำลดน้ำหนัก · คำเติม · วลีเชื่อม (5 หมวด × 63) ความหมายง่ายใน 10 ภาษา UI",
      "c5F15": "🎙️ ค้นหาด้วยเสียง Pro + 🎧 ฟังต่อเนื่องแบบไม่ใช้มือ",
      "c5F16": "🎟️ ลิงก์จองท่องเที่ยว Klook + 10 ภาษา UI — 한국어 · 日本語 · 中文 · ES · VI · TH · FR · DE · ID · PT",
      "c5F17": "🎬 ภาษาอังกฤษจากซีรีส์ 600 — 6 แนว × 100 ประโยคออริจินัล (ซิทคอม · ที่ทำงาน · ความรัก · ความขัดแย้ง · สืบสวน · ปฏิกิริยา) พร้อมทริปการเชื่อมเสียง ความหมาย และโอกาสใช้ใน 10 ภาษา UI",
      "c5Stat1": "150 เสียง",
      "c5Stat2": "7,500 คำ",
      "c5Stat3": "3,735 แพตเทิร์น",
      "c5Stat4": "2,000 เอาตัวรอด",
      "c5Stat5": "400 US/UK",
      "c5Stat6": "300 ตำรา vs จริง",
      "c5Stat7": "Vibe 100",
      "c5Stat8": "💘 Love 200",
      "c5Stat9": "200 ธุรกิจ",
      "c5Stat10": "300 อารมณ์ขัน",
      "c5Stat11": "200 ธรรมชาติ",
      "c5Stat12": "🔗 คำเชื่อม 315",
      "c5Stat13": "10 ภาษา UI",
      "c5Stat14": "14 แท็บ",
      "c5Stat15": "ค้นหา 16,000",
      "c5Stat16": "Pro 🎙️ เสียง",
      "c5Stat17": "🎧 ไม่ใช้มือ",
      "c5Stat18": "🔁 SRS · ควิซ 5 LV",
      "c5Stat19": "ฉุกเฉิน & วอลเปเปอร์ 9:16",
      "c5Stat20": "🎟️ Klook",
      "c5Stat21": "🎬 ซีรีส์ 600",
      "c5Note": "ใช้ได้บนเบราว์เซอร์มือถือทุกเครื่อง — Android, iPhone, PC 10 ภาษา UI: 한국어 · 日本語 · 中文 · ES · VI · TH · FR · DE · ID · PT",
      "c1Stat17": "💘 Love 200",
      "c1Stat18": "🎧 แฮนด์ฟรี",
      "c1Stat19": "🔗 คำเชื่อม 100",
      "c1Stat20": "19 แท็บ",
      "c1F15": "💘 Love & Rizz 200 (ระดับ PG) + 🎧 ฟังต่อเนื่องแบบแฮนด์ฟรี — เกาหลี 1.0x → ความหมาย → 0.8x ช้า เล่นอัตโนมัติ",
      "c1F16": "🔗 คำเชื่อม 100 — คำเชื่อม · คำวิเศษณ์ · คำช่วย · คำเติม · คู่กันเอง↔สุภาพ พร้อมคำอธิบายง่าย ๆ หนึ่งบรรทัดทุกการ์ด",
      "c3Stat13": "16 แท็บ",
      "c3Stat14": "ค้นหา 16,060",
      "c3Stat15": "200 ธุรกิจ",
      "c3Stat16": "300 อารมณ์ขัน",
      "c3Stat17": "200 ธรรมชาติ",
      "c3F11": "💼 ธุรกิจ 200 — อีเมล ประชุม ภาษาสุภาพ พูดเล่น ปฏิเสธอย่างนุ่มนวล และเจรจา",
      "c3F12": "😂 อารมณ์ขัน & ใจจริง/หน้าฉาก 300 — อ่านบรรยากาศ เสียดสี และพูดอ้อม",
      "c3F13": "🔄 ธรรมชาติ 200 — ญี่ปุ่นแปลตรงตัว → วิธีพูดจริงของเจ้าของภาษา",
      "c3Stat18": "🎧 แฮนด์ฟรี",
      "c3Stat19": "🎟️ Klook",
      "c3Stat20": "🔗 คำเชื่อม 200",
      "c3F14": "🎧 ฟังต่อเนื่องแบบแฮนด์ฟรี — มินิเพลเยอร์ติดขอบล่าง เล่นต่อแม้สลับแท็บ",
      "c3F15": "🎟️ ลิงก์จองเที่ยว Klook — จองสถานที่ ทัวร์ และตั๋วของญี่ปุ่นได้จากการ์ดสถานที่",
      "c3F16": "🔗 คำเชื่อม 200 — คำเชื่อม · คำวิเศษณ์ · คำช่วย · คำเติม · คู่กันเอง↔สุภาพ (5 หมวด × 40) พร้อมคำอธิบายง่าย ๆ หนึ่งบรรทัด",
      "c4Stat12": "16 แท็บ",
      "c4Stat13": "ค้นหา 16,060",
      "c4Stat14": "200 ธุรกิจ",
      "c4Stat15": "300 อารมณ์ขัน",
      "c4Stat16": "200 ธรรมชาติ",
      "c4Stat17": "🎧 แฮนด์ฟรี",
      "c4Stat18": "Pro 🎙️ เสียง",
      "c4Stat19": "🎟️ Klook",
      "c4Stat20": "🔗 คำเชื่อม 300",
      "c4F11": "💼 ธุรกิจ 200 — อีเมล ประชุม ปฏิเสธอย่างนุ่มนวล และเจรจา",
      "c4F12": "😂 อารมณ์ขัน 300 — ความหมายแฝง เสียดสี และพูดอ้อม",
      "c4F13": "🔄 ธรรมชาติ 200 — จีนจากตำราที่แข็ง → วิธีพูดจริงของเจ้าของภาษา",
      "c4F14": "🎧 ฟังต่อเนื่องแบบแฮนด์ฟรี + 🎙️ ค้นหาด้วยเสียง Pro",
      "c4F15": "🎟️ ลิงก์จองเที่ยว Klook + 🌏 ค้นหารวม 16,060 รายการ",
      "c4F16": "🔗 คำเชื่อม 300 — คำเชื่อม · คำวิเศษณ์ · คำช่วย · คำเติม · คู่กันเอง↔สุภาพ (5 หมวด × 60) พร้อมคำอธิบายง่าย ๆ หนึ่งบรรทัด",
      "foldAppsSum": "12 / 12 LIVE · 201,830 รายการ · MP3 AI 219,346",
      "gEsTag": "สเปน · 10 ภาษา UI",
      "gEsDesc": "MalPop Spanish — 16,050 รายการในการค้นครั้งเดียว: 7,000 คำจำเป็น, 4,300 แพตเทิร์นหลักพร้อมตัวอย่าง, 3,000 ประโยคเอาตัวรอด, 400 เปรียบเทียบภูมิภาค, 300 ตำรา vs ของจริง 10 ภาษา UI · MP3 AI เสียงเจ้าของภาษา",
      "gEsS1": "ค้นหา 16,050",
      "gEsS2": "50 เสียง",
      "gEsS3": "7,000 คำ",
      "gEsS4": "4,300 แพตเทิร์น",
      "gEsS5": "3,000 เอาตัวรอด",
      "gEsS6": "400 ภูมิภาค",
      "gEsS7": "300 ตำรา vs จริง",
      "gEsS8": "100 Vibe",
      "gEsS9": "💘 Love & Rizz 200",
      "gEsS10": "🔗 คำเชื่อม 200",
      "gEsS11": "200 ธุรกิจ",
      "gEsS12": "300 อารมณ์ขัน",
      "gEsS13": "13 แท็บ",
      "gEsS14": "10 ภาษา UI",
      "gFrTag": "ฝรั่งเศส · 10 ภาษา UI",
      "gFrDesc": "MalPop French — 16,200 รายการในการค้นครั้งเดียว: 6,600 คำจำเป็น, 4,400 แพตเทิร์นหลักพร้อมตัวอย่าง, 4,000 ประโยคเอาตัวรอด, 400 เปรียบเทียบภูมิภาค, 155 ตำรา vs ของจริง 10 ภาษา UI · MP3 AI เสียงเจ้าของภาษา",
      "gFrS1": "ค้นหา 16,200",
      "gFrS2": "45 เสียง",
      "gFrS3": "6,600 คำ",
      "gFrS4": "4,400 แพตเทิร์น",
      "gFrS5": "4,000 เอาตัวรอด",
      "gFrS6": "400 ภูมิภาค",
      "gFrS7": "155 ตำรา vs จริง",
      "gFrS8": "100 Vibe",
      "gFrS9": "💘 Love & Rizz 100",
      "gFrS10": "🔗 คำเชื่อม 200",
      "gFrS11": "200 ธุรกิจ",
      "gFrS12": "11 แท็บ",
      "gFrS13": "10 ภาษา UI",
      "gDeTag": "เยอรมัน · 10 ภาษา UI",
      "gDeDesc": "MalPop German — 16,320 รายการในการค้นครั้งเดียว: 7,000 คำจำเป็น, 5,000 แพตเทิร์นหลักพร้อมตัวอย่าง, 3,000 ประโยคเอาตัวรอด, 400 เปรียบเทียบภูมิภาค, 275 ตำรา vs ของจริง 10 ภาษา UI · MP3 AI เสียงเจ้าของภาษา",
      "gDeS1": "ค้นหา 16,320",
      "gDeS2": "45 เสียง",
      "gDeS3": "7,000 คำ",
      "gDeS4": "5,000 แพตเทิร์น",
      "gDeS5": "3,000 เอาตัวรอด",
      "gDeS6": "400 ภูมิภาค",
      "gDeS7": "275 ตำรา vs จริง",
      "gDeS8": "100 Vibe",
      "gDeS9": "💘 Love & Rizz 100",
      "gDeS10": "🔗 คำเชื่อม 200",
      "gDeS11": "200 ธุรกิจ",
      "gDeS12": "11 แท็บ",
      "gDeS13": "10 ภาษา UI",
      "gItTag": "อิตาลี · 10 ภาษา UI",
      "gItDesc": "MalPop Italian — 16,060 รายการในการค้นครั้งเดียว: 6,600 คำจำเป็น, 5,200 แพตเทิร์นหลักพร้อมตัวอย่าง, 2,500 ประโยคเอาตัวรอด, 400 เปรียบเทียบภูมิภาค, 300 ตำรา vs ของจริง 10 ภาษา UI · MP3 AI เสียงเจ้าของภาษา",
      "gItS1": "ค้นหา 16,060",
      "gItS2": "45 เสียง",
      "gItS3": "6,600 คำ",
      "gItS4": "5,200 แพตเทิร์น",
      "gItS5": "2,500 เอาตัวรอด",
      "gItS6": "400 ภูมิภาค",
      "gItS7": "300 ตำรา vs จริง",
      "gItS8": "100 Vibe",
      "gItS9": "💘 Love & Rizz 200",
      "gItS10": "🔗 คำเชื่อม 315",
      "gItS11": "200 ธุรกิจ",
      "gItS12": "100 อารมณ์ขัน",
      "gItS13": "100 🔄 เป็นธรรมชาติ",
      "gItS14": "13 แท็บ",
      "gItS15": "10 ภาษา UI",
      "gTlTag": "ฟิลิปปินส์ · 10 ภาษา UI",
      "gTlDesc": "MalPop Tagalog — 16,320 รายการในการค้นครั้งเดียว: 7,000 คำจำเป็น, 5,000 แพตเทิร์นหลักพร้อมตัวอย่าง, 3,000 ประโยคเอาตัวรอด, 400 เปรียบเทียบภูมิภาค, 275 ตำรา vs ของจริง 10 ภาษา UI · MP3 AI เสียงเจ้าของภาษา",
      "gTlS1": "ค้นหา 16,320",
      "gTlS2": "45 เสียง",
      "gTlS3": "7,000 คำ",
      "gTlS4": "5,000 แพตเทิร์น",
      "gTlS5": "3,000 เอาตัวรอด",
      "gTlS6": "400 ภูมิภาค",
      "gTlS7": "275 ตำรา vs จริง",
      "gTlS8": "100 Vibe",
      "gTlS9": "💘 Love & Rizz 100",
      "gTlS10": "🔗 คำเชื่อม 200",
      "gTlS11": "200 ธุรกิจ",
      "gTlS12": "11 แท็บ",
      "gTlS13": "10 ภาษา UI",
      "gViTag": "เวียดนาม · 10 ภาษา UI",
      "gViDesc": "MalPop Vietnamese — 16,200 รายการในการค้นครั้งเดียว: 7,000 คำจำเป็น, 4,000 แพตเทิร์นหลักพร้อมตัวอย่าง, 4,000 ประโยคเอาตัวรอด, 400 เปรียบเทียบภูมิภาค, 155 ตำรา vs ของจริง 10 ภาษา UI · MP3 AI เสียงเจ้าของภาษา",
      "gViS1": "ค้นหา 16,200",
      "gViS2": "45 เสียง",
      "gViS3": "7,000 คำ",
      "gViS4": "4,000 แพตเทิร์น",
      "gViS5": "4,000 เอาตัวรอด",
      "gViS6": "400 ภูมิภาค",
      "gViS7": "155 ตำรา vs จริง",
      "gViS8": "100 Vibe",
      "gViS9": "💘 Love & Rizz 100",
      "gViS10": "🔗 คำเชื่อม 200",
      "gViS11": "200 ธุรกิจ",
      "gViS12": "11 แท็บ",
      "gViS13": "10 ภาษา UI",
      "gPtTag": "โปรตุเกส · 10 ภาษา UI",
      "gPtDesc": "MalPop Portuguese — 16,200 รายการในการค้นครั้งเดียว: 7,000 คำจำเป็น, 4,300 แพตเทิร์นหลักพร้อมตัวอย่าง, 3,485 ประโยคเอาตัวรอด, 400 เปรียบเทียบภูมิภาค, 270 ตำรา vs ของจริง 10 ภาษา UI · MP3 AI เสียงเจ้าของภาษา",
      "gPtS1": "ค้นหา 16,200",
      "gPtS2": "45 เสียง",
      "gPtS3": "7,000 คำ",
      "gPtS4": "4,300 แพตเทิร์น",
      "gPtS5": "3,485 เอาตัวรอด",
      "gPtS6": "400 ภูมิภาค",
      "gPtS7": "270 ตำรา vs จริง",
      "gPtS8": "100 Vibe",
      "gPtS9": "💘 Love & Rizz 200",
      "gPtS10": "🔗 คำเชื่อม 200",
      "gPtS11": "200 ธุรกิจ",
      "gPtS12": "11 แท็บ",
      "gPtS13": "10 ภาษา UI"
    },
    "pt": {
      "docTitle": "MalPop — coreano, japonês, chinês e inglês de verdade em 10 idiomas e 말팝: 10 idiomas em 1 minuto por dia",
      "docDesc": "MalPop — 12 sites no ar, um só hub — 12 / 12 LIVE, 201.830 itens e 219.346 MP3 de IA nativa em 10 idiomas de interface: coreano, conversa em 10 idiomas para coreanos, japonês, chinês, inglês, espanhol, francês, alemão, italiano, tagalo, vietnamita e português. Sem instalar, sem cadastro.",
      "tile1": "Coreano para estrangeiros",
      "tile2": "10 idiomas para coreanos",
      "tile3": "Japonês",
      "tile4": "Chinês",
      "tile5": "Inglês",
      "tile6": "Espanhol",
      "tile7": "Francês",
      "tile8": "Alemão",
      "tile9": "Italiano",
      "tile10": "Tagalo",
      "tile11": "Vietnamita",
      "tile12": "Português",
      "heroH1": "Não é um livro de vocabulário —<br><span class=\"hl\">é o idioma para a sua próxima cena.</span>",
      "heroTrust": "201.830 itens · MP3 de IA nativa 219.346 · 10 idiomas de interface · by ONVIA",
      "heroUi": "<span class='hero-ui-k'>10 idiomas de interface</span> — aprenda no seu, com a sua pronúncia",
      "gUi": "10 idiomas de interface · no seu",
      "heroLive": "MalPop Edition",
      "gLive": "LIVE",
      "gEs": "Espanha vs México / América Latina 400",
      "gFr": "Paris vs Quebec · Bélgica · Sul 400",
      "gDe": "Alemanha vs Áustria vs Suíça 400",
      "gIt": "Roma · Milão · Nápoles · Sicília 400",
      "gTl": "Tagalo vs Taglish · Bisaya 400",
      "gVi": "Hanói vs Saigon vs Da Nang 400",
      "gPt": "Brasil vs Portugal 400",
      "teaserKicker": "EXPERIMENTE AGORA · SEM INSTALAR",
      "teaserTitle": "Seul vs Busan vs Jeolla vs Chungcheong vs Jeju",
      "teaserSub": "A mesma frase, cinco sabores. Escolha uma frase, toque numa região e aperte play — o áudio em coreano de verdade toca em qualquer navegador, até dentro de apps.",
      "teaserPick1": "1 · Escolha uma frase",
      "teaserPick2": "2 · Escolha uma região",
      "ttsNote": "Clipes de áudio em coreano de verdade — tocam em qualquer navegador, até nos navegadores internos de apps.",
      "play1x": "Ouvir 1.0x",
      "playSlow": "0.75x Lento",
      "playing": "Tocando…",
      "tapAgain": "Toque de novo para tocar o áudio",
      "ttsUnsupported": "Este navegador não reproduz áudio — leia a fonética em voz alta",
      "sPlay1x": "1.0x",
      "sPlaySlow": "0.75x",
      "slangKicker": "SLANG VIRAL DE K-DRAMA · TOQUE PARA OUVIR",
      "slangTitle": "Reações virais de K-drama e gírias (500)",
      "slangSub": "As 500 reações e frases do dia a dia que bombam em todo K-drama e Reel. Toque num card e ouça coreano de verdade — a 1.0x ou 0.75x lento.",
      "cinemaKicker": "CLIMA DE K-CINEMA · FALAS ORIGINAIS",
      "cinemaTitle": "Clima de K-cinema — 600 falas originais",
      "cinemaSub": "Seiscentas falas originais com muita energia de K-drama (não são de nenhum filme real). Toque e solte com sua melhor voz de protagonista.",
      "randomTitle": "Se sentindo com sorte? Sorteie uma frase em coreano.",
      "randomSub": "Um toque escolhe entre as 1.220 falas — 500 de gíria, 600 de K-cinema, 100 de K-Pop e 20 clipes de dialeto (620 com clipe de áudio, as mais novas pela voz do navegador) — e toca em voz alta.",
      "randomBtn": "Me surpreenda",
      "slFilterAll": "Tudo (500)",
      "slFilterOmg": "OMG",
      "slFilterFood": "Comida e diversão",
      "slFilterMood": "Humor",
      "slFilterTrend": "Tendência",
      "cnFilterAll": "Tudo (600)",
      "cnFilterRomance": "Romance",
      "cnFilterDrama": "Drama",
      "cnFilterComfort": "Conforto",
      "showAllSlang": "Ver todos os 500 ↓",
      "showAllCinema": "Ver todas as 600 ↓",
      "showLess": "Ver menos ↑",
      "spotKicker": "🎲 Sorteio",
      "spotKindSlang": "Gíria viral",
      "spotKindCinema": "Clima de K-cinema",
      "spotKindDialect": "Clipe de dialeto",
      "spotAgain": "Tentar outra",
      "spotPlay1x": "Ouvir 1.0x",
      "spotPlaySlow": "0.75x Lento",
      "appsKicker": "12 / 12 LIVE · 201.830",
      "appsTitle": "Os 12 sites no mundo",
      "appsSub": "Os 12 sites estão no ar hoje — 201.830 itens · MP3 de IA nativa 219.346 · 10 idiomas de interface. Sem instalar, sem cadastro.",
      "c1Tag": "PARA LEARNERS GLOBAIS",
      "c1Live": "AO VIVO · Web demo aberta",
      "c1Desc": "Coreano real, o que você de fato ouve na rua — 19 abas com busca global de 16.090 itens: 1.000 dialetos regionais de Seul a Jeju, 1.800 frases de sobrevivência, 4.000 padrões com 5.000 exemplos, 630 falas K-cinema, 100 de K-Pop, um miniálbum de K-Pop com 100 músicas, 100 sets de Nunchi Tone, 200 de negócios, 300 de humor, 200 versões naturais, 30 lugares da Coreia e 30 K-Food — além de números de emergência com um toque e papel de parede de bloqueio 9:16, em 10 idiomas.",
      "c1F1": "1.000 dialetos regionais (5 regiões × 200) — Seul · Busan · Jeolla · Chungcheong · Jeju",
      "c1F2": "1.800 frases de sobrevivência (26 categorias do dia a dia)",
      "c1F3": "4.000 padrões de coreano com 5.000 exemplos",
      "c1F4": "200 sets de comparação regional (1.000 frases)",
      "btnDemo": "Abrir web demo",
      "btnPrivacy": "Política de privacidade",
      "c1Note": "No iPhone? A web demo já funciona hoje. O app para iOS chega em breve.",
      "c2Tag": "PARA FALANTES DE COREANO",
      "c2Desc": "Conversa real de 1 minuto para falantes de coreano — 14.000 frases de situação e conversa em 10 idiomas (EN, 中文, 日本語, ES, VI, TH, FR, DE, ID, PT), 1.000 frases de flerte, 3.000 padrões com 6.000 exemplos, 5.000 palavras essenciais, 500 pacotes de cultura e humor, 200 correções de Konglish e tradução literal, kit de sobrevivência para 10 países, 200 pacotes de trabalho e negócios, 100 sets de Nunchi Tone Slider, 30 músicas rítmicas, 10 chats reais, 13 tutores de IA, missão diária de 3 minutos, caderno de revisão e busca integrada de 24.270 itens.",
      "c2F1": "14.000 frases de situação e conversação em 10 idiomas",
      "c2F2": "1.000 frases de paquera e encontros (10 idiomas × 100)",
      "c2F3": "3.000 padrões essenciais com 6.000 exemplos · loop de repetição em 3 passos",
      "c2F4": "5.000 palavras essenciais (10 idiomas × 500 · 25 temas) + 50 ilustrações",
      "c2Note": "Funciona em qualquer navegador de celular — Android, iPhone, PC.",
      "statusKicker": "ONDE AS COISAS ESTÃO",
      "statusTitle": "Status do lançamento",
      "s1Title": "12 idiomas · Já na web",
      "s1Text": "Comece direto no navegador, sem instalar e sem cadastro.",
      "oneTitle": "ONE store · MalPop (KR) já à venda oficialmente",
      "oneText": "O MalPop (KR) foi lançado oficialmente na ONE store pela conta corporativa da ONVIA Co., Ltd. Abra o link abaixo para baixar.",
      "oneCta": "Ver na ONE store →",
      "s2Title": "Google Play · 12 apps em análise de produção em 178 países",
      "s2Text": "Os 12 apps estão em análise de produção em 178 países com a conta corporativa da ONVIA Co., Ltd. Quando forem aprovados, o link da loja será aberto aqui.",
      "s3Title": "App Store · Registro corporativo em análise",
      "s3Text": "Solicitamos o registro corporativo no Apple Developer e lançaremos os apps gradualmente após a aprovação. Por enquanto, adicione o MalPop à tela de início pelo Safari e use agora.",
      "footKorean": "MalPop Korean — Web",
      "footMalpop": "말팝 (MalPop) — Web",
      "footPrivacyMalpop": "Privacidade do 말팝",
      "footContact": "Contato · support@malpop.com",
      "c1F5": "500 gírias + 630 falas K-cinema (incl. K-Noir 30) + 100 de K-Pop + 1.500 dicas culturais",
      "c1Langs": "10 idiomas de estudo · EN, 日本語, 中文, ES, ID, VI, TH, PT, FR, DE",
      "c1Stat1": "10 idiomas",
      "c1Stat2": "Busca 16.090",
      "c1Stat3": "4.000 padrões",
      "c1Stat4": "6.000 palavras",
      "c1Stat5": "200 negócios",
      "c1Stat6": "300 humor",
      "c2F5": "500 pacotes de cultura, humor e sentido oculto (10 países × 50)",
      "c2Langs": "10 idiomas de estudo · EN, 中文, 日本語, ES, VI, TH, FR, DE, ID, PT",
      "c2Stat1": "10 idiomas",
      "c2Stat2": "Busca 24.270",
      "c2Stat3": "14.000 frases",
      "c2Stat4": "3.000 padrões",
      "c2Stat5": "5.000 palavras",
      "c2Stat6": "500 humor",
      "c1F6": "6.000 palavras essenciais (35 temas) + 10 músicas de vocabulário",
      "c1F7": "Miniálbum de K-Pop com 100 músicas (Vol. 1 · Vol. 2 · Vol. 3) + 4 músicas para cantar · 120 perguntas de quiz",
      "c1F8": "Korea Survival Kit (bônus Pro) — 12 apps essenciais da Coreia + emergências 112 · 119 · 1330 · 1339 · 114",
      "c1Stat7": "200 naturais",
      "c1Stat8": "1.000 dialetos",
      "c1Stat9": "1.800 sobrevivência",
      "c1Stat10": "630 K-cinema",
      "c2F6": "30 músicas rítmicas de aprendizagem em 10 idiomas",
      "c2F7": "10 conversas reais interativas de 1 minuto — café, aeroporto, hotel, reunião, compras, restaurante, táxi, hospital, encontro, telefone",
      "c2F8": "13 tutores de IA — 6 de inglês, chinês e japonês + 7 de espanhol, vietnamita, tailandês, francês, alemão, indonésio e português",
      "c2Stat7": "200 correções",
      "c2Stat8": "200 negócios",
      "c2Stat9": "100 tom",
      "c1F9": "Nunchi · Tone Slider — 100 sets (반말 ↔ 해요체 ↔ 합쇼체) + Tone Lab Quiz",
      "c1F10": "30 lugares imperdíveis da Coreia — coreano para táxi, links do Naver Map e Klook",
      "c1F11": "K-Food 30 pratos — como pedir, nível de pimenta 🌶️ 0–3, faixa de preço e links da Klook",
      "c1Stat11": "100 K-Pop",
      "c1Stat12": "500 gírias",
      "c1Stat13": "Tom 100",
      "c2F9": "200 correções de konglish e tradução literal (10 idiomas × 20) — o que você diz vs. o que os nativos dizem",
      "c2F10": "Kit de sobrevivência de viagem ao exterior para 10 países — 60 apps essenciais, 40 dicas locais, 30 frases de chegada e números de emergência",
      "c2F11": "200 pacotes de trabalho e negócios (e-mails, reuniões por vídeo, bate-papo, recusas educadas, negociação)",
      "c2F12": "100 conjuntos do deslizador de tom Nunchi (10 idiomas × 10) — casual ↔ educado ↔ formal",
      "c2F13": "Quiz de 1 minuto com 70 perguntas (5 por dia)",
      "c2Stat10": "30 músicas",
      "c2Stat11": "1.000 flerte",
      "c2Stat12": "10 chats reais",
      "c2Stat13": "13 tutores IA",
      "c1F12": "💼 Negócios 200 + 😂 Humor 300 + 🔄 Natural 200 (tradução literal → coreano natural)",
      "c1Stat14": "30 lugares",
      "c1Stat15": "30 K-Food",
      "c2F14": "🔥 Missão diária de 3 minutos e calendário de chamas · 🔁 Caderno de revisão (SRS) · 🌡️ Quiz de tom Nunchi",
      "c2Stat14": "10 kits de viagem",
      "c2Stat15": "🔗 Conectivos 100",
      "c2Stat16": "🎬 Séries 600",
      "c3Tag": "APRENDA JAPONÊS · v2.5",
      "c3Langs": "10 idiomas de interface · EN, 한국어, 繁體中文, ES, VI, TH, FR, DE, ID, PT",
      "c3Desc": "Fale japonês de verdade, um pop de cada vez — tabela de 92 kana, 7.000 palavras essenciais (50 categorias), 4.000 padrões com exemplos plug-and-play, 3.000 frases de sobrevivência, 500 comparações de dialeto (Osaka · Kyoto · Hakata · Hokkaido · Nagoya · Hiroshima · Okinawa · Tohoku), 300 cartas Anime vs Real, 100 trios de cortesia Vibe Slider + Vibe Lab Quiz, 200 falas Love & Rizz, Japan Top 30, J-Food 30, 200 de negócios, 300 de humor, 200 versões naturais, caderno de revisão (SRS), 🎧 mãos livres, busca por voz Pro 🎙️, 🎟️ links de viagem Klook, números de emergência e papel de bloqueio 9:16 — 16 abas com busca global de 16.060 itens, em 10 idiomas.",
      "c3F1": "Tabela de 92 kana (46 hiragana + 46 katakana)",
      "c3F2": "7.000 palavras essenciais (50 categorias)",
      "c3F3": "4.000 padrões com exemplos plug-and-play",
      "c3F4": "3.000 frases de sobrevivência — busca, favoritos, TTS 1.0x / 0.8x",
      "c3F5": "500 comparações de dialeto — Tóquio vs Osaka · Kyoto · Hakata · Hokkaido · Nagoya · Hiroshima · Okinawa · Tohoku",
      "c3F6": "300 cartas Anime vs Real — o que o anime diz vs o que as pessoas dizem",
      "c3F7": "🌡️ Vibe Slider — 100 trios de cortesia + Vibe Lab Quiz + 💘 Love & Rizz 200",
      "c3F8": "🗾 Japan Top 30 lugares + 🍜 J-Food 30",
      "c3Stat1": "92 kana",
      "c3Stat2": "7.000 palavras",
      "c3Stat3": "4.000 padrões",
      "c3Stat4": "3.000 sobrevivência",
      "c3Stat5": "500 dialetos",
      "c3Stat6": "300 anime vs real",
      "c3Stat7": "100 vibe",
      "c3Stat8": "💘 Love 200",
      "c3Stat9": "30 lugares / 30 J-Food",
      "c3Note": "Funciona em qualquer navegador de celular — Android, iPhone, PC. 10 idiomas de interface: EN · 한국어 · 繁體中文 · ES · VI · TH · FR · DE · ID · PT.",
      "c4Tag": "APRENDA CHINÊS · v2.3",
      "c4Langs": "10 idiomas de interface · EN, 한국어, 日本語, ES, VI, TH, FR, DE, ID, PT",
      "c4Desc": "Fale mandarim de verdade, um pop de cada vez — guia interativo de pinyin e 4 tons, 7.000 palavras essenciais (30 categorias), 4.000 padrões (1.000 base + 3.000 conversação) com exemplos plug-and-play, 3.000 frases de sobrevivência, 400 comparações China continental vs Taiwan e regiões, 300 cartas Livro vs Real, 100 trios de cortesia Vibe Slider + Vibe Lab Quiz, 200 falas Love & Rizz, China Top 30, C-Food 30, 200 de negócios, 300 de humor, 200 versões naturais, caderno de revisão (SRS), 🎧 mãos livres, voz Pro 🎙️, 🎟️ links de viagem Klook, números de emergência da China com um toque (110 · 120 · 119 · 122) e papel de emergência 9:16 — 16 abas com busca global de 16.060 itens, em 10 idiomas.",
      "c4F1": "Guia de pinyin e 4 tons — 5 curvas de tom + 40 sílabas essenciais",
      "c4F2": "7.000 palavras essenciais (30 categorias)",
      "c4F3": "4.000 padrões (1.000 base + 3.000 conversação) com exemplos plug-and-play",
      "c4F4": "3.000 frases de sobrevivência — busca, favoritos, TTS 1.0x / 0.8x",
      "c4F5": "400 comparações China continental vs Taiwan e regiões — Taiwan · cantonês · Xangai · Pequim",
      "c4F6": "300 cartas Livro vs Real — o que o livro ensina vs o que as pessoas dizem",
      "c4F7": "🌡️ Vibe Slider — 100 trios de cortesia + Vibe Lab Quiz + 💘 Love & Rizz 200",
      "c4F8": "🏯 China Top 30 lugares + 🥟 C-Food 30",
      "c4Stat1": "Pinyin & 4 tons",
      "c4Stat2": "7.000 palavras",
      "c4Stat3": "4.000 padrões",
      "c4Stat4": "3.000 sobrevivência",
      "c4Stat5": "400 regionais",
      "c4Stat6": "300 livro vs real",
      "c4Stat7": "100 vibe",
      "c4Stat8": "💘 Love 200",
      "c4Stat9": "30 lugares / 30 C-Food",
      "c4Note": "Funciona em qualquer navegador de celular — Android, iPhone, PC. 10 idiomas de interface: EN · 한국어 · 日本語 · ES · VI · TH · FR · DE · ID · PT.",
      "footJapanese": "MalPop Japanese — Web",
      "footChinese": "MalPop Chinese — Web",
      "footEnglish": "MalPop English — Web",
      "c1F13": "Busca global — 16.090 itens nas 19 abas, instantânea, em hangul, romanização ou seu idioma",
      "c1F14": "📱 Papel de parede de emergência 9:16 (1080×1920) — números de emergência da Coreia e frases-chave na tela de bloqueio",
      "c1Stat16": "Emergência & papel 9:16",
      "c2F15": "Busca integrada — 24.270 itens entre situações, padrões, palavras, séries, humor, correções, negócios, tom, kits de viagem e músicas",
      "c2F16": "🔗 Conectivos 100 — conectores · advérbios · partículas · muletas · informal↔formal (10 idiomas × 10) para ligar frases com naturalidade",
      "c2F17": "🎬 Inglês de séries 600 — 6 gêneros × 100 falas originais (sitcom · escritório · romance · conflito · suspense · comédia) com pronúncia fácil em coreano, sentido natural em coreano e dicas de nuance (30 de amostra / 570 Pro)",
      "c3F9": "👑 Pro 🎙️ busca por voz · 🔁 Caderno de revisão (SRS 1·3·7·14·30) · 🎮 Quiz de sobrevivência 5 níveis · missão diária de 3 minutos",
      "c3F10": "🚨 Barra de emergências + 📱 Papel de parede de emergência 9:16 (1080×1920) · busca global de 16.060 itens",
      "c3Stat10": "10 idiomas UI",
      "c3Stat11": "Pro 🎙️ voz",
      "c3Stat12": "Emergência & papel 9:16",
      "c4F9": "🚨 Números de emergência da China com um toque 110 · 120 · 119 · 122 + 📱 papel de emergência 9:16 (1080×1920)",
      "c4F10": "🔁 Caderno de revisão (SRS) · Quiz de sobrevivência 5 níveis · missão diária de 3 minutos",
      "c4Stat10": "10 idiomas UI",
      "c4Stat11": "Emergência & papel 9:16",
      "c5Tag": "APRENDA INGLÊS · v2.4",
      "c5Langs": "10 idiomas de interface · 한국어, 日本語, 中文, ES, VI, TH, FR, DE, ID, PT",
      "c5Desc": "Fale inglês de verdade, um pop de cada vez — 150 sons de pronúncia e fala conectada, 7.500 palavras essenciais (55 categorias), 100 trios de cortesia Vibe Slider + Vibe Lab Quiz, 200 falas Love & Rizz, 3.735 padrões com exemplos plug-and-play, 2.000 frases de sobrevivência (16 situações), 400 comparações US vs UK e regionais (incl. Londres), 300 cartas Livro vs Real, 200 falas de inglês para negócios, 300 cartas de Humor e sentido oculto, 200 reescritas Literal vs Natural, 600 falas de inglês de séries (6 gêneros × 100), 315 palavras de ligação com significados fáceis, caderno de revisão (SRS), busca por voz Pro, audição mãos livres, números de emergência 911 · 999 · 112 com um toque e papel de emergência 9:16 — 14 abas com busca global de 16.000 itens, em 10 idiomas de interface.",
      "c5F1": "150 sons — vogais · consoantes · TH · R/L · V/B · F/P · F/V + ligação, reduções, acento e EUA vs Reino Unido",
      "c5F2": "7.500 palavras essenciais (55 categorias)",
      "c5F3": "3.735 padrões com exemplos plug-and-play (Iniciante · Viagem/Dia a dia · Cortês/Negócios)",
      "c5F4": "2.000 frases de sobrevivência (16 situações, incl. transporte e telefone) + emergências 911 · 999 · 112",
      "c5F5": "400 comparações US vs UK e regionais — Reino Unido · Austrália · Sul dos EUA · NYC · Londres",
      "c5F6": "300 cartas Livro vs Real — o que o livro ensina vs o que as pessoas dizem",
      "c5F7": "🌡️ Vibe Slider — 100 trios de cortesia + Vibe Lab Quiz + 💘 Love & Rizz 200",
      "c5F8": "🔁 Caderno de revisão (SRS 1·3·7·14 dias) · 🎮 Quiz de sobrevivência 5 níveis · missão diária de 3 minutos",
      "c5F9": "🚨 Barra de emergências 911 · 999 · 112 com um toque + 📱 papel de emergência 9:16 (1080×1920)",
      "c5F10": "🔍 Busca global instantânea em todas as 14 abas — 16.000 itens",
      "c5F11": "💼 Inglês para negócios 200 — e-mail, reunião, agenda, negociação e cargos (5 categorias × 40) com dicas localizadas",
      "c5F12": "😂 Humor e sentido oculto 300 — o que dizem, sentido superficial, sentido real e dicas de nunchi",
      "c5F13": "🔄 Literal vs Natural 200 — literal estranho → o que os nativos realmente dizem",
      "c5F14": "🔗 Palavras de ligação 315 — conectivos · advérbios · atenuantes · muletas · frases de ligação (5 categorias × 63), significado fácil em 10 idiomas UI",
      "c5F15": "🎙️ Busca por voz Pro + 🎧 audição contínua mãos livres",
      "c5F16": "🎟️ Links de reserva Klook + 10 idiomas de interface — 한국어 · 日本語 · 中文 · ES · VI · TH · FR · DE · ID · PT",
      "c5F17": "🎬 Inglês de séries 600 — 6 gêneros × 100 falas originais (sitcom · escritório · romance · conflito · investigação · reação) com dica de pronúncia, sentido e situação em 10 idiomas de interface",
      "c5Stat1": "150 sons",
      "c5Stat2": "7.500 palavras",
      "c5Stat3": "3.735 padrões",
      "c5Stat4": "2.000 sobrevivência",
      "c5Stat5": "400 US vs UK",
      "c5Stat6": "300 livro vs real",
      "c5Stat7": "Vibe 100",
      "c5Stat8": "💘 Love 200",
      "c5Stat9": "200 negócios",
      "c5Stat10": "300 humor",
      "c5Stat11": "200 natural",
      "c5Stat12": "🔗 Ligação 315",
      "c5Stat13": "10 idiomas UI",
      "c5Stat14": "14 abas",
      "c5Stat15": "Busca 16.000",
      "c5Stat16": "Pro 🎙️ voz",
      "c5Stat17": "🎧 Mãos livres",
      "c5Stat18": "🔁 SRS · Quiz 5 LV",
      "c5Stat19": "Emergência & papel 9:16",
      "c5Stat20": "🎟️ Klook",
      "c5Stat21": "🎬 Séries 600",
      "c5Note": "Funciona em qualquer navegador de celular — Android, iPhone, PC. 10 idiomas de interface: 한국어 · 日本語 · 中文 · ES · VI · TH · FR · DE · ID · PT.",
      "c1Stat17": "💘 Love 200",
      "c1Stat18": "🎧 Mãos livres",
      "c1Stat19": "🔗 Conectivos 100",
      "c1Stat20": "19 abas",
      "c1F15": "💘 Love & Rizz 200 (classificação livre) + 🎧 Rádio mãos livres — coreano 1.0x → significado → 0.8x lento, reprodução automática",
      "c1F16": "🔗 Conectivos 100 — conectores · advérbios · partículas · muletas · pares informal↔formal, com uma explicação simples em cada cartão",
      "c3Stat13": "16 abas",
      "c3Stat14": "Busca 16.060",
      "c3Stat15": "200 negócios",
      "c3Stat16": "300 humor",
      "c3Stat17": "200 naturais",
      "c3F11": "💼 Negócios 200 — e-mails, reuniões, keigo, conversa fiada, recusas educadas e negociação",
      "c3F12": "😂 Humor e honne/tatemae 300 — ler o ambiente, ironia e meias-palavras",
      "c3F13": "🔄 Naturais 200 — japonês literal desajeitado → o que os nativos realmente dizem",
      "c3Stat18": "🎧 Mãos livres",
      "c3Stat19": "🎟️ Klook",
      "c3Stat20": "🔗 Conectivos 200",
      "c3F14": "🎧 Reprodução contínua em mãos livres — mini player fixo no rodapé que continua tocando ao trocar de aba",
      "c3F15": "🎟️ Links de viagem Klook — reserve atrações, tours e ingressos do Japão direto nos cartões de lugares",
      "c3F16": "🔗 Conectivos 200 — conectores · advérbios · partículas · muletas · pares informal↔formal (5 categorias × 40), com uma linha simples de significado",
      "c4Stat12": "16 abas",
      "c4Stat13": "Busca 16.060",
      "c4Stat14": "200 negócios",
      "c4Stat15": "300 humor",
      "c4Stat16": "200 naturais",
      "c4Stat17": "🎧 Mãos livres",
      "c4Stat18": "Pro 🎙️ voz",
      "c4Stat19": "🎟️ Klook",
      "c4Stat20": "🔗 Conectivos 300",
      "c4F11": "💼 Negócios 200 — e-mails, reuniões, recusas educadas e negociação",
      "c4F12": "😂 Humor 300 — sentidos ocultos, ironia e meias-palavras",
      "c4F13": "🔄 Naturais 200 — chinês de livro desajeitado → o que os nativos realmente dizem",
      "c4F14": "🎧 Reprodução contínua em mãos livres + 🎙️ voz Pro",
      "c4F15": "🎟️ Links de viagem Klook + 🌏 busca global de 16.060 itens",
      "c4F16": "🔗 Conectivos 300 — conectores · advérbios · partículas · muletas · pares informal↔formal (5 categorias × 60), com uma linha simples de significado",
      "foldAppsSum": "12 / 12 LIVE · 201.830 itens · 219.346 MP3 de IA nativa",
      "gEsTag": "ESPANHOL · 10 IDIOMAS DE INTERFACE",
      "gEsDesc": "MalPop Spanish — 16.050 itens numa busca só: 7.000 palavras essenciais, 4.300 padrões com exemplos, 3.000 frases de sobrevivência, 400 comparações regionais, 300 livro vs real. 10 idiomas de interface, MP3 de IA nativa.",
      "gEsS1": "Busca 16.050",
      "gEsS2": "50 sons",
      "gEsS3": "7.000 palavras",
      "gEsS4": "4.300 padrões",
      "gEsS5": "3.000 sobrevivência",
      "gEsS6": "400 regionais",
      "gEsS7": "300 livro vs real",
      "gEsS8": "100 vibe",
      "gEsS9": "💘 Love & Rizz 200",
      "gEsS10": "🔗 Conectivos 200",
      "gEsS11": "200 negócios",
      "gEsS12": "300 humor",
      "gEsS13": "13 abas",
      "gEsS14": "10 idiomas de interface",
      "gFrTag": "FRANCÊS · 10 IDIOMAS DE INTERFACE",
      "gFrDesc": "MalPop French — 16.200 itens numa busca só: 6.600 palavras essenciais, 4.400 padrões com exemplos, 4.000 frases de sobrevivência, 400 comparações regionais, 155 livro vs real. 10 idiomas de interface, MP3 de IA nativa.",
      "gFrS1": "Busca 16.200",
      "gFrS2": "45 sons",
      "gFrS3": "6.600 palavras",
      "gFrS4": "4.400 padrões",
      "gFrS5": "4.000 sobrevivência",
      "gFrS6": "400 regionais",
      "gFrS7": "155 livro vs real",
      "gFrS8": "100 vibe",
      "gFrS9": "💘 Love & Rizz 100",
      "gFrS10": "🔗 Conectivos 200",
      "gFrS11": "200 negócios",
      "gFrS12": "11 abas",
      "gFrS13": "10 idiomas de interface",
      "gDeTag": "ALEMÃO · 10 IDIOMAS DE INTERFACE",
      "gDeDesc": "MalPop German — 16.320 itens numa busca só: 7.000 palavras essenciais, 5.000 padrões com exemplos, 3.000 frases de sobrevivência, 400 comparações regionais, 275 livro vs real. 10 idiomas de interface, MP3 de IA nativa.",
      "gDeS1": "Busca 16.320",
      "gDeS2": "45 sons",
      "gDeS3": "7.000 palavras",
      "gDeS4": "5.000 padrões",
      "gDeS5": "3.000 sobrevivência",
      "gDeS6": "400 regionais",
      "gDeS7": "275 livro vs real",
      "gDeS8": "100 vibe",
      "gDeS9": "💘 Love & Rizz 100",
      "gDeS10": "🔗 Conectivos 200",
      "gDeS11": "200 negócios",
      "gDeS12": "11 abas",
      "gDeS13": "10 idiomas de interface",
      "gItTag": "ITALIANO · 10 IDIOMAS DE INTERFACE",
      "gItDesc": "MalPop Italian — 16.060 itens numa busca só: 6.600 palavras essenciais, 5.200 padrões com exemplos, 2.500 frases de sobrevivência, 400 comparações regionais, 300 livro vs real. 10 idiomas de interface, MP3 de IA nativa.",
      "gItS1": "Busca 16.060",
      "gItS2": "45 sons",
      "gItS3": "6.600 palavras",
      "gItS4": "5.200 padrões",
      "gItS5": "2.500 sobrevivência",
      "gItS6": "400 regionais",
      "gItS7": "300 livro vs real",
      "gItS8": "100 vibe",
      "gItS9": "💘 Love & Rizz 200",
      "gItS10": "🔗 Conectivos 315",
      "gItS11": "200 negócios",
      "gItS12": "100 humor",
      "gItS13": "100 🔄 Natural",
      "gItS14": "13 abas",
      "gItS15": "10 idiomas de interface",
      "gTlTag": "TAGALO · 10 IDIOMAS DE INTERFACE",
      "gTlDesc": "MalPop Tagalog — 16.320 itens numa busca só: 7.000 palavras essenciais, 5.000 padrões com exemplos, 3.000 frases de sobrevivência, 400 comparações regionais, 275 livro vs real. 10 idiomas de interface, MP3 de IA nativa.",
      "gTlS1": "Busca 16.320",
      "gTlS2": "45 sons",
      "gTlS3": "7.000 palavras",
      "gTlS4": "5.000 padrões",
      "gTlS5": "3.000 sobrevivência",
      "gTlS6": "400 regionais",
      "gTlS7": "275 livro vs real",
      "gTlS8": "100 vibe",
      "gTlS9": "💘 Love & Rizz 100",
      "gTlS10": "🔗 Conectivos 200",
      "gTlS11": "200 negócios",
      "gTlS12": "11 abas",
      "gTlS13": "10 idiomas de interface",
      "gViTag": "VIETNAMITA · 10 IDIOMAS DE INTERFACE",
      "gViDesc": "MalPop Vietnamese — 16.200 itens numa busca só: 7.000 palavras essenciais, 4.000 padrões com exemplos, 4.000 frases de sobrevivência, 400 comparações regionais, 155 livro vs real. 10 idiomas de interface, MP3 de IA nativa.",
      "gViS1": "Busca 16.200",
      "gViS2": "45 sons",
      "gViS3": "7.000 palavras",
      "gViS4": "4.000 padrões",
      "gViS5": "4.000 sobrevivência",
      "gViS6": "400 regionais",
      "gViS7": "155 livro vs real",
      "gViS8": "100 vibe",
      "gViS9": "💘 Love & Rizz 100",
      "gViS10": "🔗 Conectivos 200",
      "gViS11": "200 negócios",
      "gViS12": "11 abas",
      "gViS13": "10 idiomas de interface",
      "gPtTag": "PORTUGUÊS · 10 IDIOMAS DE INTERFACE",
      "gPtDesc": "MalPop Portuguese — 16.200 itens numa busca só: 7.000 palavras essenciais, 4.300 padrões com exemplos, 3.485 frases de sobrevivência, 400 comparações regionais, 270 livro vs real. 10 idiomas de interface, MP3 de IA nativa.",
      "gPtS1": "Busca 16.200",
      "gPtS2": "45 sons",
      "gPtS3": "7.000 palavras",
      "gPtS4": "4.300 padrões",
      "gPtS5": "3.485 sobrevivência",
      "gPtS6": "400 regionais",
      "gPtS7": "270 livro vs real",
      "gPtS8": "100 vibe",
      "gPtS9": "💘 Love & Rizz 200",
      "gPtS10": "🔗 Conectivos 200",
      "gPtS11": "200 negócios",
      "gPtS12": "11 abas",
      "gPtS13": "10 idiomas de interface"
    },
    "fr": {
      "docTitle": "MalPop — le vrai coréen, japonais, chinois et anglais en 10 langues et 말팝 : 10 langues en 1 minute par jour",
      "docDesc": "MalPop — 12 sites en ligne, un seul hub — 12 / 12 LIVE, 201 830 éléments et 219 346 MP3 IA voix natives en 10 langues d'interface : coréen, conversation en 10 langues pour Coréens, japonais, chinois, anglais, espagnol, français, allemand, italien, tagalog, vietnamien et portugais. Sans installation, sans inscription.",
      "tile1": "Coréen pour étrangers",
      "tile2": "10 langues pour Coréens",
      "tile3": "Japonais",
      "tile4": "Chinois",
      "tile5": "Anglais",
      "tile6": "Espagnol",
      "tile7": "Français",
      "tile8": "Allemand",
      "tile9": "Italien",
      "tile10": "Tagalog",
      "tile11": "Vietnamien",
      "tile12": "Portugais",
      "heroH1": "Pas un carnet de mots —<br><span class=\"hl\">la langue de votre prochaine scène.</span>",
      "heroTrust": "201 830 éléments · MP3 IA voix natives 219 346 · 10 langues d'interface · by ONVIA",
      "heroUi": "<span class='hero-ui-k'>10 langues d'interface</span> — apprenez dans la vôtre, avec la prononciation de votre langue",
      "gUi": "10 langues d'interface · dans la vôtre",
      "heroLive": "MalPop Edition",
      "gLive": "LIVE",
      "gEs": "Espagne vs Mexique / Amérique latine 400",
      "gFr": "Paris vs Québec · Belgique · Sud 400",
      "gDe": "Allemagne vs Autriche vs Suisse 400",
      "gIt": "Rome · Milan · Naples · Sicile 400",
      "gTl": "Tagalog vs Taglish · Bisaya 400",
      "gVi": "Hanoï vs Saïgon vs Da Nang 400",
      "gPt": "Brésil vs Portugal 400",
      "teaserKicker": "ESSAYEZ MAINTENANT · SANS INSTALLATION",
      "teaserTitle": "Séoul vs Busan vs Jeolla vs Chungcheong vs Jeju",
      "teaserSub": "La même phrase, cinq saveurs. Choisissez une phrase, touchez une région et appuyez sur play — le vrai audio coréen se lance dans tous les navigateurs, même intégrés.",
      "teaserPick1": "1 · Choisissez une phrase",
      "teaserPick2": "2 · Choisissez une région",
      "ttsNote": "De vrais clips audio coréens — lisibles dans tous les navigateurs, même dans les navigateurs intégrés aux applis.",
      "play1x": "Écouter 1.0x",
      "playSlow": "0.75x Lent",
      "playing": "Lecture…",
      "tapAgain": "Touchez à nouveau pour lire l'audio",
      "ttsUnsupported": "Ce navigateur ne lit pas l'audio — lisez la phonétique à voix haute",
      "sPlay1x": "1.0x",
      "sPlaySlow": "0.75x",
      "slangKicker": "SLANG VIRAL DE K-DRAMA · TOUCHEZ POUR ÉCOUTER",
      "slangTitle": "Réactions et slang viraux des K-dramas (500)",
      "slangSub": "Les 500 réactions et phrases du quotidien qui cartonnent dans chaque K-drama et Reel. Touchez une carte et écoutez du vrai coréen — à 1.0x ou 0.75x lent.",
      "cinemaKicker": "AMBIANCE K-CINÉMA · RÉPLIQUES ORIGINALES",
      "cinemaTitle": "Ambiance K-cinéma — 600 répliques originales",
      "cinemaSub": "Six cents répliques originales au fort parfum de K-drama (aucune ne vient d'un vrai film). Touchez et lancez-les avec votre meilleure voix de personnage principal.",
      "randomTitle": "Vous vous sentez chanceux ? Tirez une phrase en coréen.",
      "randomSub": "Un tap choisit parmi les 1 220 répliques — 500 de slang, 600 de K-cinéma, 100 de K-Pop et 20 clips de dialecte (620 avec clip audio, les plus récentes via la voix du navigateur) — et les lit à voix haute.",
      "randomBtn": "Surprise-moi",
      "slFilterAll": "Tout (500)",
      "slFilterOmg": "OMG",
      "slFilterFood": "Cuisine & plaisir",
      "slFilterMood": "Humeur",
      "slFilterTrend": "Tendance",
      "cnFilterAll": "Tout (600)",
      "cnFilterRomance": "Romance",
      "cnFilterDrama": "Drame",
      "cnFilterComfort": "Réconfort",
      "showAllSlang": "Voir les 500 ↓",
      "showAllCinema": "Voir les 600 ↓",
      "showLess": "Voir moins ↑",
      "spotKicker": "🎲 Tirage aléatoire",
      "spotKindSlang": "Slang viral",
      "spotKindCinema": "Ambiance K-cinéma",
      "spotKindDialect": "Clip dialecte",
      "spotAgain": "Un autre",
      "spotPlay1x": "Écouter 1.0x",
      "spotPlaySlow": "0.75x Lent",
      "appsKicker": "12 / 12 LIVE · 201 830",
      "appsTitle": "Les 12 sites dans le monde",
      "appsSub": "Les 12 sites sont en ligne aujourd'hui — 201 830 éléments · MP3 IA voix natives 219 346 · 10 langues d'interface. Sans installation, sans inscription.",
      "c1Tag": "POUR LES APPRENANTS DU MONDE",
      "c1Live": "EN LIGNE · Web démo ouverte",
      "c1Desc": "Le vrai coréen qu'on entend dans la rue — 19 onglets avec recherche globale sur 16 090 éléments : 1 000 dialectes régionaux de Séoul à Jeju, 1 800 phrases de survie, 4 000 structures avec 5 000 exemples, 630 répliques K-cinéma, 100 de K-Pop, un mini-album K-Pop de 100 chansons, 100 sets Nunchi Tone, 200 affaires, 300 humour, 200 versions naturelles, 30 lieux de Corée et 30 K-Food — plus les numéros d'urgence en un tap et un fond d'écran de verrouillage 9:16, en 10 langues.",
      "c1F1": "1 000 dialectes régionaux (5 régions × 200) — Séoul · Busan · Jeolla · Chungcheong · Jeju",
      "c1F2": "1 800 phrases de survie (26 catégories du quotidien)",
      "c1F3": "4 000 structures coréennes avec 5 000 exemples",
      "c1F4": "200 sets de comparaison régionale (1 000 phrases)",
      "btnDemo": "Ouvrir la web démo",
      "btnPrivacy": "Politique de confidentialité",
      "c1Note": "Sur iPhone ? La web démo marche déjà aujourd'hui. L'appli iOS arrive bientôt.",
      "c2Tag": "POUR LES CORÉANOPHONES",
      "c2Desc": "Conversation réelle d'1 minute pour les coréanophones — 14 000 phrases de situation et de conversation en 10 langues (EN, 中文, 日本語, ES, VI, TH, FR, DE, ID, PT), 1 000 phrases de drague, 3 000 structures avec 6 000 exemples, 5 000 mots essentiels, 500 packs culture et humour, 200 corrections de konglish et de traduction littérale, kit de survie pour 10 pays, 200 packs travail et affaires, 100 sets Nunchi Tone Slider, 30 chansons rythmées, 10 vrais chats, 13 tuteurs IA, défi quotidien de 3 minutes, carnet de révision et recherche intégrée sur 24 270 éléments.",
      "c2F1": "14 000 phrases de situation et de conversation en 10 langues",
      "c2F2": "1 000 phrases de drague et de rendez-vous (10 langues × 100)",
      "c2F3": "3 000 structures clés avec 6 000 exemples · boucle de répétition en 3 étapes",
      "c2F4": "5 000 mots essentiels (10 langues × 500 · 25 thèmes) + 50 illustrations",
      "c2Note": "Fonctionne sur n'importe quel navigateur mobile — Android, iPhone, PC.",
      "statusKicker": "OÙ ON EN EST",
      "statusTitle": "État du lancement",
      "s1Title": "12 langues · Dès maintenant sur le web",
      "s1Text": "Commencez directement dans votre navigateur, sans installation ni inscription.",
      "oneTitle": "ONE store · MalPop (KR) en vente officielle",
      "oneText": "MalPop (KR) est officiellement en vente sur ONE store, publié avec le compte entreprise d'ONVIA Co., Ltd. Ouvrez le lien ci-dessous pour le télécharger.",
      "oneCta": "Voir sur ONE store →",
      "s2Title": "Google Play · 12 applications en examen de production dans 178 pays",
      "s2Text": "Les 12 applications sont en examen de production dans 178 pays avec le compte entreprise d'ONVIA Co., Ltd. Une fois validé, le lien vers la boutique s'ouvrira ici.",
      "s3Title": "App Store · Inscription entreprise en cours d'examen",
      "s3Text": "Nous avons déposé une demande d'inscription entreprise auprès d'Apple Developer et publierons les applications au fur et à mesure de la validation. En attendant, ajoutez MalPop à votre écran d'accueil depuis Safari pour l'utiliser dès maintenant.",
      "footKorean": "MalPop Korean — Web",
      "footMalpop": "말팝 (MalPop) — Web",
      "footPrivacyMalpop": "Confidentialité 말팝",
      "footContact": "Contact · support@malpop.com",
      "c1F5": "500 argots + 630 répliques K-cinéma (dont K-Noir 30) + 100 de K-Pop + 1 500 conseils culturels",
      "c1Langs": "10 langues d'apprentissage · EN, 日本語, 中文, ES, ID, VI, TH, PT, FR, DE",
      "c1Stat1": "10 langues",
      "c1Stat2": "Recherche 16 090",
      "c1Stat3": "4 000 structures",
      "c1Stat4": "6 000 mots",
      "c1Stat5": "200 affaires",
      "c1Stat6": "300 humour",
      "c2F5": "500 packs de culture, d'humour et de sous-entendus (10 pays × 50)",
      "c2Langs": "10 langues d'apprentissage · EN, 中文, 日本語, ES, VI, TH, FR, DE, ID, PT",
      "c2Stat1": "10 langues",
      "c2Stat2": "Recherche 24 270",
      "c2Stat3": "14 000 phrases",
      "c2Stat4": "3 000 structures",
      "c2Stat5": "5 000 mots",
      "c2Stat6": "500 humour",
      "c1F6": "6 000 mots essentiels (35 thèmes) + 10 chansons de vocabulaire",
      "c1F7": "Mini-album K-Pop de 100 chansons (Vol. 1 · Vol. 2 · Vol. 3) + 4 chansons à chanter · 120 questions de quiz",
      "c1F8": "Korea Survival Kit (bonus Pro) — 12 applis indispensables en Corée + urgences 112 · 119 · 1330 · 1339 · 114",
      "c1Stat7": "200 naturelles",
      "c1Stat8": "1 000 dialectes",
      "c1Stat9": "1 800 survie",
      "c1Stat10": "630 K-cinéma",
      "c2F6": "30 chansons rythmées pour apprendre en 10 langues",
      "c2F7": "10 discussions réelles interactives d'1 minute — café, aéroport, hôtel, réunion, shopping, restaurant, taxi, hôpital, rendez-vous, téléphone",
      "c2F8": "13 tuteurs IA — 6 en anglais, chinois et japonais + 7 en espagnol, vietnamien, thaï, français, allemand, indonésien et portugais",
      "c2Stat7": "200 corrections",
      "c2Stat8": "200 affaires",
      "c2Stat9": "100 tons",
      "c1F9": "Nunchi · Tone Slider — 100 sets (반말 ↔ 해요체 ↔ 합쇼체) + Tone Lab Quiz",
      "c1F10": "Top 30 lieux de Corée — coréen du taxi, liens Naver Map et Klook",
      "c1F11": "K-Food 30 plats — comment commander, piquant 🌶️ 0–3, gamme de prix et liens Klook",
      "c1Stat11": "100 K-Pop",
      "c1Stat12": "500 argots",
      "c1Stat13": "Ton 100",
      "c2F9": "200 corrections de konglish et de traduction littérale (10 langues × 20) — ce qu'on dit vs ce que disent les natifs",
      "c2F10": "Kit de survie en voyage à l'étranger pour 10 pays — 60 applis indispensables, 40 astuces locales, 30 phrases d'arrivée et numéros d'urgence",
      "c2F11": "200 packs travail et business (e-mails, visioconférences, small talk, refus polis, négociation)",
      "c2F12": "100 ensembles de curseur de ton Nunchi (10 langues × 10) — familier ↔ poli ↔ formel",
      "c2F13": "Quiz d'1 minute — 70 questions (5 par jour)",
      "c2Stat10": "30 chansons",
      "c2Stat11": "1 000 drague",
      "c2Stat12": "10 chats réels",
      "c2Stat13": "13 tuteurs IA",
      "c1F12": "💼 Affaires 200 + 😂 Humour 300 + 🔄 Naturel 200 (traduction littérale → coréen naturel)",
      "c1Stat14": "30 lieux",
      "c1Stat15": "30 K-Food",
      "c2F14": "🔥 Défi quotidien de 3 minutes et calendrier de flammes · 🔁 Carnet de révision (SRS) · 🌡️ Quiz de ton Nunchi",
      "c2Stat14": "10 kits de voyage",
      "c2Stat15": "🔗 Mots-liens 100",
      "c2Stat16": "🎬 Séries 600",
      "c3Tag": "APPRENDRE LE JAPONAIS · v2.5",
      "c3Langs": "10 langues d'interface · EN, 한국어, 繁體中文, ES, VI, TH, FR, DE, ID, PT",
      "c3Desc": "Parlez un vrai japonais, un pop à la fois — tableau de 92 kana, 7 000 mots essentiels (50 catégories), 4 000 structures avec exemples à l'emporte-pièce, 3 000 phrases de survie, 500 comparaisons de dialectes (Osaka · Kyoto · Hakata · Hokkaido · Nagoya · Hiroshima · Okinawa · Tohoku), 300 cartes Anime vs Réel, 100 trios de politesse Vibe Slider + Vibe Lab Quiz, 200 répliques Love & Rizz, Japan Top 30, J-Food 30, 200 affaires, 300 humour, 200 versions naturelles, carnet de révision (SRS), 🎧 mains libres, recherche vocale Pro 🎙️, 🎟️ liens de voyage Klook, numéros d'urgence et fond de verrouillage 9:16 — 16 onglets avec recherche globale de 16 060 éléments, en 10 langues.",
      "c3F1": "Tableau de 92 kana (46 hiragana + 46 katakana)",
      "c3F2": "7 000 mots essentiels (50 catégories)",
      "c3F3": "4 000 structures avec exemples à l'emporte-pièce",
      "c3F4": "3 000 phrases de survie — recherche, favoris, TTS 1.0x / 0.8x",
      "c3F5": "500 comparaisons de dialectes — Tokyo vs Osaka · Kyoto · Hakata · Hokkaido · Nagoya · Hiroshima · Okinawa · Tohoku",
      "c3F6": "300 cartes Anime vs Réel — ce que dit l'anime vs ce que disent les gens",
      "c3F7": "🌡️ Vibe Slider — 100 trios de politesse + Vibe Lab Quiz + 💘 Love & Rizz 200",
      "c3F8": "🗾 Japan Top 30 lieux + 🍜 J-Food 30",
      "c3Stat1": "92 kana",
      "c3Stat2": "7 000 mots",
      "c3Stat3": "4 000 structures",
      "c3Stat4": "3 000 survie",
      "c3Stat5": "500 dialectes",
      "c3Stat6": "300 anime vs réel",
      "c3Stat7": "100 vibe",
      "c3Stat8": "💘 Love 200",
      "c3Stat9": "30 lieux / 30 J-Food",
      "c3Note": "Marche sur n'importe quel navigateur mobile — Android, iPhone, PC. 10 langues d'interface : EN · 한국어 · 繁體中文 · ES · VI · TH · FR · DE · ID · PT.",
      "c4Tag": "APPRENDRE LE CHINOIS · v2.3",
      "c4Langs": "10 langues d'interface · EN, 한국어, 日本語, ES, VI, TH, FR, DE, ID, PT",
      "c4Desc": "Parlez un vrai mandarin, un pop à la fois — guide interactif de pinyin et des 4 tons, 7 000 mots essentiels (30 catégories), 4 000 structures (1 000 de base + 3 000 conversation) avec exemples à l'emporte-pièce, 3 000 phrases de survie, 400 comparaisons Chine continentale vs Taïwan et régions, 300 cartes Manuel vs Réel, 100 trios de politesse Vibe Slider + Vibe Lab Quiz, 200 répliques Love & Rizz, China Top 30, C-Food 30, 200 affaires, 300 humour, 200 versions naturelles, carnet de révision (SRS), 🎧 mains libres, voix Pro 🎙️, 🎟️ liens de voyage Klook, numéros d'urgence chinois en un tap (110 · 120 · 119 · 122) et fond d'urgence 9:16 — 16 onglets avec recherche globale de 16 060 éléments, en 10 langues.",
      "c4F1": "Guide de pinyin et des 4 tons — 5 courbes de ton + 40 syllabes essentielles",
      "c4F2": "7 000 mots essentiels (30 catégories)",
      "c4F3": "4 000 structures (1 000 de base + 3 000 conversation) avec exemples à l'emporte-pièce",
      "c4F4": "3 000 phrases de survie — recherche, favoris, TTS 1.0x / 0.8x",
      "c4F5": "400 comparaisons Chine continentale vs Taïwan et régions — Taïwan · cantonais · Shanghai · Pékin",
      "c4F6": "300 cartes Manuel vs Réel — ce que le manuel enseigne vs ce que les gens disent",
      "c4F7": "🌡️ Vibe Slider — 100 trios de politesse + Vibe Lab Quiz + 💘 Love & Rizz 200",
      "c4F8": "🏯 China Top 30 lieux + 🥟 C-Food 30",
      "c4Stat1": "Pinyin & 4 tons",
      "c4Stat2": "7 000 mots",
      "c4Stat3": "4 000 structures",
      "c4Stat4": "3 000 survie",
      "c4Stat5": "400 régionales",
      "c4Stat6": "300 manuel vs réel",
      "c4Stat7": "100 vibe",
      "c4Stat8": "💘 Love 200",
      "c4Stat9": "30 lieux / 30 C-Food",
      "c4Note": "Marche sur n'importe quel navigateur mobile — Android, iPhone, PC. 10 langues d'interface : EN · 한국어 · 日本語 · ES · VI · TH · FR · DE · ID · PT.",
      "footJapanese": "MalPop Japanese — Web",
      "footChinese": "MalPop Chinese — Web",
      "footEnglish": "MalPop English — Web",
      "c1F13": "Recherche globale — 16 090 éléments dans les 19 onglets, instantanée, en hangul, romanisation ou votre langue",
      "c1F14": "📱 Fond d'écran d'urgence 9:16 (1080×1920) — numéros d'urgence de Corée et phrases clés sur l'écran de verrouillage",
      "c1Stat16": "Urgences & fond 9:16",
      "c2F15": "Recherche intégrée — 24 270 éléments parmi situations, structures, mots, séries, humour, corrections, affaires, ton, kits de voyage et chansons",
      "c2F16": "🔗 Mots-liens 100 — connecteurs · adverbes · particules · tics de langage · familier↔poli (10 langues × 10) pour enchaîner les phrases naturellement",
      "c2F17": "🎬 Anglais des séries 600 — 6 genres × 100 répliques originales (sitcom · bureau · romance · conflit · thriller · comédie) avec prononciation coréenne facile, sens coréen naturel et astuces de nuance (30 en aperçu / 570 Pro)",
      "c3F9": "👑 Pro 🎙️ recherche vocale · 🔁 Carnet de révision (SRS 1·3·7·14·30) · 🎮 Quiz de survie 5 niveaux · défi quotidien de 3 minutes",
      "c3F10": "🚨 Barre de numéros d'urgence + 📱 Fond d'urgence 9:16 (1080×1920) · recherche globale sur 16 060 éléments",
      "c3Stat10": "10 langues UI",
      "c3Stat11": "Pro 🎙️ voix",
      "c3Stat12": "Urgences & fond 9:16",
      "c4F9": "🚨 Numéros d'urgence chinois en un tap 110 · 120 · 119 · 122 + 📱 fond d'urgence 9:16 (1080×1920)",
      "c4F10": "🔁 Carnet de révision (SRS) · Quiz de survie 5 niveaux · défi quotidien de 3 minutes",
      "c4Stat10": "10 langues UI",
      "c4Stat11": "Urgences & fond 9:16",
      "c5Tag": "APPRENDRE L'ANGLAIS · v2.4",
      "c5Langs": "10 langues d'interface · 한국어, 日本語, 中文, ES, VI, TH, FR, DE, ID, PT",
      "c5Desc": "Parlez un vrai anglais, un pop à la fois — 150 sons de prononciation et de parole connectée, 7 500 mots essentiels (55 catégories), 100 trios de politesse Vibe Slider + Vibe Lab Quiz, 200 répliques Love & Rizz, 3 735 structures avec exemples à l'emporte-pièce, 2 000 phrases de survie (16 situations), 400 comparaisons US vs UK et régionales (dont Londres), 300 cartes Manuel vs Réel, 200 répliques d'anglais des affaires, 300 cartes d'Humour et sens caché, 200 réécritures Literal vs Natural, 600 répliques d'anglais des séries (6 genres × 100), 315 mots de liaison avec sens faciles, carnet de révision (SRS), recherche vocale Pro, écoute mains libres, numéros d'urgence 911 · 999 · 112 en un tap et fond d'urgence 9:16 — 14 onglets avec recherche globale de 16 000 éléments, en 10 langues d'interface.",
      "c5F1": "150 sons — voyelles · consonnes · TH · R/L · V/B · F/P · F/V + liaison, réductions, accent et États-Unis vs Royaume-Uni",
      "c5F2": "7 500 mots essentiels (55 catégories)",
      "c5F3": "3 735 structures avec exemples à l'emporte-pièce (Débutant · Voyage/Quotidien · Poli/Business)",
      "c5F4": "2 000 phrases de survie (16 situations, dont transports et téléphone) + urgences 911 · 999 · 112",
      "c5F5": "400 comparaisons US vs UK et régionales — Royaume-Uni · Australie · Sud des États-Unis · NYC · Londres",
      "c5F6": "300 cartes Manuel vs Réel — ce que le manuel enseigne vs ce que les gens disent",
      "c5F7": "🌡️ Vibe Slider — 100 trios de politesse + Vibe Lab Quiz + 💘 Love & Rizz 200",
      "c5F8": "🔁 Carnet de révision (SRS 1·3·7·14 jours) · 🎮 Quiz de survie 5 niveaux · défi quotidien de 3 minutes",
      "c5F9": "🚨 Barre d'urgences 911 · 999 · 112 en un tap + 📱 fond d'urgence 9:16 (1080×1920)",
      "c5F10": "🔍 Recherche globale instantanée dans les 14 onglets — 16 000 éléments",
      "c5F11": "💼 Anglais des affaires 200 — e-mail, réunion, agenda, négociation et titres (5 catégories × 40) avec conseils localisés",
      "c5F12": "😂 Humour et sens caché 300 — ce qu'ils disent, sens apparent, sens réel et conseils nunchi",
      "c5F13": "🔄 Literal vs Natural 200 — traduction littérale maladroite → ce que disent vraiment les natifs",
      "c5F14": "🔗 Mots de liaison 315 — connecteurs · adverbes · atténuateurs · tics de langage · phrases de liaison (5 catégories × 63), sens facile en 10 langues UI",
      "c5F15": "🎙️ Recherche vocale Pro + 🎧 écoute continue mains libres",
      "c5F16": "🎟️ Liens de réservation Klook + 10 langues d'interface — 한국어 · 日本語 · 中文 · ES · VI · TH · FR · DE · ID · PT",
      "c5F17": "🎬 Anglais des séries 600 — 6 genres × 100 répliques originales (sitcom · bureau · romance · conflit · enquête · réaction) avec astuce de prononciation, sens et contexte en 10 langues d'interface",
      "c5Stat1": "150 sons",
      "c5Stat2": "7 500 mots",
      "c5Stat3": "3 735 structures",
      "c5Stat4": "2 000 survie",
      "c5Stat5": "400 US vs UK",
      "c5Stat6": "300 manuel vs réel",
      "c5Stat7": "Vibe 100",
      "c5Stat8": "💘 Love 200",
      "c5Stat9": "200 affaires",
      "c5Stat10": "300 humour",
      "c5Stat11": "200 naturel",
      "c5Stat12": "🔗 Liaison 315",
      "c5Stat13": "10 langues UI",
      "c5Stat14": "14 onglets",
      "c5Stat15": "Recherche 16 000",
      "c5Stat16": "Pro 🎙️ vocal",
      "c5Stat17": "🎧 Mains libres",
      "c5Stat18": "🔁 SRS · Quiz 5 LV",
      "c5Stat19": "Urgences & fond 9:16",
      "c5Stat20": "🎟️ Klook",
      "c5Stat21": "🎬 Séries 600",
      "c5Note": "Marche sur n'importe quel navigateur mobile — Android, iPhone, PC. 10 langues d'interface : 한국어 · 日本語 · 中文 · ES · VI · TH · FR · DE · ID · PT.",
      "c1Stat17": "💘 Love 200",
      "c1Stat18": "🎧 Mains libres",
      "c1Stat19": "🔗 Mots-liens 100",
      "c1Stat20": "19 onglets",
      "c1F15": "💘 Love & Rizz 200 (tout public) + 🎧 Radio mains libres — coréen 1.0x → sens → 0.8x lent, lecture automatique",
      "c1F16": "🔗 Mots-liens 100 — connecteurs · adverbes · particules · tics de langage · paires familier↔poli, avec un sens simple sur chaque carte",
      "c3Stat13": "16 onglets",
      "c3Stat14": "Recherche 16 060",
      "c3Stat15": "200 affaires",
      "c3Stat16": "300 humour",
      "c3Stat17": "200 naturelles",
      "c3F11": "💼 Affaires 200 — e-mails, réunions, keigo, small talk, refus polis et négociation",
      "c3F12": "😂 Humour et honne/tatemae 300 — lire l'ambiance, ironie et sous-entendus",
      "c3F13": "🔄 Naturelles 200 — japonais littéral maladroit → ce que disent vraiment les natifs",
      "c3Stat18": "🎧 Mains libres",
      "c3Stat19": "🎟️ Klook",
      "c3Stat20": "🔗 Mots-liens 200",
      "c3F14": "🎧 Écoute continue mains libres — mini-lecteur fixé en bas qui continue de jouer quand on change d'onglet",
      "c3F15": "🎟️ Liens de voyage Klook — réservez attractions, visites et billets du Japon depuis les cartes de lieux",
      "c3F16": "🔗 Mots-liens 200 — connecteurs · adverbes · particules · tics de langage · paires familier↔poli (5 catégories × 40), avec un sens simple par carte",
      "c4Stat12": "16 onglets",
      "c4Stat13": "Recherche 16 060",
      "c4Stat14": "200 affaires",
      "c4Stat15": "300 humour",
      "c4Stat16": "200 naturelles",
      "c4Stat17": "🎧 Mains libres",
      "c4Stat18": "Pro 🎙️ voix",
      "c4Stat19": "🎟️ Klook",
      "c4Stat20": "🔗 Mots-liens 300",
      "c4F11": "💼 Affaires 200 — e-mails, réunions, refus polis et négociation",
      "c4F12": "😂 Humour 300 — sous-entendus, ironie et litotes",
      "c4F13": "🔄 Naturelles 200 — chinois de manuel maladroit → ce que disent vraiment les natifs",
      "c4F14": "🎧 Écoute continue mains libres + 🎙️ voix Pro",
      "c4F15": "🎟️ Liens de voyage Klook + 🌏 recherche globale de 16 060 éléments",
      "c4F16": "🔗 Mots-liens 300 — connecteurs · adverbes · particules · tics de langage · paires familier↔poli (5 catégories × 60), avec un sens simple par carte",
      "foldAppsSum": "12 / 12 LIVE · 201 830 éléments · 219 346 MP3 IA voix natives",
      "gEsTag": "ESPAGNOL · 10 LANGUES D'INTERFACE",
      "gEsDesc": "MalPop Spanish — 16 050 éléments en une recherche : 7 000 mots essentiels, 4 300 structures avec exemples, 3 000 phrases de survie, 400 comparaisons régionales, 300 manuel vs réel. 10 langues d'interface, MP3 IA voix natives.",
      "gEsS1": "Recherche 16 050",
      "gEsS2": "50 sons",
      "gEsS3": "7 000 mots",
      "gEsS4": "4 300 structures",
      "gEsS5": "3 000 survie",
      "gEsS6": "400 régionales",
      "gEsS7": "300 manuel vs réel",
      "gEsS8": "100 vibe",
      "gEsS9": "💘 Love & Rizz 200",
      "gEsS10": "🔗 Mots-liens 200",
      "gEsS11": "200 affaires",
      "gEsS12": "300 humour",
      "gEsS13": "13 onglets",
      "gEsS14": "10 langues d'interface",
      "gFrTag": "FRANÇAIS · 10 LANGUES D'INTERFACE",
      "gFrDesc": "MalPop French — 16 200 éléments en une recherche : 6 600 mots essentiels, 4 400 structures avec exemples, 4 000 phrases de survie, 400 comparaisons régionales, 155 manuel vs réel. 10 langues d'interface, MP3 IA voix natives.",
      "gFrS1": "Recherche 16 200",
      "gFrS2": "45 sons",
      "gFrS3": "6 600 mots",
      "gFrS4": "4 400 structures",
      "gFrS5": "4 000 survie",
      "gFrS6": "400 régionales",
      "gFrS7": "155 manuel vs réel",
      "gFrS8": "100 vibe",
      "gFrS9": "💘 Love & Rizz 100",
      "gFrS10": "🔗 Mots-liens 200",
      "gFrS11": "200 affaires",
      "gFrS12": "11 onglets",
      "gFrS13": "10 langues d'interface",
      "gDeTag": "ALLEMAND · 10 LANGUES D'INTERFACE",
      "gDeDesc": "MalPop German — 16 320 éléments en une recherche : 7 000 mots essentiels, 5 000 structures avec exemples, 3 000 phrases de survie, 400 comparaisons régionales, 275 manuel vs réel. 10 langues d'interface, MP3 IA voix natives.",
      "gDeS1": "Recherche 16 320",
      "gDeS2": "45 sons",
      "gDeS3": "7 000 mots",
      "gDeS4": "5 000 structures",
      "gDeS5": "3 000 survie",
      "gDeS6": "400 régionales",
      "gDeS7": "275 manuel vs réel",
      "gDeS8": "100 vibe",
      "gDeS9": "💘 Love & Rizz 100",
      "gDeS10": "🔗 Mots-liens 200",
      "gDeS11": "200 affaires",
      "gDeS12": "11 onglets",
      "gDeS13": "10 langues d'interface",
      "gItTag": "ITALIEN · 10 LANGUES D'INTERFACE",
      "gItDesc": "MalPop Italian — 16 060 éléments en une recherche : 6 600 mots essentiels, 5 200 structures avec exemples, 2 500 phrases de survie, 400 comparaisons régionales, 300 manuel vs réel. 10 langues d'interface, MP3 IA voix natives.",
      "gItS1": "Recherche 16 060",
      "gItS2": "45 sons",
      "gItS3": "6 600 mots",
      "gItS4": "5 200 structures",
      "gItS5": "2 500 survie",
      "gItS6": "400 régionales",
      "gItS7": "300 manuel vs réel",
      "gItS8": "100 vibe",
      "gItS9": "💘 Love & Rizz 200",
      "gItS10": "🔗 Mots-liens 315",
      "gItS11": "200 affaires",
      "gItS12": "100 humour",
      "gItS13": "100 🔄 Naturel",
      "gItS14": "13 onglets",
      "gItS15": "10 langues d'interface",
      "gTlTag": "TAGALOG · 10 LANGUES D'INTERFACE",
      "gTlDesc": "MalPop Tagalog — 16 320 éléments en une recherche : 7 000 mots essentiels, 5 000 structures avec exemples, 3 000 phrases de survie, 400 comparaisons régionales, 275 manuel vs réel. 10 langues d'interface, MP3 IA voix natives.",
      "gTlS1": "Recherche 16 320",
      "gTlS2": "45 sons",
      "gTlS3": "7 000 mots",
      "gTlS4": "5 000 structures",
      "gTlS5": "3 000 survie",
      "gTlS6": "400 régionales",
      "gTlS7": "275 manuel vs réel",
      "gTlS8": "100 vibe",
      "gTlS9": "💘 Love & Rizz 100",
      "gTlS10": "🔗 Mots-liens 200",
      "gTlS11": "200 affaires",
      "gTlS12": "11 onglets",
      "gTlS13": "10 langues d'interface",
      "gViTag": "VIETNAMIEN · 10 LANGUES D'INTERFACE",
      "gViDesc": "MalPop Vietnamese — 16 200 éléments en une recherche : 7 000 mots essentiels, 4 000 structures avec exemples, 4 000 phrases de survie, 400 comparaisons régionales, 155 manuel vs réel. 10 langues d'interface, MP3 IA voix natives.",
      "gViS1": "Recherche 16 200",
      "gViS2": "45 sons",
      "gViS3": "7 000 mots",
      "gViS4": "4 000 structures",
      "gViS5": "4 000 survie",
      "gViS6": "400 régionales",
      "gViS7": "155 manuel vs réel",
      "gViS8": "100 vibe",
      "gViS9": "💘 Love & Rizz 100",
      "gViS10": "🔗 Mots-liens 200",
      "gViS11": "200 affaires",
      "gViS12": "11 onglets",
      "gViS13": "10 langues d'interface",
      "gPtTag": "PORTUGAIS · 10 LANGUES D'INTERFACE",
      "gPtDesc": "MalPop Portuguese — 16 200 éléments en une recherche : 7 000 mots essentiels, 4 300 structures avec exemples, 3 485 phrases de survie, 400 comparaisons régionales, 270 manuel vs réel. 10 langues d'interface, MP3 IA voix natives.",
      "gPtS1": "Recherche 16 200",
      "gPtS2": "45 sons",
      "gPtS3": "7 000 mots",
      "gPtS4": "4 300 structures",
      "gPtS5": "3 485 survie",
      "gPtS6": "400 régionales",
      "gPtS7": "270 manuel vs réel",
      "gPtS8": "100 vibe",
      "gPtS9": "💘 Love & Rizz 200",
      "gPtS10": "🔗 Mots-liens 200",
      "gPtS11": "200 affaires",
      "gPtS12": "11 onglets",
      "gPtS13": "10 langues d'interface"
    },
    "de": {
      "docTitle": "MalPop — echtes Koreanisch, Japanisch, Chinesisch & Englisch in 10 Sprachen & 말팝: 10 Sprachen in 1 Minute am Tag",
      "docDesc": "MalPop — 12 Seiten live, ein Hub — 12 / 12 LIVE, 201.830 Einträge und 219.346 KI-MP3 in Muttersprachler-Qualität in 10 UI-Sprachen: Koreanisch, 10-Sprachen-Gespräche für Koreaner, Japanisch, Chinesisch, Englisch, Spanisch, Französisch, Deutsch, Italienisch, Tagalog, Vietnamesisch und Portugiesisch. Ohne Installation, ohne Anmeldung.",
      "tile1": "Koreanisch für Ausländer",
      "tile2": "10 Sprachen für Koreaner",
      "tile3": "Japanisch",
      "tile4": "Chinesisch",
      "tile5": "Englisch",
      "tile6": "Spanisch",
      "tile7": "Französisch",
      "tile8": "Deutsch",
      "tile9": "Italienisch",
      "tile10": "Tagalog",
      "tile11": "Vietnamesisch",
      "tile12": "Portugiesisch",
      "heroH1": "Kein Vokabelheft —<br><span class=\"hl\">die Sprache für Ihre nächste Szene.</span>",
      "heroTrust": "201.830 Einträge · KI-MP3 in Muttersprachler-Qualität 219.346 · 10 UI-Sprachen · by ONVIA",
      "heroUi": "<span class='hero-ui-k'>10 UI-Sprachen</span> — lerne in deiner Sprache, mit ihrer Aussprache",
      "gUi": "10 UI-Sprachen · in deiner",
      "heroLive": "MalPop Edition",
      "gLive": "LIVE",
      "gEs": "Spanien vs Mexiko / Lateinamerika 400",
      "gFr": "Paris vs Québec · Belgien · Südfrankreich 400",
      "gDe": "Deutschland vs Österreich vs Schweiz 400",
      "gIt": "Rom · Mailand · Neapel · Sizilien 400",
      "gTl": "Tagalog vs Taglish · Bisaya 400",
      "gVi": "Hanoi vs Saigon vs Da Nang 400",
      "gPt": "Brasilien vs Portugal 400",
      "teaserKicker": "JETZT AUSPROBIEREN · OHNE INSTALLATION",
      "teaserTitle": "Seoul vs. Busan vs. Jeolla vs. Chungcheong vs. Jeju",
      "teaserSub": "Derselbe Satz, fünf Geschmäcker. Wähl einen Satz, tippe eine Region an und drück Play — echter koreanischer Ton läuft in jedem Browser, sogar in In-App-Browsern.",
      "teaserPick1": "1 · Satz wählen",
      "teaserPick2": "2 · Region wählen",
      "ttsNote": "Echte koreanische Audioclips — laufen in jedem Browser, sogar in In-App-Browsern.",
      "play1x": "1.0x Anhören",
      "playSlow": "0.75x Langsam",
      "playing": "Läuft…",
      "tapAgain": "Nochmal tippen, um Audio abzuspielen",
      "ttsUnsupported": "Dieser Browser kann kein Audio abspielen — lies die Lautschrift einfach laut vor",
      "sPlay1x": "1.0x",
      "sPlaySlow": "0.75x",
      "slangKicker": "VIRALER K-DRAMA-SLANG · TIPPEN ZUM HÖREN",
      "slangTitle": "Virale K-Drama- und Slang-Reaktionen (500)",
      "slangSub": "Die 500 Reaktionen und Alltagssätze, die in jedem K-Drama und Reel abgehen. Tipp eine Karte an und hör echtes Koreanisch — bei 1.0x oder 0.75x langsam.",
      "cinemaKicker": "K-CINEMA-FEELING · ORIGINALE ZEILEN",
      "cinemaTitle": "K-Cinema-Feeling — 600 originale Zeilen",
      "cinemaSub": "Sechshundert originale Zeilen mit viel K-Drama-Energie (keine aus echten Filmen). Tippen und mit deiner besten Hauptdarsteller-Stimme vortragen.",
      "randomTitle": "Lust auf Glück? Zieh eine koreanische Zeile.",
      "randomSub": "Ein Tipp wählt aus allen 1.220 Zeilen — 500 Slang, 600 K-Cinema, 100 K-Pop und 20 Dialekt-Clips (620 mit Audioclip, die neuesten über die Browser-Stimme) — und spielt sie laut ab.",
      "randomBtn": "Überrasch mich",
      "slFilterAll": "Alle (500)",
      "slFilterOmg": "OMG",
      "slFilterFood": "Essen & Spaß",
      "slFilterMood": "Stimmung",
      "slFilterTrend": "Trend",
      "cnFilterAll": "Alle (600)",
      "cnFilterRomance": "Romance",
      "cnFilterDrama": "Drama",
      "cnFilterComfort": "Trost",
      "showAllSlang": "Alle 500 zeigen ↓",
      "showAllCinema": "Alle 600 zeigen ↓",
      "showLess": "Weniger zeigen ↑",
      "spotKicker": "🎲 Zufallstreffer",
      "spotKindSlang": "Viraler Slang",
      "spotKindCinema": "K-Cinema-Feeling",
      "spotKindDialect": "Dialekt-Clip",
      "spotAgain": "Nochmal",
      "spotPlay1x": "1.0x Anhören",
      "spotPlaySlow": "0.75x Langsam",
      "appsKicker": "12 / 12 LIVE · 201.830",
      "appsTitle": "Alle 12 Seiten weltweit",
      "appsSub": "Alle 12 Seiten sind heute live — 201.830 Einträge · KI-MP3 in Muttersprachler-Qualität 219.346 · 10 UI-Sprachen. Ohne Installation, ohne Anmeldung.",
      "c1Tag": "FÜR LERNENDE WELTWEIT",
      "c1Live": "LIVE · Web-Demo offen",
      "c1Desc": "Echtes Koreanisch, wie man es auf der Straße hört — 19 Tabs mit globaler Suche über 16.090 Einträge: 1.000 regionale Dialekte von Seoul bis Jeju, 1.800 Survival-Sätze, 4.000 Kernmuster mit 5.000 Beispielen, 630 K-Kino-Zeilen, 100 K-Pop-Zeilen, ein 100-Song-K-Pop-Minialbum, 100 Nunchi-Tone-Sets, 200 Business-Pakete, 300 Humor-Pakete, 200 natürliche Varianten, Koreas Top 30 Orte und K-Food 30 — plus Notrufnummern per Tap und ein 9:16-Sperrbildschirm-Hintergrund, in 10 Lernsprachen.",
      "c1F1": "1.000 regionale Dialekte (5 Regionen × 200) — Seoul · Busan · Jeolla · Chungcheong · Jeju",
      "c1F2": "1.800 Survival-Sätze für Reisen (26 Alltagskategorien)",
      "c1F3": "4.000 koreanische Kernmuster mit 5.000 Beispielen",
      "c1F4": "200 regionale Vergleichssets (1.000 Sätze)",
      "btnDemo": "Web-Demo öffnen",
      "btnPrivacy": "Datenschutzerklärung",
      "c1Note": "Auf dem iPhone? Die Web-Demo funktioniert schon heute. Die iOS-App kommt bald.",
      "c2Tag": "FÜR KOREANISCHSPRECHENDE",
      "c2Desc": "1-Minuten-Echtgespräche für Koreanischsprechende — 14.000 Situations- und Gesprächssätze in 10 Lernsprachen (EN, 中文, 日本語, ES, VI, TH, FR, DE, ID, PT), 1.000 Flirt-Sätze, 3.000 Kernmuster mit 6.000 Beispielen, 5.000 essenzielle Wörter, 500 Kultur- & Humor-Pakete, 200 Konglish- & Wörtlich-Korrekturen, Reise-Survival-Kit für 10 Länder, 200 Arbeits- & Business-Pakete, 100 Nunchi-Tone-Slider-Sets, 30 Rhythmus-Lieder, 10 echte Chats, 13 KI-Tutoren, tägliche 3-Minuten-Quest, Wiederholungsheft und integrierte Suche über 24.270 Einträge.",
      "c2F1": "14.000 Situations- und Gesprächssätze in 10 Sprachen",
      "c2F2": "1.000 globale Flirt- und Dating-Sprüche (10 Sprachen × 100)",
      "c2F3": "3.000 Kernmuster mit 6.000 Beispielen · 3-Schritte-Wiederholungsschleife",
      "c2F4": "5.000 Grundwortschatz-Wörter (10 Sprachen × 500 · 25 Themen) + 50 Illustrationen",
      "c2Note": "Läuft in jedem Handy-Browser — Android, iPhone, PC.",
      "statusKicker": "WO WIR STEHEN",
      "statusTitle": "Veröffentlichungsstatus",
      "s1Title": "12 Sprachen · Sofort im Web",
      "s1Text": "Direkt im Browser starten — ohne Installation und ohne Registrierung.",
      "oneTitle": "ONE store · MalPop (KR) jetzt offiziell im Verkauf",
      "oneText": "MalPop (KR) ist jetzt offiziell bei ONE store erhältlich, veröffentlicht über das Firmenkonto von ONVIA Co., Ltd. Öffne den Link unten, um es zu holen.",
      "oneCta": "Bei ONE store ansehen →",
      "s2Title": "Google Play · 12 Apps in der Produktionsprüfung in 178 Ländern",
      "s2Text": "Die 12 Apps sind über das Firmenkonto von ONVIA Co., Ltd. in der Produktionsprüfung in 178 Ländern. Nach der Freigabe erscheint hier der Store-Link.",
      "s3Title": "App Store · Firmenregistrierung in Prüfung",
      "s3Text": "Wir haben die Firmenregistrierung bei Apple Developer beantragt und veröffentlichen die Apps nach der Freigabe Schritt für Schritt. Bis dahin: MalPop in Safari zum Home-Bildschirm hinzufügen und sofort nutzen.",
      "footKorean": "MalPop Korean — Web",
      "footMalpop": "말팝 (MalPop) — Web",
      "footPrivacyMalpop": "말팝 Datenschutz",
      "footContact": "Kontakt · support@malpop.com",
      "c1F5": "500 Slang + 630 K-Kino-Zeilen (inkl. K-Noir 30) + 100 K-Pop-Zeilen + 1.500 Kultur-Tipps",
      "c1Langs": "10 Lernsprachen · EN, 日本語, 中文, ES, ID, VI, TH, PT, FR, DE",
      "c1Stat1": "10 Sprachen",
      "c1Stat2": "Suche 16.090",
      "c1Stat3": "4.000 Muster",
      "c1Stat4": "6.000 Wörter",
      "c1Stat5": "200 Business",
      "c1Stat6": "300 Humor",
      "c2F5": "500 Kultur-, Humor- & Zwischenton-Packs (10 Länder × 50)",
      "c2Langs": "10 Lernsprachen · EN, 中文, 日本語, ES, VI, TH, FR, DE, ID, PT",
      "c2Stat1": "10 Sprachen",
      "c2Stat2": "Suche 24.270",
      "c2Stat3": "14.000 Sätze",
      "c2Stat4": "3.000 Muster",
      "c2Stat5": "5.000 Wörter",
      "c2Stat6": "500 Humor",
      "c1F6": "6.000 essenzielle Wörter (35 Themen) + 10 Vokabel-Lieder",
      "c1F7": "100-Song-K-Pop-Minialbum (Vol. 1 · Vol. 2 · Vol. 3) + 4 Mitsing-Lieder · 120 Quizfragen",
      "c1F8": "Korea Survival Kit (Pro-Bonus) — 12 Korea-Apps, die du brauchst + Notruf 112 · 119 · 1330 · 1339 · 114",
      "c1Stat7": "200 natürlich",
      "c1Stat8": "1.000 Dialekte",
      "c1Stat9": "1.800 Survival",
      "c1Stat10": "630 K-Kino",
      "c2F6": "30 Rhythmus-Lernlieder in 10 Sprachen",
      "c2F7": "10 interaktive 1-Minuten-Echtchats — Café, Flughafen, Hotel, Meeting, Shopping, Restaurant, Taxi, Krankenhaus, Date, Telefon",
      "c2F8": "13 KI-Tutoren — 6 für Englisch, Chinesisch & Japanisch + 7 für Spanisch, Vietnamesisch, Thai, Französisch, Deutsch, Indonesisch & Portugiesisch",
      "c2Stat7": "200 Korrekturen",
      "c2Stat8": "200 Business",
      "c2Stat9": "100 Tone",
      "c1F9": "Nunchi · Tone Slider — 100 Sets (반말 ↔ 해요체 ↔ 합쇼체) + Tone Lab Quiz",
      "c1F10": "Koreas Top 30 Ausflugsziele — Taxi-Koreanisch, Naver-Map- & Klook-Links",
      "c1F11": "K-Food 30 Gerichte — wie man bestellt, Schärfegrad 🌶️ 0–3, Preisrahmen & Klook-Links",
      "c1Stat11": "100 K-Pop",
      "c1Stat12": "500 Slang",
      "c1Stat13": "Tone 100",
      "c2F9": "200 Konglish- & wörtliche Übersetzungs-Korrekturen (10 Sprachen × 20) — was du sagst vs. was Muttersprachler sagen",
      "c2F10": "Auslandsreise-Survival-Kit für 10 Länder — 60 wichtige Apps, 40 lokale Tipps, 30 Ankunfts-Sätze & Notrufnummern",
      "c2F11": "200 Arbeits- & Business-Pakete (E-Mails, Videocalls, Small Talk, höfliches Ablehnen, Verhandlung)",
      "c2F12": "100 Nunchi-Ton-Slider-Sets (10 Sprachen × 10) — locker ↔ höflich ↔ formell",
      "c2F13": "70-Fragen-1-Minuten-Quiz (täglich 5 Fragen)",
      "c2Stat10": "30 Lieder",
      "c2Stat11": "1.000 Flirt",
      "c2Stat12": "10 echte Chats",
      "c2Stat13": "13 KI-Tutoren",
      "c1F12": "💼 Business 200 + 😂 Humor 300 + 🔄 Natürlich 200 (steife wörtliche Übersetzung → natürliches Koreanisch)",
      "c1Stat14": "30 Orte",
      "c1Stat15": "K-FOOD 30",
      "c2F14": "🔥 Tägliche 3-Minuten-Quest & Flammen-Kalender · 🔁 Wiederholungsheft (SRS) · 🌡️ Nunchi-Ton-Quiz",
      "c2Stat14": "10 Reise-Kits",
      "c2Stat15": "🔗 Bindewörter 100",
      "c2Stat16": "🎬 Serien 600",
      "c3Tag": "JAPANISCH LERNEN · v2.5",
      "c3Langs": "10 UI-Sprachen · EN, 한국어, 繁體中文, ES, VI, TH, FR, DE, ID, PT",
      "c3Desc": "Sprich echtes Japanisch, Pop für Pop — 92-Kana-Tabelle, 7.000 essentielle Wörter (50 Kategorien), 4.000 Kernmuster mit austauschbaren Beispielen, 3.000 Survival-Sätze, 500 Dialektvergleiche (Osaka · Kyoto · Hakata · Hokkaido · Nagoya · Hiroshima · Okinawa · Tohoku), 300 Anime-vs-Real-Karten, 100 Vibe-Slider-Höflichkeitstrios + Vibe Lab Quiz, 200 Love-&-Rizz-Zeilen, Japan Top 30, J-Food 30, 200 Business-Pakete, 300 Humor-Pakete, 200 natürliche Varianten, Wiederholungsheft (SRS), 🎧 Freihändig-Hören, Pro-Sprachsuche 🎙️, 🎟️ Klook-Reiselinks, Notrufnummern und 9:16-Sperrbildschirm-Hintergrund — 16 Tabs mit globaler Suche über 16.060 Einträge, in 10 UI-Sprachen.",
      "c3F1": "92-Kana-Tabelle (46 Hiragana + 46 Katakana)",
      "c3F2": "7.000 essentielle Wörter (50 Kategorien)",
      "c3F3": "4.000 Kernmuster mit austauschbaren Beispielen",
      "c3F4": "3.000 Survival-Sätze — Suche, Lesezeichen, TTS 1.0x / 0.8x",
      "c3F5": "500 Dialektvergleiche — Tokio vs Osaka · Kyoto · Hakata · Hokkaido · Nagoya · Hiroshima · Okinawa · Tohoku",
      "c3F6": "300 Anime-vs-Real-Karten — was Anime sagt vs was Menschen sagen",
      "c3F7": "🌡️ Vibe Slider — 100 Höflichkeitstrios + Vibe Lab Quiz + 💘 Love & Rizz 200",
      "c3F8": "🗾 Japan Top 30 Ausflugsziele + 🍜 J-Food 30",
      "c3Stat1": "92 Kana",
      "c3Stat2": "7.000 Wörter",
      "c3Stat3": "4.000 Muster",
      "c3Stat4": "3.000 Survival",
      "c3Stat5": "500 Dialekte",
      "c3Stat6": "300 Anime vs Real",
      "c3Stat7": "100 Vibe",
      "c3Stat8": "💘 Love 200",
      "c3Stat9": "30 Orte / 30 J-Food",
      "c3Note": "Läuft in jedem Handy-Browser — Android, iPhone, PC. 10 UI-Sprachen: EN · 한국어 · 繁體中文 · ES · VI · TH · FR · DE · ID · PT.",
      "c4Tag": "CHINESISCH LERNEN · v2.3",
      "c4Langs": "10 UI-Sprachen · EN, 한국어, 日本語, ES, VI, TH, FR, DE, ID, PT",
      "c4Desc": "Sprich echtes Mandarin, Pop für Pop — interaktiver Pinyin- & 4-Töne-Guide, 7.000 essentielle Wörter (30 Kategorien), 4.000 Kernmuster (1.000 Basis + 3.000 Gesprächserweiterung) mit austauschbaren Beispielen, 3.000 Survival-Sätze, 400 Vergleiche Festlandchina vs Taiwan & Regionen, 300 Lehrbuch-vs-Real-Karten, 100 Vibe-Slider-Trios + Vibe Lab Quiz, 200 Love-&-Rizz-Zeilen, China Top 30, C-Food 30, 200 Business-Pakete, 300 Humor-Pakete, 200 natürliche Varianten, Wiederholungsheft (SRS), 🎧 Freihändig-Hören, Pro-Sprachsuche 🎙️, 🎟️ Klook-Reiselinks, chinesische Notrufnummern per Tap (110 · 120 · 119 · 122) und 9:16-Notfall-Hintergrund — 16 Tabs mit globaler Suche über 16.060 Einträge, in 10 UI-Sprachen.",
      "c4F1": "Pinyin- & 4-Töne-Guide — 5 Tonkurven + 40 wichtige Silben",
      "c4F2": "7.000 essentielle Wörter (30 Kategorien)",
      "c4F3": "4.000 Kernmuster (1.000 Basis + 3.000 Gesprächserweiterung) mit austauschbaren Beispielen",
      "c4F4": "3.000 Survival-Sätze — Suche, Lesezeichen, TTS 1.0x / 0.8x",
      "c4F5": "400 Vergleiche Festlandchina vs Taiwan & Regionen — Taiwan · Kantonesisch · Shanghai · Peking",
      "c4F6": "300 Lehrbuch-vs-Real-Karten — was Lehrbücher lehren vs was Menschen sagen",
      "c4F7": "🌡️ Vibe Slider — 100 Höflichkeitstrios + Vibe Lab Quiz + 💘 Love & Rizz 200",
      "c4F8": "🏯 China Top 30 Ausflugsziele + 🥟 C-Food 30",
      "c4Stat1": "Pinyin & 4 Töne",
      "c4Stat2": "7.000 Wörter",
      "c4Stat3": "4.000 Muster",
      "c4Stat4": "3.000 Survival",
      "c4Stat5": "400 regional",
      "c4Stat6": "300 Lehrbuch vs Real",
      "c4Stat7": "100 Vibe",
      "c4Stat8": "💘 Love 200",
      "c4Stat9": "30 Orte / 30 C-Food",
      "c4Note": "Läuft in jedem Handy-Browser — Android, iPhone, PC. 10 UI-Sprachen: EN · 한국어 · 日本語 · ES · VI · TH · FR · DE · ID · PT.",
      "footJapanese": "MalPop Japanese — Web",
      "footChinese": "MalPop Chinese — Web",
      "footEnglish": "MalPop English — Web",
      "c1F13": "Globale Suche — 16.090 Einträge in allen 19 Tabs, sofort, in Hangeul, Romanisierung oder deiner Sprache",
      "c1F14": "📱 9:16-Reise-Notfall-Hintergrund (1080×1920) — Koreas Notrufnummern & wichtige Sätze auf dem Sperrbildschirm",
      "c1Stat16": "Notruf & 9:16-Hintergrund",
      "c2F15": "Integrierte Suche — 24.270 Einträge aus Situationen, Mustern, Wörtern, Serien, Humor, Korrekturen, Business, Ton, Reise-Kits & Liedern",
      "c2F16": "🔗 Bindewörter 100 — Konnektoren · Adverbien · Partikeln · Füllwörter · locker↔höflich (10 Sprachen × 10), um Sätze natürlich zu verbinden",
      "c2F17": "🎬 Serien-Englisch 600 — 6 Genres × 100 originale gesprochene Sätze (Sitcom · Büro · Liebe · Konflikt · Thriller · Komödie) mit einfacher koreanischer Aussprache, natürlicher koreanischer Bedeutung & Nuancen-Tipps (30 Kostproben / 570 Pro)",
      "c3F9": "👑 Pro 🎙️ Sprachsuche · 🔁 Wiederholungsheft (SRS 1·3·7·14·30) · 🎮 Survival-Quiz mit 5 Stufen · tägliche 3-Minuten-Quest",
      "c3F10": "🚨 Notruf-Leiste + 📱 9:16-Notfall-Hintergrund (1080×1920) · globale Suche über 16.060 Einträge",
      "c3Stat10": "10 UI-Sprachen",
      "c3Stat11": "Pro 🎙️ Sprache",
      "c3Stat12": "Notruf & 9:16-Hintergrund",
      "c4F9": "🚨 Chinesische Notrufnummern per Tap 110 · 120 · 119 · 122 + 📱 9:16-Notfall-Hintergrund (1080×1920)",
      "c4F10": "🔁 Wiederholungsheft (SRS) · Survival-Quiz mit 5 Stufen · tägliche 3-Minuten-Quest",
      "c4Stat10": "10 UI-Sprachen",
      "c4Stat11": "Notruf & 9:16-Hintergrund",
      "c5Tag": "ENGLISCH LERNEN · v2.4",
      "c5Langs": "10 UI-Sprachen · 한국어, 日本語, 中文, ES, VI, TH, FR, DE, ID, PT",
      "c5Desc": "Sprich echtes Englisch, Pop für Pop — 150 Laute für Aussprache & Connected Speech, 7.500 essentielle Wörter (55 Kategorien), 100 Vibe-Slider-Trios + Vibe Lab Quiz, 200 Love-&-Rizz-Zeilen, 3.735 Kernmuster mit austauschbaren Beispielen, 2.000 Survival-Sätze (16 Situationen), 400 US-vs-UK- & Regionalvergleiche (inkl. London), 300 Lehrbuch-vs-Real-Karten, 200 Business-Englisch-Zeilen, 300 Humor-&-Hidden-Meaning-Karten, 200 Literal-vs-Natural-Umschreibungen, 600 Serien-Englisch-Sätze (6 Genres × 100), 315 Bindewörter mit einfachen Bedeutungen, Wiederholungsheft (SRS), Pro-Sprachsuche, Freihändig-Hören, Notrufnummern 911 · 999 · 112 per Tap und 9:16-Notfall-Hintergrund — 14 Tabs mit globaler Suche über 16.000 Einträge, in 10 UI-Sprachen.",
      "c5F1": "150 Laute — Vokale · Konsonanten · TH · R/L · V/B · F/P · F/V + Binden, Verkürzungen, Betonung und USA vs UK",
      "c5F2": "7.500 essentielle Wörter (55 Kategorien)",
      "c5F3": "3.735 Kernmuster mit austauschbaren Beispielen (Anfänger · Reise/Alltag · Höflich/Business)",
      "c5F4": "2.000 Survival-Sätze (16 Situationen, inkl. Verkehr & Telefon) + Notruf 911 · 999 · 112",
      "c5F5": "400 US-vs-UK- & Regionalvergleiche — UK · Australien · US-Süden · NYC · London",
      "c5F6": "300 Lehrbuch-vs-Real-Karten — was Lehrbücher lehren vs was Menschen sagen",
      "c5F7": "🌡️ Vibe Slider — 100 Höflichkeitstrios + Vibe Lab Quiz + 💘 Love & Rizz 200",
      "c5F8": "🔁 Wiederholungsheft (SRS 1·3·7·14 Tage) · 🎮 Survival-Quiz mit 5 Stufen · tägliche 3-Minuten-Quest",
      "c5F9": "🚨 Notruf-Leiste 911 · 999 · 112 per Tap + 📱 9:16-Notfall-Hintergrund (1080×1920)",
      "c5F10": "🔍 Sofortige globale Suche in allen 14 Tabs — 16.000 Einträge",
      "c5F11": "💼 Business-Englisch 200 — E-Mail, Meeting, Termin, Verhandlung & Titel (5 Kategorien × 40) mit lokalisierten Nutzungstipps",
      "c5F12": "😂 Humor & versteckte Bedeutung 300 — was gesagt wird, Oberflächenbedeutung, echte Bedeutung & Nunchi-Tipps",
      "c5F13": "🔄 Literal vs Natural 200 — unbeholfene wörtliche Übersetzung → was Muttersprachler wirklich sagen",
      "c5F14": "🔗 Bindewörter 315 — Konnektoren · Adverbien · Hedges · Füllwörter · Verbindungsphrasen (5 Kategorien × 63), einfache Bedeutung in 10 UI-Sprachen",
      "c5F15": "🎙️ Pro-Sprachsuche + 🎧 Freihändig-Hören in Endlosschleife",
      "c5F16": "🎟️ Klook-Buchungslinks + 10 UI-Sprachen — 한국어 · 日本語 · 中文 · ES · VI · TH · FR · DE · ID · PT",
      "c5F17": "🎬 Serien-Englisch 600 — 6 Genres × 100 originale gesprochene Sätze (Sitcom · Büro · Liebe · Konflikt · Ermittlung · Reaktion) mit Aussprache-, Bedeutungs- und Situationstipps in 10 UI-Sprachen",
      "c5Stat1": "150 Laute",
      "c5Stat2": "7.500 Wörter",
      "c5Stat3": "3.735 Muster",
      "c5Stat4": "2.000 Survival",
      "c5Stat5": "400 US vs UK",
      "c5Stat6": "300 Lehrbuch vs Real",
      "c5Stat7": "Vibe 100",
      "c5Stat8": "💘 Love 200",
      "c5Stat9": "200 Business",
      "c5Stat10": "300 Humor",
      "c5Stat11": "200 natürlich",
      "c5Stat12": "🔗 Bindewörter 315",
      "c5Stat13": "10 UI-Sprachen",
      "c5Stat14": "14 Tabs",
      "c5Stat15": "Suche 16.000",
      "c5Stat16": "Pro 🎙️ Sprache",
      "c5Stat17": "🎧 Freihändig",
      "c5Stat18": "🔁 SRS · 5-Stufen-Quiz",
      "c5Stat19": "Notruf & 9:16-Hintergrund",
      "c5Stat20": "🎟️ Klook",
      "c5Stat21": "🎬 Serien 600",
      "c5Note": "Läuft in jedem Handy-Browser — Android, iPhone, PC. 10 UI-Sprachen: 한국어 · 日本語 · 中文 · ES · VI · TH · FR · DE · ID · PT.",
      "c1Stat17": "💘 Love 200",
      "c1Stat18": "🎧 Freihändig",
      "c1Stat19": "🔗 Bindewörter 100",
      "c1Stat20": "19 Tabs",
      "c1F15": "💘 Love & Rizz 200 (jugendfrei) + 🎧 Freihändig-Radio — Koreanisch 1.0x → Bedeutung → 0.8x langsam, automatisch",
      "c1F16": "🔗 Bindewörter 100 — Konnektoren · Adverbien · Partikeln · Füllwörter · locker↔höflich-Paare, mit einer einfachen Zeile pro Karte",
      "c3Stat13": "16 Tabs",
      "c3Stat14": "Suche 16.060",
      "c3Stat15": "200 Business",
      "c3Stat16": "300 Humor",
      "c3Stat17": "200 natürlich",
      "c3F11": "💼 Business 200 — E-Mails, Meetings, Keigo, Small Talk, höfliches Ablehnen & Verhandlung",
      "c3F12": "😂 Humor & Honne/Tatemae 300 — Zwischentöne lesen, Ironie & Untertreibung",
      "c3F13": "🔄 Natürlich 200 — holpriges wörtliches Japanisch → was Muttersprachler wirklich sagen",
      "c3Stat18": "🎧 Freihändig",
      "c3Stat19": "🎟️ Klook",
      "c3Stat20": "🔗 Bindewörter 200",
      "c3F14": "🎧 Freihändig-Hören — fester Mini-Player unten, der beim Tab-Wechsel weiterspielt",
      "c3F15": "🎟️ Klook-Reiselinks — Japan-Attraktionen, Touren & Tickets direkt aus den Orts-Karten buchen",
      "c3F16": "🔗 Bindewörter 200 — Konnektoren · Adverbien · Partikeln · Füllwörter · locker↔höflich-Paare (5 Kategorien × 40), mit einer einfachen Zeile pro Karte",
      "c4Stat12": "16 Tabs",
      "c4Stat13": "Suche 16.060",
      "c4Stat14": "200 Business",
      "c4Stat15": "300 Humor",
      "c4Stat16": "200 natürlich",
      "c4Stat17": "🎧 Freihändig",
      "c4Stat18": "Pro 🎙️ Sprache",
      "c4Stat19": "🎟️ Klook",
      "c4Stat20": "🔗 Bindewörter 300",
      "c4F11": "💼 Business 200 — E-Mails, Meetings, höfliches Ablehnen & Verhandlung",
      "c4F12": "😂 Humor 300 — Zwischentöne, Ironie & Untertreibung",
      "c4F13": "🔄 Natürlich 200 — holpriges Lehrbuch-Chinesisch → was Muttersprachler wirklich sagen",
      "c4F14": "🎧 Freihändig-Hören + 🎙️ Pro-Sprachsuche",
      "c4F15": "🎟️ Klook-Reiselinks + 🌏 globale Suche über 16.060 Einträge",
      "c4F16": "🔗 Bindewörter 300 — Konnektoren · Adverbien · Partikeln · Füllwörter · locker↔höflich-Paare (5 Kategorien × 60), mit einer einfachen Zeile pro Karte",
      "foldAppsSum": "12 / 12 LIVE · 201.830 Einträge · 219.346 KI-MP3",
      "gEsTag": "SPANISCH · 10 UI-SPRACHEN",
      "gEsDesc": "MalPop Spanish — 16.050 Einträge in einer Suche: 7.000 wichtige Wörter, 4.300 Kernmuster mit Beispielen, 3.000 Survival-Sätze, 400 regionale Vergleiche, 300 Buch vs echt. 10 UI-Sprachen, KI-MP3 in Muttersprachler-Qualität.",
      "gEsS1": "Suche 16.050",
      "gEsS2": "50 Laute",
      "gEsS3": "7.000 Wörter",
      "gEsS4": "4.300 Muster",
      "gEsS5": "3.000 Survival",
      "gEsS6": "400 regional",
      "gEsS7": "300 Lehrbuch vs Real",
      "gEsS8": "100 Vibe",
      "gEsS9": "💘 Love & Rizz 200",
      "gEsS10": "🔗 Bindewörter 200",
      "gEsS11": "200 Business",
      "gEsS12": "300 Humor",
      "gEsS13": "13 Tabs",
      "gEsS14": "10 UI-Sprachen",
      "gFrTag": "FRANZÖSISCH · 10 UI-SPRACHEN",
      "gFrDesc": "MalPop French — 16.200 Einträge in einer Suche: 6.600 wichtige Wörter, 4.400 Kernmuster mit Beispielen, 4.000 Survival-Sätze, 400 regionale Vergleiche, 155 Buch vs echt. 10 UI-Sprachen, KI-MP3 in Muttersprachler-Qualität.",
      "gFrS1": "Suche 16.200",
      "gFrS2": "45 Laute",
      "gFrS3": "6.600 Wörter",
      "gFrS4": "4.400 Muster",
      "gFrS5": "4.000 Survival",
      "gFrS6": "400 regional",
      "gFrS7": "155 Lehrbuch vs Real",
      "gFrS8": "100 Vibe",
      "gFrS9": "💘 Love & Rizz 100",
      "gFrS10": "🔗 Bindewörter 200",
      "gFrS11": "200 Business",
      "gFrS12": "11 Tabs",
      "gFrS13": "10 UI-Sprachen",
      "gDeTag": "DEUTSCH · 10 UI-SPRACHEN",
      "gDeDesc": "MalPop German — 16.320 Einträge in einer Suche: 7.000 wichtige Wörter, 5.000 Kernmuster mit Beispielen, 3.000 Survival-Sätze, 400 regionale Vergleiche, 275 Buch vs echt. 10 UI-Sprachen, KI-MP3 in Muttersprachler-Qualität.",
      "gDeS1": "Suche 16.320",
      "gDeS2": "45 Laute",
      "gDeS3": "7.000 Wörter",
      "gDeS4": "5.000 Muster",
      "gDeS5": "3.000 Survival",
      "gDeS6": "400 regional",
      "gDeS7": "275 Lehrbuch vs Real",
      "gDeS8": "100 Vibe",
      "gDeS9": "💘 Love & Rizz 100",
      "gDeS10": "🔗 Bindewörter 200",
      "gDeS11": "200 Business",
      "gDeS12": "11 Tabs",
      "gDeS13": "10 UI-Sprachen",
      "gItTag": "ITALIENISCH · 10 UI-SPRACHEN",
      "gItDesc": "MalPop Italian — 16.060 Einträge in einer Suche: 6.600 wichtige Wörter, 5.200 Kernmuster mit Beispielen, 2.500 Survival-Sätze, 400 regionale Vergleiche, 300 Buch vs echt. 10 UI-Sprachen, KI-MP3 in Muttersprachler-Qualität.",
      "gItS1": "Suche 16.060",
      "gItS2": "45 Laute",
      "gItS3": "6.600 Wörter",
      "gItS4": "5.200 Muster",
      "gItS5": "2.500 Survival",
      "gItS6": "400 regional",
      "gItS7": "300 Lehrbuch vs Real",
      "gItS8": "100 Vibe",
      "gItS9": "💘 Love & Rizz 200",
      "gItS10": "🔗 Bindewörter 315",
      "gItS11": "200 Business",
      "gItS12": "100 Humor",
      "gItS13": "100 🔄 Natürlich",
      "gItS14": "13 Tabs",
      "gItS15": "10 UI-Sprachen",
      "gTlTag": "TAGALOG · 10 UI-SPRACHEN",
      "gTlDesc": "MalPop Tagalog — 16.320 Einträge in einer Suche: 7.000 wichtige Wörter, 5.000 Kernmuster mit Beispielen, 3.000 Survival-Sätze, 400 regionale Vergleiche, 275 Buch vs echt. 10 UI-Sprachen, KI-MP3 in Muttersprachler-Qualität.",
      "gTlS1": "Suche 16.320",
      "gTlS2": "45 Laute",
      "gTlS3": "7.000 Wörter",
      "gTlS4": "5.000 Muster",
      "gTlS5": "3.000 Survival",
      "gTlS6": "400 regional",
      "gTlS7": "275 Lehrbuch vs Real",
      "gTlS8": "100 Vibe",
      "gTlS9": "💘 Love & Rizz 100",
      "gTlS10": "🔗 Bindewörter 200",
      "gTlS11": "200 Business",
      "gTlS12": "11 Tabs",
      "gTlS13": "10 UI-Sprachen",
      "gViTag": "VIETNAMESISCH · 10 UI-SPRACHEN",
      "gViDesc": "MalPop Vietnamese — 16.200 Einträge in einer Suche: 7.000 wichtige Wörter, 4.000 Kernmuster mit Beispielen, 4.000 Survival-Sätze, 400 regionale Vergleiche, 155 Buch vs echt. 10 UI-Sprachen, KI-MP3 in Muttersprachler-Qualität.",
      "gViS1": "Suche 16.200",
      "gViS2": "45 Laute",
      "gViS3": "7.000 Wörter",
      "gViS4": "4.000 Muster",
      "gViS5": "4.000 Survival",
      "gViS6": "400 regional",
      "gViS7": "155 Lehrbuch vs Real",
      "gViS8": "100 Vibe",
      "gViS9": "💘 Love & Rizz 100",
      "gViS10": "🔗 Bindewörter 200",
      "gViS11": "200 Business",
      "gViS12": "11 Tabs",
      "gViS13": "10 UI-Sprachen",
      "gPtTag": "PORTUGIESISCH · 10 UI-SPRACHEN",
      "gPtDesc": "MalPop Portuguese — 16.200 Einträge in einer Suche: 7.000 wichtige Wörter, 4.300 Kernmuster mit Beispielen, 3.485 Survival-Sätze, 400 regionale Vergleiche, 270 Buch vs echt. 10 UI-Sprachen, KI-MP3 in Muttersprachler-Qualität.",
      "gPtS1": "Suche 16.200",
      "gPtS2": "45 Laute",
      "gPtS3": "7.000 Wörter",
      "gPtS4": "4.300 Muster",
      "gPtS5": "3.485 Survival",
      "gPtS6": "400 regional",
      "gPtS7": "270 Lehrbuch vs Real",
      "gPtS8": "100 Vibe",
      "gPtS9": "💘 Love & Rizz 200",
      "gPtS10": "🔗 Bindewörter 200",
      "gPtS11": "200 Business",
      "gPtS12": "11 Tabs",
      "gPtS13": "10 UI-Sprachen"
    }
  };

  /* ───────── 🎤 K-Pop Fan & Concert Korean (100) + 4-track sing-along — i18n (11 languages) ───────── */
  var KPOP_I18N = {
    "en": {
      "tabKpop": "K-Pop (100)",
      "metaHintKpop": "Tap ▶ to hear it · 1.0x / 0.75x",
      "emptyKpop": "No K-Pop lines match that filter.",
      "kpAll": "All (100)",
      "kpBias": "Bias & Stan",
      "kpConcert": "Concert",
      "kpStage": "Stage & Fancam",
      "kpTalk": "Fan Talk",
      "kpopNote": "Original fan lines — no artist names or song lyrics",
      "songKicker": "🎤 SING-ALONG",
      "songTitle": "K-Pop Korean Sing-Along",
      "songSub": "Four short original songs made for MalPop — pick a track and sing along",
      "songPlay": "Play",
      "songPause": "Pause",
      "songLyrics": "Sing-along lyrics",
      "songNote": "Original songs made for MalPop — 100% original",
      "songTrackLabel": "Track",
      "songT1": "Say Hi & React",
      "songT1s": "Greetings · reactions",
      "songT2": "Cafe & Shopping",
      "songT2s": "Ordering · paying",
      "songT3": "Concert & Love",
      "songT3s": "Cheering · love",
      "songT4": "5-Region Dialect Rap",
      "songT4s": "Seoul · Busan · Jeolla · Chungcheong · Jeju",
      "kpopKicker": "🎤 K-POP FAN & CONCERT KOREAN · TAP TO HEAR",
      "kpopTitle": "🎤 K-Pop Fan & Concert Korean (100)",
      "kpopSub": "100 original fandom & concert lines — biases, ticketing, encores, fancams and fan talk. Pick a card and hear it in real Korean — 1.0x or 0.75x slow.",
      "showAllKpop": "Show all 100 ↓",
      "spotKindKpop": "K-Pop Fan Line"
    },
    "ja": {
      "tabKpop": "K-Pop (100)",
      "metaHintKpop": "▶ をタップして聞く · 1.0x / 0.75x",
      "emptyKpop": "条件に合うK-POPフレーズがありません。",
      "kpAll": "すべて (100)",
      "kpBias": "推し・ファン生活",
      "kpConcert": "コンサート",
      "kpStage": "ステージ・直カム",
      "kpTalk": "ファンからひとこと",
      "kpopNote": "オリジナルのファン表現 — アーティスト名・歌詞の引用はありません",
      "songKicker": "🎤 一緒に歌おう",
      "songTitle": "K-POP韓国語 歌って覚えるミニプレイリスト",
      "songSub": "著作権フリーのオリジナル曲が4曲。トラックを選んで一緒に歌おう",
      "songPlay": "再生",
      "songPause": "一時停止",
      "songLyrics": "歌詞（一緒に歌おう）",
      "songNote": "MalPopのためのオリジナル曲 — 著作権フリー",
      "songTrackLabel": "トラック",
      "songT1": "あいさつ＆リアクション",
      "songT1s": "あいさつ・リアクション",
      "songT2": "カフェ＆ショッピング",
      "songT2s": "注文・支払い",
      "songT3": "コンサート＆ラブ",
      "songT3s": "応援・愛",
      "songT4": "5地域方言ラップ",
      "songT4s": "ソウル・釜山・全羅・忠清・済州",
      "kpopKicker": "🎤 K-POPファン＆コンサート韓国語 · 押して聴く",
      "kpopTitle": "🎤 K-POPファン＆コンサート韓国語 (100)",
      "kpopSub": "オリジナルのファン・コンサート表現100選 — 推し、チケット争奪戦、アンコール、直カム、ファンの言葉。カードを押して本物の韓国語で聴こう。",
      "showAllKpop": "100件すべて表示 ↓",
      "spotKindKpop": "K-POPファンの一言"
    },
    "zh": {
      "tabKpop": "K-Pop (100)",
      "metaHintKpop": "點 ▶ 聆聽 · 1.0x / 0.75x",
      "emptyKpop": "沒有符合條件的 K-POP 句子。",
      "kpAll": "全部 (100)",
      "kpBias": "本命・追星",
      "kpConcert": "演唱會",
      "kpStage": "舞台・直拍",
      "kpTalk": "粉絲的話",
      "kpopNote": "原創粉絲表達 — 不含藝人名與歌詞",
      "songKicker": "🎤 跟唱",
      "songTitle": "K-POP 韓語跟唱小歌單",
      "songSub": "4 首原創、無版權問題的短歌 — 選一首一起唱",
      "songPlay": "播放",
      "songPause": "暫停",
      "songLyrics": "跟唱歌詞",
      "songNote": "MalPop 原創歌曲 — 100% 無版權",
      "songTrackLabel": "曲目",
      "songT1": "打招呼＆反應",
      "songT1s": "問候・反應",
      "songT2": "咖啡廳＆購物",
      "songT2s": "點餐・付款",
      "songT3": "演唱會＆愛",
      "songT3s": "應援・愛",
      "songT4": "五地區方言饒舌",
      "songT4s": "首爾・釜山・全羅・忠清・濟州",
      "kpopKicker": "🎤 K-POP 粉絲＆演唱會韓語 · 點擊聆聽",
      "kpopTitle": "🎤 K-POP 粉絲＆演唱會韓語 (100)",
      "kpopSub": "100 句原創粉絲＆演唱會用語 — 本命、搶票、安可、直拍、粉絲心聲。點一張卡片，用真實韓語聽聽看。",
      "showAllKpop": "顯示全部 100 句 ↓",
      "spotKindKpop": "K-POP 粉絲用語"
    },
    "es": {
      "tabKpop": "K-Pop (100)",
      "metaHintKpop": "Toca ▶ para oírlo · 1.0x / 0.75x",
      "emptyKpop": "Ninguna frase K-Pop coincide con ese filtro.",
      "kpAll": "Todos (100)",
      "kpBias": "Bias y fan",
      "kpConcert": "Concierto",
      "kpStage": "Escenario y fancam",
      "kpTalk": "Palabras de fan",
      "kpopNote": "Frases originales de fan — sin nombres de artistas ni letras de canciones",
      "songKicker": "🎤 CANTA CON NOSOTROS",
      "songTitle": "K-Pop Coreano: canta y aprende",
      "songSub": "Cuatro canciones originales cortas de MalPop — elige una y canta",
      "songPlay": "Reproducir",
      "songPause": "Pausa",
      "songLyrics": "Letra para cantar",
      "songNote": "Canciones originales creadas para MalPop — 100 % originales",
      "songTrackLabel": "Pista",
      "songT1": "Saluda y reacciona",
      "songT1s": "Saludos · reacciones",
      "songT2": "Café y compras",
      "songT2s": "Pedir · pagar",
      "songT3": "Concierto y amor",
      "songT3s": "Ánimo · amor",
      "songT4": "Rap de dialectos de 5 regiones",
      "songT4s": "Seúl · Busan · Jeolla · Chungcheong · Jeju",
      "kpopKicker": "🎤 COREANO DE FAN Y CONCIERTO K-POP · TOCA PARA OÍR",
      "kpopTitle": "🎤 Coreano de fan y concierto K-Pop (100)",
      "kpopSub": "100 frases originales de fandom y conciertos — bias, entradas, encores, fancams y palabras de fan. Toca una tarjeta y escucha coreano real.",
      "showAllKpop": "Mostrar las 100 ↓",
      "spotKindKpop": "Frase de fan K-Pop"
    },
    "id": {
      "tabKpop": "K-Pop (100)",
      "metaHintKpop": "Ketuk ▶ untuk mendengar · 1.0x / 0.75x",
      "emptyKpop": "Tidak ada frasa K-Pop yang cocok dengan filter itu.",
      "kpAll": "Semua (100)",
      "kpBias": "Bias & Stan",
      "kpConcert": "Konser",
      "kpStage": "Panggung & Fancam",
      "kpTalk": "Kata Fan",
      "kpopNote": "Ungkapan fan orisinal — tanpa nama artis atau lirik lagu",
      "songKicker": "🎤 NYANYI BARENG",
      "songTitle": "Nyanyi Bareng K-Pop Korea",
      "songSub": "Empat lagu orisinal pendek bebas hak cipta — pilih trek dan nyanyi bareng",
      "songPlay": "Putar",
      "songPause": "Jeda",
      "songLyrics": "Lirik untuk bernyanyi",
      "songNote": "Lagu orisinal untuk MalPop — 100% bebas hak cipta",
      "songTrackLabel": "Trek",
      "songT1": "Sapa & Reaksi",
      "songT1s": "Sapaan · reaksi",
      "songT2": "Kafe & Belanja",
      "songT2s": "Pesan · bayar",
      "songT3": "Konser & Cinta",
      "songT3s": "Sorak · cinta",
      "songT4": "Rap Dialek 5 Daerah",
      "songT4s": "Seoul · Busan · Jeolla · Chungcheong · Jeju",
      "kpopKicker": "🎤 BAHASA KOREA FAN & KONSER K-POP · KETUK UNTUK DENGAR",
      "kpopTitle": "🎤 Bahasa Korea Fan & Konser K-Pop (100)",
      "kpopSub": "100 ungkapan orisinal fandom & konser — bias, tiket, encore, fancam, dan kata fan. Ketuk kartu dan dengar bahasa Korea asli.",
      "showAllKpop": "Tampilkan semua 100 ↓",
      "spotKindKpop": "Frasa Fan K-Pop"
    },
    "vi": {
      "tabKpop": "K-Pop (100)",
      "metaHintKpop": "Nhấn ▶ để nghe · 1.0x / 0.75x",
      "emptyKpop": "Không có câu K-Pop nào khớp bộ lọc.",
      "kpAll": "Tất cả (100)",
      "kpBias": "Bias & Fan",
      "kpConcert": "Buổi concert",
      "kpStage": "Sân khấu & Fancam",
      "kpTalk": "Lời fan nói",
      "kpopNote": "Lời fan nguyên bản — không có tên nghệ sĩ hay lời bài hát",
      "songKicker": "🎤 HÁT CÙNG",
      "songTitle": "Hát cùng K-Pop tiếng Hàn",
      "songSub": "Bốn bài hát ngắn nguyên bản, không bản quyền — chọn bài và hát cùng nhé",
      "songPlay": "Phát",
      "songPause": "Tạm dừng",
      "songLyrics": "Lời hát cùng",
      "songNote": "Bài hát nguyên bản làm cho MalPop — 100% không bản quyền",
      "songTrackLabel": "Bài hát",
      "songT1": "Chào & Phản ứng",
      "songT1s": "Chào hỏi · phản ứng",
      "songT2": "Cà phê & Mua sắm",
      "songT2s": "Gọi món · thanh toán",
      "songT3": "Concert & Tình yêu",
      "songT3s": "Cổ vũ · yêu thương",
      "songT4": "Rap phương ngữ 5 vùng",
      "songT4s": "Seoul · Busan · Jeolla · Chungcheong · Jeju",
      "kpopKicker": "🎤 TIẾNG HÀN FAN & CONCERT K-POP · NHẤN ĐỂ NGHE",
      "kpopTitle": "🎤 Tiếng Hàn Fan & Concert K-Pop (100)",
      "kpopSub": "100 câu nguyên bản về fandom & concert — bias, săn vé, encore, fancam và lời fan. Chạm vào thẻ và nghe tiếng Hàn thật.",
      "showAllKpop": "Xem tất cả 100 ↓",
      "spotKindKpop": "Câu fan K-Pop"
    },
    "ko": {
      "tabKpop": "K-Pop (100)",
      "metaHintKpop": "▶를 눌러 듣기 · 1.0x / 0.75x",
      "emptyKpop": "조건에 맞는 K-POP 문장이 없어요.",
      "kpAll": "전체 (100)",
      "kpBias": "최애·덕질",
      "kpConcert": "콘서트",
      "kpStage": "무대·직캠",
      "kpTalk": "팬 마음",
      "kpopNote": "오리지널 팬 표현 — 실재 아티스트명·가사 인용 없음",
      "songKicker": "🎤 같이 부르기",
      "songTitle": "K-POP 한국어 따라 부르기",
      "songSub": "짧은 오리지널 무저작권 노래 4곡 — 트랙을 골라 같이 불러 보세요",
      "songPlay": "재생",
      "songPause": "일시정지",
      "songLyrics": "따라 부르기 가사",
      "songNote": "MalPop을 위해 만든 오리지널 곡 — 100% 저작권 프리",
      "songTrackLabel": "트랙",
      "songT1": "인사 & 리액션",
      "songT1s": "인사 · 리액션",
      "songT2": "카페 & 쇼핑",
      "songT2s": "주문 · 결제",
      "songT3": "콘서트 & 사랑",
      "songT3s": "응원 · 사랑",
      "songT4": "5지역 사투리 랩",
      "songT4s": "서울 · 부산 · 전라 · 충청 · 제주",
      "kpopKicker": "🎤 K-POP 덕질·콘서트 한국어 · 눌러서 듣기",
      "kpopTitle": "🎤 K-Pop 덕질・콘서트 한국어 (100)",
      "kpopSub": "덕질·콘서트에서 쓰는 오리지널 100문장 — 최애, 티켓팅, 앙코르, 직캠, 팬 마음까지. 카드를 눌러 진짜 한국어로 들어 보세요.",
      "showAllKpop": "100개 모두 보기 ↓",
      "spotKindKpop": "K-POP 덕질 한마디"
    },
    "th": {
      "tabKpop": "K-Pop (100)",
      "metaHintKpop": "แตะ ▶ เพื่อฟัง · 1.0x / 0.75x",
      "emptyKpop": "ไม่มีประโยค K-Pop ที่ตรงกับตัวกรอง",
      "kpAll": "ทั้งหมด (100)",
      "kpBias": "ไบแอส & แฟนคลับ",
      "kpConcert": "คอนเสิร์ต",
      "kpStage": "เวที & แฟนแคม",
      "kpTalk": "คำจากแฟน",
      "kpopNote": "คำสแลงแฟนคลับออริจินัล — ไม่มีชื่อศิลปินหรือเนื้อเพลง",
      "songKicker": "🎤 ร้องตาม",
      "songTitle": "ร้องเพลงเกาหลีสไตล์ K-Pop",
      "songSub": "เพลงสั้นออริจินัล 4 เพลง ไม่มีลิขสิทธิ์ — เลือกแทร็กแล้วร้องตามได้เลย",
      "songPlay": "เล่น",
      "songPause": "หยุด",
      "songLyrics": "เนื้อเพลงร้องตาม",
      "songNote": "เพลงออริจินัลสำหรับ MalPop — ไม่มีลิขสิทธิ์ 100%",
      "songTrackLabel": "แทร็ก",
      "songT1": "ทักทาย & รีแอ็ก",
      "songT1s": "ทักทาย · รีแอ็ก",
      "songT2": "คาเฟ่ & ช้อปปิง",
      "songT2s": "สั่ง · จ่ายเงิน",
      "songT3": "คอนเสิร์ต & ความรัก",
      "songT3s": "เชียร์ · ความรัก",
      "songT4": "แร็ปภาษาถิ่น 5 ภาค",
      "songT4s": "โซล · ปูซาน · ชอลลา · ชุงชอง · เชจู",
      "kpopKicker": "🎤 ภาษาเกาหลีแฟนคลับ & คอนเสิร์ต K-POP · แตะเพื่อฟัง",
      "kpopTitle": "🎤 ภาษาเกาหลีแฟนคลับ & คอนเสิร์ต K-Pop (100)",
      "kpopSub": "100 ประโยคออริจินัลของแฟนคลับและคอนเสิร์ต — ไบแอส จองตั๋ว อังกอร์ แฟนแคม และคำจากแฟน แตะการ์ดเพื่อฟังภาษาเกาหลีจริง",
      "showAllKpop": "แสดงทั้งหมด 100 ↓",
      "spotKindKpop": "ประโยคแฟน K-Pop"
    },
    "pt": {
      "tabKpop": "K-Pop (100)",
      "metaHintKpop": "Toque ▶ para ouvir · 1.0x / 0.75x",
      "emptyKpop": "Nenhuma frase K-Pop corresponde a esse filtro.",
      "kpAll": "Todos (100)",
      "kpBias": "Bias & Fã",
      "kpConcert": "Show",
      "kpStage": "Palco & Fancam",
      "kpTalk": "Recado de fã",
      "kpopNote": "Frases originais de fã — sem nomes de artistas nem letras de músicas",
      "songKicker": "🎤 CANTO JUNTOS",
      "songTitle": "K-Pop Coreano para Cantar",
      "songSub": "Quatro músicas originais curtas do MalPop — escolha uma e cante junto",
      "songPlay": "Tocar",
      "songPause": "Pausar",
      "songLyrics": "Letra para cantar junto",
      "songNote": "Músicas originais feitas para o MalPop — 100% originais",
      "songTrackLabel": "Faixa",
      "songT1": "Oi & Reaja",
      "songT1s": "Saudações · reações",
      "songT2": "Café & Compras",
      "songT2s": "Pedir · pagar",
      "songT3": "Show & Amor",
      "songT3s": "Torcida · amor",
      "songT4": "Rap de dialetos das 5 regiões",
      "songT4s": "Seul · Busan · Jeolla · Chungcheong · Jeju",
      "kpopKicker": "🎤 COREANO DE FÃ E SHOW K-POP · TOQUE PARA OUVIR",
      "kpopTitle": "🎤 Coreano de fã e show K-Pop (100)",
      "kpopSub": "100 frases originais de fandom e shows — bias, ingressos, encore, fancams e recados de fã. Toque num card e ouça coreano de verdade.",
      "showAllKpop": "Mostrar todos os 100 ↓",
      "spotKindKpop": "Frase de fã K-Pop"
    },
    "fr": {
      "tabKpop": "K-Pop (100)",
      "metaHintKpop": "Appuyez sur ▶ pour écouter · 1.0x / 0.75x",
      "emptyKpop": "Aucune phrase K-Pop ne correspond à ce filtre.",
      "kpAll": "Tout (100)",
      "kpBias": "Bias & Fan",
      "kpConcert": "Concert",
      "kpStage": "Scène & Fancam",
      "kpTalk": "Paroles de fan",
      "kpopNote": "Expressions de fan originales — sans noms d'artistes ni paroles de chansons",
      "songKicker": "🎤 CHANTONS ENSEMBLE",
      "songTitle": "K-Pop coréen à chanter",
      "songSub": "Quatre chansons originales courtes de MalPop — choisissez une piste et chantez",
      "songPlay": "Lire",
      "songPause": "Pause",
      "songLyrics": "Paroles à chanter",
      "songNote": "Chansons originales créées pour MalPop — 100 % originales",
      "songTrackLabel": "Piste",
      "songT1": "Salut & Réaction",
      "songT1s": "Salutations · réactions",
      "songT2": "Café & Shopping",
      "songT2s": "Commander · payer",
      "songT3": "Concert & Amour",
      "songT3s": "Encouragement · amour",
      "songT4": "Rap des 5 dialectes régionaux",
      "songT4s": "Séoul · Busan · Jeolla · Chungcheong · Jeju",
      "kpopKicker": "🎤 CORÉEN DES FANS & CONCERTS K-POP · TOUCHEZ POUR ÉCOUTER",
      "kpopTitle": "🎤 Coréen des fans & concerts K-Pop (100)",
      "kpopSub": "100 phrases originales de fandom et de concerts — bias, billetterie, encore, fancams et paroles de fans. Touchez une carte et écoutez du vrai coréen.",
      "showAllKpop": "Afficher toutes les 100 ↓",
      "spotKindKpop": "Phrase de fan K-Pop"
    },
    "de": {
      "tabKpop": "K-Pop (100)",
      "metaHintKpop": "Tippe ▶ zum Anhören · 1.0x / 0.75x",
      "emptyKpop": "Keine K-Pop-Zeile passt zu diesem Filter.",
      "kpAll": "Alle (100)",
      "kpBias": "Bias & Fan",
      "kpConcert": "Konzert",
      "kpStage": "Bühne & Fancam",
      "kpTalk": "Fan-Worte",
      "kpopNote": "Eigene Fan-Zeilen – keine Künstlernamen oder Songtexte",
      "songKicker": "🎤 MITSINGEN",
      "songTitle": "K-Pop-Koreanisch zum Mitsingen",
      "songSub": "Vier kurze eigene, rechtefreie Lieder – wähle einen Track und sing mit",
      "songPlay": "Abspielen",
      "songPause": "Pause",
      "songLyrics": "Mitsing-Text",
      "songNote": "Eigene Lieder für MalPop – 100 % rechtefrei",
      "songTrackLabel": "Titel",
      "songT1": "Hallo & Reaktion",
      "songT1s": "Begrüßung · Reaktion",
      "songT2": "Café & Shopping",
      "songT2s": "Bestellen · zahlen",
      "songT3": "Konzert & Liebe",
      "songT3s": "Anfeuern · Liebe",
      "songT4": "Dialekt-Rap aus 5 Regionen",
      "songT4s": "Seoul · Busan · Jeolla · Chungcheong · Jeju",
      "kpopKicker": "🎤 K-POP-FAN- & KONZERT-KOREANISCH · TIPPEN ZUM ANHÖREN",
      "kpopTitle": "🎤 K-Pop-Fan- & Konzert-Koreanisch (100)",
      "kpopSub": "100 eigene Fandom- & Konzert-Sätze — Bias, Ticketing, Encore, Fancams und Fan-Worte. Tipp eine Karte an und hör echtes Koreanisch.",
      "showAllKpop": "Alle 100 anzeigen ↓",
      "spotKindKpop": "K-Pop-Fan-Zeile"
    }
  };
  Object.keys(KPOP_I18N).forEach(function (code) {
    if (!I18N[code]) return;
    Object.keys(KPOP_I18N[code]).forEach(function (key) { I18N[code][key] = KPOP_I18N[code][key]; });
  });

  var HTML_LANG = { en: 'en', ja: 'ja', zh: 'zh-Hant', es: 'es', id: 'id', vi: 'vi', ko: 'ko', th: 'th', pt: 'pt-BR', fr: 'fr', de: 'de' };

  /* ───────── Teaser data — verbatim from play-apps/malpop-korean/www/data-dialects.js ───────── */
  var REGION_ORDER = ['seoul', 'gyeongsang', 'jeolla', 'chungcheong', 'jeju'];
  var REGIONS = {
    seoul: {
      cls: 'r-seoul', flag: '🏙️',
      name: { en: 'Seoul · Standard', ja: 'ソウル・標準語', zh: '首爾・標準語', ko: '서울 · 표준어', es: 'Seúl · Estándar', id: 'Seoul · Standar', vi: 'Seoul · Chuẩn' , th: 'โซล · มาตรฐาน', pt: 'Seul · Padrão', fr: 'Séoul · Standard', de: 'Seoul · Standard'},
      vibe: { en: 'Clean & neutral', ja: 'きれいで中立', zh: '乾淨中性', ko: '깔끔하고 표준적인 말투', es: 'Claro y neutro', id: 'Bersih & netral', vi: 'Gọn gàng & trung tính' , th: 'ใสและเป็นกลาง', pt: 'Claro e neutro', fr: 'Clair et neutre', de: 'Klar und neutral'}
    },
    gyeongsang: {
      cls: 'r-busan', flag: '🌊',
      name: { en: 'Busan · Gyeongsang', ja: '釜山・慶尚道', zh: '釜山・慶尚道', ko: '부산 · 경상도', es: 'Busan · Gyeongsang', id: 'Busan · Gyeongsang', vi: 'Busan · Gyeongsang' , th: 'ปูซาน · คยองซัง', pt: 'Busan · Gyeongsang', fr: 'Busan · Gyeongsang', de: 'Busan · Gyeongsang'},
      vibe: { en: 'Bold & warm-hearted', ja: '直球で心は熱い', zh: '直率又熱情', ko: '시원하고 정감 있는 말투', es: 'Directo y cálido', id: 'Blak-blakan & hangat', vi: 'Thẳng thắn & ấm áp' , th: 'ชัดเจนและอบอุ่นใจ', pt: 'Direto e caloroso', fr: 'Direct et chaleureux', de: 'Direkt und herzlich'}
    },
    jeolla: {
      cls: 'r-jeolla', flag: '🌾',
      name: { en: 'Jeolla', ja: '全羅道', zh: '全羅道', ko: '전라도', es: 'Jeolla', id: 'Jeolla', vi: 'Jeolla' , th: 'ชอลลา', pt: 'Jeolla', fr: 'Jeolla', de: 'Jeolla'},
      vibe: { en: 'Melodic & affectionate', ja: 'おだやかで情が深い', zh: '柔和又深情', ko: '정겹고 구수한 전라도 말투', es: 'Melódico y cariñoso', id: 'Lembut & penuh sayang', vi: 'Ngọt ngào & trìu mến' , th: 'ไพเราะและอบอุ่น', pt: 'Melódico e carinhoso', fr: 'Mélodieux et affectueux', de: 'Melodisch und herzlich'}
    },
    chungcheong: {
      cls: 'r-chungcheong', flag: '🍃',
      name: { en: 'Chungcheong', ja: '忠清道', zh: '忠清道', ko: '충청도', es: 'Chungcheong', id: 'Chungcheong', vi: 'Chungcheong' , th: 'ชุงชอง', pt: 'Chungcheong', fr: 'Chungcheong', de: 'Chungcheong'},
      vibe: { en: 'Slow & easygoing', ja: 'のんびりマイペース', zh: '慢悠悠又從容', ko: '느긋하고 여유로운 충청도 말투', es: 'Lento y relajado', id: 'Lambat & santai', vi: 'Chậm rãi & thong thả' , th: 'ช้าและสบาย ๆ', pt: 'Lento e tranquilo', fr: 'Lent et décontracté', de: 'Langsam und entspannt'}
    },
    jeju: {
      cls: 'r-jeju', flag: '🍊',
      name: { en: 'Jeju', ja: '済州島', zh: '濟州島', ko: '제주', es: 'Jeju', id: 'Jeju', vi: 'Jeju' , th: 'เชจู', pt: 'Jeju', fr: 'Jeju', de: 'Jeju'},
      vibe: { en: 'Soft island speech', ja: '島のやわらかな言葉', zh: '溫柔的島嶼腔', ko: '정겹고 독특한 섬 사투리', es: 'Habla suave de isla', id: 'Halus khas pulau', vi: 'Giọng đảo nhẹ nhàng' , th: 'สำเนียงเกาะที่อ่อนโยน', pt: 'Fala suave de ilha', fr: 'Parler doux de l\'île', de: 'Weiche Inselsprache'}
    }
  };

  /* ───────── 1,220-line catalog (catalog-data.js): 500 slang + 600 K-cinema + 100 K-Pop + 4 phrases × 5 regions ───────── */
  var CATALOG = window.MALPOP_CATALOG || { previewCount: 6, slang: [], cinema: [], kpop: [], phrases: [] };
  var PHRASES = CATALOG.phrases || [];
  var PREVIEW_COUNT = CATALOG.previewCount || 6;

  /* ───────── State & helpers ───────── */
  var lang = 'en';
  var phraseIdx = 0;
  var regionId = 'seoul';
  var speaking = false;
  var speakTimer = null;
  var activeBtn = null;
  var audioEl = null;
  var audioRate = 1;
  var pendingFallback = null;
  var spotItem = null;
  var lastPickKey = null;
  var filters = { slang: { cat: 'all', expanded: false }, cinema: { cat: 'all', expanded: false }, kpop: { cat: 'all', expanded: false } };

  function $(sel) { return document.querySelector(sel); }
  function $$(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }
  function t(key) { return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key; }

  function pickLang(map, lg) {
    return (map && (map[lg] || map.en)) || '';
  }

  function escHtml(v) {
    return String(v == null ? '' : v)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function cardPhon(it) {
    if (lang === 'ja') return it.kana;
    if (lang === 'zh') return it.zhPhon;
    if (lang === 'ko') return '외국인 발음: ' + it.easy;
    return it.easy;
  }

  /* ───────── Catalog cards (rendered from catalog-data.js — index.html stays light) ─────────
     Bundled MP3s exist for slang #001–#200 and cinema #1–#300. The newest lines — slang 201–500
     & cinema 301–600 — ship without an MP3 and are spoken through the browser's Korean voice
     (Web Speech ko-KR) instead: no audio file is requested, so there is no 404. */
  function hasClip(it, kind) {
    var clip = (it && it.clip) || '';
    if (!clip) return false;
    if (kind === 'slang') {
      var ms = /^slang-(\d+)\.mp3$/.exec(clip);
      return !ms || Number(ms[1]) <= 200;
    }
    if (kind === 'cinema') {
      var mc = /^cinema-(\d+)\.mp3$/.exec(clip);
      return !mc || Number(mc[1]) <= 300;
    }
    return true;
  }

  function itemCardHTML(it, kind) {
    var isCinema = kind === 'cinema';
    var clip = hasClip(it, kind) ? it.clip : '';
    var cls = 'slang-card ' + (isCinema ? 'cinema-card ' : '') + (it.theme || (isCinema ? 's-ink' : 's-coral'));
    return '<article class="' + escHtml(cls) + '" data-slang="' + escHtml(it.id) + '" data-clip="' + escHtml(clip) + '"' + (clip ? '' : ' data-tts="1"') + ' data-cat="' + escHtml(it.cat) + '" data-ko="' + escHtml(it.ko) + '" data-easy="' + escHtml(it.easy) + '" data-kana="' + escHtml(it.kana) + '" data-zh="' + escHtml(it.zhPhon) + '">' +
      '<div class="sl-top"><span class="sl-emoji" aria-hidden="true">' + escHtml(it.emoji) + '</span><span class="sl-tag">' + escHtml(pickLang(it.tag, lang)) + '</span><span class="sl-wave"><i></i><i></i><i></i><i></i><i></i></span></div>' +
      '<div class="sl-hangul notranslate" lang="ko" translate="no">' + escHtml(it.ko) + '</div>' +
      '<div class="sl-phon notranslate" translate="no">' + escHtml(cardPhon(it)) + '</div>' +
      '<div class="sl-meaning" translate="no">' + escHtml(pickLang(it.meaning, lang)) + '</div>' +
      '<div class="sl-controls">' +
        '<button class="play-btn play-main sl-play" type="button" data-rate="1.0"><span class="pb-ico" aria-hidden="true">▶</span> <span data-i18n="sPlay1x">' + escHtml(t('sPlay1x')) + '</span></button>' +
        '<button class="play-btn play-slow sl-play" type="button" data-rate="0.75"><span class="pb-ico" aria-hidden="true">▶</span> <span data-i18n="sPlaySlow">' + escHtml(t('sPlaySlow')) + '</span></button>' +
      '</div>' +
    '</article>';
  }

  function renderCatalog() {
    var sg = $('#slangGrid');
    if (sg) sg.innerHTML = (CATALOG.slang || []).map(function (it) { return itemCardHTML(it, 'slang'); }).join('');
    var cn = $('#cinemaGrid');
    if (cn) cn.innerHTML = (CATALOG.cinema || []).map(function (it) { return itemCardHTML(it, 'cinema'); }).join('');
    var kg = $('#kpopGrid');
    if (kg) kg.innerHTML = (CATALOG.kpop || []).map(function (it) { return itemCardHTML(it, 'kpop'); }).join('');
  }

  function renderCatalogTexts() {
    ['slang', 'cinema', 'kpop'].forEach(function (sec) {
      var items = CATALOG[sec] || [];
      cardsOf(sec).forEach(function (card, i) {
        var it = items[i];
        if (!it) return;
        var tagEl = card.querySelector('.sl-tag');
        var meanEl = card.querySelector('.sl-meaning');
        var phonEl = card.querySelector('.sl-phon');
        if (tagEl) tagEl.textContent = pickLang(it.tag, lang);
        if (meanEl) meanEl.textContent = pickLang(it.meaning, lang);
        if (phonEl) phonEl.textContent = cardPhon(it);
      });
    });
  }

  /* ───────── 🎤 K-Pop sing-along mini-player — 4 original MalPop tracks ─────────
     assets/audio/kpop-song-01.mp3 (0:28), -02.mp3 (0:49), -03.mp3 (0:29), -04-dialects.mp3 (0:33) */
  var SONG_TRACKS = [
    { clip: 'kpop-song-01.mp3', dur: 28 },
    { clip: 'kpop-song-02.mp3', dur: 49 },
    { clip: 'kpop-song-03.mp3', dur: 29 },
    { clip: 'kpop-song-04-dialects.mp3', dur: 33 }
  ];
  var songEl = null;
  var songTrackIdx = 0;
  var songBound = false;

  function songFmt(sec) {
    sec = Math.max(0, Math.floor(Number(sec) || 0));
    return Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0');
  }
  function songDuration() {
    if (songEl && isFinite(songEl.duration) && songEl.duration > 0) return songEl.duration;
    return SONG_TRACKS[songTrackIdx].dur;
  }
  function songPaintProgress() {
    var cur = songEl ? songEl.currentTime : 0;
    var dur = songDuration();
    var pct = dur > 0 ? Math.min(100, (cur / dur) * 100) : 0;
    var fill = $('#songProgFill');
    if (fill) fill.style.width = pct + '%';
    var bar = $('#songProg');
    if (bar) {
      bar.setAttribute('aria-valuemax', String(Math.round(dur)));
      bar.setAttribute('aria-valuenow', String(Math.round(cur)));
      bar.setAttribute('aria-valuetext', songFmt(cur) + ' / ' + songFmt(dur));
    }
    var tm = $('#songTime');
    if (tm) tm.textContent = songFmt(cur) + ' / ' + songFmt(dur);
  }
  function songPaintButton() {
    var btn = $('#songPlay');
    if (!btn) return;
    var playing = !!(songEl && !songEl.paused && !songEl.ended);
    btn.classList.toggle('is-playing', playing);
    var ico = btn.querySelector('.song-play-ico');
    if (ico) ico.textContent = playing ? '❚❚' : '▶';
    var lbl = btn.querySelector('.song-play-lbl');
    if (lbl) lbl.textContent = playing ? t('songPause') : t('songPlay');
    btn.setAttribute('aria-label', (playing ? t('songPause') : t('songPlay')) + ': ' + t('songT' + (songTrackIdx + 1)));
  }
  function songPaintTrack() {
    $$('.song-track').forEach(function (b) {
      var on = Number(b.getAttribute('data-song-track')) === songTrackIdx;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    $$('[data-song-lyrics]').forEach(function (el) {
      el.hidden = Number(el.getAttribute('data-song-lyrics')) !== songTrackIdx;
    });
    var now = $('#songNowTitle');
    if (now) { now.setAttribute('data-i18n', 'songT' + (songTrackIdx + 1)); now.textContent = t('songT' + (songTrackIdx + 1)); }
    var tr = $('#songTracks');
    if (tr) tr.setAttribute('aria-label', t('songTrackLabel'));
  }
  function initSongPlayer() {
    songEl = $('#songAudio');
    if (!songEl || songBound) return;
    songBound = true;
    songEl.addEventListener('timeupdate', songPaintProgress);
    songEl.addEventListener('loadedmetadata', songPaintProgress);
    songEl.addEventListener('play', songPaintButton);
    songEl.addEventListener('pause', songPaintButton);
    songEl.addEventListener('ended', function () { songPaintButton(); songPaintProgress(); });
    songEl.addEventListener('error', function () { songPaintButton(); });
    songPaintTrack();
    songPaintProgress();
    songPaintButton();
  }
  function stopSong() {
    if (songEl && !songEl.paused) { try { songEl.pause(); } catch (e) { /* ignore */ } }
    songPaintButton();
  }
  function toggleSong() {
    if (!songEl) songEl = $('#songAudio');
    if (!songEl) return;
    if (!songEl.paused && !songEl.ended) { try { songEl.pause(); } catch (e) { /* ignore */ } songPaintButton(); return; }
    stopPlayback();
    try { songEl.currentTime = 0; } catch (e) { /* ignore */ }
    var p = null;
    try { p = songEl.play(); } catch (e) { return; }
    if (p && typeof p.then === 'function') p.catch(function () { songPaintButton(); });
  }
  function selectSongTrack(idx) {
    if (!songEl) songEl = $('#songAudio');
    if (!songEl) return;
    idx = Math.max(0, Math.min(SONG_TRACKS.length - 1, idx || 0));
    var wasPlaying = !songEl.paused && !songEl.ended;
    songTrackIdx = idx;
    songEl.src = AUDIO_BASE + SONG_TRACKS[idx].clip;
    try { songEl.load(); } catch (e) { /* ignore */ }
    songPaintTrack();
    songPaintProgress();
    if (wasPlaying) {
      stopPlayback();
      var p = null;
      try { p = songEl.play(); } catch (e) { /* ignore */ }
      if (p && typeof p.then === 'function') p.catch(function () { songPaintButton(); });
    } else {
      songPaintButton();
    }
  }

  function toast(msg) {
    var el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    window.clearTimeout(toast._timer);
    toast._timer = window.setTimeout(function () { el.classList.remove('show'); }, 3200);
  }

  /* ───────── Teaser rendering ───────── */
  function phonOf(item) {
    if (lang === 'ja') return item.kana;
    if (lang === 'zh') return item.zhPhon;
    if (lang === 'ko') return '외국인 발음: ' + item.easy;
    return item.easy;
  }
  function meaningOf(item) {
    return dialectMeaning(item, regionId);
  }
  function dialectMeaning(item, rid) {
    if (lang === 'ko') return rid === 'seoul' ? item.en : '표준어: ' + item.standard;
    return item[lang] || item.en;
  }

  function renderChips() {
    $$('#phraseChips .ph-chip').forEach(function (b) {
      var i = Number(b.getAttribute('data-phrase'));
      var active = i === phraseIdx;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', active ? 'true' : 'false');
      var txt = b.querySelector('.ph-txt');
      if (txt) txt.textContent = PHRASES[i].label[lang] || PHRASES[i].label.en;
    });
  }

  function renderRegionPills() {
    $$('#regionPills .reg-pill').forEach(function (b) {
      var id = b.getAttribute('data-region');
      var r = REGIONS[id];
      var active = id === regionId;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', active ? 'true' : 'false');
      var n = b.querySelector('.reg-name');
      var v = b.querySelector('.reg-vibe');
      if (n) n.textContent = r.name[lang] || r.name.en;
      if (v) v.textContent = r.vibe[lang] || r.vibe.en;
    });
  }

  function renderCard() {
    var item = PHRASES[phraseIdx].items[regionId];
    var reg = REGIONS[regionId];
    var card = $('#soundCard');
    card.classList.remove('r-seoul', 'r-busan', 'r-jeolla', 'r-chungcheong', 'r-jeju');
    card.classList.add(reg.cls);
    $('#scRegion').textContent = reg.flag + ' ' + (reg.name[lang] || reg.name.en);
    $('#scHangul').textContent = item.ko;
    $('#scPhon').textContent = phonOf(item);
    $('#scMeaning').textContent = meaningOf(item);
    $('#scVibe').textContent = reg.vibe[lang] || reg.vibe.en;
  }

  function renderTeaser() {
    renderChips();
    renderRegionPills();
    renderCard();
  }

  /* ───────── Audio: bundled MP3 clips (works in in-app browsers) ───────── */
  var AUDIO_BASE = 'assets/audio/';
  var REGION_AUDIO = { seoul: 'seoul', gyeongsang: 'busan', jeolla: 'jeolla', chungcheong: 'chungcheong', jeju: 'jeju' };

  function clipUrl(pi, rid) {
    return AUDIO_BASE + PHRASES[pi].clip + '-' + REGION_AUDIO[rid] + '.mp3';
  }

  function setSpeaking(on, btn) {
    var card = $('#soundCard');
    if (card) card.classList.toggle('is-speaking', !!(on && btn && card.contains(btn)));
    $$('.slang-card').forEach(function (sc) {
      sc.classList.toggle('is-speaking', !!(on && btn && sc.contains(btn)));
    });
    $$('.play-btn').forEach(function (b) {
      var isActive = on && b === btn;
      b.classList.toggle('is-playing', isActive);
      var ico = b.querySelector('.pb-ico');
      if (ico) ico.textContent = isActive ? '🔊' : '▶';
      var lbl = b.querySelector('[data-i18n]');
      if (lbl) lbl.textContent = isActive ? t('playing') : t(lbl.getAttribute('data-i18n'));
    });
    speaking = on;
    if (on) {
      activeBtn = btn || null;
    } else {
      activeBtn = null;
      window.clearTimeout(speakTimer);
      speakTimer = null;
    }
  }

  function stopPlayback() {
    pendingFallback = null;
    if (typeof whyStop === 'function') whyStop();
    if (typeof cmpAudioStop === 'function') {
      if (typeof cmpStopAll === 'function' && cmpPlaying) { try { cmpStopAll(); } catch (e) { /* ignore */ } }
      else cmpAudioStop();
    }
    if (audioEl) {
      try { audioEl.pause(); audioEl.currentTime = 0; } catch (e) { /* ignore */ }
    }
    try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) { /* ignore */ }
    if (speaking || activeBtn) setSpeaking(false, null);
  }

  function getAudio() {
    if (audioEl) return audioEl;
    if (typeof window.Audio === 'undefined') return null;
    audioEl = new window.Audio();
    audioEl.preload = 'auto';
    audioEl.addEventListener('loadedmetadata', function () {
      try { audioEl.defaultPlaybackRate = audioRate; audioEl.playbackRate = audioRate; } catch (e) { /* ignore */ }
    });
    audioEl.addEventListener('playing', function () {
      try { audioEl.playbackRate = audioRate; } catch (e) { /* ignore */ }
    });
    audioEl.addEventListener('ended', function () {
      pendingFallback = null;
      if (speaking) setSpeaking(false, null);
    });
    audioEl.addEventListener('error', function () {
      if (pendingFallback) audioFailed();
    });
    return audioEl;
  }

  function audioFailed() {
    var fb = pendingFallback;
    pendingFallback = null;
    if (speaking) setSpeaking(false, null);
    if (fb) {
      speakWebSpeech(fb.text, fb.rate, fb.btn);
    } else {
      toast(t('ttsUnsupported'));
    }
  }

  function playClip(rate, btn) {
    playAudio(clipUrl(phraseIdx, regionId), PHRASES[phraseIdx].items[regionId].ko, rate, btn);
  }

  function playAudio(src, text, rate, btn) {
    stopPlayback();
    stopSong();
    var a = getAudio();
    if (!a) { speakWebSpeech(text, rate, btn); return; }

    var fb = { text: text, rate: rate, btn: btn };
    pendingFallback = fb;
    audioRate = rate;

    try { a.pause(); } catch (e) { /* ignore */ }
    a.src = src;
    a.defaultPlaybackRate = rate;
    a.playbackRate = rate;
    try {
      a.preservesPitch = true;
      a.mozPreservesPitch = true;
      a.webkitPreservesPitch = true;
    } catch (e) { /* ignore */ }
    try { a.currentTime = 0; } catch (e) { /* ignore */ }

    setSpeaking(true, btn);

    var p = null;
    var threw = false;
    try { p = a.play(); } catch (e) { threw = true; }
    if (threw) { audioFailed(); return; }

    if (p && typeof p.then === 'function') {
      p.then(function () {
        if (pendingFallback === fb) pendingFallback = null;
      }).catch(function (err) {
        if (pendingFallback !== fb) return; // a newer tap already took over
        var name = (err && err.name) || '';
        if (name === 'NotAllowedError') { // autoplay policy blocked it — ask for another tap
          pendingFallback = null;
          setSpeaking(false, null);
          toast(t('tapAgain'));
        } else if (name !== 'AbortError') { // missing/corrupt clip → Web Speech fallback
          audioFailed();
        }
      });
    }
  }

  /* Play one catalog line: its bundled clip when available, otherwise the browser's Korean TTS voice. */
  function playItemAudio(clip, text, rate, btn) {
    if (!clip) {
      stopPlayback();
      stopSong();
      speakWebSpeech(text, rate, btn);
      return;
    }
    playAudio(AUDIO_BASE + clip, text, rate, btn);
  }

  /* ───────── Speech fallback (Web Speech API, ko-KR) — only if the MP3 fails or there is no clip ───────── */
  function speakWebSpeech(text, rate, btn) {
    var synth = window.speechSynthesis;
    var Utter = window.SpeechSynthesisUtterance;
    if (!synth || typeof Utter === 'undefined') {
      setSpeaking(false, null);
      toast(t('ttsUnsupported'));
      return;
    }
    try { synth.cancel(); } catch (e) { /* ignore */ }
    window.clearTimeout(speakTimer);

    var u = new Utter(text);
    u.lang = 'ko-KR';
    u.rate = rate;
    u.pitch = 1;
    try {
      var voices = synth.getVoices() || [];
      var ko = null;
      for (var i = 0; i < voices.length; i++) {
        if (/^ko([-_]|$)/i.test(voices[i].lang || '')) { ko = voices[i]; break; }
      }
      if (ko) u.voice = ko;
    } catch (e) { /* voices may be unavailable */ }

    var finished = false;
    function done() {
      if (finished) return;
      finished = true;
      if (speaking) setSpeaking(false, null);
    }
    u.onend = done;
    u.onerror = done;

    setSpeaking(true, btn);
    // Fallback so the UI never stays "playing" if the engine stays silent (e.g. no ko-KR voice).
    var ms = Math.max(1200, Math.round((text.length * 230) / rate) + 900);
    speakTimer = window.setTimeout(done, ms);

    try {
      synth.speak(u);
    } catch (e) {
      done();
      toast(t('ttsUnsupported'));
    }
  }

  /* ───────── Slang / K-cinema filters, show-all & random spotlight ───────── */
  var GRID_ID = { slang: 'slangGrid', cinema: 'cinemaGrid', kpop: 'kpopGrid' };
  var FILTER_ID = { slang: 'slangFilters', cinema: 'cinemaFilters', kpop: 'kpopFilters' };
  var MORE_ID = { slang: 'slangMore', cinema: 'cinemaMore', kpop: 'kpopMore' };
  var MORE_TEXT_KEY = { slang: 'showAllSlang', cinema: 'showAllCinema', kpop: 'showAllKpop' };

  function cardsOf(sec) {
    return $$('#' + (GRID_ID[sec] || 'cinemaGrid') + ' .slang-card');
  }

  function paintPills(sec) {
    var row = $('#' + (FILTER_ID[sec] || 'cinemaFilters'));
    if (!row) return;
    $$('#' + row.id + ' .f-pill').forEach(function (b) {
      var on = b.getAttribute('data-filter') === filters[sec].cat;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function applyFilter(sec) {
    var st = filters[sec];
    var cards = cardsOf(sec);
    var matching = 0;
    cards.forEach(function (c) {
      if (st.cat === 'all' || c.getAttribute('data-cat') === st.cat) matching++;
    });
    var shown = 0;
    cards.forEach(function (c) {
      var match = st.cat === 'all' || c.getAttribute('data-cat') === st.cat;
      var show = match && (st.expanded || shown < PREVIEW_COUNT);
      if (show) shown++;
      c.classList.toggle('is-hidden', !show);
    });
    paintPills(sec);
    var more = $('#' + (MORE_ID[sec] || 'cinemaMore'));
    if (more) {
      more.hidden = matching <= PREVIEW_COUNT;
      more.setAttribute('aria-expanded', st.expanded ? 'true' : 'false');
      more.textContent = st.expanded ? t('showLess') : t(MORE_TEXT_KEY[sec] || 'showAllCinema');
    }
  }

  function applyFilters() {
    applyFilter('slang');
    applyFilter('cinema');
    applyFilter('kpop');
  }

  function spotDialectParts(spot) {
    var ph = PHRASES[spot.phraseIdx];
    var reg = REGIONS[spot.regionId];
    var it = ph.items[spot.regionId];
    return {
      tag: reg.flag + ' ' + (reg.name[lang] || reg.name.en),
      ko: it.ko,
      phon: cardPhon(it),
      meaning: dialectMeaning(it, spot.regionId)
    };
  }

  function syncSpot() {
    var box = $('#spotlight');
    if (!box || box.hidden || !spotItem) return;
    var parts;
    if (spotItem.kind === 'dialect') {
      parts = spotDialectParts(spotItem);
    } else {
      var it = (CATALOG[spotItem.kind] || [])[spotItem.idx] || {};
      parts = { tag: pickLang(it.tag, lang), ko: it.ko, phon: cardPhon(it), meaning: pickLang(it.meaning, lang) };
    }
    $('#spotTag').textContent = parts.tag || '';
    $('#spotHangul').textContent = parts.ko || '';
    $('#spotPhon').textContent = parts.phon || '';
    $('#spotMeaning').textContent = parts.meaning || '';
    $('#spotKind').textContent = t(spotItem.kind === 'cinema' ? 'spotKindCinema' : (spotItem.kind === 'dialect' ? 'spotKindDialect' : (spotItem.kind === 'kpop' ? 'spotKindKpop' : 'spotKindSlang')));
  }

  var spotOpener = null;
  function openSpot() {
    var box = $('#spotlight');
    if (!box || !spotItem) return;
    if (!spotOpener) spotOpener = document.activeElement || $('#randomBtn');
    box.hidden = false;
    document.body.classList.add('spot-open');
    syncSpot();
    var play = box.querySelector('.sl-play[data-rate="1.0"]');
    if (play && play.focus) { try { play.focus({ preventScroll: true }); } catch (e) { /* ignore */ } }
  }

  function closeSpot() {
    var box = $('#spotlight');
    if (!box || box.hidden) return;
    box.hidden = true;
    document.body.classList.remove('spot-open');
    stopPlayback();
    if (spotOpener && spotOpener.focus) { try { spotOpener.focus({ preventScroll: true }); } catch (e) { /* ignore */ } }
    spotOpener = null;
  }

  /* Keep keyboard focus inside the spotlight dialog while it is open */
  function trapSpotFocus(e) {
    var box = $('#spotlight');
    if (!box || box.hidden || e.key !== 'Tab') return;
    var focusables = $$('#spotlight .spot-card button, #spotlight .spot-card a[href]').filter(function (el) { return el.offsetParent !== null; });
    if (!focusables.length) return;
    var first = focusables[0], last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  function buildRandomPool() {
    var pool = [];
    (CATALOG.slang || []).forEach(function (it, i) {
      pool.push({ kind: 'slang', idx: i, clip: hasClip(it, 'slang') ? it.clip : '', ko: it.ko, key: 'slang:' + it.id });
    });
    (CATALOG.cinema || []).forEach(function (it, i) {
      pool.push({ kind: 'cinema', idx: i, clip: hasClip(it, 'cinema') ? it.clip : '', ko: it.ko, key: 'cinema:' + it.id });
    });
    (CATALOG.kpop || []).forEach(function (it, i) {
      pool.push({ kind: 'kpop', idx: i, clip: it.clip, ko: it.ko, key: 'kpop:' + it.id });
    });
    PHRASES.forEach(function (ph, pi) {
      REGION_ORDER.forEach(function (rid) {
        var it = ph.items[rid];
        if (!it) return;
        pool.push({ kind: 'dialect', phraseIdx: pi, regionId: rid, clip: ph.clip + '-' + REGION_AUDIO[rid] + '.mp3', ko: it.ko, key: 'dialect:' + pi + ':' + rid });
      });
    });
    return pool;
  }

  function randomPick() {
    var pool = buildRandomPool();
    if (!pool.length) return;
    var choices = pool.filter(function (p) { return p.key !== lastPickKey; });
    spotItem = choices[Math.floor(Math.random() * choices.length)] || pool[0];
    lastPickKey = spotItem.key;

    $$('.slang-card.is-picked').forEach(function (c) { c.classList.remove('is-picked'); });
    if (spotItem.kind === 'dialect') {
      phraseIdx = spotItem.phraseIdx;
      regionId = spotItem.regionId;
      renderChips();
      renderRegionPills();
      renderCard();
    } else {
      var cards = cardsOf(spotItem.kind);
      var card = cards[spotItem.idx];
      var st = filters[spotItem.kind];
      if (card) {
        if (st.cat !== 'all' && card.getAttribute('data-cat') !== st.cat) st.cat = 'all';
        st.expanded = true;
        applyFilter(spotItem.kind);
        card.classList.add('is-picked');
        try { foldReveal(card); } catch (e) { /* ignore */ }
        try { card.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) { /* ignore */ }
      }
    }
    openSpot();
    var btn = $('#spotlight .sl-play[data-rate="1.0"]');
    playItemAudio(spotItem.clip, spotItem.ko, 1.0, btn);
  }

  /* ───────── Language switching ───────── */
  function applyLang(next, persist) {
    if (LANGS.indexOf(next) === -1) next = 'en';
    lang = next;
    document.documentElement.lang = HTML_LANG[lang];
    document.title = t('docTitle');
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', t('docDesc'));

    $$('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      var v = I18N[lang][k];
      if (typeof v === 'string') el.textContent = v;
    });
    $$('[data-i18n-html]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-html');
      var v = I18N[lang][k];
      if (typeof v === 'string') el.innerHTML = v;
    });
    $$('[data-i18n-aria]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-aria');
      var v = I18N[lang][k];
      if (typeof v === 'string') el.setAttribute('aria-label', v);
    });
    $$('[data-i18n-alt]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-alt');
      var v = I18N[lang][k];
      if (typeof v === 'string') el.setAttribute('alt', v);
    });
    // [🌐 {language} ▾] pill + 2-column listbox sheet (native names · coral check on the current one)
    var toggleName = $('#langToggleName');
    if (toggleName) toggleName.textContent = NATIVE_LANG_NAME[lang] || lang;
    var toggleBtn = $('#langToggle');
    if (toggleBtn) toggleBtn.setAttribute('aria-label', (LANG_PICKER_ARIA[lang] || LANG_PICKER_ARIA.en) + ' — ' + (NATIVE_LANG_NAME[lang] || lang));
    $$('.lang-opt').forEach(function (b) {
      var active = b.getAttribute('data-lang') === lang;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', active ? 'true' : 'false');
      b.setAttribute('tabindex', active ? '0' : '-1');
    });

    if (cmpPlaying) cmpStopAll();
    renderTeaser();
    renderCmpAll();
    cmpHideShare();
    renderCatalogTexts();
    applyFilters();
    syncSpot();
    songPaintTrack();
    songPaintButton();
    jinglePaint();
    if (typeof whySyncLang === 'function') whySyncLang();
    if (speaking && activeBtn) setSpeaking(true, activeBtn);
    // ✦ Anti-FOUC: the head script hid <body> while the static English HTML waited — reveal now with a 0.12s fade
    try {
      if (typeof window.__mpI18nReveal === 'function') window.__mpI18nReveal();
      var de = document.documentElement;
      if (de.classList.contains('mp-i18n-wait')) { de.classList.remove('mp-i18n-wait'); de.classList.add('mp-i18n-ready'); }
    } catch (e) { /* ignore */ }
    if (persist) { try { window.localStorage.setItem(LANG_KEY, lang); } catch (e) { /* private mode */ } }
  }


  /* ───────── 10-Country Compare Card — Play All 10 (100 situations × 10 countries × 2 variants = 2,000 phrases, lazy 85) · 11 languages ─────────
     Client-side only: Web Speech API TTS + <canvas> 1080×1920 share card. No external requests, zero upkeep. */
  var CMP_I18N = {
    en: {
      cmpKicker: "100 situations · 10 countries",
      cmpTitle: "10-Country Compare Card — Play All 10",
      cmpSub: "One phrase, ten languages at once — now 100 real-life situations in 10 categories. Pick a situation, hit Play All 10, and hear Korean → English → Japanese → Chinese → Spanish → French → German → Italian → Tagalog → Vietnamese back-to-back, each with a pronunciation tip and a one-line culture tip. The first 15 load instantly; tap a category, search, or Show all to load all 100 (2,000 original phrases).",
      cmpPlayAll: "Play All 10",
      cmpStop: "Stop",
      cmpShare: "Share Card (9:16)",
      cmpNote: "Native AI voices (MP3) — the same sound on every phone. No install, no sign-up.",
      cmpShareHead: "10 countries · 1 phrase",
      cmpShareReady: "Your 9:16 share card is ready · 1080×1920 PNG",
      cmpShareHint: "Save it, or share it straight to Instagram Stories or TikTok.",
      cmpShareNative: "Share…",
      cmpShareDl: "Download PNG",
      cmpShareClose: "Close",
      cmpShareFail: "Couldn't create the card on this browser.",
      cmpKr: "Korean",
      cmpEn: "English",
      cmpJa: "Japanese",
      cmpZh: "Chinese",
      cmpEs: "Spanish",
      cmpKrS: "Seoul · Standard",
      cmpKrD: "Busan · Dialect",
      cmpEnS: "Standard",
      cmpEnD: "Casual · Slang",
      cmpJaS: "Tokyo · Standard",
      cmpJaD: "Osaka · Kansai",
      cmpZhS: "Mandarin",
      cmpZhD: "Cantonese",
      cmpEsS: "Español · Standard",
      cmpEsD: "Latin · Casual",
      cmpFr: "French",
      cmpFrS: "Français · Standard",
      cmpFrD: "Familier · Argot",
      cmpDe: "German",
      cmpDeS: "Hochdeutsch",
      cmpDeD: "Umgangssprache · Slang",
      cmpIt: "Italian",
      cmpItS: "Italiano · Standard",
      cmpItD: "Romano · Colloquiale",
      cmpTl: "Tagalog",
      cmpTlS: "Tagalog · Standard",
      cmpTlD: "Taglish · Casual",
      cmpVi: "Vietnamese",
      cmpViS: "Hanoi · Standard",
      cmpViD: "Saigon · Casual",
      cmpS1: "Have you eaten?",
      cmpS2: "Really?",
      cmpS3: "How much is this?",
      cmpS4: "I love you",
      cmpS5: "Excuse me!",
      cmpS6: "Sorry",
      cmpS7: "Thank you",
      cmpS8: "Goodbye",
      cmpS9: "Where's the bathroom?",
      cmpS10: "Delicious!",
      cmpS11: "It's okay",
      cmpS12: "Awesome!",
      cmpS13: "I'm sleepy",
      cmpS14: "Text me",
      cmpS15: "Cheers!",
      cmpStats: "100 situations · 10 categories · 10 countries × 2 versions · 2,000 original phrases",
      cmpCatAll: "All categories",
      cmpCat0: "Greetings",
      cmpCat1: "Cafe & Food",
      cmpCat2: "Shopping & Price",
      cmpCat3: "Transport & Directions",
      cmpCat4: "Hotel & Check-in",
      cmpCat5: "Feelings & Reactions",
      cmpCat6: "Work & Plans",
      cmpCat7: "Love & Flirting",
      cmpCat8: "Emergency & Hospital",
      cmpCat9: "Trends & Celebration",
      cmpSearchPh: "Search situations — coffee, thanks",
      cmpShowAll: "Show all 100 situations ↓",
      cmpShowLess: "Show fewer ↑",
      cmpLoading: "Loading the other 85 situations…",
      cmpLoadFail: "Couldn't load the full list. Please try again.",
      cmpShowHint: "Showing 15 of 100 — tap a category, search, or Show all to load the rest.",
      cmpNoResult: "No situation matches your search.",
      cmpTipLabel: "💡 Culture tip",
      cmpRom: "Pronunciation",
      cmpSearchAria: "Search situations",
      cmpCatAria: "Situation category",
      cmpLockStat: "15 Sample · 85 Pro",
      cmpLockTitle: "🔒 Unlock All 100 Situations (2,000 Phrases) — Pro",
      cmpLockSub: "This situation is part of MalPop Pro. The first 15 situations are open as a sample — unlock all 100 (2,000 phrases) with MalPop Pro.",
      cmpLockPlay: "🌍 MalPop Pro — Coming on Google Play",
      cmpLockTag: "Pro 🔒"
    },
    ja: {
      cmpKicker: "100場面 · 10カ国",
      cmpTitle: "10カ国同時比較カード — Play All 10",
      cmpSub: "同じ一言を、10の言語で同時に — 10カテゴリー・100場面に大拡張。場面を選んで Play All 10 を押すと、韓国語 → 英語 → 日本語 → 中国語 → スペイン語 → フランス語 → ドイツ語 → イタリア語 → タガログ語 → ベトナム語の10カードが、発音ヒントと一行カルチャーメモ付きで順に再生されます。最初の15場面はすぐ表示、カテゴリー・検索・全表示で残り85場面（計2,000フレーズ）を読み込みます。",
      cmpPlayAll: "10カ国を連続再生",
      cmpStop: "停止",
      cmpShare: "共有カード (9:16)",
      cmpNote: "ネイティブAI音声（MP3）— どの端末でも同じ音。インストール・登録不要。",
      cmpShareHead: "10カ国 · ひとつの一言",
      cmpShareReady: "9:16 共有カードが完成 · 1080×1920 PNG",
      cmpShareHint: "保存したり、InstagramストーリーズやTikTokにそのまま投稿できます。",
      cmpShareNative: "共有…",
      cmpShareDl: "PNGをダウンロード",
      cmpShareClose: "閉じる",
      cmpShareFail: "このブラウザではカードを作成できませんでした。",
      cmpKr: "韓国語",
      cmpEn: "英語",
      cmpJa: "日本語",
      cmpZh: "中国語",
      cmpEs: "スペイン語",
      cmpKrS: "ソウル · 標準語",
      cmpKrD: "釜山 · 方言",
      cmpEnS: "標準",
      cmpEnD: "カジュアル · スラング",
      cmpJaS: "東京 · 標準語",
      cmpJaD: "大阪 · 関西弁",
      cmpZhS: "普通話",
      cmpZhD: "広東語",
      cmpEsS: "スペイン語 · 標準",
      cmpEsD: "ラテン · カジュアル",
      cmpFr: "フランス語",
      cmpFrS: "フランス語 · 標準",
      cmpFrD: "口語 · アルゴ",
      cmpDe: "ドイツ語",
      cmpDeS: "標準ドイツ語",
      cmpDeD: "口語 · スラング",
      cmpIt: "イタリア語",
      cmpItS: "イタリア語 · 標準",
      cmpItD: "ローマ · 口語",
      cmpTl: "タガログ語",
      cmpTlS: "タガログ語 · 標準",
      cmpTlD: "タグリッシュ · カジュアル",
      cmpVi: "ベトナム語",
      cmpViS: "ハノイ · 標準",
      cmpViD: "ホーチミン · カジュアル",
      cmpS1: "ご飯食べた？",
      cmpS2: "本当？",
      cmpS3: "これいくら？",
      cmpS4: "愛してる",
      cmpS5: "すみません！",
      cmpS6: "ごめんね",
      cmpS7: "ありがとう",
      cmpS8: "またね",
      cmpS9: "トイレはどこ？",
      cmpS10: "おいしい！",
      cmpS11: "大丈夫",
      cmpS12: "すごい！",
      cmpS13: "眠い",
      cmpS14: "連絡して",
      cmpS15: "乾杯！",
      cmpStats: "100場面 · 10カテゴリー · 10カ国 × 2バージョン · オリジナル2,000フレーズ",
      cmpCatAll: "すべてのカテゴリー",
      cmpCat0: "あいさつ",
      cmpCat1: "カフェ・食事",
      cmpCat2: "ショッピング・値段",
      cmpCat3: "交通・道案内",
      cmpCat4: "ホテル・チェックイン",
      cmpCat5: "感情・リアクション",
      cmpCat6: "仕事・約束",
      cmpCat7: "恋愛・ときめき",
      cmpCat8: "緊急・病院",
      cmpCat9: "流行・お祝い",
      cmpSearchPh: "場面検索 — コーヒー、ありがとう",
      cmpShowAll: "100場面をすべて表示 ↓",
      cmpShowLess: "折りたたむ ↑",
      cmpLoading: "残り85場面を読み込み中…",
      cmpLoadFail: "全リストを読み込めませんでした。もう一度お試しください。",
      cmpShowHint: "100場面のうち15を表示 — カテゴリー・検索・全表示で残りを読み込みます。",
      cmpNoResult: "検索に一致する場面がありません。",
      cmpTipLabel: "💡 文化メモ",
      cmpRom: "発音",
      cmpSearchAria: "場面を検索",
      cmpCatAria: "場面カテゴリー",
      cmpLockStat: "15 サンプル · 85 Pro",
      cmpLockTitle: "🔒 100場面をすべて解除（2,000フレーズ）— Pro",
      cmpLockSub: "この場面は MalPop Pro 限定です。最初の15場面はサンプル — MalPop Pro で100場面（2,000フレーズ）をすべて解除できます。",
      cmpLockPlay: "🌍 MalPop Pro — Google Play 配信予定",
      cmpLockTag: "Pro 🔒"
    },
    zh: {
      cmpKicker: "100 情境 · 10 國",
      cmpTitle: "10 國同步比較卡 — Play All 10",
      cmpSub: "同一句話，十種語言一次聽 — 擴展到 10 大類、100 個生活情境。選好情境按下 Play All 10，韓語 → 英語 → 日語 → 中文 → 西班牙語 → 法語 → 德語 → 義大利語 → 他加祿語 → 越南語，每張卡片都附發音提示與一行文化小知識。前 15 個情境立即顯示，點分類、搜尋或「顯示全部」即可載入其餘 85 個（共 2,000 句原創）。",
      cmpPlayAll: "10 國連播",
      cmpStop: "停止",
      cmpShare: "分享卡 (9:16)",
      cmpNote: "母語 AI 音檔（MP3）— 每台裝置聽到的都一樣。免安裝、免註冊。",
      cmpShareHead: "10 國 · 一句話",
      cmpShareReady: "9:16 分享卡已完成 · 1080×1920 PNG",
      cmpShareHint: "存下來，或直接分享到 Instagram 限時動態、TikTok。",
      cmpShareNative: "分享…",
      cmpShareDl: "下載 PNG",
      cmpShareClose: "關閉",
      cmpShareFail: "此瀏覽器無法產生卡片。",
      cmpKr: "韓語",
      cmpEn: "英語",
      cmpJa: "日語",
      cmpZh: "中文",
      cmpEs: "西班牙語",
      cmpKrS: "首爾 · 標準語",
      cmpKrD: "釜山 · 方言",
      cmpEnS: "標準",
      cmpEnD: "口語 · 俚語",
      cmpJaS: "東京 · 標準語",
      cmpJaD: "大阪 · 關西腔",
      cmpZhS: "普通話",
      cmpZhD: "廣東話",
      cmpEsS: "西班牙語 · 標準",
      cmpEsD: "拉丁 · 口語",
      cmpFr: "法語",
      cmpFrS: "法語 · 標準",
      cmpFrD: "口語 · 俚語",
      cmpDe: "德語",
      cmpDeS: "標準德語",
      cmpDeD: "口語 · 俚語",
      cmpIt: "義大利語",
      cmpItS: "義大利語 · 標準",
      cmpItD: "羅馬 · 口語",
      cmpTl: "他加祿語",
      cmpTlS: "他加祿語 · 標準",
      cmpTlD: "Taglish · 口語",
      cmpVi: "越南語",
      cmpViS: "河內 · 標準",
      cmpViD: "西貢 · 口語",
      cmpS1: "吃飯了嗎？",
      cmpS2: "真的嗎？",
      cmpS3: "這個多少錢？",
      cmpS4: "我愛你",
      cmpS5: "不好意思！",
      cmpS6: "對不起",
      cmpS7: "謝謝",
      cmpS8: "再見",
      cmpS9: "洗手間在哪裡？",
      cmpS10: "好吃！",
      cmpS11: "沒關係",
      cmpS12: "太棒了！",
      cmpS13: "好睏",
      cmpS14: "聯絡我",
      cmpS15: "乾杯！",
      cmpStats: "100 情境 · 10 大類 · 10 國 × 2 版本 · 2,000 句原創",
      cmpCatAll: "全部分類",
      cmpCat0: "問候・寒暄",
      cmpCat1: "咖啡・餐廳",
      cmpCat2: "購物・價格",
      cmpCat3: "交通・問路",
      cmpCat4: "飯店・入住",
      cmpCat5: "情緒・反應",
      cmpCat6: "職場・約定",
      cmpCat7: "戀愛・曖昧",
      cmpCat8: "緊急・醫院",
      cmpCat9: "流行・慶祝",
      cmpSearchPh: "搜尋情境 — coffee、謝謝",
      cmpShowAll: "顯示全部 100 個情境 ↓",
      cmpShowLess: "收合 ↑",
      cmpLoading: "正在載入其餘 85 個情境…",
      cmpLoadFail: "無法載入完整清單，請再試一次。",
      cmpShowHint: "顯示 100 個情境中的 15 個 — 點分類、搜尋或「顯示全部」載入其餘情境。",
      cmpNoResult: "沒有符合搜尋的情境。",
      cmpTipLabel: "💡 文化小知識",
      cmpRom: "發音",
      cmpSearchAria: "搜尋情境",
      cmpCatAria: "情境分類",
      cmpLockStat: "15 個試閱 · 85 Pro",
      cmpLockTitle: "🔒 解鎖全部 100 個情境（2,000 句）— Pro",
      cmpLockSub: "此情境屬於 MalPop Pro。前 15 個情境為試閱 — 用 MalPop Pro 解鎖全部 100 個情境（2,000 句）。",
      cmpLockPlay: "🌍 MalPop Pro — 即將登陸 Google Play",
      cmpLockTag: "Pro 🔒"
    },
    es: {
      cmpKicker: "100 situaciones · 10 países",
      cmpTitle: "Tarjeta comparativa de 10 países — Play All 10",
      cmpSub: "Una frase, diez idiomas a la vez — ahora 100 situaciones reales en 10 categorías. Elige una situación, pulsa Play All 10 y escucha coreano → inglés → japonés → chino → español → francés → alemán → italiano → tagalo → vietnamita seguidos, con pista de pronunciación y un consejo cultural. Las primeras 15 cargan al instante; toca una categoría, busca o pulsa Ver todo para cargar las 100 (2,000 frases originales).",
      cmpPlayAll: "Reproducir los 10",
      cmpStop: "Parar",
      cmpShare: "Tarjeta para compartir (9:16)",
      cmpNote: "Voces nativas con IA (MP3): el mismo sonido en cualquier teléfono. Sin instalar ni registrarte.",
      cmpShareHead: "10 países · 1 frase",
      cmpShareReady: "Tu tarjeta 9:16 está lista · PNG de 1080×1920",
      cmpShareHint: "Guárdala o compártela directo en Instagram Stories o TikTok.",
      cmpShareNative: "Compartir…",
      cmpShareDl: "Descargar PNG",
      cmpShareClose: "Cerrar",
      cmpShareFail: "No se pudo crear la tarjeta en este navegador.",
      cmpKr: "Coreano",
      cmpEn: "Inglés",
      cmpJa: "Japonés",
      cmpZh: "Chino",
      cmpEs: "Español",
      cmpKrS: "Seúl · Estándar",
      cmpKrD: "Busan · Dialecto",
      cmpEnS: "Estándar",
      cmpEnD: "Casual · Slang",
      cmpJaS: "Tokio · Estándar",
      cmpJaD: "Osaka · Kansai",
      cmpZhS: "Mandarín",
      cmpZhD: "Cantonés",
      cmpEsS: "Español · Estándar",
      cmpEsD: "Latino · Casual",
      cmpFr: "Francés",
      cmpFrS: "Francés · Estándar",
      cmpFrD: "Coloquial · Argot",
      cmpDe: "Alemán",
      cmpDeS: "Hochdeutsch",
      cmpDeD: "Coloquial · Slang",
      cmpIt: "Italiano",
      cmpItS: "Italiano · Estándar",
      cmpItD: "Romano · Coloquial",
      cmpTl: "Tagalo",
      cmpTlS: "Tagalo · Estándar",
      cmpTlD: "Taglish · Casual",
      cmpVi: "Vietnamita",
      cmpViS: "Hanói · Estándar",
      cmpViD: "Saigón · Casual",
      cmpS1: "¿Has comido?",
      cmpS2: "¿En serio?",
      cmpS3: "¿Cuánto cuesta?",
      cmpS4: "Te quiero",
      cmpS5: "¡Disculpe!",
      cmpS6: "Lo siento",
      cmpS7: "Gracias",
      cmpS8: "Adiós",
      cmpS9: "¿Dónde está el baño?",
      cmpS10: "¡Delicioso!",
      cmpS11: "Está bien",
      cmpS12: "¡Increíble!",
      cmpS13: "Tengo sueño",
      cmpS14: "Escríbeme",
      cmpS15: "¡Salud!",
      cmpStats: "100 situaciones · 10 categorías · 10 países × 2 versiones · 2,000 frases originales",
      cmpCatAll: "Todas las categorías",
      cmpCat0: "Saludos",
      cmpCat1: "Café y comida",
      cmpCat2: "Compras y precio",
      cmpCat3: "Transporte y direcciones",
      cmpCat4: "Hotel y check-in",
      cmpCat5: "Emociones y reacciones",
      cmpCat6: "Trabajo y planes",
      cmpCat7: "Amor y coqueteo",
      cmpCat8: "Emergencias y hospital",
      cmpCat9: "Tendencias y celebración",
      cmpSearchPh: "Buscar situaciones — café, gracias",
      cmpShowAll: "Ver las 100 situaciones ↓",
      cmpShowLess: "Ver menos ↑",
      cmpLoading: "Cargando las otras 85 situaciones…",
      cmpLoadFail: "No se pudo cargar la lista completa. Inténtalo de nuevo.",
      cmpShowHint: "Mostrando 15 de 100 — toca una categoría, busca o pulsa Ver todo para cargar el resto.",
      cmpNoResult: "Ninguna situación coincide con tu búsqueda.",
      cmpTipLabel: "💡 Consejo cultural",
      cmpRom: "Pronunciación",
      cmpSearchAria: "Buscar situaciones",
      cmpCatAria: "Categoría de situación",
      cmpLockStat: "15 de muestra · 85 Pro",
      cmpLockTitle: "🔒 Desbloquea las 100 situaciones (2.000 frases) — Pro",
      cmpLockSub: "Esta situación es de MalPop Pro. Las primeras 15 situaciones son de muestra — desbloquea las 100 (2.000 frases) con MalPop Pro.",
      cmpLockPlay: "🌍 MalPop Pro — Muy pronto en Google Play",
      cmpLockTag: "Pro 🔒"
    },
    id: {
      cmpKicker: "100 situasi · 10 negara",
      cmpTitle: "Kartu Banding 10 Negara — Play All 10",
      cmpSub: "Satu kalimat, sepuluh bahasa sekaligus — kini 100 situasi sehari-hari dalam 10 kategori. Pilih situasi, tekan Play All 10, lalu dengar Korea → Inggris → Jepang → Mandarin → Spanyol → Prancis → Jerman → Italia → Tagalog → Vietnam berurutan, lengkap dengan petunjuk pelafalan dan satu tips budaya. 15 situasi pertama langsung tampil; ketuk kategori, cari, atau Tampilkan semua untuk memuat semuanya (2.000 frasa orisinal).",
      cmpPlayAll: "Putar Semua 10",
      cmpStop: "Berhenti",
      cmpShare: "Kartu Bagikan (9:16)",
      cmpNote: "Suara asli AI (MP3) — bunyi yang sama di semua ponsel. Tanpa instal, tanpa daftar.",
      cmpShareHead: "10 negara · 1 kalimat",
      cmpShareReady: "Kartu bagikan 9:16 siap · PNG 1080×1920",
      cmpShareHint: "Simpan, atau bagikan langsung ke Instagram Stories atau TikTok.",
      cmpShareNative: "Bagikan…",
      cmpShareDl: "Unduh PNG",
      cmpShareClose: "Tutup",
      cmpShareFail: "Kartu tidak bisa dibuat di browser ini.",
      cmpKr: "Korea",
      cmpEn: "Inggris",
      cmpJa: "Jepang",
      cmpZh: "China",
      cmpEs: "Spanyol",
      cmpKrS: "Seoul · Standar",
      cmpKrD: "Busan · Dialek",
      cmpEnS: "Standar",
      cmpEnD: "Santai · Slang",
      cmpJaS: "Tokyo · Standar",
      cmpJaD: "Osaka · Kansai",
      cmpZhS: "Mandarin",
      cmpZhD: "Kanton",
      cmpEsS: "Spanyol · Standar",
      cmpEsD: "Latin · Santai",
      cmpFr: "Prancis",
      cmpFrS: "Prancis · Standar",
      cmpFrD: "Sehari-hari · Slang",
      cmpDe: "Jerman",
      cmpDeS: "Hochdeutsch",
      cmpDeD: "Sehari-hari · Slang",
      cmpIt: "Italia",
      cmpItS: "Italia · Standar",
      cmpItD: "Romano · Sehari-hari",
      cmpTl: "Tagalog",
      cmpTlS: "Tagalog · Standar",
      cmpTlD: "Taglish · Santai",
      cmpVi: "Vietnam",
      cmpViS: "Hanoi · Standar",
      cmpViD: "Saigon · Santai",
      cmpS1: "Sudah makan?",
      cmpS2: "Serius?",
      cmpS3: "Ini berapa?",
      cmpS4: "Aku cinta kamu",
      cmpS5: "Permisi!",
      cmpS6: "Maaf",
      cmpS7: "Terima kasih",
      cmpS8: "Dadah",
      cmpS9: "Di mana toilet?",
      cmpS10: "Enak!",
      cmpS11: "Tidak apa-apa",
      cmpS12: "Keren!",
      cmpS13: "Ngantuk",
      cmpS14: "Hubungi aku",
      cmpS15: "Bersulang!",
      cmpStats: "100 situasi · 10 kategori · 10 negara × 2 versi · 2.000 frasa orisinal",
      cmpCatAll: "Semua kategori",
      cmpCat0: "Sapaan",
      cmpCat1: "Kafe & Makanan",
      cmpCat2: "Belanja & Harga",
      cmpCat3: "Transportasi & Arah",
      cmpCat4: "Hotel & Check-in",
      cmpCat5: "Perasaan & Reaksi",
      cmpCat6: "Kerja & Janji",
      cmpCat7: "Cinta & PDKT",
      cmpCat8: "Darurat & Rumah Sakit",
      cmpCat9: "Tren & Perayaan",
      cmpSearchPh: "Cari situasi — kopi, terima kasih",
      cmpShowAll: "Tampilkan semua 100 situasi ↓",
      cmpShowLess: "Tampilkan lebih sedikit ↑",
      cmpLoading: "Memuat 85 situasi lainnya…",
      cmpLoadFail: "Daftar lengkap gagal dimuat. Coba lagi.",
      cmpShowHint: "Menampilkan 15 dari 100 — ketuk kategori, cari, atau Tampilkan semua untuk memuat sisanya.",
      cmpNoResult: "Tidak ada situasi yang cocok dengan pencarian.",
      cmpTipLabel: "💡 Tips budaya",
      cmpRom: "Pelafalan",
      cmpSearchAria: "Cari situasi",
      cmpCatAria: "Kategori situasi",
      cmpLockStat: "15 sampel · 85 Pro",
      cmpLockTitle: "🔒 Buka Semua 100 Situasi (2.000 Frasa) — Pro",
      cmpLockSub: "Situasi ini bagian dari MalPop Pro. 15 situasi pertama adalah sampel — buka semua 100 (2.000 frasa) dengan MalPop Pro.",
      cmpLockPlay: "🌍 MalPop Pro — Segera di Google Play",
      cmpLockTag: "Pro 🔒"
    },
    vi: {
      cmpKicker: "100 tình huống · 10 quốc gia",
      cmpTitle: "Thẻ so sánh 10 quốc gia — Play All 10",
      cmpSub: "Một câu, mười thứ tiếng cùng lúc — nay mở rộng thành 100 tình huống thực tế trong 10 nhóm. Chọn tình huống, nhấn Play All 10 để nghe Hàn → Anh → Nhật → Trung → Tây Ban Nha → Pháp → Đức → Ý → Tagalog → Việt nối tiếp, kèm gợi ý phát âm và một mẹo văn hóa. 15 tình huống đầu hiện ngay; chạm nhóm, tìm kiếm hoặc Xem tất cả để tải đủ 100 (2.000 câu nguyên bản).",
      cmpPlayAll: "Phát cả 10",
      cmpStop: "Dừng",
      cmpShare: "Thẻ chia sẻ (9:16)",
      cmpNote: "Giọng AI bản xứ (MP3) — âm thanh giống nhau trên mọi điện thoại. Không cần cài hay đăng ký.",
      cmpShareHead: "10 quốc gia · 1 câu",
      cmpShareReady: "Thẻ chia sẻ 9:16 đã xong · PNG 1080×1920",
      cmpShareHint: "Lưu lại, hoặc chia sẻ thẳng lên Instagram Stories hay TikTok.",
      cmpShareNative: "Chia sẻ…",
      cmpShareDl: "Tải PNG",
      cmpShareClose: "Đóng",
      cmpShareFail: "Trình duyệt này không tạo được thẻ.",
      cmpKr: "Tiếng Hàn",
      cmpEn: "Tiếng Anh",
      cmpJa: "Tiếng Nhật",
      cmpZh: "Tiếng Trung",
      cmpEs: "Tiếng Tây Ban Nha",
      cmpKrS: "Seoul · Chuẩn",
      cmpKrD: "Busan · Phương ngữ",
      cmpEnS: "Chuẩn",
      cmpEnD: "Đời thường · Lóng",
      cmpJaS: "Tokyo · Chuẩn",
      cmpJaD: "Osaka · Kansai",
      cmpZhS: "Phổ thông",
      cmpZhD: "Quảng Đông",
      cmpEsS: "Tây Ban Nha · Chuẩn",
      cmpEsD: "Mỹ Latinh · Đời thường",
      cmpFr: "Tiếng Pháp",
      cmpFrS: "Tiếng Pháp · Chuẩn",
      cmpFrD: "Khẩu ngữ · Lóng",
      cmpDe: "Tiếng Đức",
      cmpDeS: "Hochdeutsch",
      cmpDeD: "Khẩu ngữ · Lóng",
      cmpIt: "Tiếng Ý",
      cmpItS: "Tiếng Ý · Chuẩn",
      cmpItD: "Roma · Khẩu ngữ",
      cmpTl: "Tagalog",
      cmpTlS: "Tagalog · Chuẩn",
      cmpTlD: "Taglish · Thân mật",
      cmpVi: "Tiếng Việt",
      cmpViS: "Hà Nội · Chuẩn",
      cmpViD: "Sài Gòn · Thân mật",
      cmpS1: "Ăn cơm chưa?",
      cmpS2: "Thật hả?",
      cmpS3: "Cái này bao nhiêu?",
      cmpS4: "Anh yêu em",
      cmpS5: "Em ơi!",
      cmpS6: "Xin lỗi",
      cmpS7: "Cảm ơn",
      cmpS8: "Tạm biệt",
      cmpS9: "Nhà vệ sinh ở đâu?",
      cmpS10: "Ngon quá!",
      cmpS11: "Không sao đâu",
      cmpS12: "Tuyệt quá!",
      cmpS13: "Buồn ngủ quá",
      cmpS14: "Nhắn tin cho tôi",
      cmpS15: "Cạn ly!",
      cmpStats: "100 tình huống · 10 nhóm · 10 quốc gia × 2 phiên bản · 2.000 câu nguyên bản",
      cmpCatAll: "Tất cả nhóm",
      cmpCat0: "Chào hỏi",
      cmpCat1: "Quán cà phê & Ăn uống",
      cmpCat2: "Mua sắm & Giá cả",
      cmpCat3: "Giao thông & Chỉ đường",
      cmpCat4: "Khách sạn & Nhận phòng",
      cmpCat5: "Cảm xúc & Phản ứng",
      cmpCat6: "Công việc & Hẹn gặp",
      cmpCat7: "Tình yêu & Thả thính",
      cmpCat8: "Khẩn cấp & Bệnh viện",
      cmpCat9: "Xu hướng & Chúc mừng",
      cmpSearchPh: "Tìm tình huống — cà phê, cảm ơn",
      cmpShowAll: "Xem tất cả 100 tình huống ↓",
      cmpShowLess: "Thu gọn ↑",
      cmpLoading: "Đang tải 85 tình huống còn lại…",
      cmpLoadFail: "Không tải được danh sách đầy đủ. Vui lòng thử lại.",
      cmpShowHint: "Đang hiển thị 15/100 — chạm nhóm, tìm kiếm hoặc Xem tất cả để tải phần còn lại.",
      cmpNoResult: "Không có tình huống nào khớp với tìm kiếm.",
      cmpTipLabel: "💡 Mẹo văn hóa",
      cmpRom: "Phát âm",
      cmpSearchAria: "Tìm tình huống",
      cmpCatAria: "Nhóm tình huống",
      cmpLockStat: "15 mẫu · 85 Pro",
      cmpLockTitle: "🔒 Mở khóa tất cả 100 tình huống (2.000 câu) — Pro",
      cmpLockSub: "Tình huống này thuộc MalPop Pro. 15 tình huống đầu tiên là bản mẫu — mở khóa cả 100 (2.000 câu) với MalPop Pro.",
      cmpLockPlay: "🌍 MalPop Pro — Sắp có trên Google Play",
      cmpLockTag: "Pro 🔒"
    },
    ko: {
      cmpKicker: "100상황 · 10개국",
      cmpTitle: "10개국 동시 비교 카드 — Play All 10",
      cmpSub: "같은 상황을 10개국 말로 한 번에 — 10개 카테고리 100상황으로 대확장 상황을 고르고 Play All 10을 누르면 한국어 → 영어 → 일본어 → 중국어 → 스페인어 → 프랑스어 → 독일어 → 이탈리아어 → 타갈로그어 → 베트남어 10장 카드가 발음 팁과 한 줄 문화 팁과 함께 차례로 재생됩니다. 처음 15상황은 바로 뜨고, 카테고리·검색·전체 보기를 누르면 나머지 85상황(총 2,000문장)이 즉시 로드돼요.",
      cmpPlayAll: "10개국 동시 재생",
      cmpStop: "멈추기",
      cmpShare: "공유 카드 (9:16)",
      cmpNote: "원어민 AI 음성(MP3) — 어떤 휴대폰에서도 같은 소리. 설치·가입 없음.",
      cmpShareHead: "10개국 · 한 문장",
      cmpShareReady: "9:16 공유 카드 완성 · 1080×1920 PNG",
      cmpShareHint: "저장하거나 인스타그램 스토리·틱톡에 바로 올려 보세요.",
      cmpShareNative: "공유…",
      cmpShareDl: "PNG 다운로드",
      cmpShareClose: "닫기",
      cmpShareFail: "이 브라우저에서는 카드를 만들 수 없습니다.",
      cmpKr: "한국어",
      cmpEn: "영어",
      cmpJa: "일본어",
      cmpZh: "중국어",
      cmpEs: "스페인어",
      cmpKrS: "서울 · 표준어",
      cmpKrD: "부산 · 사투리",
      cmpEnS: "표준",
      cmpEnD: "캐주얼 · 슬랭",
      cmpJaS: "도쿄 · 표준어",
      cmpJaD: "오사카 · 간사이벤",
      cmpZhS: "표준어 (푸퉁화)",
      cmpZhD: "광둥어",
      cmpEsS: "표준 스페인어",
      cmpEsD: "라틴 · 캐주얼",
      cmpFr: "프랑스어",
      cmpFrS: "프랑스어 · 표준",
      cmpFrD: "구어 · 속어",
      cmpDe: "독일어",
      cmpDeS: "표준 독일어",
      cmpDeD: "구어 · 속어",
      cmpIt: "이탈리아어",
      cmpItS: "이탈리아어 · 표준",
      cmpItD: "로마 · 구어",
      cmpTl: "타갈로그어",
      cmpTlS: "타갈로그어 · 표준",
      cmpTlD: "타글리시 · 캐주얼",
      cmpVi: "베트남어",
      cmpViS: "하노이 · 표준",
      cmpViD: "사이공 · 캐주얼",
      cmpS1: "밥 먹었어?",
      cmpS2: "진짜야?",
      cmpS3: "이거 얼마예요?",
      cmpS4: "사랑해",
      cmpS5: "여기요!",
      cmpS6: "미안해",
      cmpS7: "고마워",
      cmpS8: "잘 가",
      cmpS9: "화장실 어디예요?",
      cmpS10: "맛있다!",
      cmpS11: "괜찮아",
      cmpS12: "대박!",
      cmpS13: "졸려",
      cmpS14: "연락해",
      cmpS15: "건배!",
      cmpStats: "100상황 · 10개 카테고리 · 10개국 × 2변형 · 2,000 오리지널 문장",
      cmpCatAll: "전체 카테고리",
      cmpCat0: "인사·안부",
      cmpCat1: "카페·식당",
      cmpCat2: "쇼핑·가격",
      cmpCat3: "교통·길찾기",
      cmpCat4: "호텔·체크인",
      cmpCat5: "감정·리액션",
      cmpCat6: "직장·약속",
      cmpCat7: "연애·썸",
      cmpCat8: "긴급·병원",
      cmpCat9: "유행·축하",
      cmpSearchPh: "상황 검색 — 커피, 감사",
      cmpShowAll: "전체 100상황 보기 ↓",
      cmpShowLess: "접기 ↑",
      cmpLoading: "나머지 85상황 불러오는 중…",
      cmpLoadFail: "전체 목록을 불러오지 못했어요. 다시 시도해 주세요.",
      cmpShowHint: "100상황 중 15상황 표시 중 — 카테고리·검색·전체 보기를 누르면 나머지가 로드돼요.",
      cmpNoResult: "검색과 일치하는 상황이 없어요.",
      cmpTipLabel: "💡 문화 팁",
      cmpRom: "발음",
      cmpSearchAria: "상황 검색",
      cmpCatAria: "상황 카테고리",
      cmpLockStat: "15개 맛보기 · 85개 Pro",
      cmpLockTitle: "🔒 100개 상황 전체 잠금 해제 (2,000문장) — Pro",
      cmpLockSub: "이 상황은 MalPop Pro 전용이에요. 처음 15개 상황은 맛보기 — MalPop Pro로 100개 전체(2,000문장)를 열어 보세요.",
      cmpLockPlay: "🌍 MalPop Pro — Google Play 출시 예정",
      cmpLockTag: "Pro 🔒"
    },
    th: {
      cmpKicker: "100 สถานการณ์ · 10 ประเทศ",
      cmpTitle: "การ์ดเทียบ 10 ประเทศ — Play All 10",
      cmpSub: "ประโยคเดียว สิบภาษาพร้อมกัน — ขยายเป็น 100 สถานการณ์จริงใน 10 หมวด เลือกสถานการณ์แล้วกด Play All 10 เพื่อฟังเกาหลี → อังกฤษ → ญี่ปุ่น → จีน → สเปน → ฝรั่งเศส → เยอรมัน → อิตาลี → ตากาล็อก → เวียดนาม ต่อเนื่อง พร้อมคำใบ้การออกเสียงและเกร็ดวัฒนธรรมหนึ่งบรรทัด 15 สถานการณ์แรกโหลดทันที แตะหมวด ค้นหา หรือดูทั้งหมดเพื่อโหลดครบ 100 (2,000 ประโยคต้นฉบับ)",
      cmpPlayAll: "เล่นทั้ง 10",
      cmpStop: "หยุด",
      cmpShare: "การ์ดแชร์ (9:16)",
      cmpNote: "เสียง AI เจ้าของภาษา (MP3) — เสียงเหมือนกันทุกมือถือ ไม่ต้องติดตั้ง ไม่ต้องสมัคร",
      cmpShareHead: "10 ประเทศ · 1 ประโยค",
      cmpShareReady: "การ์ดแชร์ 9:16 พร้อมแล้ว · PNG 1080×1920",
      cmpShareHint: "บันทึกไว้ หรือแชร์ตรงไปที่ Instagram Stories หรือ TikTok",
      cmpShareNative: "แชร์…",
      cmpShareDl: "ดาวน์โหลด PNG",
      cmpShareClose: "ปิด",
      cmpShareFail: "เบราว์เซอร์นี้สร้างการ์ดไม่ได้",
      cmpKr: "เกาหลี",
      cmpEn: "อังกฤษ",
      cmpJa: "ญี่ปุ่น",
      cmpZh: "จีน",
      cmpEs: "สเปน",
      cmpKrS: "โซล · ภาษากลาง",
      cmpKrD: "ปูซาน · ภาษาถิ่น",
      cmpEnS: "มาตรฐาน",
      cmpEnD: "กันเอง · สแลง",
      cmpJaS: "โตเกียว · ภาษากลาง",
      cmpJaD: "โอซาก้า · คันไซ",
      cmpZhS: "จีนกลาง",
      cmpZhD: "กวางตุ้ง",
      cmpEsS: "สเปน · มาตรฐาน",
      cmpEsD: "ละติน · กันเอง",
      cmpFr: "ฝรั่งเศส",
      cmpFrS: "ฝรั่งเศส · มาตรฐาน",
      cmpFrD: "ภาษาพูด · สแลง",
      cmpDe: "เยอรมัน",
      cmpDeS: "ฮอชดอยช์",
      cmpDeD: "ภาษาพูด · สแลง",
      cmpIt: "อิตาลี",
      cmpItS: "อิตาลี · มาตรฐาน",
      cmpItD: "โรม · ภาษาพูด",
      cmpTl: "ฟิลิปปินส์",
      cmpTlS: "ตากาล็อก · มาตรฐาน",
      cmpTlD: "ทักลิช · ลำลอง",
      cmpVi: "เวียดนาม",
      cmpViS: "ฮานอย · มาตรฐาน",
      cmpViD: "ไซ่ง่อน · ลำลอง",
      cmpS1: "กินข้าวรึยัง?",
      cmpS2: "จริงเหรอ?",
      cmpS3: "อันนี้เท่าไหร่?",
      cmpS4: "รักนะ",
      cmpS5: "น้องครับ!",
      cmpS6: "ขอโทษ",
      cmpS7: "ขอบคุณ",
      cmpS8: "ลาก่อน",
      cmpS9: "ห้องน้ำอยู่ไหน?",
      cmpS10: "อร่อยมาก!",
      cmpS11: "ไม่เป็นไร",
      cmpS12: "สุดยอด!",
      cmpS13: "ง่วงนอน",
      cmpS14: "ทักมาหน่อย",
      cmpS15: "ชนแก้ว!",
      cmpStats: "100 สถานการณ์ · 10 หมวด · 10 ประเทศ × 2 แบบ · 2,000 ประโยคต้นฉบับ",
      cmpCatAll: "ทุกหมวด",
      cmpCat0: "ทักทาย",
      cmpCat1: "คาเฟ่・ร้านอาหาร",
      cmpCat2: "ช้อปปิ้ง・ราคา",
      cmpCat3: "การเดินทาง・ถามทาง",
      cmpCat4: "โรงแรม・เช็คอิน",
      cmpCat5: "อารมณ์・ปฏิกิริยา",
      cmpCat6: "ที่ทำงาน・นัดหมาย",
      cmpCat7: "ความรัก・จีบ",
      cmpCat8: "ฉุกเฉิน・โรงพยาบาล",
      cmpCat9: "เทรนด์・ฉลอง",
      cmpSearchPh: "ค้นหาสถานการณ์ — กาแฟ ขอบคุณ",
      cmpShowAll: "ดูทั้ง 100 สถานการณ์ ↓",
      cmpShowLess: "ย่อ ↑",
      cmpLoading: "กำลังโหลดอีก 85 สถานการณ์…",
      cmpLoadFail: "โหลดรายการทั้งหมดไม่สำเร็จ ลองใหม่อีกครั้ง",
      cmpShowHint: "แสดง 15 จาก 100 — แตะหมวด ค้นหา หรือดูทั้งหมดเพื่อโหลดส่วนที่เหลือ",
      cmpNoResult: "ไม่พบสถานการณ์ที่ตรงกับคำค้นหา",
      cmpTipLabel: "💡 เกร็ดวัฒนธรรม",
      cmpRom: "การออกเสียง",
      cmpSearchAria: "ค้นหาสถานการณ์",
      cmpCatAria: "หมวดสถานการณ์",
      cmpLockStat: "15 ตัวอย่าง · 85 Pro",
      cmpLockTitle: "🔒 ปลดล็อกทั้ง 100 สถานการณ์ (2,000 ประโยค) — Pro",
      cmpLockSub: "สถานการณ์นี้อยู่ใน MalPop Pro 15 สถานการณ์แรกเป็นตัวอย่าง — ปลดล็อกทั้ง 100 (2,000 ประโยค) ด้วย MalPop Pro",
      cmpLockPlay: "🌍 MalPop Pro — เร็ว ๆ นี้บน Google Play",
      cmpLockTag: "Pro 🔒"
    },
    pt: {
      cmpKicker: "100 situações · 10 países",
      cmpTitle: "Cartão comparativo de 10 países — Play All 10",
      cmpSub: "Uma frase, dez idiomas de uma vez — agora 100 situações reais em 10 categorias. Escolha a situação, toque em Play All 10 e ouça coreano → inglês → japonês → chinês → espanhol → francês → alemão → italiano → tagalo → vietnamita em sequência, com dica de pronúncia e um conselho cultural. As primeiras 15 carregam na hora; toque numa categoria, busque ou Ver tudo para carregar as 100 (2.000 frases originais).",
      cmpPlayAll: "Tocar os 10",
      cmpStop: "Parar",
      cmpShare: "Cartão para compartilhar (9:16)",
      cmpNote: "Vozes nativas de IA (MP3) — o mesmo som em qualquer celular. Sem instalar, sem cadastro.",
      cmpShareHead: "10 países · 1 frase",
      cmpShareReady: "Seu cartão 9:16 está pronto · PNG 1080×1920",
      cmpShareHint: "Salve ou compartilhe direto no Instagram Stories ou TikTok.",
      cmpShareNative: "Compartilhar…",
      cmpShareDl: "Baixar PNG",
      cmpShareClose: "Fechar",
      cmpShareFail: "Não foi possível criar o cartão neste navegador.",
      cmpKr: "Coreano",
      cmpEn: "Inglês",
      cmpJa: "Japonês",
      cmpZh: "Chinês",
      cmpEs: "Espanhol",
      cmpKrS: "Seul · Padrão",
      cmpKrD: "Busan · Dialeto",
      cmpEnS: "Padrão",
      cmpEnD: "Casual · Gíria",
      cmpJaS: "Tóquio · Padrão",
      cmpJaD: "Osaka · Kansai",
      cmpZhS: "Mandarim",
      cmpZhD: "Cantonês",
      cmpEsS: "Espanhol · Padrão",
      cmpEsD: "Latino · Casual",
      cmpFr: "Francês",
      cmpFrS: "Francês · Padrão",
      cmpFrD: "Coloquial · Gíria",
      cmpDe: "Alemão",
      cmpDeS: "Hochdeutsch",
      cmpDeD: "Coloquial · Gíria",
      cmpIt: "Italiano",
      cmpItS: "Italiano · Padrão",
      cmpItD: "Romano · Coloquial",
      cmpTl: "Tagalo",
      cmpTlS: "Tagalo · Padrão",
      cmpTlD: "Taglish · Casual",
      cmpVi: "Vietnamita",
      cmpViS: "Hanói · Padrão",
      cmpViD: "Saigon · Casual",
      cmpS1: "Já comeu?",
      cmpS2: "Sério?",
      cmpS3: "Quanto custa?",
      cmpS4: "Eu te amo",
      cmpS5: "Com licença!",
      cmpS6: "Desculpa",
      cmpS7: "Obrigado",
      cmpS8: "Tchau",
      cmpS9: "Onde fica o banheiro?",
      cmpS10: "Delicioso!",
      cmpS11: "Tá tudo bem",
      cmpS12: "Incrível!",
      cmpS13: "Tô com sono",
      cmpS14: "Me chama",
      cmpS15: "Saúde!",
      cmpStats: "100 situações · 10 categorias · 10 países × 2 versões · 2.000 frases originais",
      cmpCatAll: "Todas as categorias",
      cmpCat0: "Saudações",
      cmpCat1: "Café & Comida",
      cmpCat2: "Compras & Preço",
      cmpCat3: "Transporte & Direções",
      cmpCat4: "Hotel & Check-in",
      cmpCat5: "Emoções & Reações",
      cmpCat6: "Trabalho & Planos",
      cmpCat7: "Amor & Paquera",
      cmpCat8: "Emergência & Hospital",
      cmpCat9: "Tendências & Celebração",
      cmpSearchPh: "Buscar situações — café, obrigado",
      cmpShowAll: "Ver todas as 100 situações ↓",
      cmpShowLess: "Ver menos ↑",
      cmpLoading: "Carregando as outras 85 situações…",
      cmpLoadFail: "Não foi possível carregar a lista completa. Tente de novo.",
      cmpShowHint: "Mostrando 15 de 100 — toque numa categoria, busque ou Ver tudo para carregar o resto.",
      cmpNoResult: "Nenhuma situação corresponde à busca.",
      cmpTipLabel: "💡 Dica cultural",
      cmpRom: "Pronúncia",
      cmpSearchAria: "Buscar situações",
      cmpCatAria: "Categoria de situação",
      cmpLockStat: "15 de amostra · 85 Pro",
      cmpLockTitle: "🔒 Desbloqueie todas as 100 situações (2.000 frases) — Pro",
      cmpLockSub: "Esta situação faz parte do MalPop Pro. As primeiras 15 situações são de amostra — desbloqueie todas as 100 (2.000 frases) com o MalPop Pro.",
      cmpLockPlay: "🌍 MalPop Pro — Em breve no Google Play",
      cmpLockTag: "Pro 🔒"
    },
    fr: {
      cmpKicker: "100 situations · 10 pays",
      cmpTitle: "Carte comparée 10 pays — Play All 10",
      cmpSub: "Une phrase, dix langues d'un coup — désormais 100 situations du quotidien en 10 catégories. Choisissez une situation, appuyez sur Play All 10 et écoutez coréen → anglais → japonais → chinois → espagnol → français → allemand → italien → tagalog → vietnamien à la suite, avec astuce de prononciation et une ligne de culture. Les 15 premières s'affichent tout de suite ; touchez une catégorie, cherchez ou Tout afficher pour charger les 100 (2 000 phrases originales).",
      cmpPlayAll: "Lire les 10",
      cmpStop: "Arrêter",
      cmpShare: "Carte à partager (9:16)",
      cmpNote: "Voix natives IA (MP3) — le même son sur tous les téléphones. Sans installation ni inscription.",
      cmpShareHead: "10 pays · 1 phrase",
      cmpShareReady: "Votre carte 9:16 est prête · PNG 1080×1920",
      cmpShareHint: "Enregistrez-la ou partagez-la direct sur Instagram Stories ou TikTok.",
      cmpShareNative: "Partager…",
      cmpShareDl: "Télécharger le PNG",
      cmpShareClose: "Fermer",
      cmpShareFail: "Impossible de créer la carte sur ce navigateur.",
      cmpKr: "Coréen",
      cmpEn: "Anglais",
      cmpJa: "Japonais",
      cmpZh: "Chinois",
      cmpEs: "Espagnol",
      cmpKrS: "Séoul · Standard",
      cmpKrD: "Busan · Dialecte",
      cmpEnS: "Standard",
      cmpEnD: "Familier · Argot",
      cmpJaS: "Tokyo · Standard",
      cmpJaD: "Osaka · Kansai",
      cmpZhS: "Mandarin",
      cmpZhD: "Cantonais",
      cmpEsS: "Espagnol · Standard",
      cmpEsD: "Latino · Familier",
      cmpFr: "Français",
      cmpFrS: "Français · Standard",
      cmpFrD: "Familier · Argot",
      cmpDe: "Allemand",
      cmpDeS: "Hochdeutsch",
      cmpDeD: "Familier · Argot",
      cmpIt: "Italien",
      cmpItS: "Italien · Standard",
      cmpItD: "Roman · Familier",
      cmpTl: "Tagalog",
      cmpTlS: "Tagalog · Standard",
      cmpTlD: "Taglish · Familier",
      cmpVi: "Vietnamien",
      cmpViS: "Hanoï · Standard",
      cmpViD: "Saïgon · Familier",
      cmpS1: "Tu as mangé ?",
      cmpS2: "Sérieux ?",
      cmpS3: "C'est combien ?",
      cmpS4: "Je t'aime",
      cmpS5: "Excusez-moi !",
      cmpS6: "Désolé",
      cmpS7: "Merci",
      cmpS8: "Au revoir",
      cmpS9: "Où sont les toilettes ?",
      cmpS10: "Délicieux !",
      cmpS11: "Ça va",
      cmpS12: "Génial !",
      cmpS13: "J'ai sommeil",
      cmpS14: "Écris-moi",
      cmpS15: "Santé !",
      cmpStats: "100 situations · 10 catégories · 10 pays × 2 versions · 2 000 phrases originales",
      cmpCatAll: "Toutes les catégories",
      cmpCat0: "Salutations",
      cmpCat1: "Café & Restaurant",
      cmpCat2: "Achats & Prix",
      cmpCat3: "Transport & Itinéraire",
      cmpCat4: "Hôtel & Arrivée",
      cmpCat5: "Émotions & Réactions",
      cmpCat6: "Travail & Rendez-vous",
      cmpCat7: "Amour & Séduction",
      cmpCat8: "Urgence & Hôpital",
      cmpCat9: "Tendances & Célébration",
      cmpSearchPh: "Chercher une situation — café, merci",
      cmpShowAll: "Voir les 100 situations ↓",
      cmpShowLess: "Réduire ↑",
      cmpLoading: "Chargement des 85 autres situations…",
      cmpLoadFail: "Impossible de charger la liste complète. Réessayez.",
      cmpShowHint: "15 sur 100 affichées — touchez une catégorie, cherchez ou Tout afficher pour charger la suite.",
      cmpNoResult: "Aucune situation ne correspond à votre recherche.",
      cmpTipLabel: "💡 Astuce culture",
      cmpRom: "Prononciation",
      cmpSearchAria: "Rechercher une situation",
      cmpCatAria: "Catégorie de situation",
      cmpLockStat: "15 en aperçu · 85 Pro",
      cmpLockTitle: "🔒 Débloquez les 100 situations (2 000 phrases) — Pro",
      cmpLockSub: "Cette situation fait partie de MalPop Pro. Les 15 premières situations sont en aperçu — débloquez les 100 (2 000 phrases) avec MalPop Pro.",
      cmpLockPlay: "🌍 MalPop Pro — bientôt sur Google Play",
      cmpLockTag: "Pro 🔒"
    },
    de: {
      cmpKicker: "100 Situationen · 10 Länder",
      cmpTitle: "10-Länder-Vergleichskarte — Play All 10",
      cmpSub: "Ein Satz, zehn Sprachen auf einmal — jetzt 100 Alltagssituationen in 10 Kategorien. Wähl eine Situation, tippe auf Play All 10 und hör Koreanisch → Englisch → Japanisch → Chinesisch → Spanisch → Französisch → Deutsch → Italienisch → Tagalog → Vietnamesisch nacheinander, mit Aussprache-Tipp und einer Zeile Kultur. Die ersten 15 laden sofort; tippe auf eine Kategorie, suche oder Alle anzeigen, um alle 100 zu laden (2.000 eigene Sätze).",
      cmpPlayAll: "Alle 10 abspielen",
      cmpStop: "Stopp",
      cmpShare: "Teilkarte (9:16)",
      cmpNote: "KI-Muttersprachler-Stimmen (MP3) — überall derselbe Klang. Keine Installation, keine Anmeldung.",
      cmpShareHead: "10 Länder · 1 Satz",
      cmpShareReady: "Deine 9:16-Teilkarte ist fertig · PNG 1080×1920",
      cmpShareHint: "Speichern oder direkt in Instagram Stories oder TikTok teilen.",
      cmpShareNative: "Teilen…",
      cmpShareDl: "PNG herunterladen",
      cmpShareClose: "Schließen",
      cmpShareFail: "Die Karte konnte in diesem Browser nicht erstellt werden.",
      cmpKr: "Koreanisch",
      cmpEn: "Englisch",
      cmpJa: "Japanisch",
      cmpZh: "Chinesisch",
      cmpEs: "Spanisch",
      cmpKrS: "Seoul · Standard",
      cmpKrD: "Busan · Dialekt",
      cmpEnS: "Standard",
      cmpEnD: "Locker · Slang",
      cmpJaS: "Tokio · Standard",
      cmpJaD: "Osaka · Kansai",
      cmpZhS: "Mandarin",
      cmpZhD: "Kantonesisch",
      cmpEsS: "Spanisch · Standard",
      cmpEsD: "Latein · Locker",
      cmpFr: "Französisch",
      cmpFrS: "Französisch · Standard",
      cmpFrD: "Umgangssprache · Slang",
      cmpDe: "Deutsch",
      cmpDeS: "Hochdeutsch",
      cmpDeD: "Umgangssprache · Slang",
      cmpIt: "Italienisch",
      cmpItS: "Italienisch · Standard",
      cmpItD: "Römisch · Umgangssprache",
      cmpTl: "Tagalog",
      cmpTlS: "Tagalog · Standard",
      cmpTlD: "Taglish · Locker",
      cmpVi: "Vietnamesisch",
      cmpViS: "Hanoi · Standard",
      cmpViD: "Saigon · Locker",
      cmpS1: "Hast du gegessen?",
      cmpS2: "Echt?",
      cmpS3: "Was kostet das?",
      cmpS4: "Ich liebe dich",
      cmpS5: "Entschuldigung!",
      cmpS6: "Tut mir leid",
      cmpS7: "Danke",
      cmpS8: "Tschüss",
      cmpS9: "Wo ist die Toilette?",
      cmpS10: "Lecker!",
      cmpS11: "Passt schon",
      cmpS12: "Super!",
      cmpS13: "Ich bin müde",
      cmpS14: "Schreib mir",
      cmpS15: "Prost!",
      cmpStats: "100 Situationen · 10 Kategorien · 10 Länder × 2 Versionen · 2.000 eigene Sätze",
      cmpCatAll: "Alle Kategorien",
      cmpCat0: "Begrüßung",
      cmpCat1: "Café & Essen",
      cmpCat2: "Einkaufen & Preis",
      cmpCat3: "Verkehr & Wegweiser",
      cmpCat4: "Hotel & Check-in",
      cmpCat5: "Gefühle & Reaktionen",
      cmpCat6: "Arbeit & Verabredung",
      cmpCat7: "Liebe & Flirten",
      cmpCat8: "Notfall & Krankenhaus",
      cmpCat9: "Trends & Feiern",
      cmpSearchPh: "Situation suchen — Kaffee, danke",
      cmpShowAll: "Alle 100 Situationen anzeigen ↓",
      cmpShowLess: "Weniger anzeigen ↑",
      cmpLoading: "Die anderen 85 Situationen werden geladen…",
      cmpLoadFail: "Die vollständige Liste konnte nicht geladen werden. Bitte erneut versuchen.",
      cmpShowHint: "15 von 100 sichtbar — tippe auf eine Kategorie, suche oder Alle anzeigen, um den Rest zu laden.",
      cmpNoResult: "Keine Situation passt zu deiner Suche.",
      cmpTipLabel: "💡 Kultur-Tipp",
      cmpRom: "Aussprache",
      cmpSearchAria: "Situationen suchen",
      cmpCatAria: "Situationskategorie",
      cmpLockStat: "15 Kostproben · 85 Pro",
      cmpLockTitle: "🔒 Alle 100 Situationen freischalten (2.000 Sätze) — Pro",
      cmpLockSub: "Diese Situation gehört zu MalPop Pro. Die ersten 15 Situationen sind Kostproben — schalte alle 100 (2.000 Sätze) mit MalPop Pro frei.",
      cmpLockPlay: "🌍 MalPop Pro — bald auf Google Play",
      cmpLockTag: "Pro 🔒"
    }
  };
  Object.keys(CMP_I18N).forEach(function (code) {
    if (!I18N[code]) return;
    Object.keys(CMP_I18N[code]).forEach(function (key) { I18N[code][key] = CMP_I18N[code][key]; });
  });

  /* ───────── 10-Country Compare Card — Play All 10 · 100 situations × 10 countries × 2 variants = 2,000 phrases ─────────
     The 15 legacy situations stay inline for an instant first paint; the other 85 load lazily from data-compare-100.js
     the moment a visitor searches, taps a category or taps Show all 100. Client-side only: <canvas> share card.
     🔈 Audio (2026-12-31): the 15 sample situations × 10 countries × 2 variants = 300 native neural MP3 clips stream from
     Backblaze B2 (hub/audio/b2/cmp-l<row>-<country>-<variant>.mp3 · edge-tts per-language native voices). <audio> is
     always first; the device Web Speech voice is only the last-resort fallback if a clip cannot be fetched. */

  var CMP_COUNTRIES = [
    {"id": "kr", "cls": "c-kr", "flag": "🇰🇷", "code": "KR", "img": "assets/malpop-3d-handflag-korean-256.webp", "accent": "#15243F", "accentBright": "#24365C", "accentSoft": "#E9EDF7", "lang": "ko-KR", "dialLang": "ko-KR", "nameKey": "cmpKr", "stdKey": "cmpKrS", "dialKey": "cmpKrD"},
    {"id": "en", "cls": "c-en", "flag": "🇺🇸", "code": "US", "img": "assets/malpop-3d-handflag-english-256.webp?v=20270101bg", "accent": "#B83620", "accentBright": "#E85D3F", "accentSoft": "#FFE8E2", "lang": "en-US", "dialLang": "en-US", "nameKey": "cmpEn", "stdKey": "cmpEnS", "dialKey": "cmpEnD"},
    {"id": "ja", "cls": "c-ja", "flag": "🇯🇵", "code": "JP", "img": "assets/malpop-3d-handflag-jp-256.webp", "accent": "#15243F", "accentBright": "#24365C", "accentSoft": "#E9EDF7", "lang": "ja-JP", "dialLang": "ja-JP", "nameKey": "cmpJa", "stdKey": "cmpJaS", "dialKey": "cmpJaD"},
    {"id": "zh", "cls": "c-zh", "flag": "🇨🇳", "code": "CN", "img": "assets/malpop-3d-handflag-china-256.webp", "accent": "#B83620", "accentBright": "#E85D3F", "accentSoft": "#FFE8E2", "lang": "zh-CN", "dialLang": "zh-HK", "nameKey": "cmpZh", "stdKey": "cmpZhS", "dialKey": "cmpZhD"},
    {"id": "es", "cls": "c-es", "flag": "🇪🇸", "code": "ES", "img": "assets/malpop-3d-handflag-es-256.webp?v=20270101bg", "accent": "#15243F", "accentBright": "#24365C", "accentSoft": "#E9EDF7", "lang": "es-ES", "dialLang": "es-MX", "nameKey": "cmpEs", "stdKey": "cmpEsS", "dialKey": "cmpEsD"},
    {"id": "fr", "cls": "c-fr", "flag": "🇫🇷", "code": "FR", "img": "assets/malpop-3d-handflag-fr-256.webp?v=20270101bg", "accent": "#B83620", "accentBright": "#E85D3F", "accentSoft": "#FFE8E2", "lang": "fr-FR", "dialLang": "fr-FR", "nameKey": "cmpFr", "stdKey": "cmpFrS", "dialKey": "cmpFrD"},
    {"id": "de", "cls": "c-de", "flag": "🇩🇪", "code": "DE", "img": "assets/malpop-3d-handflag-de-256.webp?v=20270101bg", "accent": "#15243F", "accentBright": "#24365C", "accentSoft": "#E9EDF7", "lang": "de-DE", "dialLang": "de-DE", "nameKey": "cmpDe", "stdKey": "cmpDeS", "dialKey": "cmpDeD"},
    {"id": "it", "cls": "c-it", "flag": "🇮🇹", "code": "IT", "img": "assets/malpop-3d-handflag-it-256.webp?v=20270101bg", "accent": "#B83620", "accentBright": "#E85D3F", "accentSoft": "#FFE8E2", "lang": "it-IT", "dialLang": "it-IT", "nameKey": "cmpIt", "stdKey": "cmpItS", "dialKey": "cmpItD"},
    {"id": "tl", "cls": "c-tl", "flag": "🇵🇭", "code": "TL", "img": "assets/malpop-3d-handflag-ph-256.webp?v=20270101bg", "accent": "#15243F", "accentBright": "#24365C", "accentSoft": "#E9EDF7", "lang": "fil-PH", "dialLang": "fil-PH", "nameKey": "cmpTl", "stdKey": "cmpTlS", "dialKey": "cmpTlD"},
    {"id": "vi", "cls": "c-vi", "flag": "🇻🇳", "code": "VI", "img": "assets/malpop-3d-handflag-vi-256.webp?v=20270101bg", "accent": "#B83620", "accentBright": "#E85D3F", "accentSoft": "#FFE8E2", "lang": "vi-VN", "dialLang": "vi-VN", "nameKey": "cmpVi", "stdKey": "cmpViS", "dialKey": "cmpViD"}
  ];

  var CMP_BY_ID = {};
  CMP_COUNTRIES.forEach(function (c) { CMP_BY_ID[c.id] = c; });

  var CMP_LEGACY_ROWS = [
    {"kr": ["밥 먹었어요?", "밥 뭇나?"], "en": ["Have you eaten?", "Did you eat yet?"], "ja": ["ご飯食べた？", "ご飯食べたん？"], "zh": ["你吃饭了吗？", "你食咗飯未呀？"], "es": ["¿Has comido?", "¿Ya comiste?"], "fr": ["Tu as mangé ?", "T'as mangé ?"], "de": ["Hast du gegessen?", "Haste schon gegessen?"], "it": ["Hai mangiato?", "Hai magnato?"], "tl": ["Kumain ka na ba?", "Have you eaten na?"], "vi": ["Bạn ăn cơm chưa?", "Ăn cơm chưa mậy?"]},
    {"kr": ["진짜야?", "진짜가?"], "en": ["Really?", "For real?"], "ja": ["本当？", "ほんま？"], "zh": ["真的吗？", "真係㗎？"], "es": ["¿De verdad?", "¿En serio?"], "fr": ["C'est vrai ?", "Sérieux ?"], "de": ["Wirklich?", "Echt?"], "it": ["Davvero?", "Ma te pare?"], "tl": ["Talaga?", "Really? Talaga?"], "vi": ["Thật à?", "Thiệt hả?"]},
    {"kr": ["이거 얼마예요?", "이거 얼매요?"], "en": ["How much is this?", "How much for this?"], "ja": ["これいくらですか？", "これなんぼ？"], "zh": ["这个多少钱？", "呢個幾錢呀？"], "es": ["¿Cuánto cuesta esto?", "¿Cuánto sale esto?"], "fr": ["Combien ça coûte ?", "Ça fait combien ?"], "de": ["Wie viel kostet das?", "Was kostet das denn?"], "it": ["Quanto costa questo?", "Quanto costa 'sta roba?"], "tl": ["Magkano ito?", "How much ito?"], "vi": ["Cái này bao nhiêu tiền?", "Cái này nhiêu tiền?"]},
    {"kr": ["사랑해", "사랑해예"], "en": ["I love you", "Love ya"], "ja": ["愛してる", "好きやで"], "zh": ["我爱你", "我鍾意你"], "es": ["Te amo", "Te quiero"], "fr": ["Je t'aime", "Je t'aime trop"], "de": ["Ich liebe dich", "Ich hab dich lieb"], "it": ["Ti amo", "Te voglio bene"], "tl": ["Mahal kita", "I love you, ha"], "vi": ["Anh yêu em", "Yêu em lắm đó nha"]},
    {"kr": ["여기요!", "이기요!"], "en": ["Excuse me!", "Hey, over here!"], "ja": ["すみません！", "すんません！"], "zh": ["服务员！", "唔該！"], "es": ["¡Disculpe!", "¡Oiga!"], "fr": ["Excusez-moi !", "Hé, ho !"], "de": ["Entschuldigung!", "Ey, hallo!"], "it": ["Scusi!", "Ahò!"], "tl": ["Paumanhin!", "Excuse me po!"], "vi": ["Xin phép hỏi!", "Ơi em ơi!"]},
    {"kr": ["미안해요", "미안합니더"], "en": ["I'm sorry", "My bad"], "ja": ["ごめんなさい", "かんにんして"], "zh": ["对不起", "对唔住"], "es": ["Lo siento", "Perdón"], "fr": ["Je suis désolé", "Désolé, hein"], "de": ["Es tut mir leid", "Sorry, mein Fehler"], "it": ["Mi dispiace", "Spiace, eh!"], "tl": ["Pasensya na", "Sorry na"], "vi": ["Xin lỗi", "Xin lỗi nha"]},
    {"kr": ["고마워요", "고맙데이"], "en": ["Thank you", "Thanks a lot!"], "ja": ["ありがとう", "おおきに"], "zh": ["谢谢", "多謝"], "es": ["Gracias", "¡Mil gracias!"], "fr": ["Merci beaucoup", "Merci, gros !"], "de": ["Vielen Dank", "Danke, echt mal!"], "it": ["Grazie mille", "Grazie, regà!"], "tl": ["Salamat", "Thanks ha!"], "vi": ["Cảm ơn", "Cảm ơn nhiều nha"]},
    {"kr": ["잘 가요", "잘 가이소"], "en": ["Goodbye", "See ya!"], "ja": ["さようなら", "ほなね"], "zh": ["再见", "拜拜"], "es": ["Adiós", "¡Nos vemos!"], "fr": ["Au revoir", "Salut, à plus !"], "de": ["Auf Wiedersehen", "Tschö!"], "it": ["Arrivederci", "Ciao, annamo!"], "tl": ["Paalam", "Bye na!"], "vi": ["Tạm biệt", "Đi nha!"]},
    {"kr": ["화장실 어디예요?", "화장실 어디 있노?"], "en": ["Where's the bathroom?", "Where's the restroom?"], "ja": ["トイレはどこですか？", "トイレどこ？"], "zh": ["洗手间在哪里？", "洗手間喺邊度？"], "es": ["¿Dónde está el baño?", "¿Dónde hay un baño?"], "fr": ["Où sont les toilettes ?", "C'est où, les chiottes ?"], "de": ["Wo ist die Toilette?", "Wo ist hier das Klo?"], "it": ["Dov'è il bagno?", "Dov'è il cesso?"], "tl": ["Nasaan ang banyo?", "Where's the CR?"], "vi": ["Nhà vệ sinh ở đâu?", "WC ở đâu vậy?"]},
    {"kr": ["맛있어요!", "맛나데이!"], "en": ["It's delicious!", "So good!"], "ja": ["おいしい！", "めっちゃうまい！"], "zh": ["好吃！", "好好食！"], "es": ["¡Está delicioso!", "¡Qué rico!"], "fr": ["C'est délicieux !", "C'est trop bon !"], "de": ["Das ist lecker!", "Sau lecker!"], "it": ["È delizioso!", "Che bono!"], "tl": ["Masarap!", "Ang sarap!"], "vi": ["Ngon quá!", "Ngon dữ vậy!"]},
    {"kr": ["괜찮아요", "괜찮아예"], "en": ["It's okay", "No worries!"], "ja": ["大丈夫だよ", "かまへんで"], "zh": ["没关系", "冇問題"], "es": ["Está bien", "¡No pasa nada!"], "fr": ["Ce n'est pas grave", "T'inquiète !"], "de": ["Kein Problem", "Alles gut!"], "it": ["Va bene", "Tranquillo!"], "tl": ["Okay lang", "Okay lang, no worries"], "vi": ["Không sao đâu", "Không có gì đâu!"]},
    {"kr": ["대박!", "대박 아이가!"], "en": ["Awesome!", "That's sick!"], "ja": ["すごい！", "めっちゃすごい！"], "zh": ["太棒了！", "好犀利！"], "es": ["¡Increíble!", "¡Qué pasada!"], "fr": ["C'est génial !", "La vache !"], "de": ["Das ist toll!", "Der Hammer!"], "it": ["Fantastico!", "Che spettacolo!"], "tl": ["Ang galing!", "Grabe, ang galing!"], "vi": ["Tuyệt vời!", "Đỉnh thiệt!"]},
    {"kr": ["졸려요", "졸리데이"], "en": ["I'm sleepy", "I'm beat"], "ja": ["眠い", "ねむいねん"], "zh": ["好困", "好眼瞓"], "es": ["Tengo sueño", "Estoy cansadísimo"], "fr": ["J'ai sommeil", "Je dors debout"], "de": ["Ich bin müde", "Ich bin platt"], "it": ["Ho sonno", "Che sonno, regà..."], "tl": ["Inaantok ako", "Sleepy na ako"], "vi": ["Tôi buồn ngủ", "Buồn ngủ quá trời!"]},
    {"kr": ["연락해요", "연락하이소"], "en": ["Text me", "Hit me up!"], "ja": ["連絡してね", "連絡してや"], "zh": ["联系我", "搵我呀"], "es": ["Escríbeme", "Mándame un mensaje"], "fr": ["Écris-moi", "Textote-moi"], "de": ["Schreib mir", "Melde dich mal!"], "it": ["Scrivimi", "Scriveme!"], "tl": ["Text mo ako", "Text me ha"], "vi": ["Nhắn tin cho tôi", "Nhắn tin cho mình nha!"]},
    {"kr": ["건배!", "한잔 묵고 가이소!"], "en": ["Cheers!", "Bottoms up!"], "ja": ["乾杯！", "乾杯や！"], "zh": ["干杯！", "飲勝！"], "es": ["¡Salud!", "¡Arriba!"], "fr": ["Santé !", "Tchin-tchin !"], "de": ["Prost!", "Auf uns!"], "it": ["Salute!", "Cin cin!"], "tl": ["Tagay!", "Tagay na!"], "vi": ["Cạn ly!", "Dzô!"]}
  ];

  var CMP_LEGACY_META = [
    {"cat": 0, "ord": 1, "rom": {"kr": "bap meo-geo-sseo-yo?", "en": "HAV yoo EE-tuhn?", "ja": "go-han ta-be-ta?", "zh": "nǐ chī fàn le ma?", "es": "as-ko-MI-do", "fr": "tu a man-ZHAY", "de": "hast doo guh-GES-sn", "it": "ai man-JA-to", "tl": "koo-ma-EEN ka na ba?", "vi": "ban un kum chuh-a?"}, "romDial": {"kr": "bap mut-na?", "en": "did yoo EET yet?", "ja": "go-han ta-be-tan?", "zh": "nei5 sik6 zo2 faan6 mei6 aa3", "es": "ya ko-MEES-te", "fr": "ta man-ZHAY", "de": "HAS-teh shohn guh-GES-sn", "it": "ai man-NYA-to", "tl": "hav yoo EE-tuhn na?", "vi": "un kum chuh-a may?"}, "romKo": {"kr": "밥 머거써요?", "en": "해브 유 이튼?", "ja": "고한 타베타?", "zh": "니∨ 츠→ 판↘ 러 마?", "es": "아스 꼬미도", "fr": "튀 아 망제", "de": "하스트 두 게게센?", "it": "아이 만자토?", "tl": "쿠마인 카 나 바?", "vi": "반↓ 안 껌 쯔아?"}, "romKoDial": {"kr": "밥 문나?", "en": "디드 유 이트 옛?", "ja": "고한 타베탄?", "zh": "네이↗ 섹→ 조↗ 판→ 메이→ 아→?", "es": "야 꼬미스떼", "fr": "타 망제", "de": "하스테 숀 게게센?", "it": "아이 만냐토?", "tl": "해브 유 이튼 나?", "vi": "안 껌 쯔아 머이↓?"}, "romJa": {"kr": "パプ モゴッソヨ？", "en": "ハブ ユー イートゥン？", "ja": "ごはん たべた？", "zh": "ニー チー ファン ラ マ？", "es": "アス コミド", "fr": "テュ ア マンジェ", "de": "ハスト ドゥ ゲゲッセン？", "it": "アイ マンジャート？", "tl": "クマイン カ ナ バ？", "vi": "バン アン コム チュア？"}, "romJaDial": {"kr": "パプ ムンナ？", "en": "ディド ユー イート イェット？", "ja": "ごはん たべたん？", "zh": "ネイ シッ ゾ ファン メイ アー？", "es": "ヤ コミステ", "fr": "タ マンジェ", "de": "ハステ ション ゲゲッセン？", "it": "アイ マンニャート？", "tl": "ハブ ユー イートゥン ナ？", "vi": "アン コム チュア マイ？"}, "tip": {"en": "In Korea, \"Have you eaten?\" is a warm way of saying \"How are you?\" — it's care, not an invitation to lunch.", "ko": "한국에서 \"밥 먹었어요?\"는 안부 인사예요. 밥을 사겠다는 뜻이 아니라 \"잘 지내요?\"라는 따뜻한 관심이에요."}},
    {"cat": 5, "ord": 1, "rom": {"kr": "jin-jja-ya?", "en": "REEL-ee?", "ja": "hon-TO?", "zh": "zhēn de ma?", "es": "de ber-DAD", "fr": "say VREH?", "de": "VEER-klish?", "it": "dav-VAY-ro?", "tl": "ta-LEH-ga?", "vi": "tat a?"}, "romDial": {"kr": "jin-jja-ga?", "en": "fer REEL?", "ja": "hon-ma?", "zh": "zan1 hai6 gaa4?", "es": "en SEH-ryo", "fr": "say-RYUH?", "de": "esht?", "it": "ma teh PA-reh?", "tl": "REE-lee? ta-LEH-ga?", "vi": "tyet ha?"}, "romKo": {"kr": "진짜야?", "en": "리얼리?", "ja": "혼토?", "zh": "쩐→ 더 마?", "es": "데 베르닫", "fr": "세 브레?", "de": "비어클리히?", "it": "다베로?", "tl": "딸레가?", "vi": "텃↓ 아↘?"}, "romKoDial": {"kr": "진짜가?", "en": "퍼 리얼?", "ja": "혼마?", "zh": "짠→ 하이→ 까↘?", "es": "엔 세리오", "fr": "세리유?", "de": "에히트?", "it": "마 떼 빠레?", "tl": "리얼리? 딸레가?", "vi": "티엣↓ 하∨?"}, "romJa": {"kr": "チンチャヤ？", "en": "リアリー？", "ja": "ほんとう？", "zh": "ジェン ダ マ？", "es": "デ ベルダッ", "fr": "セ ヴレ？", "de": "ヴィアクリヒ？", "it": "ダッヴェーロ？", "tl": "タレガ？", "vi": "タッ アー？"}, "romJaDial": {"kr": "チンチャガ？", "en": "フォー リアル？", "ja": "ほんま？", "zh": "ザン ハイ ガー？", "es": "エン セリオ", "fr": "セリュー？", "de": "エヒト？", "it": "マ テ パーレ？", "tl": "リアリー？ タレガ？", "vi": "ティエッ ハー？"}, "tip": {"en": "\"Jinjja?\" is the all-purpose disbelief reaction — stretch the first syllable for extra drama.", "ko": "\"진짜?\"는 놀람·의심을 다 담는 만능 리액션이에요. 첫 음절을 길게 늘여 \"진~짜?\"라고 하면 더 생생해요."}},
    {"cat": 2, "ord": 1, "rom": {"kr": "i-geo eol-ma-ye-yo?", "en": "how MUCH iz this?", "ja": "ko-re EE-ku-ra des-ka?", "zh": "zhè ge duō shǎo qián?", "es": "KWAN-to KWES-ta ES-to", "fr": "kom-BYAN sa KOOT?", "de": "vee FEEL KOS-tet das?", "it": "KWAN-to KOS-ta KWES-to?", "tl": "mag-KA-no EE-to?", "vi": "kai nay bao nyew tyen?"}, "romDial": {"kr": "i-geo eol-mae-yo?", "en": "how MUCH fer this?", "ja": "ko-re nan-bo?", "zh": "ni1 go3 gei2 cin4 aa3?", "es": "KWAN-to SA-leh ES-to", "fr": "sa fay kom-BYAN?", "de": "vas KOS-tet das den?", "it": "KWAN-to KOS-ta sta RO-ba?", "tl": "how MUCH EE-to?", "vi": "kai nay nyew tyen?"}, "romKo": {"kr": "이거 얼마예요?", "en": "하우 머치 이즈 디스?", "ja": "고레 이쿠라 데스카?", "zh": "쩌↘ 거 뚜어→ 샤오∨ 치엔↗?", "es": "꽌또 꿰스따 에스또?", "fr": "콩비앙 사 쿠트?", "de": "비 필 코스테트 다스?", "it": "꽌또 꼬스따 꿰스또?", "tl": "막까노 이토?", "vi": "까이↗ 나이↘ 바오 냬우 띠엔↘?"}, "romKoDial": {"kr": "이거 얼매요?", "en": "하우 머치 포 디스?", "ja": "고레 난보?", "zh": "니→ 고→ 게이↗ 친↘ 아→?", "es": "꽌또 살레 에스또?", "fr": "사 페 콩비앙?", "de": "바스 코스테트 다스 덴?", "it": "꽌또 꼬스따 스따 로바?", "tl": "하우 머치 이토?", "vi": "까이↗ 나이↘ 냬우 띠엔↘?"}, "romJa": {"kr": "イゴ オルマエヨ？", "en": "ハウ マッチ イズ ディス？", "ja": "これ いくら ですか？", "zh": "ジェ ガ ドゥオ シャオ チェン？", "es": "クアント クエスタ エスト？", "fr": "コンビアン サ クート？", "de": "ヴィー フィール コステット ダス？", "it": "クアント コスタ クエスト？", "tl": "マグカノ イト？", "vi": "カイ ナイ バオ ニュウ ティエン？"}, "romJaDial": {"kr": "イゴ オルメヨ？", "en": "ハウ マッチ フォー ディス？", "ja": "これ なんぼ？", "zh": "ニー ゴー ゲイ チン アー？", "es": "クアント サレ エスト？", "fr": "サ フェ コンビアン？", "de": "ヴァス コステット ダス デン？", "it": "クアント コスタ スタ ローバ？", "tl": "ハウ マッチ イト？", "vi": "カイ ナイ ニュウ ティエン？"}, "tip": {"en": "In Korea prices are fixed, so haggling rarely works — but asking politely is always fine.", "ko": "한국 매장은 정찰제라 흥정은 거의 통하지 않아요. 대신 정중히 묻는 건 언제나 괜찮아요."}},
    {"cat": 7, "ord": 1, "rom": {"kr": "sa-rang-hae", "en": "I LUV yoo", "ja": "ai-shi-te-ru", "zh": "wǒ ài nǐ", "es": "te A-mo", "fr": "zhuh TEM", "de": "ish LEE-buh dish", "it": "tee A-mo", "tl": "ma-HAL kee-TA", "vi": "anh yew em"}, "romDial": {"kr": "sa-rang-hae-ye", "en": "LUV yuh", "ja": "su-ki ya-de", "zh": "ngo5 zung1 ji3 nei5", "es": "te KYEH-ro", "fr": "zhuh TEM tro", "de": "ish hap dish LEEP", "it": "te VO-lyo BE-neh", "tl": "I LUV yoo ha", "vi": "yew em lum daw nha"}, "romKo": {"kr": "사랑해", "en": "아이 러브 유", "ja": "아이시테루", "zh": "워∨ 아이↘ 니∨", "es": "떼 아모", "fr": "쥬 뗌", "de": "이히 리버 디히", "it": "띠 아모", "tl": "마할 끼따", "vi": "안 이우 엠"}, "romKoDial": {"kr": "사랑해예", "en": "러브 야", "ja": "스키 야데", "zh": "응오↗ 중→이→ 네이↗", "es": "떼 끼에로", "fr": "쥬 뗌 트로", "de": "이히 합 디히 리프", "it": "떼 봐료 베네", "tl": "아이 러브 유 하", "vi": "이우 엠 럼↗ 도↗ 냐"}, "romJa": {"kr": "サランヘ", "en": "アイ ラブ ユー", "ja": "あいしてる", "zh": "ウォ アイ ニー", "es": "テ アモ", "fr": "ジュ テム", "de": "イッヒ リーベ ディッヒ", "it": "ティ アモ", "tl": "マハル キタ", "vi": "アイン イエウ エム"}, "romJaDial": {"kr": "サランヘイェ", "en": "ラブ ヤ", "ja": "すき やで", "zh": "ンゴー ジョンイー ネイ", "es": "テ キエロ", "fr": "ジュ テム トロ", "de": "イッヒ ハップ ディッヒ リープ", "it": "テ ヴォリオ ベーネ", "tl": "アイ ラブ ユー ハ", "vi": "イエウ エム ラム ドー ニャ"}, "tip": {"en": "Korean \"I love you\" is reserved for couples and family — friends say \"좋아해\" (I like you) instead.", "ko": "한국어 \"사랑해\"는 연인·가족에게 아끼는 말이에요. 친구 사이엔 \"좋아해\"가 더 자연스러워요."}},
    {"cat": 1, "ord": 1, "rom": {"kr": "yeo-gi-yo!", "en": "eks-KYOOZ mee!", "ja": "soo-mi-ma-SEN!", "zh": "fú wù yuán!", "es": "dees-KOOL-pe!", "fr": "eks-kyoo-ZAY mwa!", "de": "ent-SHOOL-dee-goong!", "it": "SKOO-zee!", "tl": "pa-oo-man-HIN!", "vi": "sin fep hoi!"}, "romDial": {"kr": "i-gi-yo!", "en": "hay OH-ver heer!", "ja": "sun-ma-sen!", "zh": "m4 goi1!", "es": "OY-ga!", "fr": "ay OH!", "de": "eye ha-LO!", "it": "a-OH!", "tl": "eks-KYOOZ mee po!", "vi": "uh-ee em uh-ee!"}, "romKo": {"kr": "여기요!", "en": "익스큐즈 미!", "ja": "스미마센!", "zh": "푸↗ 우↘ 위엔↗!", "es": "디스꿀뻬!", "fr": "엑스큐제 무아!", "de": "엔트슐디궁!", "it": "스꾸지!", "tl": "파우만힌!", "vi": "신 펩↗ 호이∨!"}, "romKoDial": {"kr": "이기요!", "en": "헤이 오버 히어!", "ja": "슨마센!", "zh": "음↘ 고이→!", "es": "오이가!", "fr": "에 오!", "de": "아이 할로!", "it": "아오!", "tl": "익스큐즈 미 포!", "vi": "어이 엠 어이!"}, "romJa": {"kr": "ヨギヨ！", "en": "エクスキューズ ミー！", "ja": "すみません！", "zh": "フー ウー ユエン！", "es": "ディスクルペ！", "fr": "エクスキュゼ モワ！", "de": "エントシュルディグン！", "it": "スクージ！", "tl": "パウマンヒン！", "vi": "シン フェップ ホイ！"}, "romJaDial": {"kr": "イギヨ！", "en": "ヘイ オーバー ヒア！", "ja": "すんません！", "zh": "ム ゴイ！", "es": "オイガ！", "fr": "エ オー！", "de": "アイ ハロー！", "it": "アオー！", "tl": "エクスキューズ ミー ポ！", "vi": "オーイ エム オーイ！"}, "tip": {"en": "In Korean restaurants you call staff with \"Yeogiyo!\" — waving big or shouting \"Hey!\" sounds rude.", "ko": "한국 식당에선 \"여기요!\"로 직원을 불러요. 손을 크게 흔들거나 \"야!\"라고 하면 무례하게 들려요."}},
    {"cat": 0, "ord": 5, "rom": {"kr": "mi-an-hae-yo", "en": "I'm SOR-ee", "ja": "go-men-na-SAI", "zh": "duì bu qǐ", "es": "lo SYEN-to", "fr": "zhuh swee day-zo-LAY", "de": "es toot mir LAIT", "it": "mee dees-PYA-cheh", "tl": "pa-SEN-sya na", "vi": "sin loy"}, "romDial": {"kr": "mi-an-ham-ni-deo", "en": "my BAD", "ja": "kan-nin shi-te", "zh": "deoi3 m4 zyu6", "es": "per-DON", "fr": "day-zo-LAY an", "de": "SOR-ee mine FAY-ler", "it": "SPYA-cheh eh!", "tl": "SOR-ee na", "vi": "sin loy nha"}, "romKo": {"kr": "미안해요", "en": "아임 쏘리", "ja": "고멘나사이", "zh": "뚜이↘ 부 치∨", "es": "로 시엔또", "fr": "쥬 스위 데졸레", "de": "에스 투트 미어 라이트", "it": "미 디스뺘체", "tl": "파센샤 나", "vi": "신 로이∿"}, "romKoDial": {"kr": "미안함니더", "en": "마이 배드", "ja": "칸닌 시테", "zh": "떠이→ 음↘ 쥬→", "es": "뻬르돈", "fr": "데졸레 앙", "de": "쏘리 마인 펠러", "it": "스뺘체 에!", "tl": "쏘리 나", "vi": "신 로이∿ 냐"}, "romJa": {"kr": "ミアネヨ", "en": "アイム ソーリー", "ja": "ごめんなさい", "zh": "ドゥイ ブ チー", "es": "ロ シエント", "fr": "ジュ スイ デゾレ", "de": "エス トゥート ミア ライト", "it": "ミ ディスピャーチェ", "tl": "パセンシャ ナ", "vi": "シン ロイ"}, "romJaDial": {"kr": "ミアンハムニド", "en": "マイ バッド", "ja": "かんにんして", "zh": "ドイ ム ジュ", "es": "ペルドン", "fr": "デゾレ アン", "de": "ソーリー マイン フェーラー", "it": "スピャーチェ エ！", "tl": "ソーリー ナ", "vi": "シン ロイ ニャ"}, "tip": {"en": "\"Mianhaeyo\" works for small and big apologies; a slight bow makes it land warmer.", "ko": "\"미안해요\"는 가벼운 사과부터 큰 사과까지 다 통하는 말이에요. 고개를 살짝 숙이면 마음이 더 잘 전해져요."}},
    {"cat": 0, "ord": 6, "rom": {"kr": "go-ma-wo-yo", "en": "THANGK yoo", "ja": "a-ree-ga-TO", "zh": "xiè xie", "es": "GRA-syas", "fr": "mair-SEE boh-KOO", "de": "FEE-len DANK", "it": "GRAT-syeh MEE-leh", "tl": "sa-LA-mat", "vi": "kam un"}, "romDial": {"kr": "go-map-de-i", "en": "THANGKS uh LOT!", "ja": "o-o-ki-ni", "zh": "do1 ze6", "es": "meel GRA-syas", "fr": "mair-SEE GRO", "de": "DAN-keh esht mal!", "it": "GRAT-syeh reh-GA!", "tl": "THANGKS ha!", "vi": "kam un nyew nha"}, "romKo": {"kr": "고마워요", "en": "땡크 유", "ja": "아리가토", "zh": "시에↘ 시에", "es": "그라시아스", "fr": "메르시 보꾸", "de": "필렌 당크", "it": "그라찌에 밀레", "tl": "살라맛", "vi": "깜∨ 언"}, "romKoDial": {"kr": "고맙데이", "en": "땡스 어 랏!", "ja": "오오키니", "zh": "도→ 제→", "es": "밀 그라시아스", "fr": "메르시 그로", "de": "당케 에히트 말!", "it": "그라찌에 레가!", "tl": "땡스 하!", "vi": "깜∨ 언 냬우↘ 냐"}, "romJa": {"kr": "コマウォヨ", "en": "サンク ユー", "ja": "ありがとう", "zh": "シェ シェ", "es": "グラシアス", "fr": "メルシー ボクー", "de": "フィーレン ダンク", "it": "グラツィエ ミッレ", "tl": "サラマッ", "vi": "カム ウン"}, "romJaDial": {"kr": "コマプテイ", "en": "サンクス ア ロット！", "ja": "おおきに", "zh": "ド ジェ", "es": "ミル グラシアス", "fr": "メルシー グロ", "de": "ダンケ エヒト マル！", "it": "グラツィエ レガ！", "tl": "サンクス ハ！", "vi": "カム ウン ニュウ ニャ"}, "tip": {"en": "Koreans say thanks with a slight nod; \"gomawoyo\" to elders, \"gomawo\" to close friends.", "ko": "감사할 땐 고개를 살짝 숙여요. 웃어른께는 \"고마워요\", 친한 친구에게는 \"고마워\"가 자연스러워요."}},
    {"cat": 0, "ord": 8, "rom": {"kr": "jal ga-yo", "en": "good-BYE", "ja": "sa-yo-NA-ra", "zh": "zài jiàn", "es": "a-DYOS", "fr": "oh ruh-VWAR", "de": "owf VEE-der-zay-en", "it": "ar-ree-veh-DER-chee", "tl": "pa-A-lam", "vi": "tam byet"}, "romDial": {"kr": "jal ga-i-so", "en": "SEE yuh!", "ja": "ho-na ne", "zh": "baai1 baai3", "es": "nos VEH-mos", "fr": "sa-LU a PLU", "de": "chuh!", "it": "chow an-NA-mo!", "tl": "BY na!", "vi": "dee nha!"}, "romKo": {"kr": "잘 가요", "en": "굿바이", "ja": "사요나라", "zh": "자이↘ 지엔↘", "es": "아디오스", "fr": "오 르부아르", "de": "아우프 비더제엔", "it": "아리베데르치", "tl": "빠알람", "vi": "땀↓ 비엣↓"}, "romKoDial": {"kr": "잘 가이소", "en": "씨 야!", "ja": "호나 네", "zh": "바이→ 바이→", "es": "노스 베모스", "fr": "살뤼 아 쀠", "de": "츄!", "it": "차오 안나모!", "tl": "바이 나!", "vi": "디 냐!"}, "romJa": {"kr": "チャル ガヨ", "en": "グッバイ", "ja": "さようなら", "zh": "ザイ ジェン", "es": "アディオス", "fr": "オ ルヴォワール", "de": "アウフ ヴィーダーゼーエン", "it": "アリヴェデルチ", "tl": "パアラム", "vi": "タム ビエッ"}, "romJaDial": {"kr": "チャル ガイソ", "en": "シー ヤ！", "ja": "ほなね", "zh": "バーイ バーイ", "es": "ノス ベモス！", "fr": "サリュー ア プリュ", "de": "チュー！", "it": "チャオ アンナモ！", "tl": "バイ ナ！", "vi": "ディー ニャ！"}, "tip": {"en": "\"Jal gayo\" is to the one staying; to the one leaving Koreans say \"jal isseoyo\" (go well).", "ko": "남는 사람에게는 \"잘 가요\", 떠나는 사람에게는 \"잘 있어요\"라고 인사해요."}},
    {"cat": 3, "ord": 1, "rom": {"kr": "hwa-jang-sil eo-di-ye-yo?", "en": "wairz thuh BAS-room?", "ja": "to-i-re wa DO-ko des-ka?", "zh": "xǐ shǒu jiān zài nǎ lǐ?", "es": "DON-deh es-TA el BA-nyo?", "fr": "oo son lay twa-LET?", "de": "vo ist dee toi-LET-teh?", "it": "do-VEH eel BA-nyo?", "tl": "na-SA-an ang BAN-yo?", "vi": "nyah ve sinh uh dow?"}, "romDial": {"kr": "hwa-jang-sil eo-di in-no?", "en": "wairz thuh RES-troom?", "ja": "to-i-re do-ko?", "zh": "sai2 sau2 gaan1 hai2 bin1 dou6?", "es": "DON-deh eye oon BA-nyo?", "fr": "say OO lay SHYOT?", "de": "vo ist heer das KLO?", "it": "do-VEH eel CHES-so?", "tl": "wairz thuh SEE-ar?", "vi": "way-see uh dow vay?"}, "romKo": {"kr": "화장실 어디예요?", "en": "웨어즈 더 배스룸?", "ja": "토이레 와 도코 데스카?", "zh": "시∨ 서우∨ 지엔→ 자이↘ 나∨ 리∨?", "es": "돈데 에스따 엘 바뇨?", "fr": "우 송 레 투알렛?", "de": "보 이스트 디 토일레테?", "it": "도베 일 바뇨?", "tl": "나사안 앙 반요?", "vi": "냐↘ 베↓ 신 어∨ 더우?"}, "romKoDial": {"kr": "화장실 어디 인노?", "en": "웨어즈 더 레스트룸?", "ja": "토이레 도코?", "zh": "사이↗ 서우↗ 간→ 하이↗ 빈→ 도우→?", "es": "돈데 아이 운 바뇨?", "fr": "세 우 레 쇼트?", "de": "보 이스트 히어 다스 클로?", "it": "도베 일 체소?", "tl": "웨어즈 더 씨아르?", "vi": "웨이씨 어∨ 더우 버이↓?"}, "romJa": {"kr": "ファジャンシル オディエヨ？", "en": "ウェアーズ ザ バスルーム？", "ja": "といれ は どこ ですか？", "zh": "シー ショウ ジェン ザイ ナー リー？", "es": "ドンデ エスタ エル バニョ？", "fr": "ウー ソン レ トワレット？", "de": "ヴォ イスト ディー トイレッテ？", "it": "ドヴェ イル バニョ？", "tl": "ナサアン アン バニョ？", "vi": "ニャ ヴェ シン ウー ダウ？"}, "romJaDial": {"kr": "ファジャンシル オディ インノ？", "en": "ウェアーズ ザ レストルーム？", "ja": "といれ どこ？", "zh": "サイ サウ ガーン ハイ ビン ドウ？", "es": "ドンデ アイ ウン バニョ？", "fr": "セ ウー レ ショット？", "de": "ヴォ イスト ヒア ダス クロー？", "it": "ドヴェ イル チェッソ？", "tl": "ウェアーズ ザ シーアー？", "vi": "ウェイシー ウー ダウ ヴァイ？"}, "tip": {"en": "Korean toilets often hide inside cafés or subway stations — look for 🚻 or ask for \"hwajangsil\".", "ko": "한국 화장실은 카페·지하철 안에 숨어 있는 경우가 많아요. 🚻 표시를 찾거나 \"화장실\"이라고 말해 보세요."}},
    {"cat": 1, "ord": 8, "rom": {"kr": "ma-si-sseo-yo!", "en": "its dih-LEE-shus!", "ja": "o-ee-SHEE!", "zh": "hǎo chī!", "es": "es-TA de-lee-SYO-so!", "fr": "say dey-lee-SYUH!", "de": "das ist LEK-ker!", "it": "eh deh-lee-TSYO-zo!", "tl": "ma-sa-RAP!", "vi": "ngon kwa!"}, "romDial": {"kr": "man-na-de-i!", "en": "so GOOD!", "ja": "met-cha u-ma-i!", "zh": "hou2 hou2 sik6!", "es": "keh REE-ko!", "fr": "say tro BON", "de": "zow LEK-ker!", "it": "keh BO-no!", "tl": "ang sa-RAHP!", "vi": "ngon yoo vay!"}, "romKo": {"kr": "마시써요!", "en": "잇츠 딜리셔스!", "ja": "오이시!", "zh": "하오∨ 츠→!", "es": "에스따 델리시오소!", "fr": "세 델리시유!", "de": "다스 이스트 레커!", "it": "에 델리지오조!", "tl": "마사랍!", "vi": "응온 꽈↗!"}, "romKoDial": {"kr": "만나데이!", "en": "쏘 굿!", "ja": "멧차 우마이!", "zh": "호우↗ 호우↗ 섹→!", "es": "께 리꼬!", "fr": "세 트로 봉", "de": "자우 레커!", "it": "께 보노!", "tl": "앙 사랍!", "vi": "응온 유∿ 버이↓!"}, "romJa": {"kr": "マシッソヨ！", "en": "イッツ デリシャス！", "ja": "おいしい！", "zh": "ハオ チー！", "es": "エスタ デリシオソ！", "fr": "セ デリシュー！", "de": "ダス イスト レッカー！", "it": "エ デリツィオーゾ！", "tl": "マサラップ！", "vi": "ンゴン クア！"}, "romJaDial": {"kr": "マンナデイ！", "en": "ソー グッド！", "ja": "めっちゃ うまい！", "zh": "ホウ ホウ シッ！", "es": "ケ リコ！", "fr": "セ トロ ボン", "de": "ザウ レッカー！", "it": "ケ ボーノ！", "tl": "アン サラップ！", "vi": "ンゴン ユ ヴァイ！"}, "tip": {"en": "Koreans react to food out loud — \"masisseoyo!\" is the best compliment you can give the cook.", "ko": "한국에선 맛있으면 소리 내어 감탄해요. \"맛있어요!\"는 만든 사람에게 최고의 칭찬이에요."}},
    {"cat": 5, "ord": 2, "rom": {"kr": "gwaen-chan-a-yo", "en": "its oh-KAY", "ja": "dai-JO-boo", "zh": "méi guān xi", "es": "es-TA BYEN", "fr": "suh neh pa GRAV", "de": "kine pro-BLAYM", "it": "va BA-neh", "tl": "o-KAY lang", "vi": "kum sao dow"}, "romDial": {"kr": "gwaen-chan-a-ye", "en": "no WUR-eez!", "ja": "ka-ma-hen-de", "zh": "mou5 man6 tai4", "es": "no PA-sa NA-da", "fr": "tan-KYET", "de": "A-les goot!", "it": "tran-KWIL-lo!", "tl": "o-KAY lang no WUR-eez", "vi": "kum ko yee dow!"}, "romKo": {"kr": "괜차나요", "en": "잇츠 오케이", "ja": "다이조부", "zh": "메이↗ 꽌→ 시", "es": "에스따 비엔", "fr": "스 네 파 그라브", "de": "카인 프로블렘", "it": "바 베네", "tl": "오케이 랑", "vi": "쿰 사오 더우"}, "romKoDial": {"kr": "괜차나예", "en": "노 워리즈!", "ja": "카마헨데", "zh": "모우↗ 만→ 타이↘", "es": "노 빠사 나다", "fr": "탱키엣!", "de": "알레스 굿!", "it": "트란퀼로!", "tl": "오케이 랑 노 워리즈", "vi": "쿰 꼬↗ 이↘ 더우!"}, "romJa": {"kr": "クェンチャナヨ", "en": "イッツ オーケー", "ja": "だいじょうぶ だよ", "zh": "メイ グアン シー", "es": "エスタ ビエン", "fr": "ス ネ パ グラヴ", "de": "カイン プロブレーム", "it": "ヴァ ベーネ", "tl": "オーケー ラン", "vi": "コン サオ ダウ"}, "romJaDial": {"kr": "クェンチャナイェ", "en": "ノー ワリーズ！", "ja": "かまへんで", "zh": "モウ マン タイ", "es": "ノ パサ ナダ！", "fr": "タンキエット！", "de": "アレス グート！", "it": "トランクィッロ！", "tl": "オーケー ラン ノー ワリーズ", "vi": "コン コ イー ダウ！"}, "tip": {"en": "\"Gwaenchanayo\" means \"I'm fine\", \"No thanks\" or \"It's okay\" — the tone tells you which.", "ko": "\"괜찮아요\"는 \"저는 괜찮아요\", \"사양할게요\", \"일이 없어요\"까지 다 되는 말이에요. 억양으로 구분해요."}},
    {"cat": 9, "ord": 1, "rom": {"kr": "dae-bak!", "en": "AW-sum!", "ja": "soo-GO-ee!", "zh": "tài bàng le!", "es": "een-kreh-EE-bleh!", "fr": "say zheh-NYAL!", "de": "das ist TOL!", "it": "fan-TAS-tee-ko!", "tl": "ang GA-ling!", "vi": "twee-et vuh-ee!"}, "romDial": {"kr": "dae-bak a-i-ga!", "en": "thats SIK!", "ja": "met-cha su-go-i!", "zh": "hou2 sai1 lei6!", "es": "keh pa-SA-da!", "fr": "la VASH", "de": "dair HAM-mer!", "it": "keh spet-TA-ko-lo!", "tl": "GRA-beh ang GA-ling!", "vi": "din tyet!"}, "romKo": {"kr": "대박!", "en": "어썸!", "ja": "스고이!", "zh": "타이↘ 빵↘ 러!", "es": "인끄레에블레!", "fr": "세 제니알!", "de": "다스 이스트 톨!", "it": "판타스티코!", "tl": "앙 갈링!", "vi": "뛰엣↓ 버이↘!"}, "romKoDial": {"kr": "대박 아이가!", "en": "댓츠 식!", "ja": "멧차 스고이!", "zh": "호우↗ 사이→ 레이→!", "es": "께 빠사다!", "fr": "라 바슈!", "de": "데어 하머!", "it": "께 스뻬따꼴로!", "tl": "그라베 앙 갈링!", "vi": "딘∨ 티엣↓!"}, "romJa": {"kr": "テバク！", "en": "オーサム！", "ja": "すごい！", "zh": "タイ バン ラ！", "es": "インクレエブレ！", "fr": "セ ジェニアル！", "de": "ダス イスト トール！", "it": "ファンタスティコ！", "tl": "アン ガーリング！", "vi": "トゥイエッ ヴァーイ！"}, "romJaDial": {"kr": "テバク アイガ！", "en": "ザッツ シック！", "ja": "めっちゃ すごい！", "zh": "ホウ サイ レイ！", "es": "ケ パサダ！", "fr": "ラ ヴァッシュ！", "de": "デア ハマー！", "it": "ケ スペッタコロ！", "tl": "グラベ アン ガーリング！", "vi": "ディン ティエッ！"}, "tip": {"en": "\"Daebak!\" is young, informal excitement — with elders say \"대단하세요!\" instead.", "ko": "\"대박!\"은 또래 사이에서 쓰는 신나는 감탄사예요. 어른께는 \"대단하세요!\"가 더 예의 바르게 들려요."}},
    {"cat": 5, "ord": 3, "rom": {"kr": "jol-lyeo-yo", "en": "eyem SLEE-pee", "ja": "ne-MOO-ee", "zh": "hǎo kùn", "es": "TEN-go SWEH-nyo", "fr": "zhay so-MAY", "de": "ish bin MEW-deh", "it": "oh SON-no", "tl": "ee-na-A-tok a-KO", "vi": "toy bwon ngoo"}, "romDial": {"kr": "jol-li-de-i", "en": "eyem BEET", "ja": "ne-mu-i nen", "zh": "hou2 ngaan5 fan3", "es": "es-TOY kan-sa-DEE-see-mo", "fr": "zhuh dor duh-BOO", "de": "ish bin PLAT", "it": "keh SON-no reh-GA...", "tl": "SLEE-pee na a-KO", "vi": "bwon ngoo kwa tray!"}, "romKo": {"kr": "졸려요", "en": "아임 슬리피", "ja": "네무이", "zh": "하오∨ 쿤↘", "es": "뗀고 스웨뇨", "fr": "제 소메이", "de": "이히 빈 뮈데", "it": "오 손노", "tl": "이나안똑 아꼬", "vi": "또이 부온↘ 응우∨"}, "romKoDial": {"kr": "졸리데이", "en": "아임 비트", "ja": "네무이 넨", "zh": "호우↗ 응안↗ 판→", "es": "에스또이 깐사디시모", "fr": "쥬 도르 드부", "de": "이히 빈 플랏", "it": "께 손노 레가...", "tl": "슬리피 나 아꼬", "vi": "부온↘ 응우∨ 꽈↗ 쩌이↘!"}, "romJa": {"kr": "チョルリョヨ", "en": "アイム スリーピー", "ja": "ねむい", "zh": "ハオ クン", "es": "テンゴ スエニョ", "fr": "ジェ ソメイ", "de": "イッヒ ビン ミューデ", "it": "オ ソンノ", "tl": "イナアントク アコ", "vi": "トイ ブオン ングー"}, "romJaDial": {"kr": "チョルリデイ", "en": "アイム ビート", "ja": "ねむい ねん", "zh": "ホウ ンガン ファン", "es": "エストイ カンサディシモ", "fr": "ジュ ドール ドゥブー", "de": "イッヒ ビン プラット", "it": "ケ ソンノ レガ…", "tl": "スリーピー ナ アコ", "vi": "ブオン ングー クア チャイ！"}, "tip": {"en": "\"Jollyeoyo\" is a light, cute complaint — friends often say it right before heading home to bed.", "ko": "\"졸려요\"는 가볍게 투정하는 말이에요. 친한 친구끼리 \"나 졸려\" 하고 먼저 잘 자러 가기도 해요."}},
    {"cat": 6, "ord": 1, "rom": {"kr": "yeol-la-kae-yo", "en": "TEKST mee", "ja": "ren-ra-ku shi-te NEH", "zh": "lián xì wǒ", "es": "es-KREE-beh-meh", "fr": "ay-kree mwa", "de": "shripe meer", "it": "SKREE-vee-mee", "tl": "tekst mo a-KO", "vi": "nyan tin cho toy"}, "romDial": {"kr": "yeol-la-ka-i-so", "en": "hit mee UP!", "ja": "ren-ra-ku shi-te ya", "zh": "wan2 ngo5 aa3", "es": "MAN-da-meh oon men-SA-heh", "fr": "teks-TOT mwa", "de": "MEL-deh dish mal!", "it": "SKREE-veh-meh!", "tl": "TEKST mee ha", "vi": "nyan tin cho min nha!"}, "romKo": {"kr": "열라캐요", "en": "텍스트 미", "ja": "렌라쿠 시테네", "zh": "롄↗ 시↘ 워∨", "es": "에스끄리베메", "fr": "에크리 무아", "de": "슈라이프 미어", "it": "스크리비미", "tl": "텍스트 모 아꼬", "vi": "냔↗ 띤 쩌 또이"}, "romKoDial": {"kr": "열라카이소", "en": "힛 미 업!", "ja": "렌라쿠 시테 야", "zh": "완↗ 응오↗ 아→", "es": "만다메 운 멘사헤", "fr": "텍스토트 무아", "de": "멜데 디히 말!", "it": "스크리베메!", "tl": "텍스트 미 하", "vi": "냔↗ 띤 쩌 민↘ 냐!"}, "romJa": {"kr": "ヨルラケヨ", "en": "テキスト ミー", "ja": "れんらく して ね", "zh": "リエン シー ウォ", "es": "エスクリベメ", "fr": "エクリ モワ", "de": "シュライプ ミア", "it": "スクリーヴィミ", "tl": "テキスト モ アコ", "vi": "ニャン ティン チョ トイ"}, "romJaDial": {"kr": "ヨルラカイソ", "en": "ヒット ミー アップ！", "ja": "れんらく して や", "zh": "ワン ンゴー アー", "es": "マンダメ ウン メンサヘ", "fr": "テクストット モワ", "de": "メルデ ディッヒ マル！", "it": "スクリーヴェメ！", "tl": "テキスト ミー ハ", "vi": "ニャン ティン チョ ミン ニャ！"}, "tip": {"en": "In Korea people say \"KakaoTalk me\" more than \"text me\" — \"카톡 해\" (katok hae) is the casual version.", "ko": "한국은 문자보다 카카오톡이 기본이에요. 친구끼리는 \"카톡 해\"가 가장 자연스러운 표현이에요."}},
    {"cat": 9, "ord": 2, "rom": {"kr": "geon-bae!", "en": "CHEERS!", "ja": "kam-PAI!", "zh": "gān bēi!", "es": "sa-LOOD!", "fr": "son-TAY!", "de": "PROST!", "it": "sa-LOO-teh!", "tl": "ta-GAY!", "vi": "kan ly!"}, "romDial": {"kr": "han-jan muk-go ga-i-so!", "en": "BOT-umz UP!", "ja": "kam-pai ya!", "zh": "jam2 sing3!", "es": "a-REE-ba!", "fr": "chin-CHIN!", "de": "owf OONS!", "it": "chin CHIN!", "tl": "ta-GAY na!", "vi": "zoh!"}, "romKo": {"kr": "건배!", "en": "치어스!", "ja": "깜빠이!", "zh": "깐→ 베이→!", "es": "살루드!", "fr": "쏭떼!", "de": "프로스트!", "it": "살루테!", "tl": "따가이!", "vi": "깐↓ 리!"}, "romKoDial": {"kr": "한잔 묵꼬 가이소!", "en": "바텀즈 업!", "ja": "깜빠이 야!", "zh": "얌↗ 싱→!", "es": "아리바!", "fr": "친친!", "de": "아우프 운스!", "it": "친 친!", "tl": "따가이 나!", "vi": "조!"}, "romJa": {"kr": "コンベ！", "en": "チアーズ！", "ja": "かんぱい！", "zh": "ガン ベイ！", "es": "サルード！", "fr": "ソンテ！", "de": "プロースト！", "it": "サルーテ！", "tl": "タガイ！", "vi": "カン リー！"}, "romJaDial": {"kr": "ハンジャン ムッコ ガイソ！", "en": "ボタムズ アップ！", "ja": "かんぱい や！", "zh": "ヤム シン！", "es": "アリバ！", "fr": "チン チン！", "de": "アウフ ウンス！", "it": "チン チン！", "tl": "タガイ ナ！", "vi": "ゾー！"}, "tip": {"en": "When toasting with elders, turn your glass slightly away and clink lightly — \"geonbae!\" is said together.", "ko": "윗사람 앞에선 잔을 살짝 돌려 대고 가볍게 부딪혀요. \"건배!\"는 다 같이 외쳐요."}}
  ];

  var CMP_DATA_TAG = '20261228-12all';

  var CMP_EMOJI_LEGACY = ["🍚", "😲", "💸", "❤️", "🙋", "🙇", "🙏", "👋", "🚻", "😋", "😅", "🔥", "🥱", "📱", "🍻"];
  var CMP_CAT_EMOJI = ["👋", "☕", "🛍️", "🚇", "🏨", "🎭", "💼", "💕", "🚑", "🎉"];

  var cmpItems = [];      // L1..L15 (inline) → then s01..s85 (lazy chunk)
  var cmpById = {};
  var cmpLoaded = false;  // true once data-compare-100.js is merged
  var cmpLoading = false;
  var cmpWaiters = [];
  var cmpState = { cat: -1, expanded: false, query: '', selId: 'L1' };
  var cmpSeq = 0;
  var cmpTimer = null;
  var cmpPlaying = false;
  var cmpShareUrl = '';
  var cmpShareFile = null;
  var cmpShareName = 'malpop-compare-card.png';
  var cmpImgCache = {};
  var CMP_FONT = '"Pretendard", "Noto Sans KR", "Noto Sans CJK KR", "Noto Sans JP", "Noto Sans TC", "Apple SD Gothic Neo", "Malgun Gothic", "Segoe UI", system-ui, sans-serif, "Noto Color Emoji", "Apple Color Emoji", "Segoe UI Emoji"';

  function cmpRegister(item) {
    if (cmpById[item.id]) return;
    // Localized culture tips: en + ko live inline in the data; ja·zh·es·id·vi·th·pt·fr·de merge here (data-compare-tips.js)
    // so a non-English UI never falls back to the English tip.
    var extraTip = (window.MALPOP_CMP_TIPS && window.MALPOP_CMP_TIPS[item.id]) || null;
    if (extraTip) {
      if (!item.tip) item.tip = {};
      Object.keys(extraTip).forEach(function (code) { if (!item.tip[code]) item.tip[code] = extraTip[code]; });
    }
    cmpItems.push(item);
    cmpById[item.id] = item;
  }
  CMP_LEGACY_ROWS.forEach(function (row, i) {
    var m = CMP_LEGACY_META[i];
    cmpRegister({ id: 'L' + (i + 1), legacy: i + 1, cat: m.cat, ord: m.ord, emoji: CMP_EMOJI_LEGACY[i], row: row, rom: m.rom, romDial: m.romDial, romKo: m.romKo, romKoDial: m.romKoDial, romJa: m.romJa, romJaDial: m.romJaDial, tip: m.tip });
  });

  function cmpLabel(item) {
    if (!item) return '';
    if (item.legacy) return t('cmpS' + item.legacy);
    var lab = item.lab || {};
    return lab[lang] || lab.en || '';
  }
  function cmpTipText(item) {
    if (!item || !item.tip) return '';
    return item.tip[lang] || item.tip.en || item.tip.ko || '';
  }
  function cmpNorm(s) {
    s = String(s == null ? '' : s).toLowerCase();
    try { s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); } catch (e) { /* ignore */ }
    return s;
  }
  function cmpSearchText(item) {
    if (item._st) return item._st;
    var parts = [];
    if (item.legacy) {
      LANGS.forEach(function (lg) { var v = (I18N[lg] || {})['cmpS' + item.legacy]; if (v) parts.push(v); });
    } else {
      var lab = item.lab || {};
      Object.keys(lab).forEach(function (k) { parts.push(lab[k]); });
    }
    CMP_COUNTRIES.forEach(function (c) {
      var pair = item.row && item.row[c.id];
      if (pair) { parts.push(pair[0]); parts.push(pair[1]); }
      ['rom', 'romDial', 'romKo', 'romKoDial', 'romJa', 'romJaDial'].forEach(function (k) {
        if (item[k] && item[k][c.id]) parts.push(item[k][c.id]);
      });
    });
    item._st = cmpNorm(parts.join(' | '));
    return item._st;
  }
  function cmpSortByCat(list) {
    return list.slice().sort(function (a, b) { return (a.cat - b.cat) || (a.ord - b.ord); });
  }
  function cmpVisible() {
    var q = cmpState.query.trim();
    if (q) {
      if (!cmpLoaded) return [];
      var nq = cmpNorm(q);
      return cmpSortByCat(cmpItems.filter(function (it) { return cmpSearchText(it).indexOf(nq) !== -1; }));
    }
    if (!cmpLoaded) return cmpState.cat >= 0 ? [] : cmpItems.slice();   // 15 legacy chips, instantly
    if (cmpState.cat >= 0) return cmpSortByCat(cmpItems.filter(function (it) { return it.cat === cmpState.cat; }));
    if (cmpState.expanded) return cmpSortByCat(cmpItems);              // all 100
    var sample5 = cmpItems.filter(function (it) { return it.legacy; }).slice(0, 5);
    var lock10 = cmpSortByCat(cmpItems.filter(function (it) { return !it.legacy; })).slice(0, 10);
    return sample5.concat(lock10);                                       // 5 sample + 10 🔒 Pro preview chips on first view
  }
  function cmpCurrent() { return cmpById[cmpState.selId] || cmpVisible()[0] || cmpItems[0]; }
  /* 🔒 Pro lock: the 15 legacy situations (L1–L15, the default “15 / 100”) are sample; the other 85 (s01–s85) are Pro. */
  function cmpIsLocked(item) { return !!(item && !item.legacy); }
  function cmpLockedNow() { return cmpIsLocked(cmpCurrent()); }
  function cmpEnsureSel() {
    var vis = cmpVisible();
    if (!vis.length) return;
    for (var i = 0; i < vis.length; i++) if (vis[i].id === cmpState.selId) return;
    cmpState.selId = vis[0].id;
  }
  function cmpMerge100() {
    var d = window.MALPOP_CMP_100;
    if (!d || !d.items || !d.items.length) return false;
    d.items.forEach(function (it) {
      cmpRegister({ id: it.id, legacy: 0, cat: it.cat, ord: it.ord, emoji: it.emoji, lab: it.lab, row: it.row, rom: it.rom, tip: it.tip });
    });
    return cmpItems.length === 100;
  }
  function cmpRequestLoad(done) {
    if (cmpLoaded) { if (done) done(true); return; }
    if (done) cmpWaiters.push(done);
    if (cmpLoading) { renderCmpAll(); return; }
    cmpLoading = true;
    renderCmpAll();
    var s = document.createElement('script');
    s.src = 'data-compare-100.js?v=' + CMP_DATA_TAG;
    s.async = true;
    s.onload = function () {
      cmpLoading = false;
      cmpLoaded = cmpMerge100();
      var w = cmpWaiters.slice(); cmpWaiters = [];
      cmpEnsureSel();
      w.forEach(function (fn) { try { fn(cmpLoaded); } catch (e) { /* ignore */ } });
      renderCmpAll();
    };
    s.onerror = function () {
      cmpLoading = false;
      var w = cmpWaiters.slice(); cmpWaiters = [];
      w.forEach(function (fn) { try { fn(false); } catch (e) { /* ignore */ } });
      renderCmpAll();
      var hint = $('#cmpHint');
      if (hint) { hint.hidden = false; hint.textContent = t('cmpLoadFail'); }
      toast(t('cmpLoadFail'));
    };
    document.head.appendChild(s);
  }

  /* ── Compare card: render ── */
  function renderCmpCats() {
    var box = $('#cmpCats');
    if (!box) return;
    var allOn = cmpState.cat < 0 && !cmpState.query;
    var html = '<button class="cmp-cat' + (allOn ? ' is-active' : '') + '" type="button" role="tab" data-cat="-1" aria-selected="' + (allOn ? 'true' : 'false') + '"><span class="cmp-cat-emoji" aria-hidden="true">🌟</span><span>' + escHtml(t('cmpCatAll')) + '</span></button>';
    for (var i = 0; i < CMP_CAT_EMOJI.length; i++) {
      var act = cmpState.cat === i && !cmpState.query;
      html += '<button class="cmp-cat' + (act ? ' is-active' : '') + '" type="button" role="tab" data-cat="' + i + '" aria-selected="' + (act ? 'true' : 'false') + '"><span class="cmp-cat-emoji" aria-hidden="true">' + CMP_CAT_EMOJI[i] + '</span><span>' + escHtml(t('cmpCat' + i)) + '</span></button>';
    }
    box.innerHTML = html;
    box.setAttribute('aria-label', t('cmpCatAria'));
  }

  function renderCmpChips() {
    var box = $('#cmpChips');
    if (!box) return;
    var vis = cmpVisible();
    var q = cmpState.query.trim();
    var many = cmpLoaded && !q && cmpState.cat < 0 && cmpState.expanded;
    box.classList.toggle('is-many', many);
    if (!vis.length) {
      box.innerHTML = '<p class="cmp-empty">' + escHtml(q && cmpLoaded ? t('cmpNoResult') : t('cmpLoading')) + '</p>';
    } else {
      box.innerHTML = vis.map(function (it) {
        var active = it.id === cmpState.selId;
        var locked = cmpIsLocked(it);
        var lab = cmpLabel(it);
        return '<button class="cmp-chip' + (active ? ' is-active' : '') + (locked ? ' is-locked' : '') + '" type="button" role="tab" data-id="' + escHtml(it.id) + '" aria-selected="' + (active ? 'true' : 'false') + '"' + (locked ? ' aria-label="' + escHtml(lab + ' — ' + t('cmpLockTag')) + '" title="' + escHtml(t('cmpLockTag')) + '"' : '') + '>' +
          '<span class="cmp-chip-emoji" aria-hidden="true">' + it.emoji + '</span><span class="cmp-chip-txt">' + escHtml(lab) + '</span>' +
          (locked ? '<span class="cmp-chip-lock" aria-hidden="true">🔒</span>' : '') + '</button>';
      }).join('');
    }
    var count = $('#cmpCount');
    if (count) count.textContent = vis.length + ' / 100';
    var showBtn = $('#cmpShowAll');
    if (showBtn) {
      var show = !q && cmpState.cat < 0;
      showBtn.hidden = !show;
      if (show) showBtn.textContent = (cmpLoaded && cmpState.expanded) ? t('cmpShowLess') : t('cmpShowAll');
    }
    var hint = $('#cmpHint');
    if (hint) {
      var htxt = '';
      if (cmpLoading) htxt = t('cmpLoading');
      else if (!cmpLoaded && !q && cmpState.cat < 0) htxt = t('cmpShowHint');
      hint.textContent = htxt;
      hint.hidden = !htxt;
    }
    var inp = $('#cmpSearch');
    if (inp) { inp.setAttribute('placeholder', t('cmpSearchPh')); inp.setAttribute('aria-label', t('cmpSearchAria')); }
  }

  /* Pick the pronunciation line for the current UI language:
     ko UI → Hangul, ja UI → Katakana, every other UI → Latin / pinyin / Jyutping (rom).
     Legacy L1–L15 ship all three scripts for standard + dialect; lazy Pro items fall back to rom. */
  function cmpRomFor(item, countryId, variantIdx) {
    var v = variantIdx === 1 ? 1 : 0;
    var m = null;
    if (lang === 'ko') m = v === 1 ? item.romKoDial : item.romKo;
    else if (lang === 'ja') m = v === 1 ? item.romJaDial : item.romJa;
    if (m && m[countryId]) return m[countryId];
    var d = v === 1 ? item.romDial : item.rom;
    return (d && d[countryId]) || '';
  }

  function renderCmpCards() {
    var grid = $('#cmpGrid');
    if (!grid) return;
    if (!grid.children.length) {
      grid.innerHTML = CMP_COUNTRIES.map(function (c, ci) {
        return '<article class="cmp-card ' + c.cls + '" data-country="' + c.id + '">' +
          '<div class="cmp-card-top">' +
            '<img class="cmp-mascot" src="' + c.img + '" alt="" width="46" height="46" decoding="async">' +
            '<h3 class="cmp-lang"><span class="cmp-lang-txt"></span></h3>' +
            '<span class="cmp-step" aria-hidden="true">' + (ci + 1) + '</span>' +
          '</div>' +
          '<button class="cmp-variant cmp-std" type="button" data-country="' + c.id + '" data-variant="0">' +
            '<span class="cmp-vbadge"><span class="cmp-badge-txt"></span><span class="cmp-vctl" aria-hidden="true"><span class="cmp-wave"><i></i><i></i><i></i></span><span class="cmp-spk">🔊</span></span></span>' +
            '<span class="cmp-phrase"></span>' +
            '<span class="cmp-rom"></span>' +
          '</button>' +
          '<button class="cmp-variant cmp-dial" type="button" data-country="' + c.id + '" data-variant="1">' +
            '<span class="cmp-vbadge"><span class="cmp-badge-txt"></span><span class="cmp-vctl" aria-hidden="true"><span class="cmp-wave"><i></i><i></i><i></i></span><span class="cmp-spk">🔊</span></span></span>' +
            '<span class="cmp-phrase"></span>' +
            '<span class="cmp-rom cmp-rom-dial"></span>' +
          '</button>' +
        '</article>';
      }).join('');
    }
    var item = cmpCurrent();
    if (!item) return;
    var row = item.row || {};
    Array.prototype.forEach.call(grid.querySelectorAll('.cmp-card'), function (card) {
      var c = CMP_BY_ID[card.getAttribute('data-country')];
      if (!c) return;
      var nm = card.querySelector('.cmp-lang-txt');
      if (nm) nm.textContent = t(c.nameKey);
      var std = card.querySelector('.cmp-std');
      var dial = card.querySelector('.cmp-dial');
      var pair = row[c.id] || ['', ''];
      var rv = cmpRomFor(item, c.id, 0);
      var rv2 = cmpRomFor(item, c.id, 1);
      if (std) {
        std.querySelector('.cmp-badge-txt').textContent = t(c.stdKey);
        std.querySelector('.cmp-phrase').textContent = pair[0];
        var romEl = std.querySelector('.cmp-rom');
        if (romEl) { romEl.textContent = rv; romEl.hidden = !rv; }
        std.setAttribute('aria-label', t(c.nameKey) + ' — ' + t(c.stdKey) + ': ' + pair[0] + (rv ? ' [' + rv + ']' : ''));
      }
      if (dial) {
        dial.querySelector('.cmp-badge-txt').textContent = t(c.dialKey);
        dial.querySelector('.cmp-phrase').textContent = pair[1];
        var romEl2 = dial.querySelector('.cmp-rom');
        if (romEl2) { romEl2.textContent = rv2; romEl2.hidden = !rv2; }
        dial.setAttribute('aria-label', t(c.nameKey) + ' — ' + t(c.dialKey) + ': ' + pair[1] + (rv2 ? ' [' + rv2 + ']' : ''));
      }
    });
    var tipEl = $('#cmpTipTxt');
    if (tipEl) tipEl.textContent = cmpTipText(item);
    var sitEl = $('#cmpSit');
    if (sitEl) sitEl.textContent = item.emoji + ' ' + cmpLabel(item);
    cmpSyncLock();
    cmpWarmRow(item);
  }

  /* ── Compare 100: Pro lock state (blur the 10-country cards · lock Play All 10 & 9:16 share · show overlay) ── */
  function cmpSyncLock() {
    var locked = cmpLockedNow();
    var root = document.querySelector('.compare');
    if (root) root.classList.toggle('is-locked', locked);
    var grid = $('#cmpGrid');
    if (grid) {
      grid.classList.toggle('is-locked', locked);
      try { grid.inert = !!locked; } catch (e) { /* ignore */ }
      if (locked) grid.setAttribute('aria-hidden', 'true'); else grid.removeAttribute('aria-hidden');
    }
    var box = $('#cmpLock');
    if (box) box.hidden = !locked;
    var playBtn = $('#cmpPlayAll');
    if (playBtn) {
      playBtn.disabled = locked;
      playBtn.setAttribute('aria-disabled', locked ? 'true' : 'false');
      playBtn.title = locked ? t('cmpLockTag') : '';
    }
    var shareBtn = $('#cmpShare');
    if (shareBtn) {
      shareBtn.disabled = locked;
      shareBtn.setAttribute('aria-disabled', locked ? 'true' : 'false');
      shareBtn.title = locked ? t('cmpLockTag') : '';
    }
    if (locked) {
      if (cmpPlaying) cmpStopAll();
      cmpHideShare();
    }
  }

  function renderCmpAll() {
    renderCmpCats();
    renderCmpChips();
    renderCmpCards();
  }


  /* ── Compare card: Web Speech TTS (10 languages, one card at a time) ── */
  function cmpPickVoice(langCode) {
    try {
      var synth = window.speechSynthesis;
      if (!synth) return null;
      var voices = synth.getVoices() || [];
      var want = String(langCode || '').toLowerCase().replace('_', '-');
      var base = want.split('-')[0];
      var exact = null, loose = null;
      for (var i = 0; i < voices.length; i++) {
        var vl = String(voices[i].lang || '').toLowerCase().replace('_', '-');
        if (!vl) continue;
        if (vl === want) { if (!exact) exact = voices[i]; }
        else if (vl.split('-')[0] === base) { if (!loose) loose = voices[i]; }
      }
      return exact || loose || null;
    } catch (e) { return null; }
  }

  function cmpClearActive() {
    $$('.cmp-card.is-playing').forEach(function (c) { c.classList.remove('is-playing'); });
    $$('.cmp-variant.is-speaking').forEach(function (b) { b.classList.remove('is-speaking'); });
  }

  function cmpHighlight(countryId, variantIdx) {
    cmpClearActive();
    var card = document.querySelector('.cmp-card[data-country="' + countryId + '"]');
    if (!card) return;
    card.classList.add('is-playing');
    var btn = card.querySelector('.cmp-variant[data-variant="' + (variantIdx === 1 ? 1 : 0) + '"]');
    if (btn) btn.classList.add('is-speaking');
  }

  function cmpUiPlaying(on) {
    var stopBtn = $('#cmpStop');
    var playBtn = $('#cmpPlayAll');
    if (stopBtn) stopBtn.hidden = !on;
    if (playBtn) {
      playBtn.classList.toggle('is-playing', !!on);
      playBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    }
  }

  function cmpStopAll() {
    cmpSeq++;
    cmpPlaying = false;
    if (cmpTimer) { window.clearTimeout(cmpTimer); cmpTimer = null; }
    cmpAudioStop();
    try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) { /* ignore */ }
    cmpClearActive();
    cmpUiPlaying(false);
    var status = $('#cmpStatus');
    if (status) status.textContent = '';
    return cmpSeq;
  }

  /* ── Compare audio: Backblaze B2 native AI MP3 first · Web Speech is only the last-resort fallback ──
     300 clips: 15 sample situations (L1–L15) × 10 countries × 2 variants, keyed hub/audio/b2/cmp-l<row>-<cc>-<v>.mp3.
     One reusable <audio> element (unlocked by the tap on iOS) + a tiny prefetch pair so taps and Play All are instant. */
  var CMP_B2_AUDIO_BASE = 'https://f004.backblazeb2.com/file/malpop-audio/hub/audio/b2/';
  /* 🔁 Cache-bust (2027-01-02): B2 serves these MP3s with max-age=1 year, so a corrected clip must carry a new ?v= or
     phones/PCs keep playing the old cached audio. Bump this string whenever any hub compare clip is replaced. */
  var CMP_B2_AUDIO_VER = '?v=20270102fix2';
  var cmpAudioEl = null;
  var cmpAudioTimer = null;
  var cmpAudioDone = null;
  var cmpPreEl = null;
  var cmpWarmEls = [];
  var cmpWarmId = '';

  function cmpClipUrl(item, countryId, variantIdx) {
    if (!item || !item.legacy) return '';   // 🔒 Pro situations (s01–s85) have no clips yet
    var row = item.legacy;
    var v = variantIdx === 1 ? 1 : 0;
    return CMP_B2_AUDIO_BASE + 'cmp-l' + (row < 10 ? '0' : '') + row + '-' + countryId + '-' + v + '.mp3' + CMP_B2_AUDIO_VER;
  }

  function cmpGetAudio() {
    if (cmpAudioEl) return cmpAudioEl;
    if (typeof window.Audio === 'undefined') return null;
    cmpAudioEl = new window.Audio();
    cmpAudioEl.preload = 'auto';
    return cmpAudioEl;
  }

  function cmpAudioStop() {
    if (cmpAudioTimer) { window.clearTimeout(cmpAudioTimer); cmpAudioTimer = null; }
    cmpAudioDone = null;
    if (cmpAudioEl) {
      try { cmpAudioEl.onended = null; cmpAudioEl.onerror = null; cmpAudioEl.pause(); cmpAudioEl.currentTime = 0; } catch (e) { /* ignore */ }
    }
  }

  function cmpPrefetch(item, countryId, variantIdx) {
    var url = cmpClipUrl(item, countryId, variantIdx);
    if (!url || typeof window.Audio === 'undefined') return;
    try {
      if (!cmpPreEl) cmpPreEl = new window.Audio();
      cmpPreEl.preload = 'auto';
      if (cmpPreEl.src !== url) cmpPreEl.src = url;
    } catch (e) { /* ignore */ }
  }

  /* Warm the current situation's 20 clips (≈110 KB) so the very first tap plays instantly; released on row change. */
  function cmpWarmRow(item) {
    if (!item || !item.legacy) { cmpWarmId = ''; return; }
    if (cmpWarmId === item.id) return;
    cmpWarmId = item.id;
    cmpWarmEls.forEach(function (el) { try { el.src = ''; } catch (e) { /* ignore */ } });
    cmpWarmEls = [];
    if (typeof window.Audio === 'undefined') return;
    try { if (window.navigator && window.navigator.connection && window.navigator.connection.saveData) return; } catch (e) { /* ignore */ }
    CMP_COUNTRIES.forEach(function (c) {
      for (var v = 0; v < 2; v++) {
        var url = cmpClipUrl(item, c.id, v);
        if (!url) continue;
        try {
          var au = new window.Audio();
          au.preload = 'auto';
          au.src = url;
          cmpWarmEls.push(au);
        } catch (e) { /* ignore */ }
      }
    });
  }

  /* Play one compare phrase: B2 native MP3 → only if it cannot be fetched, cmpSpeak (device voice). */
  function cmpSpeakClip(item, countryId, variantIdx, text, langCode, done) {
    var url = cmpClipUrl(item, countryId, variantIdx);
    var a = url ? cmpGetAudio() : null;
    if (!a || !text) { cmpSpeak(text, langCode, done); return; }
    var finished = false;
    function clear() {
      if (cmpAudioTimer) { window.clearTimeout(cmpAudioTimer); cmpAudioTimer = null; }
      if (cmpAudioDone === finish) cmpAudioDone = null;
    }
    function finish() {
      if (finished) return;
      finished = true;
      clear();
      if (done) done();
    }
    function fallback() {
      if (finished) return;
      finished = true;
      clear();
      try { a.onended = null; a.onerror = null; a.pause(); } catch (e) { /* ignore */ }
      cmpSpeak(text, langCode, done);
    }
    cmpAudioDone = finish;
    try { a.onended = finish; a.onerror = fallback; } catch (e) { /* ignore */ }
    try { a.pause(); } catch (e) { /* ignore */ }
    a.src = url;
    try { a.currentTime = 0; } catch (e) { /* ignore */ }
    var p = null, threw = false;
    try { p = a.play(); } catch (e) { threw = true; }
    if (threw) { fallback(); return; }
    if (p && typeof p.then === 'function') {
      p.catch(function (err) {
        var name = (err && err.name) || '';
        if (name === 'AbortError') return;   // a newer tap already replaced this clip
        fallback();
      });
    }
    // Failsafe: never stall Play All if a clip never fires 'ended' on some device.
    cmpAudioTimer = window.setTimeout(function () { if (!finished) finish(); }, 12000);
  }

  function cmpSpeak(text, langCode, done) {
    var synth = window.speechSynthesis;
    var Utter = window.SpeechSynthesisUtterance;
    var finished = false;
    var failsafe = null;
    function finish() {
      if (finished) return;
      finished = true;
      if (failsafe) { window.clearTimeout(failsafe); failsafe = null; }
      if (done) done();
    }
    if (!synth || typeof Utter === 'undefined') {
      failsafe = window.setTimeout(finish, 800);
      return;
    }
    var u = new Utter(text);
    u.lang = langCode;
    u.rate = 0.92;
    u.pitch = 1;
    var v = cmpPickVoice(langCode);
    if (v) { try { u.voice = v; } catch (e) { /* ignore */ } }
    u.onend = finish;
    u.onerror = finish;
    // Failsafe: never stall the sequence if a voice is missing or silent on this device.
    failsafe = window.setTimeout(finish, Math.max(2200, Math.min(5200, 1300 + String(text).length * 120)));
    try {
      synth.speak(u);
    } catch (e) { finish(); }
  }

  /* One sound at a time: pause the hero brand-sound bar (KR / Global / Film) before compare audio starts. */
  function cmpSilenceJingles() {
    try {
      JINGLE_KEYS.forEach(function (k) {
        var o = jingleEl(k);
        if (o && !o.paused) { try { o.pause(); } catch (e) { /* ignore */ } }
      });
      jinglePaint();
    } catch (e) { /* ignore */ }
  }

  function cmpPlayOne(countryId, variantIdx) {
    var c = CMP_BY_ID[countryId];
    if (!c) return;
    var item = cmpCurrent();
    if (!item) return;
    if (cmpIsLocked(item)) return;   // 🔒 Pro: locked situations cannot be played
    var variant = variantIdx === 1 ? 1 : 0;
    var text = (item.row[c.id] || ['', ''])[variant];
    if (!text) return;
    var langCode = variant === 0 ? c.lang : c.dialLang;
    stopPlayback();
    stopSong();
    cmpSilenceJingles();
    var token = cmpStopAll();
    cmpPlaying = true;
    cmpUiPlaying(true);
    cmpHighlight(c.id, variant);
    var status = $('#cmpStatus');
    if (status) status.textContent = c.flag + ' ' + t(c.nameKey) + ' · ' + t(variant === 0 ? c.stdKey : c.dialKey);
    cmpSpeakClip(item, c.id, variant, text, langCode, function () {
      if (token !== cmpSeq) return;
      cmpPlaying = false;
      cmpClearActive();
      cmpUiPlaying(false);
    });
  }

  function cmpPlayAll() {
    var item = cmpCurrent();
    if (!item) return;
    if (cmpIsLocked(item)) return;   // 🔒 Pro: locked situations cannot play
    stopPlayback();
    stopSong();
    cmpSilenceJingles();
    var token = cmpStopAll();
    cmpPlaying = true;
    cmpUiPlaying(true);
    var status = $('#cmpStatus');
    var i = 0;
    function step() {
      if (token !== cmpSeq) return;
      if (i >= CMP_COUNTRIES.length) {
        cmpPlaying = false;
        cmpClearActive();
        cmpUiPlaying(false);
        if (status) status.textContent = '';
        return;
      }
      var c = CMP_COUNTRIES[i];
      var num = i + 1;
      i++;
      cmpHighlight(c.id, 0);
      if (status) status.textContent = num + '/' + CMP_COUNTRIES.length + ' · ' + c.flag + ' ' + t(c.nameKey) + ' — ' + t(c.stdKey);
      if (i < CMP_COUNTRIES.length) cmpPrefetch(item, CMP_COUNTRIES[i].id, 0);
      cmpSpeakClip(item, c.id, 0, (item.row[c.id] || ['', ''])[0], c.lang, function () {
        if (token !== cmpSeq) return;
        cmpTimer = window.setTimeout(step, 240);
      });
    }
    step();
  }

  /* ── Compare card: 9:16 share card (1080×1920 PNG) via <canvas> ── */
  function cmpLoadImg(src) {
    if (cmpImgCache[src]) return cmpImgCache[src];
    var p = new Promise(function (resolve) {
      if (typeof Image === 'undefined') { resolve(null); return; }
      var im = new Image();
      im.onload = function () { resolve(im); };
      im.onerror = function () { resolve(null); };
      im.src = src;
    });
    cmpImgCache[src] = p;
    return p;
  }

  function cmpRR(g, x, y, w, h, r) {
    var rr = Math.min(r, w / 2, h / 2);
    g.beginPath();
    g.moveTo(x + rr, y);
    g.arcTo(x + w, y, x + w, y + h, rr);
    g.arcTo(x + w, y + h, x, y + h, rr);
    g.arcTo(x, y + h, x, y, rr);
    g.arcTo(x, y, x + w, y, rr);
    g.closePath();
  }

  function cmpFitFont(g, text, weight, size, maxW) {
    var s = size;
    for (;;) {
      g.font = weight + ' ' + s + 'px ' + CMP_FONT;
      if (g.measureText(text).width <= maxW || s <= 18) break;
      s -= 2;
    }
    return s;
  }

  function cmpBuildShareCard() {
    var W = 1080, H = 1920;
    var cv = document.createElement('canvas');
    cv.width = W; cv.height = H;
    var g = cv.getContext('2d');
    var sit = cmpCurrent() || cmpItems[0];
    var sitLabel = sit.emoji + ' ' + cmpLabel(sit);
    var row = sit.row;
    var srcs = ['assets/malpop-3d-world-flags-512.webp'].concat(CMP_COUNTRIES.map(function (c) { return c.img; }));
    return Promise.all(srcs.map(cmpLoadImg)).then(function (imgs) {
      var logo = imgs[0];
      var mascots = imgs.slice(1);
      var INK = '#15243F', INK2 = '#4E5B73', INK3 = '#646C7E', CORAL = '#C93E29', CORAL_D = '#B83620', CORAL_SOFT = '#FFE8E2', LINE = '#EFE5D3', WHITE = '#FFFFFF';

      // background — warm cream with soft coral / cream glows (matches malpop.com)
      g.fillStyle = '#FBF5EA';
      g.fillRect(0, 0, W, H);
      var rg = g.createRadialGradient(1010, 90, 40, 1010, 90, 860);
      rg.addColorStop(0, 'rgba(255, 226, 214, 0.95)');
      rg.addColorStop(1, 'rgba(255, 226, 214, 0)');
      g.fillStyle = rg; g.fillRect(0, 0, W, H);
      var rg2 = g.createRadialGradient(30, 1560, 40, 30, 1560, 820);
      rg2.addColorStop(0, 'rgba(246, 232, 212, 0.9)');
      rg2.addColorStop(1, 'rgba(246, 232, 212, 0)');
      g.fillStyle = rg2; g.fillRect(0, 0, W, H);

      // ── top brand row: world-flags MalPop-i logo + MalPop wordmark + malpop.com
      var lx = 64, ly = 60, ls = 128;
      g.save();
      g.shadowColor = 'rgba(21,36,63,.26)'; g.shadowBlur = 26; g.shadowOffsetY = 10;
      cmpRR(g, lx, ly, ls, ls, 34); g.fillStyle = WHITE; g.fill();
      g.restore();
      if (logo) { g.save(); cmpRR(g, lx, ly, ls, ls, 34); g.clip(); g.drawImage(logo, lx, ly, ls, ls); g.restore(); }
      g.textBaseline = 'alphabetic';
      g.textAlign = 'left';
      g.font = '800 68px ' + CMP_FONT;
      var wMal = g.measureText('Mal').width;
      g.fillStyle = INK; g.fillText('Mal', lx + ls + 26, ly + 66);
      g.fillStyle = CORAL; g.fillText('Pop', lx + ls + 26 + wMal, ly + 66);
      g.font = '700 30px ' + CMP_FONT;
      g.fillStyle = INK2;
      g.fillText('malpop.com · 말팝', lx + ls + 28, ly + 112);
      // top-right pill
      var pill = t('cmpShareHead');
      g.font = '800 27px ' + CMP_FONT;
      var pw = Math.min(560, g.measureText(pill).width + 44);
      var px = W - 64 - pw, py = ly + 38;
      cmpRR(g, px, py, pw, 54, 27); g.fillStyle = INK; g.fill();
      g.fillStyle = '#FFF4E8'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText(pill, px + pw / 2, py + 28, pw - 20);

      // ── headline: situation emoji + localized label
      g.textAlign = 'center'; g.textBaseline = 'middle';
      var headSize = cmpFitFont(g, sitLabel, '800', 92, 940);
      g.fillStyle = INK;
      g.fillText(sitLabel, W / 2, 302);

      // colour-code chips: KR · US · JP · CN · ES
      var chipW = 76, chipH = 46, chipGap = 12;
      var rowW = CMP_COUNTRIES.length * chipW + (CMP_COUNTRIES.length - 1) * chipGap;
      var cx0 = (W - rowW) / 2;
      CMP_COUNTRIES.forEach(function (c, ci) {
        var cxp = cx0 + ci * (chipW + chipGap);
        cmpRR(g, cxp, 386, chipW, chipH, 23); g.fillStyle = c.accent; g.fill();
        g.font = '800 24px ' + CMP_FONT; g.fillStyle = WHITE; g.textAlign = 'center'; g.textBaseline = 'middle';
        g.fillText(c.code, cxp + chipW / 2, 386 + chipH / 2 + 1);
      });

      // ── 10 country cards — compact rows (10 × 112px) so all 10 fit on one 9:16 card
      var cardX = 56, cardW = 968, cardH = 112, gap = 9, y0 = 450;
      var padL = 16, mascotS = 74, nameX = cardX + padL + mascotS + 16, rightX = cardX + cardW - 24;
      CMP_COUNTRIES.forEach(function (c, ci) {
        var y = y0 + ci * (cardH + gap);
        var cyName = y + 25, cyStd = y + 60, cyDial = y + 92;
        // card body
        g.save();
        g.shadowColor = 'rgba(21,36,63,.12)'; g.shadowBlur = 18; g.shadowOffsetY = 6;
        cmpRR(g, cardX, y, cardW, cardH, 24); g.fillStyle = WHITE; g.fill();
        g.restore();
        g.save(); cmpRR(g, cardX, y, cardW, cardH, 24); g.clip();
        g.fillStyle = c.accentSoft; g.fillRect(cardX, y, 10, cardH);
        g.restore();
        // mascot
        var mx = cardX + padL, my = y + (cardH - mascotS) / 2;
        var mi = mascots[ci];
        if (mi) { g.save(); cmpRR(g, mx, my, mascotS, mascotS, 22); g.clip(); g.drawImage(mi, mx, my, mascotS, mascotS); g.restore(); }
        // code pill + country name
        cmpRR(g, nameX, cyName - 13, 46, 26, 13); g.fillStyle = c.accent; g.fill();
        g.font = '800 15px ' + CMP_FONT; g.fillStyle = WHITE; g.textAlign = 'center'; g.textBaseline = 'middle';
        g.fillText(c.code, nameX + 23, cyName + 1);
        g.textAlign = 'left';
        var nm = t(c.nameKey);
        cmpFitFont(g, nm, '800', 25, rightX - (nameX + 46 + 10));
        g.fillStyle = INK;
        g.fillText(nm, nameX + 46 + 10, cyName + 1, rightX - (nameX + 46 + 10));
        // variant rows
        function drawRow(label, phrase, cy, pillH, pillFont, phraseFont, phraseColor) {
          g.font = '800 ' + pillFont + 'px ' + CMP_FONT;
          var lw = Math.min(320, g.measureText(label).width + 30);
          cmpRR(g, nameX, cy - pillH / 2, lw, pillH, pillH / 2); g.fillStyle = c.accentSoft; g.fill();
          g.fillStyle = c.accent; g.textAlign = 'center'; g.textBaseline = 'middle';
          g.fillText(label, nameX + lw / 2, cy + 1, lw - 14);
          var tx = nameX + lw + 12;
          var maxW = rightX - tx;
          cmpFitFont(g, phrase, '800', phraseFont, maxW);
          g.fillStyle = phraseColor; g.textAlign = 'left';
          g.fillText(phrase, tx, cy + 1, maxW);
        }
        drawRow(t(c.stdKey), row[c.id][0], cyStd, 28, 17, 27, INK);
        drawRow(t(c.dialKey), row[c.id][1], cyDial, 26, 15, 21, c.accent);
      });

      // ── bottom watermark
      g.fillStyle = LINE; g.fillRect(64, 1704, 952, 3);
      g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = INK;
      g.font = '800 40px ' + CMP_FONT;
      g.fillText(t('cmpShareMark'), W / 2, 1784, 952);
      var sub = CMP_COUNTRIES.map(function (c) { return c.code; }).join(' · ');
      g.font = '800 24px ' + CMP_FONT;
      g.fillStyle = INK3;
      g.fillText(sub, W / 2, 1842, 952);
      return cv;
    });
  }

  function cmpDataUrlToBlob(url) {
    var parts = url.split(',');
    var mime = /data:([^;]+)/.exec(parts[0]);
    var bin = atob(parts[1]);
    var len = bin.length;
    var arr = new Uint8Array(len);
    for (var i = 0; i < len; i++) arr[i] = bin.charCodeAt(i);
    return new Blob([arr], { type: mime ? mime[1] : 'image/png' });
  }

  function cmpHideShare() {
    var box = $('#cmpShareBox');
    if (box) box.hidden = true;
    cmpShareFile = null;
  }

  function cmpDownloadShare() {
    var a = $('#cmpShareDl');
    if (a && a.href && a.href.indexOf('data:image/png') === 0) {
      try { a.click(); } catch (e) { /* ignore */ }
    }
  }

  function cmpNativeShare() {
    if (!cmpShareFile) return;
    var title = 'MalPop · ' + cmpLabel(cmpCurrent());
    try {
      var p = navigator.share({ files: [cmpShareFile], title: title, text: t('cmpShareMark') });
      if (p && typeof p.catch === 'function') {
        p.catch(function (err) {
          if (err && err.name === 'AbortError') return;
          cmpDownloadShare();
        });
      }
    } catch (e) { cmpDownloadShare(); }
  }

  function cmpShareCard() {
    var btn = $('#cmpShare');
    if (!btn || btn.disabled) return;
    if (cmpLockedNow()) return;       // 🔒 Pro: locked situations cannot build a 9:16 share card
    btn.disabled = true;
    cmpBuildShareCard().then(function (cv) {
      var url = cv.toDataURL('image/png');
      cmpShareUrl = url;
      var shareSit = cmpCurrent() || cmpItems[0];
      cmpShareName = 'malpop-10countries-' + shareSit.id + '-' + lang + '.png';
      var img = $('#cmpShareImg');
      if (img) img.src = url;
      var dl = $('#cmpShareDl');
      if (dl) { dl.href = url; dl.setAttribute('download', cmpShareName); }
      var box = $('#cmpShareBox');
      if (box) box.hidden = false;
      var nativeBtn = $('#cmpShareNative');
      var canNative = false;
      cmpShareFile = null;
      try {
        if (nativeBtn && typeof navigator !== 'undefined' && navigator.share && navigator.canShare && typeof File !== 'undefined') {
          var file = new File([cmpDataUrlToBlob(url)], cmpShareName, { type: 'image/png' });
          if (navigator.canShare({ files: [file] })) { cmpShareFile = file; canNative = true; }
        }
      } catch (e) { canNative = false; }
      if (nativeBtn) nativeBtn.hidden = !canNative;
      var coarse = false;
      try { coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches; } catch (e) { coarse = false; }
      if (canNative && coarse) {
        cmpNativeShare();
      } else {
        cmpDownloadShare();
      }
      btn.disabled = false;
    }).catch(function () {
      btn.disabled = false;
      toast(t('cmpShareFail'));
    });
  }


  /* ── Compare card: init ── */
  function initCompare() {
    var chips = $('#cmpChips');
    var grid = $('#cmpGrid');
    if (!chips || !grid) return;

    renderCmpAll();

    var cats = $('#cmpCats');
    if (cats) cats.addEventListener('click', function (e) {
      var b = e.target && e.target.closest ? e.target.closest('.cmp-cat') : null;
      if (!b) return;
      var ci = Number(b.getAttribute('data-cat'));
      if (isNaN(ci)) ci = -1;
      cmpStopAll();
      cmpHideShare();
      cmpState.query = '';
      var inp = $('#cmpSearch');
      if (inp && inp.value) inp.value = '';
      cmpState.cat = ci;
      if (ci >= 0) {
        if (!cmpLoaded) { cmpState.expanded = false; cmpRequestLoad(); }
        else { cmpState.expanded = true; }
      } else {
        cmpState.expanded = cmpLoaded;   // All → the full 100 once loaded
      }
      cmpEnsureSel();
      renderCmpAll();
    });

    chips.addEventListener('click', function (e) {
      var b = e.target && e.target.closest ? e.target.closest('.cmp-chip') : null;
      if (!b) return;
      var id = b.getAttribute('data-id');
      if (!id || id === cmpState.selId) return;
      cmpStopAll();
      cmpState.selId = id;
      cmpHideShare();
      renderCmpChips();
      renderCmpCards();
      if (cmpLockedNow()) {
        var lockBox = $('#cmpLock');
        if (lockBox && lockBox.scrollIntoView) { try { lockBox.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) { /* ignore */ } }
      }
    });

    grid.addEventListener('click', function (e) {
      var b = e.target && e.target.closest ? e.target.closest('.cmp-variant') : null;
      if (!b) return;
      cmpPlayOne(b.getAttribute('data-country'), Number(b.getAttribute('data-variant')) || 0);
    });

    var search = $('#cmpSearch');
    if (search) {
      var onSearch = function () {
        var q = (search.value || '').trim();
        if (q === cmpState.query) return;
        cmpState.query = q;
        cmpStopAll();
        cmpHideShare();
        if (q) {
          if (cmpState.cat >= 0) cmpState.cat = -1;
          if (!cmpLoaded) cmpRequestLoad();
        }
        cmpEnsureSel();
        renderCmpAll();
      };
      search.addEventListener('input', onSearch);
      search.addEventListener('search', onSearch);
      search.addEventListener('focus', function () { if (!cmpLoaded) cmpRequestLoad(); });
    }

    var showAll = $('#cmpShowAll');
    if (showAll) showAll.addEventListener('click', function () {
      cmpStopAll();
      cmpHideShare();
      cmpState.query = '';
      var inp = $('#cmpSearch');
      if (inp && inp.value) inp.value = '';
      if (!cmpLoaded) {
        cmpState.cat = -1;
        cmpState.expanded = true;
        cmpRequestLoad();
        renderCmpAll();
        return;
      }
      cmpState.cat = -1;
      cmpState.expanded = !cmpState.expanded;
      cmpEnsureSel();
      renderCmpAll();
    });

    var playBtn = $('#cmpPlayAll');
    if (playBtn) playBtn.addEventListener('click', cmpPlayAll);
    var stopBtn = $('#cmpStop');
    if (stopBtn) stopBtn.addEventListener('click', function () { cmpStopAll(); });
    var shareBtn = $('#cmpShare');
    if (shareBtn) shareBtn.addEventListener('click', cmpShareCard);
    var closeBtn = $('#cmpShareClose');
    if (closeBtn) closeBtn.addEventListener('click', cmpHideShare);
    var nativeBtn = $('#cmpShareNative');
    if (nativeBtn) nativeBtn.addEventListener('click', cmpNativeShare);

    // Load locked chips asynchronously so first view shows 5 sample + 10 🔒 Pro chips immediately.
    try { cmpRequestLoad(); } catch (e) { /* ignore */ }

    // Warm up the voice list (some browsers populate it asynchronously).
    try {
      if (window.speechSynthesis && typeof window.speechSynthesis.getVoices === 'function') window.speechSynthesis.getVoices();
    } catch (e) { /* ignore */ }
  }

  /* ───────── 🎵 Official brand sound bar — KR (0:06) · Global (0:07) · Film (0:45) · tap to play, never autoplay ─────────
     Two real <audio> elements in the hero (preload="none": zero bytes until tapped). One plays at a time;
     tapping again pauses; while playing the pill turns ink with an animated EQ (visible state, aria-pressed). */
  var JINGLE_I18N = {
    en: { jingleCap: "Brand sound", jingleKrAria: "KR brand jingle", jingleGlobalAria: "Global brand jingle", jinglePlaying: "Playing", jingleError: "Couldn't load the sound — check your connection.", jingleFilmAria: "Film brand sound · 45 seconds" },
    ja: { jingleCap: "ブランドサウンド", jingleKrAria: "KR ブランドサウンド", jingleGlobalAria: "Global ブランドサウンド", jinglePlaying: "再生中", jingleError: "音声を読み込めませんでした — 接続を確認してください。", jingleFilmAria: "フィルム ブランドサウンド・45秒" },
    zh: { jingleCap: "品牌音效", jingleKrAria: "KR 品牌音效", jingleGlobalAria: "Global 品牌音效", jinglePlaying: "播放中", jingleError: "無法載入音效 — 請檢查網路連線。", jingleFilmAria: "影片品牌音效 · 45 秒" },
    es: { jingleCap: "Sonido de marca", jingleKrAria: "Jingle de marca KR", jingleGlobalAria: "Jingle de marca Global", jinglePlaying: "Reproduciendo", jingleError: "No se pudo cargar el sonido — revisa tu conexión.", jingleFilmAria: "Sonido de marca Film · 45 segundos" },
    id: { jingleCap: "Suara merek", jingleKrAria: "Jingle merek KR", jingleGlobalAria: "Jingle merek Global", jinglePlaying: "Memutar", jingleError: "Tidak dapat memuat suara — periksa koneksi Anda.", jingleFilmAria: "Suara merek Film · 45 detik" },
    vi: { jingleCap: "Nhạc hiệu", jingleKrAria: "Nhạc hiệu KR", jingleGlobalAria: "Nhạc hiệu Global", jinglePlaying: "Đang phát", jingleError: "Không tải được âm thanh — hãy kiểm tra kết nối.", jingleFilmAria: "Nhạc hiệu Film · 45 giây" },
    ko: { jingleCap: "브랜드 사운드", jingleKrAria: "KR 로고송", jingleGlobalAria: "Global 로고송", jinglePlaying: "재생 중", jingleError: "음원을 불러오지 못했습니다 — 연결을 확인해 주세요.", jingleFilmAria: "필름 브랜드 사운드 · 45초" },
    th: { jingleCap: "เสียงแบรนด์", jingleKrAria: "เสียงแบรนด์ KR", jingleGlobalAria: "เสียงแบรนด์ Global", jinglePlaying: "กำลังเล่น", jingleError: "โหลดเสียงไม่สำเร็จ — โปรดตรวจสอบการเชื่อมต่อ", jingleFilmAria: "เสียงแบรนด์ฟิล์ม · 45 วินาที" },
    pt: { jingleCap: "Som da marca", jingleKrAria: "Jingle da marca KR", jingleGlobalAria: "Jingle da marca Global", jinglePlaying: "Reproduzindo", jingleError: "Não foi possível carregar o som — verifique sua conexão.", jingleFilmAria: "Som da marca Film · 45 segundos" },
    fr: { jingleCap: "Son de marque", jingleKrAria: "Jingle de marque KR", jingleGlobalAria: "Jingle de marque Global", jinglePlaying: "Lecture en cours", jingleError: "Impossible de charger le son — vérifiez votre connexion.", jingleFilmAria: "Son de marque Film · 45 secondes" },
    de: { jingleCap: "Marken-Sound", jingleKrAria: "Marken-Jingle KR", jingleGlobalAria: "Marken-Jingle Global", jinglePlaying: "Spielt", jingleError: "Sound konnte nicht geladen werden — prüfe deine Verbindung.", jingleFilmAria: "Marken-Sound Film · 45 Sekunden" }
  };
  LANGS.forEach(function (code) {
    if (!I18N[code] || !JINGLE_I18N[code]) return;
    Object.keys(JINGLE_I18N[code]).forEach(function (k) { I18N[code][k] = JINGLE_I18N[code][k]; });
  });

  var JINGLE_KEYS = ['kr', 'global', 'film'];
  var JINGLE_AUDIO_ID = { kr: 'jingleAudioKr', global: 'jingleAudioGlobal', film: 'jingleAudioFilm' };
  var JINGLE_ARIA_KEY = { kr: 'jingleKrAria', global: 'jingleGlobalAria', film: 'jingleFilmAria' };
  var JINGLE_LABEL = { kr: 'KR', global: 'Global', film: 'Film 45s' };
  var jingleEls = {};
  var jingleBound = false;

  function jingleEl(key) {
    if (!jingleEls[key]) {
      var el = document.getElementById(JINGLE_AUDIO_ID[key] || '');
      if (!el) return null;
      jingleEls[key] = el;
      el.addEventListener('playing', jinglePaint);
      el.addEventListener('pause', jinglePaint);
      el.addEventListener('ended', function () {
        try { el.currentTime = 0; } catch (e) { /* ignore */ }
        jinglePaint();
      });
      el.addEventListener('error', function () {
        toast(t('jingleError'));
        jinglePaint();
      });
    }
    return jingleEls[key];
  }

  function jingleOn(key) {
    var el = jingleEls[key];
    return !!el && !el.paused && !el.ended;
  }

  function jinglePaint() {
    var nowOn = null;
    JINGLE_KEYS.forEach(function (key) {
      var btn = document.querySelector('.jingle-btn[data-jingle="' + key + '"]');
      var on = jingleOn(key);
      if (on) nowOn = key;
      if (!btn) return;
      btn.classList.toggle('is-playing', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      btn.setAttribute('aria-label', t(JINGLE_ARIA_KEY[key] || 'jingleGlobalAria'));
    });
    var st = document.getElementById('jingleStatus');
    if (st) st.textContent = nowOn ? (t('jinglePlaying') + ' · ' + (JINGLE_LABEL[nowOn] || nowOn)) : '';
  }

  function jingleToggle(key) {
    var el = jingleEl(key);
    if (!el) return;
    if (jingleOn(key)) {
      try { el.pause(); } catch (e) { /* ignore */ }
      jinglePaint();
      return;
    }
    // One sound at a time: pause the other jingle and any other page audio that may be playing.
    JINGLE_KEYS.forEach(function (k) {
      if (k === key) return;
      var o = jingleEl(k);
      if (o && !o.paused) { try { o.pause(); } catch (e) { /* ignore */ } }
    });
    try { stopPlayback(); } catch (e) { /* ignore */ }
    try { stopSong(); } catch (e) { /* ignore */ }
    try { if (cmpPlaying) cmpStopAll(); } catch (e) { /* ignore */ }
    var p = null;
    try { p = el.play(); } catch (e) { /* ignore */ }
    if (p && typeof p.then === 'function') p.then(jinglePaint, function () { jinglePaint(); });
    jinglePaint();
  }

  function initJingle() {
    if (jingleBound) return;
    jingleBound = true;
    JINGLE_KEYS.forEach(function (key) {
      var btn = document.querySelector('.jingle-btn[data-jingle="' + key + '"]');
      if (btn) btn.addEventListener('click', function () { jingleToggle(key); });
      jingleEl(key);
    });
    jinglePaint();
  }

  /* ───────── ✨ WHY hero — 3-second scene chips + slim sample card ─────────
     WHY headline → tap ✈️ / 💕 / 💼 → one real line plays from the existing Backblaze B2 native MP3
     (korean/audio/b2/sv-*.mp3 · already used by ko.malpop.com). No new audio is generated.
     The same three scenes are used on malpop.com and ko.malpop.com. */
  var WHY_I18N = {
    en: { whyChipTravel: "Travel", whyChipLove: "Love & Daily", whyChipWork: "Work & Opportunity", whySceneAria: "Pick a scene", whyPlayAria: "Play at 1.0x", whySlowAria: "Play slowly at 0.8x", whyError: "Couldn't load the sound — check your connection." },
    ja: { whyChipTravel: "旅行", whyChipLove: "恋愛・日常", whyChipWork: "仕事・チャンス", whySceneAria: "場面を選ぶ", whyPlayAria: "1.0倍で再生", whySlowAria: "0.8倍でゆっくり再生", whyError: "音声を読み込めませんでした — 接続を確認してください。" },
    zh: { whyChipTravel: "旅行", whyChipLove: "戀愛・日常", whyChipWork: "職場・機會", whySceneAria: "選一個場景", whyPlayAria: "以 1.0 倍播放", whySlowAria: "以 0.8 倍慢速播放", whyError: "無法載入音效 — 請檢查網路連線。" },
    es: { whyChipTravel: "Viaje", whyChipLove: "Amor y día a día", whyChipWork: "Trabajo y oportunidad", whySceneAria: "Elige una escena", whyPlayAria: "Reproducir a 1.0x", whySlowAria: "Reproducir despacio a 0.8x", whyError: "No se pudo cargar el sonido — revisa tu conexión." },
    id: { whyChipTravel: "Jalan-jalan", whyChipLove: "Cinta & sehari-hari", whyChipWork: "Kerja & peluang", whySceneAria: "Pilih adegan", whyPlayAria: "Putar 1.0x", whySlowAria: "Putar pelan 0.8x", whyError: "Tidak dapat memuat suara — periksa koneksi Anda." },
    vi: { whyChipTravel: "Du lịch", whyChipLove: "Tình yêu & đời thường", whyChipWork: "Công việc & cơ hội", whySceneAria: "Chọn một cảnh", whyPlayAria: "Phát 1.0x", whySlowAria: "Phát chậm 0.8x", whyError: "Không tải được âm thanh — hãy kiểm tra kết nối." },
    ko: { whyChipTravel: "여행", whyChipLove: "연애·일상", whyChipWork: "직장·기회", whySceneAria: "장면 선택", whyPlayAria: "1.0배 재생", whySlowAria: "0.8배로 천천히 재생", whyError: "음원을 불러오지 못했습니다 — 연결을 확인해 주세요." },
    th: { whyChipTravel: "ท่องเที่ยว", whyChipLove: "ความรัก & ชีวิตประจำวัน", whyChipWork: "งาน & โอกาส", whySceneAria: "เลือกฉาก", whyPlayAria: "เล่นที่ 1.0x", whySlowAria: "เล่นช้า ๆ ที่ 0.8x", whyError: "โหลดเสียงไม่สำเร็จ — โปรดตรวจสอบการเชื่อมต่อ" },
    pt: { whyChipTravel: "Viagem", whyChipLove: "Amor e dia a dia", whyChipWork: "Trabalho e oportunidade", whySceneAria: "Escolha uma cena", whyPlayAria: "Reproduzir em 1.0x", whySlowAria: "Reproduzir devagar em 0.8x", whyError: "Não foi possível carregar o som — verifique sua conexão." },
    fr: { whyChipTravel: "Voyage", whyChipLove: "Amour & quotidien", whyChipWork: "Travail & opportunité", whySceneAria: "Choisissez une scène", whyPlayAria: "Lire à 1.0x", whySlowAria: "Lire lentement à 0.8x", whyError: "Impossible de charger le son — vérifiez votre connexion." },
    de: { whyChipTravel: "Reise", whyChipLove: "Liebe & Alltag", whyChipWork: "Beruf & Chance", whySceneAria: "Szene wählen", whyPlayAria: "Mit 1.0x abspielen", whySlowAria: "Langsam mit 0.8x abspielen", whyError: "Sound konnte nicht geladen werden — prüfe deine Verbindung." }
  };
  LANGS.forEach(function (code) {
    if (!I18N[code] || !WHY_I18N[code]) return;
    Object.keys(WHY_I18N[code]).forEach(function (k) { I18N[code][k] = WHY_I18N[code][k]; });
  });

  var WHY_B2 = 'https://f004.backblazeb2.com/file/malpop-audio/korean/audio/b2/';
  var WHY_SCENES = {
    travel: {
      ko: "티켓은 어디서 사요?",
      audio: WHY_B2 + "sv-travel-09.mp3",
      meaning: {
        en: "Where can I buy a ticket?", ja: "チケットはどこで買えますか？", zh: "在哪裡買票？",
        es: "¿Dónde se compran los billetes?", id: "Beli tiket di mana?", vi: "Mua vé ở đâu?",
        ko: "여행지에서 표를 살 때", th: "ซื้อตั๋วที่ไหน?", pt: "Onde compro o bilhete?",
        fr: "Où acheter un billet ?", de: "Wo kaufe ich ein Ticket?"
      }
    },
    love: {
      ko: "오늘 너무 즐거웠어요.",
      audio: WHY_B2 + "sv-flirting-09.mp3",
      meaning: {
        en: "I had so much fun today.", ja: "今日すごく楽しかったです。", zh: "今天真的很開心。",
        es: "Me lo pasé muy bien hoy.", id: "Hari ini seru banget.", vi: "Hôm nay vui quá.",
        ko: "즐거운 하루를 마무리하며", th: "วันนี้สนุกมากเลย", pt: "Me diverti muito hoje.",
        fr: "Je me suis trop amusé(e) aujourd’hui.", de: "Es war so schön heute."
      }
    },
    work: {
      ko: "이메일 보내 드릴게요.",
      audio: WHY_B2 + "sv-work-09.mp3",
      meaning: {
        en: "I'll send you an email.", ja: "メールを送ります。", zh: "我會給你一封電子郵件。",
        es: "Te enviaré un correo electrónico.", id: "Saya akan mengirimi Anda email.", vi: "Tôi sẽ gửi cho bạn một email.",
        ko: "다음 연락을 약속할 때", th: "ฉันจะส่งอีเมลถึงคุณ", pt: "Vou te enviar um e-mail.",
        fr: "Je t'enverrai un e-mail.", de: "Ich schicke Ihnen eine E-Mail."
      }
    }
  };
  var whySceneId = null;
  var whyPlayingBtn = null;
  var whyBound = false;
  var whyErred = false;

  function whyAudioEl() { return document.getElementById('whyAudio'); }
  function whyT(key) { return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || ''; }

  function whySyncLang() {
    var p1 = document.getElementById('whyPlay1x');
    var p08 = document.getElementById('whyPlaySlow');
    if (p1) p1.setAttribute('aria-label', whyT('whyPlayAria'));
    if (p08) p08.setAttribute('aria-label', whyT('whySlowAria'));
    if (!whySceneId) return;
    var sc = WHY_SCENES[whySceneId];
    var mean = document.getElementById('whyMeaning');
    if (sc && mean) mean.textContent = sc.meaning[lang] || sc.meaning.en;
  }

  function whyPaint() {
    var a = whyAudioEl();
    var playing = !!(a && !a.paused && !a.ended && whyPlayingBtn);
    $$('.why-play').forEach(function (b) {
      var on = playing && b === whyPlayingBtn;
      b.classList.toggle('is-playing', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function whyStop() {
    var a = whyAudioEl();
    if (a && !a.paused) { try { a.pause(); } catch (e) { /* ignore */ } }
    whyPlayingBtn = null;
    whyPaint();
  }

  function whySelect(sceneId, autoplay) {
    var sc = WHY_SCENES[sceneId];
    if (!sc) return;
    whySceneId = sceneId;
    whyErred = false;
    var card = document.getElementById('whyCard');
    var ko = document.getElementById('whyKo');
    var mean = document.getElementById('whyMeaning');
    if (ko) ko.textContent = sc.ko;
    if (mean) mean.textContent = sc.meaning[lang] || sc.meaning.en;
    if (card) card.hidden = false;
    $$('.why-chip').forEach(function (b) {
      var on = b.getAttribute('data-scene') === sceneId;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    if (autoplay) whyPlay(1.0);
  }

  function whyPlay(rate) {
    var sc = whySceneId ? WHY_SCENES[whySceneId] : null;
    var a = whyAudioEl();
    if (!sc || !a) return;
    whyErred = false;
    /* one sound at a time on the hub */
    try { stopPlayback(); } catch (e) { /* ignore */ }
    try { stopSong(); } catch (e) { /* ignore */ }
    try { if (cmpPlaying) cmpStopAll(); } catch (e) { /* ignore */ }
    JINGLE_KEYS.forEach(function (k) {
      var o = jingleEl(k);
      if (o && !o.paused) { try { o.pause(); } catch (e) { /* ignore */ } }
    });
    try { jinglePaint(); } catch (e) { /* ignore */ }
    try { a.pause(); } catch (e) { /* ignore */ }
    if (a.getAttribute('data-src') !== sc.audio) {
      a.setAttribute('data-src', sc.audio);
      a.src = sc.audio;
    }
    try { a.currentTime = 0; } catch (e) { /* ignore */ }
    a.defaultPlaybackRate = rate;
    a.playbackRate = rate;
    try { a.preservesPitch = true; a.mozPreservesPitch = true; a.webkitPreservesPitch = true; } catch (e) { /* ignore */ }
    whyPlayingBtn = rate < 1 ? document.getElementById('whyPlaySlow') : document.getElementById('whyPlay1x');
    whyPaint();
    var p = null;
    try { p = a.play(); } catch (e) { whyPlayFailed(); return; }
    if (p && typeof p.then === 'function') {
      p.then(function () { whyErred = false; whyPaint(); }).catch(function (err) {
        if (err && err.name === 'AbortError') return;
        if (err && err.name === 'NotAllowedError') { whyPlayingBtn = null; whyPaint(); return; }
        whyPlayFailed();
      });
    }
  }

  function whyPlayFailed() {
    whyPlayingBtn = null;
    whyPaint();
    if (!whyErred) { whyErred = true; toast(whyT('whyError')); }
  }

  function initWhy() {
    if (whyBound) return;
    var wrap = document.getElementById('whyTry');
    if (!wrap) return;
    whyBound = true;
    $$('.why-chip').forEach(function (b) {
      b.addEventListener('click', function () { whySelect(b.getAttribute('data-scene'), true); });
    });
    var p1 = document.getElementById('whyPlay1x');
    var p08 = document.getElementById('whyPlaySlow');
    if (p1) p1.addEventListener('click', function () { whyPlay(1.0); });
    if (p08) p08.addEventListener('click', function () { whyPlay(0.8); });
    var a = whyAudioEl();
    if (a) {
      a.addEventListener('playing', whyPaint);
      a.addEventListener('pause', function () { if (a.paused) { whyPlayingBtn = null; whyPaint(); } });
      a.addEventListener('ended', function () { whyPlayingBtn = null; whyPaint(); });
      a.addEventListener('error', function () { if (a.getAttribute('data-src')) whyPlayFailed(); });
    }
  }

  /* ───────── Share-card watermark + accessible names (aria-label / alt) · 11 UI languages ───────── */
  var A11Y_I18N = {
    en: {"cmpShareMark": "malpop.com · 201,830+ real phrases", "a11yHome": "MalPop home", "a11ySites": "MalPop sites — 12 shortcuts", "a11yFilterSlang": "Filter slang", "a11yFilterCinema": "Filter cinema lines", "a11yFilterKpop": "Filter K-Pop lines", "a11yPhrase": "Phrase", "a11yRegion": "Region", "a11ySituation": "Situation", "a11ySongProg": "Song progress", "a11yTrack": "Track", "a11yFooter": "Footer", "a11yClose": "Close", "a11yShareImg": "9:16 share card preview (10 countries)", "a11yLangMenu": "Language", "a11yAltKorean": "MalPop Korean 3D mascot holding a miniature Taegeukgi", "a11yAltMalpop": "MalPop 3D mascot holding a miniature Earth globe", "a11yAltJapanese": "MalPop Japanese 3D mascot in a pink sakura beret holding a miniature Japanese flag", "a11yAltChinese": "MalPop Chinese BaoPop 3D panda-eared mascot holding a miniature Chinese flag", "a11yAltEnglish": "MalPop English 3D mascot holding a miniature United States flag"},
    ja: {"cmpShareMark": "malpop.com · 201,830+ リアルフレーズ", "a11yHome": "MalPop ホーム", "a11ySites": "MalPop サイト — 12のショートカット", "a11yFilterSlang": "スラングで絞り込む", "a11yFilterCinema": "映画級セリフで絞り込む", "a11yFilterKpop": "K-Popファン表現で絞り込む", "a11yPhrase": "フレーズ", "a11yRegion": "地域", "a11ySituation": "場面", "a11ySongProg": "曲の再生位置", "a11yTrack": "トラック", "a11yFooter": "フッター", "a11yClose": "閉じる", "a11yShareImg": "9:16 共有カードのプレビュー（10カ国）", "a11yLangMenu": "言語", "a11yAltKorean": "太極旗を持つ MalPop Korean の3Dマスコット", "a11yAltMalpop": "地球儀を持つ MalPop の3Dマスコット", "a11yAltJapanese": "ピンクの桜ベレーをかぶり日本の旗を持つ MalPop Japanese の3Dマスコット", "a11yAltChinese": "パンダ耳の BaoPop 3Dマスコットが中国の旗を持つ", "a11yAltEnglish": "アメリカの旗を持つ MalPop English の3Dマスコット"},
    zh: {"cmpShareMark": "malpop.com · 201,830+ 真實句", "a11yHome": "MalPop 首頁", "a11ySites": "MalPop 網站 — 12 個捷徑", "a11yFilterSlang": "篩選流行語", "a11yFilterCinema": "篩選電影級台詞", "a11yFilterKpop": "篩選 K-Pop 追星句", "a11yPhrase": "句子", "a11yRegion": "地區", "a11ySituation": "情境", "a11ySongProg": "歌曲進度", "a11yTrack": "曲目", "a11yFooter": "頁尾", "a11yClose": "關閉", "a11yShareImg": "9:16 分享卡預覽（10 個國家）", "a11yLangMenu": "語言", "a11yAltKorean": "手持縮小太極旗的 MalPop Korean 3D 吉祥物", "a11yAltMalpop": "手持縮小地球儀的 MalPop 3D 吉祥物", "a11yAltJapanese": "戴著粉色櫻花貝雷帽、手持縮小日本國旗的 MalPop Japanese 3D 吉祥物", "a11yAltChinese": "戴熊貓耳朵的 BaoPop 3D 吉祥物手持縮小中國國旗", "a11yAltEnglish": "手持縮小美國國旗的 MalPop English 3D 吉祥物"},
    es: {"cmpShareMark": "malpop.com · 201,830+ frases reales", "a11yHome": "Inicio de MalPop", "a11ySites": "Sitios de MalPop — 12 accesos directos", "a11yFilterSlang": "Filtrar jerga", "a11yFilterCinema": "Filtrar frases de cine", "a11yFilterKpop": "Filtrar frases de K-Pop", "a11yPhrase": "Frase", "a11yRegion": "Región", "a11ySituation": "Situación", "a11ySongProg": "Progreso de la canción", "a11yTrack": "Pista", "a11yFooter": "Pie de página", "a11yClose": "Cerrar", "a11yShareImg": "Vista previa de la tarjeta para compartir 9:16 (10 países)", "a11yLangMenu": "Idioma", "a11yAltKorean": "Mascota 3D de MalPop Korean con una bandera de Corea en miniatura", "a11yAltMalpop": "Mascota 3D de MalPop con un globo terráqueo en miniatura", "a11yAltJapanese": "Mascota 3D de MalPop Japanese con boina rosa de sakura y una bandera de Japón en miniatura", "a11yAltChinese": "Mascota 3D BaoPop con orejas de panda y una bandera de China en miniatura", "a11yAltEnglish": "Mascota 3D de MalPop English con una bandera de EE. UU. en miniatura"},
    id: {"cmpShareMark": "malpop.com · 201,830+ frasa nyata", "a11yHome": "Beranda MalPop", "a11ySites": "Situs MalPop — 12 pintasan", "a11yFilterSlang": "Saring slang", "a11yFilterCinema": "Saring kalimat film", "a11yFilterKpop": "Saring kalimat K-Pop", "a11yPhrase": "Kalimat", "a11yRegion": "Daerah", "a11ySituation": "Situasi", "a11ySongProg": "Kemajuan lagu", "a11yTrack": "Trek", "a11yFooter": "Footer", "a11yClose": "Tutup", "a11yShareImg": "Pratinjau kartu berbagi 9:16 (10 negara)", "a11yLangMenu": "Bahasa", "a11yAltKorean": "Maskot 3D MalPop Korean memegang Taegeukgi mini", "a11yAltMalpop": "Maskot 3D MalPop memegang bola bumi mini", "a11yAltJapanese": "Maskot 3D MalPop Japanese dengan baret sakura merah muda memegang bendera Jepang mini", "a11yAltChinese": "Maskot 3D BaoPop bertelinga panda memegang bendera Tiongkok mini", "a11yAltEnglish": "Maskot 3D MalPop English memegang bendera Amerika Serikat mini"},
    vi: {"cmpShareMark": "malpop.com · 201,830+ câu thật", "a11yHome": "Trang chủ MalPop", "a11ySites": "Các trang MalPop — 12 lối tắt", "a11yFilterSlang": "Lọc tiếng lóng", "a11yFilterCinema": "Lọc thoại phim", "a11yFilterKpop": "Lọc câu K-Pop", "a11yPhrase": "Câu", "a11yRegion": "Vùng", "a11ySituation": "Tình huống", "a11ySongProg": "Tiến độ bài hát", "a11yTrack": "Bài hát", "a11yFooter": "Chân trang", "a11yClose": "Đóng", "a11yShareImg": "Xem trước thẻ chia sẻ 9:16 (10 quốc gia)", "a11yLangMenu": "Ngôn ngữ", "a11yAltKorean": "Linh vật 3D MalPop Korean cầm cờ Hàn Quốc thu nhỏ", "a11yAltMalpop": "Linh vật 3D MalPop cầm quả địa cầu thu nhỏ", "a11yAltJapanese": "Linh vật 3D MalPop Japanese đội mũ nồi hoa anh đào hồng cầm cờ Nhật Bản thu nhỏ", "a11yAltChinese": "Linh vật 3D BaoPop tai gấu trúc cầm cờ Trung Quốc thu nhỏ", "a11yAltEnglish": "Linh vật 3D MalPop English cầm cờ Hoa Kỳ thu nhỏ"},
    ko: {"cmpShareMark": "malpop.com · 201,830+ 실제 문장", "a11yHome": "MalPop 홈", "a11ySites": "MalPop 사이트 — 12개 바로가기", "a11yFilterSlang": "신조어 필터", "a11yFilterCinema": "영화급 대사 필터", "a11yFilterKpop": "K-Pop 덕질 문장 필터", "a11yPhrase": "문장", "a11yRegion": "지역", "a11ySituation": "상황", "a11ySongProg": "노래 진행률", "a11yTrack": "트랙", "a11yFooter": "푸터", "a11yClose": "닫기", "a11yShareImg": "9:16 공유 카드 미리보기 (10개국)", "a11yLangMenu": "언어", "a11yAltKorean": "태극기를 든 MalPop Korean 3D 마스코트", "a11yAltMalpop": "지구본을 든 말팝 3D 마스코트", "a11yAltJapanese": "벚꽃 베레모를 쓰고 일본 국기를 든 MalPop Japanese 3D 마스코트", "a11yAltChinese": "판다 귀를 단 바오팝 3D 마스코트가 중국 국기를 들고 있음", "a11yAltEnglish": "미국 국기를 든 MalPop English 3D 마스코트"},
    th: {"cmpShareMark": "malpop.com · 201,830+ ประโยคจริง", "a11yHome": "หน้าแรก MalPop", "a11ySites": "เว็บไซต์ MalPop — 12 ทางลัด", "a11yFilterSlang": "กรองคำสแลง", "a11yFilterCinema": "กรองบทภาพยนตร์", "a11yFilterKpop": "กรองประโยค K-Pop", "a11yPhrase": "ประโยค", "a11yRegion": "ภูมิภาค", "a11ySituation": "สถานการณ์", "a11ySongProg": "ความคืบหน้าของเพลง", "a11yTrack": "แทร็ก", "a11yFooter": "ส่วนท้าย", "a11yClose": "ปิด", "a11yShareImg": "ตัวอย่างการ์ดแชร์ 9:16 (10 ประเทศ)", "a11yLangMenu": "ภาษา", "a11yAltKorean": "มาสคอต 3D ของ MalPop Korean ถือธงเกาหลีจำลอง", "a11yAltMalpop": "มาสคอต 3D ของ MalPop ถือลูกโลกจำลอง", "a11yAltJapanese": "มาสคอต 3D ของ MalPop Japanese ใส่หมวกเบเรต์ซากุระสีชมพูถือธงญี่ปุ่นจำลอง", "a11yAltChinese": "มาสคอต 3D BaoPop หูแพนด้าถือธงจีนจำลอง", "a11yAltEnglish": "มาสคอต 3D ของ MalPop English ถือธงสหรัฐอเมริกาจำลอง"},
    pt: {"cmpShareMark": "malpop.com · 201,830+ frases reais", "a11yHome": "Início do MalPop", "a11ySites": "Sites MalPop — 12 atalhos", "a11yFilterSlang": "Filtrar gírias", "a11yFilterCinema": "Filtrar falas de cinema", "a11yFilterKpop": "Filtrar falas de K-Pop", "a11yPhrase": "Frase", "a11yRegion": "Região", "a11ySituation": "Situação", "a11ySongProg": "Progresso da música", "a11yTrack": "Faixa", "a11yFooter": "Rodapé", "a11yClose": "Fechar", "a11yShareImg": "Prévia do cartão de compartilhamento 9:16 (10 países)", "a11yLangMenu": "Idioma", "a11yAltKorean": "Mascote 3D do MalPop Korean segurando uma bandeira da Coreia em miniatura", "a11yAltMalpop": "Mascote 3D do MalPop segurando um globo terrestre em miniatura", "a11yAltJapanese": "Mascote 3D do MalPop Japanese com boina rosa de sakura segurando uma bandeira do Japão em miniatura", "a11yAltChinese": "Mascote 3D BaoPop com orelhas de panda segurando uma bandeira da China em miniatura", "a11yAltEnglish": "Mascote 3D do MalPop English segurando uma bandeira dos EUA em miniatura"},
    fr: {"cmpShareMark": "malpop.com · 201,830+ vraies phrases", "a11yHome": "Accueil MalPop", "a11ySites": "Sites MalPop — 12 raccourcis", "a11yFilterSlang": "Filtrer l'argot", "a11yFilterCinema": "Filtrer les répliques ciné", "a11yFilterKpop": "Filtrer les phrases K-Pop", "a11yPhrase": "Phrase", "a11yRegion": "Région", "a11ySituation": "Situation", "a11ySongProg": "Progression de la chanson", "a11yTrack": "Piste", "a11yFooter": "Pied de page", "a11yClose": "Fermer", "a11yShareImg": "Aperçu de la carte à partager 9:16 (10 pays)", "a11yLangMenu": "Langue", "a11yAltKorean": "Mascotte 3D de MalPop Korean tenant un mini drapeau sud-coréen", "a11yAltMalpop": "Mascotte 3D de MalPop tenant un mini globe terrestre", "a11yAltJapanese": "Mascotte 3D de MalPop Japanese avec un béret sakura rose tenant un mini drapeau japonais", "a11yAltChinese": "Mascotte 3D BaoPop aux oreilles de panda tenant un mini drapeau chinois", "a11yAltEnglish": "Mascotte 3D de MalPop English tenant un mini drapeau américain"},
    de: {"cmpShareMark": "malpop.com · 201,830+ echte Sätze", "a11yHome": "MalPop-Startseite", "a11ySites": "MalPop-Seiten — 12 Schnellzugriffe", "a11yFilterSlang": "Slang filtern", "a11yFilterCinema": "Kino-Zeilen filtern", "a11yFilterKpop": "K-Pop-Zeilen filtern", "a11yPhrase": "Satz", "a11yRegion": "Region", "a11ySituation": "Situation", "a11ySongProg": "Liedfortschritt", "a11yTrack": "Titel", "a11yFooter": "Fußzeile", "a11yClose": "Schließen", "a11yShareImg": "Vorschau der 9:16-Teilkarte (10 Länder)", "a11yLangMenu": "Sprache", "a11yAltKorean": "3D-Maskottchen von MalPop Korean mit einer Mini-Südkorea-Flagge", "a11yAltMalpop": "3D-Maskottchen von MalPop mit einem Mini-Globus", "a11yAltJapanese": "3D-Maskottchen von MalPop Japanese mit rosa Sakura-Béret und einer Mini-Japan-Flagge", "a11yAltChinese": "3D-Maskottchen BaoPop mit Pandaohren und einer Mini-China-Flagge", "a11yAltEnglish": "3D-Maskottchen von MalPop English mit einer Mini-US-Flagge"}
  };
  Object.keys(A11Y_I18N).forEach(function (code) {
    if (!I18N[code]) return;
    Object.keys(A11Y_I18N[code]).forEach(function (k) { I18N[code][k] = A11Y_I18N[code][k]; });
  });

  /* ───────── 📱 Mobile fold accordion (≤900px, 7 long sections) + ↑ Back to top · 11 UI languages ─────────
     Desktop (>900px): CSS keeps every section open and hides the fold chrome — nothing changes there. */
  var FOLD_I18N = {
    en: {
      foldOpen: "See more",
      foldClose: "Close",
      foldCmpSum: "100 situations · 10 countries · 2,000 native phrases",
      foldTeaserSum: "Seoul · Busan · Jeolla · Chungcheong · Jeju — hear all five",
      foldSlangSum: "500 K-drama & slang reactions — tap to hear",
      foldCinemaSum: "600 original K-cinema lines",
      foldKpopSum: "100 K-Pop fan lines + 4 sing-along songs",
      foldAppsSum: "12 / 12 LIVE · 201,830 items · 219,346 native AI MP3",
      toTopAria: "Back to top"
    },
    ja: {
      foldOpen: "開いて見る",
      foldClose: "閉じる",
      foldCmpSum: "100シーン · 10カ国 · ネイティブAI 2,000フレーズ",
      foldTeaserSum: "ソウル・釜山・全羅・忠清・済州の方言を聴き比べ",
      foldSlangSum: "Kドラマ・ミームのリアクション500選 · 押して聴く",
      foldCinemaSum: "Kシネマのオリジナルセリフ600選",
      foldKpopSum: "K-POPファン・コンサート表現100選＋歌える4曲",
      foldAppsSum: "12 / 12 LIVE · 検索201,830件 · ネイティブAI MP3 219,346",
      toTopAria: "ページの先頭へ戻る"
    },
    zh: {
      foldOpen: "展開查看",
      foldClose: "收合",
      foldCmpSum: "100 個情境 · 10 個國家 · 母語級 AI 2,000 句",
      foldTeaserSum: "首爾・釜山・全羅・忠清・濟州 五種方言一次聽",
      foldSlangSum: "韓劇・迷因反應詞 500 句 · 點一下聽",
      foldCinemaSum: "K-Cinema 原創台詞 600 句",
      foldKpopSum: "K-POP 粉絲・演唱會 100 句＋4 首跟唱曲",
      foldAppsSum: "12 / 12 LIVE · 搜尋 201,830 筆 · 母語級 AI MP3 219,346",
      toTopAria: "回到最上方"
    },
    es: {
      foldOpen: "Ver más",
      foldClose: "Cerrar",
      foldCmpSum: "100 situaciones · 10 países · 2.000 frases de IA nativa",
      foldTeaserSum: "Seúl · Busan · Jeolla · Chungcheong · Jeju — escucha los cinco",
      foldSlangSum: "500 reacciones de K-drama y slang — toca para oír",
      foldCinemaSum: "600 frases originales de K-cine",
      foldKpopSum: "100 frases de fan K-Pop + 4 canciones para cantar",
      foldAppsSum: "12 / 12 LIVE · 201.830 elementos · 219.346 MP3 de IA nativa",
      toTopAria: "Volver arriba"
    },
    id: {
      foldOpen: "Buka",
      foldClose: "Tutup",
      foldCmpSum: "100 situasi · 10 negara · 2.000 frasa AI penutur asli",
      foldTeaserSum: "Seoul · Busan · Jeolla · Chungcheong · Jeju — dengar kelima dialek",
      foldSlangSum: "500 reaksi K-drama & slang — ketuk untuk dengar",
      foldCinemaSum: "600 kalimat orisinal K-Cinema",
      foldKpopSum: "100 ungkapan fan K-Pop + 4 lagu untuk dinyanyikan",
      foldAppsSum: "12 / 12 LIVE · 201.830 item · 219.346 MP3 AI penutur asli",
      toTopAria: "Kembali ke atas"
    },
    vi: {
      foldOpen: "Xem thêm",
      foldClose: "Thu gọn",
      foldCmpSum: "100 tình huống · 10 quốc gia · 2.000 câu AI giọng bản xứ",
      foldTeaserSum: "Seoul · Busan · Jeolla · Chungcheong · Jeju — nghe cả năm giọng",
      foldSlangSum: "500 phản ứng K-drama & tiếng lóng — chạm để nghe",
      foldCinemaSum: "600 câu thoại K-Cinema nguyên bản",
      foldKpopSum: "100 câu fan K-Pop + 4 bài hát để hát cùng",
      foldAppsSum: "12 / 12 LIVE · 201.830 mục · 219.346 MP3 AI giọng bản xứ",
      toTopAria: "Lên đầu trang"
    },
    ko: {
      foldOpen: "펼쳐 보기",
      foldClose: "접기",
      foldCmpSum: "100상황 · 10개국 · 원어민 AI 2,000문장",
      foldTeaserSum: "서울·부산·전라·충청·제주 사투리 맛보기",
      foldSlangSum: "K드라마·밈 리액션 500종 · 눌러서 듣기",
      foldCinemaSum: "K시네마 오리지널 대사 600선",
      foldKpopSum: "K-Pop 덕질·콘서트 100문장 + 따라 부르는 4곡",
      foldAppsSum: "12 / 12 LIVE · 검색 201,830개 · 원어민 AI MP3 219,346개",
      toTopAria: "맨 위로"
    },
    th: {
      foldOpen: "ดูเพิ่มเติม",
      foldClose: "ย่อ",
      foldCmpSum: "100 สถานการณ์ · 10 ประเทศ · 2,000 ประโยค AI เจ้าของภาษา",
      foldTeaserSum: "โซล · ปูซาน · ชอลลา · ชุงชอง · เชจู — ฟังครบทั้งห้า",
      foldSlangSum: "500 รีแอ็กชัน K-Drama & สแลง — แตะเพื่อฟัง",
      foldCinemaSum: "600 บทออริจินัล K-Cinema",
      foldKpopSum: "100 ประโยคแฟน K-Pop + 4 เพลงร้องตาม",
      foldAppsSum: "12 / 12 LIVE · 201,830 รายการ · MP3 AI 219,346",
      toTopAria: "กลับขึ้นด้านบน"
    },
    pt: {
      foldOpen: "Ver mais",
      foldClose: "Fechar",
      foldCmpSum: "100 situações · 10 países · 2.000 frases de IA nativa",
      foldTeaserSum: "Seul · Busan · Jeolla · Chungcheong · Jeju — ouça os cinco",
      foldSlangSum: "500 reações de K-drama e gírias — toque para ouvir",
      foldCinemaSum: "600 falas originais de K-cinema",
      foldKpopSum: "100 frases de fã K-Pop + 4 músicas para cantar",
      foldAppsSum: "12 / 12 LIVE · 201.830 itens · 219.346 MP3 de IA nativa",
      toTopAria: "Voltar ao topo"
    },
    fr: {
      foldOpen: "Voir plus",
      foldClose: "Fermer",
      foldCmpSum: "100 situations · 10 pays · 2 000 phrases IA natives",
      foldTeaserSum: "Séoul · Busan · Jeolla · Chungcheong · Jeju — écoutez les cinq",
      foldSlangSum: "500 réactions K-drama et slang — touchez pour écouter",
      foldCinemaSum: "600 répliques originales K-cinéma",
      foldKpopSum: "100 phrases fan K-Pop + 4 chansons à chanter",
      foldAppsSum: "12 / 12 LIVE · 201 830 éléments · 219 346 MP3 IA voix natives",
      toTopAria: "Retour en haut"
    },
    de: {
      foldOpen: "Mehr anzeigen",
      foldClose: "Schließen",
      foldCmpSum: "100 Situationen · 10 Länder · 2.000 Sätze mit KI-Muttersprachler-Stimme",
      foldTeaserSum: "Seoul · Busan · Jeolla · Chungcheong · Jeju — alle fünf Dialekte hören",
      foldSlangSum: "500 K-Drama- & Slang-Reaktionen — tippen zum Hören",
      foldCinemaSum: "600 originale K-Cinema-Zeilen",
      foldKpopSum: "100 K-Pop-Fan-Sätze + 4 Lieder zum Mitsingen",
      foldAppsSum: "12 / 12 LIVE · 201.830 Einträge · 219.346 KI-MP3",
      toTopAria: "Nach oben"
    }
  };
  Object.keys(FOLD_I18N).forEach(function (code) {
    if (!I18N[code]) return;
    Object.keys(FOLD_I18N[code]).forEach(function (k) { I18N[code][k] = FOLD_I18N[code][k]; });
  });

  /* ───────── ✦ Founder's Note — folded Hermès accordion above the footer · closed by default · 11 UI languages ───────── */
  var FN_I18N = {
    en: {
      fnTitle: "Founder's Note",
      fnLine1: "“Not an app for memorizing words, but a language for opening the next scene with a smile.",
      fnLine2: "For that single line, we gathered 215,925 native voices.”",
      fnSign: "— James Park, Founder & CEO · ONVIA Co., Ltd."
    },
    ja: {
      fnTitle: "創業者の言葉",
      fnLine1: "「単語を暗記するアプリではなく、その国の人と笑いながら次の場面を開くための言葉。",
      fnLine2: "そのひと言のために、215,925のネイティブの声を集めました。」",
      fnSign: "— James Park, 創業者兼CEO · ONVIA Co., Ltd."
    },
    zh: {
      fnTitle: "創辦人的話",
      fnLine1: "「不是背單字的 App，而是能與那個國家的人笑著開啟下一個場景的語言。",
      fnLine2: "為了那一句話，我們收錄了 215,925 個母語者的聲音。」",
      fnSign: "— James Park，創辦人暨執行長 · ONVIA Co., Ltd."
    },
    es: {
      fnTitle: "Nota del fundador",
      fnLine1: "“No una app para memorizar palabras, sino un idioma para abrir la siguiente escena con una sonrisa.",
      fnLine2: "Para esa sola frase, reunimos 215.925 voces nativas.”",
      fnSign: "— James Park, Fundador y CEO · ONVIA Co., Ltd."
    },
    id: {
      fnTitle: "Catatan Pendiri",
      fnLine1: "“Bukan aplikasi untuk menghafal kata, melainkan bahasa untuk membuka adegan berikutnya sambil tersenyum.",
      fnLine2: "Untuk satu kalimat itu, kami menghimpun 215.925 suara penutur asli.”",
      fnSign: "— James Park, Pendiri & CEO · ONVIA Co., Ltd."
    },
    vi: {
      fnTitle: "Lời người sáng lập",
      fnLine1: "“Không phải một ứng dụng để học thuộc từ, mà là ngôn ngữ để cùng người nước đó mỉm cười mở ra cảnh tiếp theo.",
      fnLine2: "Vì một câu nói ấy, chúng tôi đã lưu giữ 215.925 giọng người bản xứ.”",
      fnSign: "— James Park, Nhà sáng lập & CEO · ONVIA Co., Ltd."
    },
    ko: {
      fnTitle: "창업자 노트",
      fnLine1: "“단어를 외우는 앱이 아니라, 그 나라 사람과 웃으며 다음 장면을 여는 언어.",
      fnLine2: "그 한 마디를 위해 215,925개의 원어민 목소리를 담았습니다.”",
      fnSign: "— James Park, 대표이사 · 주식회사 온비아 (ONVIA Co., Ltd.)"
    },
    th: {
      fnTitle: "บันทึกของผู้ก่อตั้ง",
      fnLine1: "“ไม่ใช่แอปสำหรับท่องจำคำศัพท์ แต่เป็นภาษาสำหรับเปิดฉากต่อไปพร้อมรอยยิ้มกับคนของชาตินั้น",
      fnLine2: "เพื่อประโยคเดียวนี้ เราได้รวบรวมเสียงเจ้าของภาษาไว้ 215,925 เสียง”",
      fnSign: "— James Park ผู้ก่อตั้งและซีอีโอ · ONVIA Co., Ltd."
    },
    pt: {
      fnTitle: "Nota do fundador",
      fnLine1: "“Não um app para decorar palavras, mas um idioma para abrir a próxima cena com um sorriso.",
      fnLine2: "Por essa única frase, reunimos 215.925 vozes nativas.”",
      fnSign: "— James Park, Fundador e CEO · ONVIA Co., Ltd."
    },
    fr: {
      fnTitle: "Note du fondateur",
      fnLine1: "« Non pas une application pour mémoriser des mots, mais une langue pour ouvrir la scène suivante avec le sourire.",
      fnLine2: "Pour cette seule phrase, nous avons réuni 215 925 voix natives. »",
      fnSign: "— James Park, Fondateur et CEO · ONVIA Co., Ltd."
    },
    de: {
      fnTitle: "Wort des Gründers",
      fnLine1: "„Keine App zum Auswendiglernen von Wörtern, sondern eine Sprache, um die nächste Szene mit einem Lächeln zu eröffnen.",
      fnLine2: "Für diesen einen Satz haben wir 215.925 Stimmen von Muttersprachlern gesammelt.“",
      fnSign: "— James Park, Gründer & CEO · ONVIA Co., Ltd."
    }
  };
  Object.keys(FN_I18N).forEach(function (code) {
    if (!I18N[code]) return;
    Object.keys(FN_I18N[code]).forEach(function (k) { I18N[code][k] = FN_I18N[code][k]; });
  });

  var FOLD_MQ = '(max-width: 900px)';
  function foldIsMobile() {
    return !!(window.matchMedia && window.matchMedia(FOLD_MQ).matches);
  }

  function foldPaint(sec, open) {
    var btn = sec.querySelector('.fold-toggle');
    if (!btn) return;
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    var lbl = btn.querySelector('.fold-lbl');
    if (lbl) {
      var key = open ? 'foldClose' : 'foldOpen';
      lbl.setAttribute('data-i18n', key);
      lbl.textContent = (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
    }
  }

  function foldSetOpen(sec, open, animate) {
    if (!sec) return;
    var body = sec.querySelector('.fold-body');
    if (!body) return;
    if (sec._foldTimer) { clearTimeout(sec._foldTimer); sec._foldTimer = null; }
    body.style.height = ''; body.style.overflow = ''; body.style.transition = '';
    open = !!open;
    if (!animate || (!foldIsMobile() && !sec.classList.contains('fn-fold'))) {
      sec.classList.toggle('is-open', open);
      foldPaint(sec, open);
      return;
    }
    var reduce = false;
    try { reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { /* ignore */ }
    if (reduce) {
      sec.classList.toggle('is-open', open);
      foldPaint(sec, open);
      return;
    }
    if (open) {
      sec.classList.add('is-open');
      foldPaint(sec, true);
      body.style.height = '0px';
      body.style.overflow = 'hidden';
      var h = body.scrollHeight;
      void body.offsetHeight;
      body.style.transition = 'height .34s cubic-bezier(.4,0,.2,1)';
      body.style.height = h + 'px';
      sec._foldTimer = setTimeout(function () {
        body.style.height = ''; body.style.overflow = ''; body.style.transition = '';
        sec._foldTimer = null;
      }, 380);
    } else {
      var hc = body.scrollHeight;
      body.style.overflow = 'hidden';
      body.style.height = hc + 'px';
      void body.offsetHeight;
      body.style.transition = 'height .30s cubic-bezier(.4,0,.2,1)';
      body.style.height = '0px';
      foldPaint(sec, false);
      sec._foldTimer = setTimeout(function () {
        sec.classList.remove('is-open');
        body.style.height = ''; body.style.overflow = ''; body.style.transition = '';
        sec._foldTimer = null;
      }, 320);
    }
  }

  /* Open a fold that holds el (used when the random picker lands on a folded card) */
  function foldReveal(el) {
    if (!el || !el.closest || !foldIsMobile()) return;
    var sec = el.closest('.fold-sec');
    if (sec && !sec.classList.contains('is-open')) foldSetOpen(sec, true, false);
  }

  function initFolds() {
    $$('.fold-sec').forEach(function (sec) {
      var btn = sec.querySelector('.fold-toggle');
      if (!btn || btn._foldBound) return;
      btn._foldBound = true;
      btn.addEventListener('click', function () {
        foldSetOpen(sec, !sec.classList.contains('is-open'), true);
      });
    });
  }

  var toTopBound = false;
  function toTopPaint() {
    var b = document.getElementById('toTop');
    if (!b) return;
    var y = window.pageYOffset || document.documentElement.scrollTop || 0;
    b.classList.toggle('is-visible', y >= 400);
  }
  function initToTop() {
    if (toTopBound) return;
    var b = document.getElementById('toTop');
    if (!b) return;
    toTopBound = true;
    b.addEventListener('click', function () {
      try { window.scrollTo({ top: 0, left: 0, behavior: 'smooth' }); }
      catch (e) { window.scrollTo(0, 0); }
    });
    window.addEventListener('scroll', toTopPaint, { passive: true });
    window.addEventListener('resize', toTopPaint);
    toTopPaint();
  }

  /* ───────── [🌐 language ▾] picker — open/close (click · outside tap · Escape), arrow keys, select → instant switch + save ───────── */
  function initLangPicker() {
    var picker = $('.lang-picker');
    var toggle = $('#langToggle');
    var menu = $('#langMenu');
    if (!picker || !toggle || !menu || picker._langBound) return;
    picker._langBound = true;
    var opts = $$('.lang-opt');

    function setOpen(open, focusCurrent) {
      menu.hidden = !open;
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open && focusCurrent) {
        var cur = null;
        for (var i = 0; i < opts.length; i++) { if (opts[i].classList.contains('is-active')) { cur = opts[i]; break; } }
        cur = cur || opts[0];
        if (cur) { try { cur.focus({ preventScroll: true }); } catch (e) { cur.focus(); } }
      }
    }

    toggle.addEventListener('click', function () {
      var willOpen = menu.hidden;
      setOpen(willOpen, willOpen);
    });
    toggle.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown' || e.key === 'Down') { e.preventDefault(); setOpen(true, true); }
      else if ((e.key === 'Escape' || e.key === 'Esc') && !menu.hidden) { e.preventDefault(); setOpen(false); }
    });

    opts.forEach(function (o, idx) {
      o.addEventListener('click', function () {
        applyLang(o.getAttribute('data-lang'), true);
        setOpen(false);
        try { toggle.focus({ preventScroll: true }); } catch (e) { toggle.focus(); }
      });
      o.addEventListener('keydown', function (e) {
        var k = e.key;
        if (k === 'ArrowDown' || k === 'ArrowRight' || k === 'Down') { e.preventDefault(); opts[(idx + 1) % opts.length].focus(); }
        else if (k === 'ArrowUp' || k === 'ArrowLeft' || k === 'Up') { e.preventDefault(); opts[(idx - 1 + opts.length) % opts.length].focus(); }
        else if (k === 'Home') { e.preventDefault(); opts[0].focus(); }
        else if (k === 'End') { e.preventDefault(); opts[opts.length - 1].focus(); }
        else if (k === 'Tab') { setOpen(false); }
        else if (k === 'Escape' || k === 'Esc') { e.preventDefault(); e.stopPropagation(); setOpen(false); toggle.focus(); }
      });
    });

    // Outside tap closes the sheet.
    document.addEventListener('click', function (e) {
      if (menu.hidden) return;
      if (picker.contains(e.target)) return;
      setOpen(false);
    });
    // Escape from anywhere closes the sheet.
    document.addEventListener('keydown', function (e) {
      if (!menu.hidden && (e.key === 'Escape' || e.key === 'Esc')) { setOpen(false); toggle.focus(); }
    });
  }

  /* ───────── Init ───────── */
  function init() {
    renderCatalog();
    initJingle();
    initWhy();
    initFolds();
    initToTop();
    initLangPicker();
    // Language: ?lang=xx → saved picker choice → phone / browser language → English (auto-detect is not saved; only an explicit pick is)
    applyLang(detectInitialLang().lang, false);
    $$('#phraseChips .ph-chip').forEach(function (b) {
      b.addEventListener('click', function () {
        stopPlayback();
        phraseIdx = Number(b.getAttribute('data-phrase')) || 0;
        renderChips();
        renderCard();
      });
    });
    $$('#regionPills .reg-pill').forEach(function (b) {
      b.addEventListener('click', function () {
        stopPlayback();
        regionId = b.getAttribute('data-region');
        renderRegionPills();
        renderCard();
      });
    });
    $('#play1x').addEventListener('click', function () {
      playClip(1.0, this);
    });
    $('#playSlow').addEventListener('click', function () {
      playClip(0.75, this);
    });
    document.addEventListener('click', function (e) {
      var b = e.target && e.target.closest ? e.target.closest('.sl-play') : null;
      if (!b) return;
      var rate = parseFloat(b.getAttribute('data-rate')) || 1.0;
      if (b.closest('#spotlight')) {
        if (!spotItem) return;
        playItemAudio(spotItem.clip, spotItem.ko, rate, b);
        return;
      }
      var card = b.closest('.slang-card');
      if (!card) return;
      playItemAudio(card.getAttribute('data-clip'), card.getAttribute('data-ko'), rate, b);
    });

    ['slang', 'cinema', 'kpop'].forEach(function (sec) {
      var row = $('#' + (FILTER_ID[sec] || 'cinemaFilters'));
      if (row) row.addEventListener('click', function (e) {
        var b = e.target && e.target.closest ? e.target.closest('.f-pill') : null;
        if (!b) return;
        var cat = b.getAttribute('data-filter') || 'all';
        if (filters[sec].cat === cat) return;
        filters[sec].cat = cat;
        filters[sec].expanded = false;
        stopPlayback();
        applyFilter(sec);
      });
      var more = $('#' + (MORE_ID[sec] || 'cinemaMore'));
      if (more) more.addEventListener('click', function () {
        filters[sec].expanded = !filters[sec].expanded;
        applyFilter(sec);
      });
    });

    var songPlayBtn = $('#songPlay');
    if (songPlayBtn) songPlayBtn.addEventListener('click', toggleSong);
    $$('.song-track').forEach(function (b) {
      b.addEventListener('click', function () { selectSongTrack(Number(b.getAttribute('data-song-track')) || 0); });
    });
    initSongPlayer();
    initCompare();

    var rand = $('#randomBtn');
    if (rand) rand.addEventListener('click', randomPick);
    var again = $('#spotAgain');
    if (again) again.addEventListener('click', randomPick);
    $$('[data-spot-close]').forEach(function (el) { el.addEventListener('click', closeSpot); });
    document.addEventListener('keydown', function (e) {
      var sp = $('#spotlight');
      if (sp && !sp.hidden && (e.key === 'Escape' || e.key === 'Esc')) { closeSpot(); return; }
      trapSpotFocus(e);
    });
    applyFilters();

    // Warm up voices list (some browsers populate it asynchronously).
    try {
      if (window.speechSynthesis && typeof window.speechSynthesis.getVoices === 'function') {
        window.speechSynthesis.getVoices();
      }
    } catch (e) { /* ignore */ }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
