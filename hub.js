/* MalPop unified hub — 11-language switcher (EN/JA/ZH/ES/ID/VI/KO/TH/PT/FR/DE) + 1,220-line catalog (500 slang · 600 K-cinema · 100 K-Pop · 4×5 dialect clips · 620 bundled audio clips) + 4-track K-Pop sing-along */
(function () {
  'use strict';

  var LANG_KEY = 'malpop_hub_lang_v1';
  var LANGS = ['en', 'ja', 'zh', 'es', 'id', 'vi', 'ko', 'th', 'pt', 'fr', 'de'];

  /* ───────── Static UI strings ───────── */
  var I18N = {
    en: {
      docTitle: "MalPop — Real Korean in 10 Languages & 말팝 10-Language Talk in 1 Minute a Day",
      docDesc: "MalPop — two flagship apps, one hub. MalPop Korean: 1,000 regional dialects, 800 travel survival phrases, 1,000 core patterns, 200 regional comparison sets, 2,000 essential words, 500 slang + 600 original K-cinema + 100 K-Pop fan & concert lines, 1,500 cultural tips, a 100-song K-Pop mini-album (Vol. 1 · 2 · 3), a 100-set Nunchi Tone Slider, Korea Top 20 Places, K-Food 20 and Korea Survival Kit (620 bundled audio clips · 1,220-line catalog), in 10 learner languages. 말팝 (MalPop): 13,000 situation & conversation lines, 1,000 global flirting lines, 3,000 core patterns (6,000 examples), 2,000 essential words, 100 culture & humor packs, 200 Konglish & literal-translation corrections, a travel survival kit for 10 countries, 140 workplace & business packs, 100 Nunchi Tone Slider sets, 30 rhythm songs, 10 interactive 1-minute real chats and 13 AI tutors in 10 learning languages. Free web demo — no install, no sign-up.",
      heroEyebrow: "NEW · Two flagship apps, one MalPop — live web demos, no install",
      heroH1: "One MalPop, Two Apps —<br><span class=\"hl\">Korean in 10 Languages,</span><br>10 Languages in 1 Minute a Day",
      heroSub: "MalPop Korean: 1,000 dialects · 800 survival · 2,000 words · 100 K-Pop songs · Tone 100 · Places 20 · K-Food 20 in 10 languages. 말팝: 13,000 lines · 3,000 patterns · 2,000 words · 200 Konglish fixes · 140 business · 30 songs · 13 AI tutors. Both free in your browser.",
      cta1Main: "Try MalPop Korean (Web)",
      cta1Sub: "For global learners · Learn Korean · 10 languages",
      cta2Main: "Try 말팝 (for Korean speakers)",
      cta2Sub: "For Korean speakers · 10-language talk · 13,000 lines",
      heroTrust: "Free web preview · No sign-up · Works on iPhone & Android browsers",
      artCaption: "Seoul Hanok café · real-life Korean, one sip at a time",
      artChip: "🎧 Tap to hear 5 Korean regions ↓",
      teaserKicker: "TRY IT NOW · NO INSTALL",
      teaserTitle: "Seoul vs Busan vs Jeolla vs Chungcheong vs Jeju!",
      teaserSub: "Same phrase, five flavors. Pick a phrase, tap a region, and press play — real Korean audio plays in every browser, even in-app.",
      teaserPick1: "1 · Pick a phrase",
      teaserPick2: "2 · Pick a region",
      ttsNote: "Real Korean audio clips — plays in every browser, even inside in-app browsers.",
      play1x: "1.0x Listen",
      playSlow: "0.75x Slow",
      playing: "Playing…",
      tapAgain: "Tap again to play audio",
      ttsUnsupported: "This browser can't play audio — read the phonetic out loud!",
      sPlay1x: "1.0x",
      sPlaySlow: "0.75x",
      slangKicker: "K-DRAMA VIRAL SLANG · TAP TO HEAR",
      slangTitle: "Viral K-Drama & Slang Reactions (500)",
      slangSub: "The 500 reactions and everyday lines that blow up every K-drama and Reel. Tap a card and hear real Korean — 1.0x or 0.75x slow.",
      cinemaKicker: "K-CINEMA VIBES · ORIGINAL LINES",
      cinemaTitle: "K-Cinema Vibes — 600 Original Lines",
      cinemaSub: "Six hundred original lines with big K-drama energy (not from any real movie). Tap and deliver them with your best main-character voice.",
      randomTitle: "Feeling lucky? Roll a Korean line.",
      randomSub: "One tap picks from all 1,220 lines — 500 slang, 600 K-cinema, 100 K-Pop & 20 dialect clips (620 with audio clips, the newest via browser voice) — and plays it out loud.",
      randomBtn: "Surprise me!",
      slFilterAll: "All (500)",
      slFilterOmg: "OMG",
      slFilterFood: "Food & Fun",
      slFilterMood: "Mood",
      slFilterTrend: "Trend",
      cnFilterAll: "All (600)",
      cnFilterRomance: "Romance",
      cnFilterDrama: "Drama",
      cnFilterComfort: "Comfort",
      showAllSlang: "Show all 500 ↓",
      showAllCinema: "Show all 600 ↓",
      showLess: "Show less ↑",
      spotKicker: "🎲 Random pick",
      spotKindSlang: "Viral Slang",
      spotKindCinema: "K-Cinema Vibe",
      spotKindDialect: "Dialect Clip",
      spotAgain: "Try another",
      spotPlay1x: "1.0x Listen",
      spotPlaySlow: "0.75x Slow",
      appsKicker: "TWO APPS · ONE HOME",
      appsTitle: "Two flagship apps — pick your MalPop",
      appsSub: "Both are in Google Play review right now — the full web demos are open to everyone today.",
      c1Tag: "FOR GLOBAL LEARNERS",
      c1Live: "LIVE · Web demo open",
      c1Desc: "Real Korean you actually hear on the street — 1,000 regional dialects from Seoul to Jeju, 800 travel survival phrases, 1,000 core patterns with 2,000 examples, 200 regional comparison sets, 2,000 essential words, a 100-song K-Pop mini-album, a 100-set Nunchi Tone Slider, Korea Top 20 Places and K-Food 20 — in 10 learner languages.",
      c1F1: "1,000 regional dialects (5 regions × 200) — Seoul · Busan · Jeolla · Chungcheong · Jeju",
      c1F2: "800 travel survival phrases (16 situations × 50)",
      c1F3: "1,000 core Korean patterns with 2,000 examples",
      c1F4: "200 regional comparison sets (1,000 sentences)",
      btnDemo: "Live Web Demo",
      btnPlay: "Google Play · Closed Beta",
      btnPrivacy: "Privacy Policy",
      c1Note: "On iPhone? The web demo works today. The iOS app is coming soon.",
      c2Tag: "FOR KOREAN SPEAKERS",
      c2Desc: "1-minute real conversation for Korean speakers — 13,000 situation & conversation lines in 10 learning languages (EN, 中文, 日本語, ES, VI, TH, FR, DE, ID, PT), 1,000 global flirting lines, 3,000 core patterns with 6,000 examples, 2,000 essential words, 100 culture & humor packs, 200 Konglish & literal-translation corrections, a travel survival kit for 10 countries, 140 workplace & business packs, 100 Nunchi Tone Slider sets, 30 rhythm songs and 13 AI tutors.",
      c2F1: "13,000 situation & conversation lines in 10 languages (13 situations × 100)",
      c2F2: "1,000 global flirting / dating lines (10 languages × 100)",
      c2F3: "3,000 core patterns with 6,000 examples · 3-step repeat loop",
      c2F4: "2,000 essential vocabulary words (10 languages × 200) + 50 illustrations",
      c2Note: "Works on any phone browser — Android, iPhone, PC.",
      statusKicker: "WHERE THINGS STAND",
      statusTitle: "Honest status — no hype",
      s1Title: "Web demos — live now",
      s1Text: "Both apps run fully in your browser: no install, no sign-up, no payment.",
      s2Title: "Google Play — in review · Closed Beta open",
      s2Text: "Both apps are submitted and awaiting review. Closed Beta testing links are open above; once approved, the Play Store links will replace them here.",
      s3Title: "iPhone — use the web today",
      s3Text: "iOS apps are planned. Until then, the web demos work great in Safari — add them to your home screen.",
      footKorean: "MalPop Korean — Web",
      footMalpop: "말팝 (MalPop) — Web",
      footPrivacyMalpop: "말팝 Privacy",
      footContact: "Contact · onviatrading365@gmail.com",
      c1F5: "500 slang + 600 original K-cinema + 100 K-Pop fan & concert lines + 1,500 cultural tips",
      c1Langs: "10 learner languages · EN, 日本語, 中文, ES, ID, VI, TH, PT, FR, DE",
      c1Stat1: "10 languages",
      c1Stat2: "1,000 dialects",
      c1Stat3: "800 survival",
      c1Stat4: "1,000 patterns",
      c1Stat5: "500 slang",
      c1Stat6: "600 K-cinema",
      c2F5: "100 culture, humor & hidden-meaning packs (10 languages × 10)",
      c2Langs: "10 learning languages · EN, 中文, 日本語, ES, VI, TH, FR, DE, ID, PT",
      c2Stat1: "10 languages",
      c2Stat2: "13,000 lines",
      c2Stat3: "1,000 flirting",
      c2Stat4: "3,000 patterns",
      c2Stat5: "2,000 words",
      c2Stat6: "100 humor",
      c1F6: "2,000 essential vocabulary words (10 topics × 200) + 50 illustrations + 10 word songs",
      c1F7: "100-song K-Pop mini-album (Vol. 1 · Vol. 2 · Vol. 3) + 4 sing-along songs · 120 quiz questions",
      c1F8: "Korea Survival Kit (Pro Bonus) — 12 must-have Korea apps + emergency numbers 1330 · 119 · 112",
      c1Stat7: "100 K-Pop",
      c1Stat8: "2,000 words",
      c1Stat9: "100 K-Pop songs",
      c1Stat10: "200 comparisons",
      c2F6: "30 rhythm learning songs across 10 languages",
      c2F7: "10 interactive 1-minute real chats — café, airport, hotel, meeting, shopping, restaurant, taxi, hospital, date, phone",
      c2F8: "13 AI tutors — 6 for English, Chinese & Japanese + 7 for Spanish, Vietnamese, Thai, French, German, Indonesian & Portuguese",
      c2Stat7: "30 songs",
      c2Stat8: "10 real chats",
      c2Stat9: "13 AI tutors",
      c1F9: "Nunchi · Tone Slider — 100 sets (casual 반말 ↔ polite 해요체 ↔ formal 합쇼체) with a 3-stop temperature slider",
      c1F10: "Korea Top 20 Must-See Places (Seoul · Busan · Jeju · Gyeongju · Day Trips) — taxi Korean, Naver Map & Klook links",
      c1F11: "K-Food 20 Must-Eat Korean Dishes — how to order in Korean, spice level 🌶️ 0–3, price range & Klook links",
      c1Stat11: "Tone 100",
      c1Stat12: "20 places",
      c1Stat13: "20 K-Food",
      c2F9: "200 Konglish & literal-translation corrections (10 languages × 20) — what you say vs. what natives say",
      c2F10: "Overseas Travel Survival Kit for 10 countries — 60 must-have apps, 40 local tips, 30 arrival phrases & emergency numbers",
      c2F11: "140 workplace & business packs (emails, video meetings, small talk, polite refusals, negotiation)",
      c2F12: "100 Nunchi · Tone Slider sets (10 languages × 10) — casual ↔ polite ↔ formal",
      c2F13: "70-question 1-minute quiz (5 questions a day)",
      c2Stat10: "200 Konglish fixes",
      c2Stat11: "10 travel kits",
      c2Stat12: "140 business",
      c2Stat13: "100 tone sets",
    },
    ja: {
      docTitle: "MalPop — 10言語で学ぶ本物の韓国語と、말팝の10言語・1日1分会話",
      docDesc: "MalPop — 2つの主力アプリをひとつの入り口で。MalPop Korean：地域方言1,000・旅の生存フレーズ800・コアパターン1,000・地域比較200・必須単語2,000・スラング500・Kシネマ600・K-POPファン表現100（音声620本）・文化メモ1,500・K-POPミニアルバム100曲（Vol. 1・2・3）・ヌンチ温度スライダー100セット・韓国名所TOP 20・K-FOOD 20・Korea Survival Kit を10言語で。말팝：場面別・会話フレーズ13,000・フラート1,000・コアパターン3,000（例文6,000）・必須単語2,000・文化・ユーモア100・コングリッシュ・直訳矯正200組・海外旅行サバイバルキット10か国・ビジネスパック140・ヌンチ温度スライダー100セット・リズム学習曲30曲・実戦会話10種・AIチューター13人を10言語で。無料Webデモ、インストール不要。",
      heroEyebrow: "NEW · 2つの主力アプリ、ひとつのMalPop — Webデモ公開中、インストール不要",
      heroH1: "2つのアプリ、ひとつのMalPop —<br><span class=\"hl\">韓国語を10言語で、</span><br>10言語の会話を1日1分で",
      heroSub: "MalPop Korean：10言語で地域方言1,000・旅の生存フレーズ800・必須単語2,000・K-POP 100曲・トーン100・名所20・Kフード20。말팝：場面別フレーズ13,000・コアパターン3,000・単語2,000・矯正200組・ビジネス140・学習曲30曲・AIチューター13人。どちらもブラウザで無料ですぐ試せます。",
      cta1Main: "MalPop Korean を体験 (Web)",
      cta1Sub: "海外の方向け · 韓国語を学ぶ · 10言語",
      cta2Main: "말팝（韓国語話者向け）を体験",
      cta2Sub: "韓国語話者向け · 10言語の会話 · 13,000フレーズ",
      heroTrust: "無料Webプレビュー · 登録不要 · iPhone・Androidのブラウザで動作",
      artCaption: "ソウルの韓屋カフェ · ひと口ごとにリアル韓国語",
      artChip: "🎧 5地域の韓国語を聴いてみる ↓",
      teaserKicker: "今すぐ体験 · インストール不要",
      teaserTitle: "ソウル vs 釜山 vs 全羅道 vs 忠清道 vs 済州！",
      teaserSub: "同じ意味でも、5つの味わい。フレーズを選んで地域をタップし、再生ボタンを押すだけ — アプリ内ブラウザでも本物の韓国語が鳴ります。",
      teaserPick1: "1 · フレーズを選ぶ",
      teaserPick2: "2 · 地域を選ぶ",
      ttsNote: "本物の韓国語音声クリップ — アプリ内ブラウザでも再生できます。",
      play1x: "1.0x 再生",
      playSlow: "0.75x スロー",
      playing: "再生中…",
      tapAgain: "もう一度タップして音声を再生",
      ttsUnsupported: "このブラウザは音声再生に対応していません — 発音を見ながら声に出してみましょう！",
      sPlay1x: "1.0x",
      sPlaySlow: "0.75x",
      slangKicker: "Kドラマでバズる韓国語リアクション · 押して聴く",
      slangTitle: "Kドラマでバズるスラング・リアクション500選",
      slangSub: "Kドラマやリールで毎回見かけるリアクション・流行語500選。カードを押して、本物の韓国語を1.0x／0.75xスローで聴いてみよう。",
      cinemaKicker: "Kシネマの空気 · オリジナルセリフ",
      cinemaTitle: "Kシネマ・バイブス — オリジナル600セリフ",
      cinemaSub: "Kドラマの空気をまとったオリジナル600セリフ（実際の映画の引用ではありません）。カードを押して、主役っぽく言ってみよう。",
      randomTitle: "今日の運だめし？韓国語ワンフレーズを引いてみよう。",
      randomSub: "1タップで全1,220フレーズ（スラング500・Kシネマ600・K-POP 100・方言20。うち音声クリップ620本、新規分はブラウザ音声）から一枚選んで、そのまま読み上げます。",
      randomBtn: "おまかせ！",
      slFilterAll: "すべて (500)",
      slFilterOmg: "OMG",
      slFilterFood: "グルメ・遊び",
      slFilterMood: "気分",
      slFilterTrend: "トレンド",
      cnFilterAll: "すべて (600)",
      cnFilterRomance: "ロマンス",
      cnFilterDrama: "ドラマ",
      cnFilterComfort: "癒し",
      showAllSlang: "500枚すべて見る ↓",
      showAllCinema: "600枚すべて見る ↓",
      showLess: "折りたたむ ↑",
      spotKicker: "🎲 おまかせ一枚",
      spotKindSlang: "バズるスラング",
      spotKindCinema: "Kシネマの空気",
      spotKindDialect: "方言クリップ",
      spotAgain: "もう一枚引く",
      spotPlay1x: "1.0x 再生",
      spotPlaySlow: "0.75x スロー",
      appsKicker: "2つのアプリ · ひとつの入り口",
      appsTitle: "2つの主力アプリ — あなたに合う MalPop を",
      appsSub: "どちらも現在 Google Play の審査中 — フルの Web デモは今日から誰でも体験できます。",
      c1Tag: "海外の方向け",
      c1Live: "公開中 · Webデモ",
      c1Desc: "街で本当に聞こえてくるリアルな韓国語 — ソウルから済州までの地域方言1,000、旅で使える生存フレーズ800、例文2,000付きコアパターン1,000、地域比較セット200、必須単語2,000、K-POPミニアルバム100曲、ヌンチ温度スライダー100セット、韓国名所TOP 20、K-FOOD 20。10言語で学べます。",
      c1F1: "地域方言1,000（5地域 × 200）— ソウル・釜山・全羅道・忠清道・済州",
      c1F2: "旅で使える生存フレーズ800（16シーン × 50）",
      c1F3: "韓国語コアパターン1,000・例文2,000",
      c1F4: "地域比較セット200（1,000文）",
      btnDemo: "Webデモを開く",
      btnPlay: "Google Play · クローズドベータ",
      btnPrivacy: "プライバシーポリシー",
      c1Note: "iPhone でも Web デモは今すぐ使えます。iOS アプリは近日公開予定。",
      c2Tag: "韓国語話者向け",
      c2Desc: "韓国語話者向けの1日1分の実会話 — 10言語（EN, 中文, 日本語, ES, VI, TH, FR, DE, ID, PT）の場面別・会話フレーズ13,000、世界のフラート1,000、例文6,000付きコアパターン3,000、必須単語2,000、文化・ユーモア100、コングリッシュ・直訳矯正200組、海外旅行サバイバルキット10か国、ビジネスパック140、ヌンチ温度スライダー100セット、リズム学習曲30曲、AIチューター13人。",
      c2F1: "10言語の場面・会話フレーズ13,000（13シーン × 100）",
      c2F2: "世界のフラート・恋愛フレーズ1,000（10言語 × 100）",
      c2F3: "コアパターン3,000・例文6,000・3ステップ反復ループ",
      c2F4: "必須単語2,000（10言語 × 200）+ イラスト50枚",
      c2Note: "Android・iPhone・PC のブラウザで動作します。",
      statusKicker: "現在の状況",
      statusTitle: "正直な状況 — 誇張なし",
      s1Title: "Webデモ — 公開中",
      s1Text: "どちらのアプリもブラウザで完全に動作：インストール・登録・支払い不要。",
      s2Title: "Google Play — 審査中 · クローズドベータ受付中",
      s2Text: "2つのアプリは提出済みで審査待ちです。上のクローズドベータのリンクから参加できます。承認後、ここがストアのリンクに切り替わります。",
      s3Title: "iPhone — 今はWebで",
      s3Text: "iOSアプリは準備中。それまではSafariでWebデモをお楽しみください（ホーム画面に追加できます）。",
      footKorean: "MalPop Korean — Web",
      footMalpop: "말팝 (MalPop) — Web",
      footPrivacyMalpop: "말팝 プライバシー",
      footContact: "お問い合わせ · onviatrading365@gmail.com",
      c1F5: "スラング500 + オリジナルKシネマ600 + K-POPファン表現100 + 文化メモ1,500",
      c1Langs: "学べる言語10 · EN, 日本語, 中文, ES, ID, VI, TH, PT, FR, DE",
      c1Stat1: "10言語",
      c1Stat2: "方言1,000",
      c1Stat3: "旅フレーズ800",
      c1Stat4: "パターン1,000",
      c1Stat5: "スラング500",
      c1Stat6: "Kシネマ600",
      c2F5: "文化・ユーモア・裏の意味100（10言語 × 10）",
      c2Langs: "学べる言語10 · EN, 中文, 日本語, ES, VI, TH, FR, DE, ID, PT",
      c2Stat1: "10言語",
      c2Stat2: "13,000フレーズ",
      c2Stat3: "フラート1,000",
      c2Stat4: "パターン3,000",
      c2Stat5: "単語2,000",
      c2Stat6: "ユーモア100",
      c1F6: "必須単語2,000（10テーマ × 200）+ イラスト50枚 + 単語ソング10曲",
      c1F7: "K-POPミニアルバム100曲（Vol. 1・Vol. 2・Vol. 3）+ 一緒に歌う曲4曲 · クイズ120問",
      c1F8: "Korea Survival Kit（Pro 特典）— 韓国必須アプリ12本 + 緊急番号 1330・119・112",
      c1Stat7: "K-POP 100",
      c1Stat8: "単語2,000",
      c1Stat9: "K-POP 100曲",
      c1Stat10: "地域比較200",
      c2F6: "10言語のリズム学習曲30曲",
      c2F7: "1分実戦会話10種 — カフェ・空港・ホテル・ミーティング・ショッピング・レストラン・タクシー・病院・デート・電話",
      c2F8: "AIチューター13人 — 英語・中国語・日本語6人 + スペイン語・ベトナム語・タイ語・フランス語・ドイツ語・インドネシア語・ポルトガル語7人",
      c2Stat7: "学習曲30曲",
      c2Stat8: "実戦会話10種",
      c2Stat9: "AIチューター13人",
      c1F9: "ヌンチ・温度スライダー100セット（반말 ↔ 해요체 ↔ 합쇼체）— 3段階の温度スライダー",
      c1F10: "韓国名所TOP 20（ソウル・釜山・済州・慶州・近郊）— タクシー韓国語・Naver Map・Klookリンク",
      c1F11: "Kフード20 韓国の代表料理 — 注文韓国語・辛さ🌶️ 0〜3・価格帯・Klookリンク",
      c1Stat11: "トーン100",
      c1Stat12: "名所20",
      c1Stat13: "Kフード20",
      c2F9: "コングリッシュ・直訳矯正200組（10言語 × 20）— 言いがちな表現 vs ネイティブの表現",
      c2F10: "海外旅行サバイバルキット10か国 — 公式アプリ60・現地のコツ40・到着1秒の生存フレーズ30・緊急番号",
      c2F11: "ビジネスパック140（メール・ビデオ会議・雑談・丁寧な断り方・交渉）",
      c2F12: "ヌンチ・温度スライダー100セット（10言語 × 10）— カジュアル ↔ 丁寧 ↔ 格式",
      c2F13: "1分クイズ70問（毎日5問）",
      c2Stat10: "矯正200組",
      c2Stat11: "旅行キット10か国",
      c2Stat12: "ビジネス140",
      c2Stat13: "トーン100",
    },
    zh: {
      docTitle: "MalPop — 用 10 種語言學真實韓語，與 말팝 的 10 種語言每天 1 分鐘會話",
      docDesc: "MalPop — 兩款主力 App 一個入口。MalPop Korean：1,000 句地域方言、800 句旅遊生存韓語、1,000 個核心句型、200 組地區比較、2,000 個必備單字、500 句流行語 + 600 句原創 K 電影台詞 + 100 句 K-POP 粉絲用語、1,500 則文化小知識、100 首 K-POP 迷你專輯（Vol. 1 · 2 · 3）、100 套讀空氣語氣滑桿、韓國必訪景點 Top 20、K-FOOD 20 必吃韓國美食與 Korea Survival Kit（620 段音檔 · 1,220 句目錄），支援 10 種學習語言。말팝：13,000 句情境會話、1,000 句全球曖昧撩人金句、3,000 個核心句型（6,000 個例句）、2,000 個必備單字、100 則文化·幽默、200 組韓式英語·直譯校正、10 國海外旅遊生存包、140 個職場·商務包、100 套讀空氣語氣滑桿、30 首節奏學習歌、10 種互動式 1 分鐘實戰對話、13 位 AI 家教，共 10 種學習語言。免費網頁版，免安裝。",
      heroEyebrow: "NEW · 兩款主力 App，同一個 MalPop — 網頁版上線，免安裝",
      heroH1: "兩個 App，一個 MalPop —<br><span class=\"hl\">用 10 種語言學韓語，</span><br>10 種語言會話每天 1 分鐘",
      heroSub: "MalPop Korean：用 10 種語言學 1,000 句地域方言、800 句旅遊生存、2,000 個必備單字、100 首 K-POP、語氣 100、景點 20、韓食 20。말팝：13,000 句會話、3,000 個核心句型、2,000 個單字、200 組校正、140 商務、30 首歌、13 位 AI 家教。兩個都能在瀏覽器免費立即體驗。",
      cta1Main: "體驗 MalPop Korean（網頁版）",
      cta1Sub: "給全球學習者 · 學韓語 · 10 種語言",
      cta2Main: "體驗 말팝（韓語使用者）",
      cta2Sub: "韓語使用者 · 10 種語言會話 · 13,000 句",
      heroTrust: "免費網頁預覽 · 免註冊 · iPhone 與 Android 瀏覽器都能用",
      artCaption: "首爾韓屋咖啡館 · 一口一句真實韓語",
      artChip: "🎧 聽聽 5 個地區的韓語 ↓",
      teaserKicker: "立即試聽 · 免安裝",
      teaserTitle: "首爾 vs 釜山 vs 全羅道 vs 忠清道 vs 濟州！",
      teaserSub: "同一句話，五種口音。選一句、點地區、按播放 — 在 App 內建瀏覽器也能播放真實韓語語音。",
      teaserPick1: "1 · 選一句",
      teaserPick2: "2 · 選地區",
      ttsNote: "真實韓語語音檔 — 在 App 內建瀏覽器也能播放。",
      play1x: "1.0x 播放",
      playSlow: "0.75x 慢速",
      playing: "播放中…",
      tapAgain: "再點一次即可播放語音",
      ttsUnsupported: "此瀏覽器不支援語音播放 — 看著拼音大聲唸出來吧！",
      sPlay1x: "1.0x",
      sPlaySlow: "0.75x",
      slangKicker: "韓劇爆紅反應詞 · 點一下聽",
      slangTitle: "韓劇爆紅反應詞 & 流行語 500 句",
      slangSub: "每部韓劇和 Reels 都會出現的 500 句反應與流行語。點卡片，用 1.0x 或 0.75x 慢速聽真實韓語。",
      cinemaKicker: "韓電影氛圍 · 原創台詞",
      cinemaTitle: "K-Cinema Vibes — 600 句原創台詞",
      cinemaSub: "六百句充滿韓劇感的原創台詞（不是真實電影台詞）。點一下，用主角的語氣說出來。",
      randomTitle: "今天手氣如何？抽一句韓語試試看。",
      randomSub: "點一下，從全部 1,220 句中（流行語 500・K電影台詞 600・K-POP 100・方言 20，其中 620 段有音檔，最新句子以瀏覽器語音唸出）隨機抽一句，立刻唸給你聽。",
      randomBtn: "隨機抽一句！",
      slFilterAll: "全部 (500)",
      slFilterOmg: "OMG",
      slFilterFood: "美食・玩樂",
      slFilterMood: "心情",
      slFilterTrend: "潮流",
      cnFilterAll: "全部 (600)",
      cnFilterRomance: "浪漫",
      cnFilterDrama: "戲劇",
      cnFilterComfort: "療癒",
      showAllSlang: "展開全部 500 句 ↓",
      showAllCinema: "展開全部 600 句 ↓",
      showLess: "收合 ↑",
      spotKicker: "🎲 隨機抽一句",
      spotKindSlang: "爆紅流行語",
      spotKindCinema: "韓電影氛圍",
      spotKindDialect: "方言片段",
      spotAgain: "再抽一句",
      spotPlay1x: "1.0x 播放",
      spotPlaySlow: "0.75x 慢速",
      appsKicker: "兩個 App · 同一個入口",
      appsTitle: "兩款主力 App — 選擇適合你的 MalPop",
      appsSub: "兩款都正在 Google Play 審核中 — 完整網頁版今天就能免費體驗。",
      c1Tag: "給全球學習者",
      c1Live: "開放中 · 網頁版",
      c1Desc: "街頭真的聽得到的韓語 — 從首爾到濟州的 1,000 句地域方言、800 句旅遊生存韓語、附 2,000 個例句的 1,000 個核心句型、200 組地區比較套組、2,000 個必備單字、100 首 K-POP 迷你專輯、100 套讀空氣語氣滑桿、韓國必訪景點 Top 20 與 K-FOOD 20，支援 10 種學習語言。",
      c1F1: "1,000 句地域方言（5 地區 × 200）— 首爾 · 釜山 · 全羅道 · 忠清道 · 濟州",
      c1F2: "800 句旅遊生存韓語（16 大情境 × 50）",
      c1F3: "1,000 個核心韓語句型 · 2,000 個例句",
      c1F4: "200 組地區比較套組（1,000 句）",
      btnDemo: "開啟網頁版",
      btnPlay: "Google Play · 封閉測試",
      btnPrivacy: "隱私權政策",
      c1Note: "用 iPhone？網頁版今天就能用，iOS App 即將推出。",
      c2Tag: "給韓語使用者",
      c2Desc: "給韓語使用者的 1 分鐘實戰會話 — 10 種學習語言（EN, 中文, 日本語, ES, VI, TH, FR, DE, ID, PT）共 13,000 句情境會話、1,000 句全球曖昧撩人金句、附 6,000 個例句的 3,000 個核心句型、2,000 個必備單字、100 則文化·幽默、200 組韓式英語·直譯校正、10 國海外旅遊生存包、140 個職場·商務包、100 套讀空氣語氣滑桿、30 首節奏學習歌，以及 13 位 AI 家教。",
      c2F1: "10 種語言的 13,000 句情境會話（13 大情境 × 100）",
      c2F2: "1,000 句全球曖昧·約會撩人金句（10 種語言 × 100）",
      c2F3: "3,000 個核心句型 · 6,000 個例句 · 3 步驟重複學習",
      c2F4: "2,000 個必備單字（10 種語言 × 200）+ 50 張插圖",
      c2Note: "任何手機瀏覽器都能用 — Android、iPhone、電腦。",
      statusKicker: "目前狀態",
      statusTitle: "老實說現況 — 不誇大",
      s1Title: "網頁版 — 已上線",
      s1Text: "兩款 App 都能在瀏覽器完整操作：免安裝、免註冊、免費。",
      s2Title: "Google Play — 審核中 · 封閉測試開放",
      s2Text: "兩款 App 都已送審。上方封閉測試連結已開放；通過後這裡會換成商店連結。",
      s3Title: "iPhone — 先用網頁版",
      s3Text: "iOS App 正在規劃中。在那之前，網頁版在 Safari 上就能順順用，也能加到主畫面。",
      footKorean: "MalPop Korean — 網頁版",
      footMalpop: "말팝 (MalPop) — 網頁版",
      footPrivacyMalpop: "말팝 隱私權",
      footContact: "聯絡我們 · onviatrading365@gmail.com",
      c1F5: "500 句流行語 + 600 句原創 K 電影台詞 + 100 句 K-POP 粉絲用語 + 1,500 則文化小知識",
      c1Langs: "學習語言 10 種 · EN, 日本語, 中文, ES, ID, VI, TH, PT, FR, DE",
      c1Stat1: "10 種語言",
      c1Stat2: "方言 1,000",
      c1Stat3: "旅遊生存 800",
      c1Stat4: "核心句型 1,000",
      c1Stat5: "流行語 500",
      c1Stat6: "K 電影 600",
      c2F5: "100 則文化、幽默與言外之意（10 種語言 × 10）",
      c2Langs: "學習語言 10 種 · EN, 中文, 日本語, ES, VI, TH, FR, DE, ID, PT",
      c2Stat1: "10 種語言",
      c2Stat2: "13,000 句",
      c2Stat3: "曖昧撩人 1,000",
      c2Stat4: "核心句型 3,000",
      c2Stat5: "單字 2,000",
      c2Stat6: "幽默 100",
      c1F6: "2,000 個必備單字（10 主題 × 200）+ 50 張插圖 + 10 首單字歌",
      c1F7: "100 首 K-POP 迷你專輯（Vol. 1 · Vol. 2 · Vol. 3）+ 4 首跟唱曲 · 120 題測驗",
      c1F8: "Korea Survival Kit（Pro 獎勵）— 12 個韓國必備 App + 緊急電話 1330 · 119 · 112",
      c1Stat7: "K-POP 100",
      c1Stat8: "單字 2,000",
      c1Stat9: "K-POP 100 首",
      c1Stat10: "地區比較 200",
      c2F6: "10 種語言 30 首節奏學習歌",
      c2F7: "10 種互動式 1 分鐘實戰對話 — 咖啡廳、機場、飯店、會議、購物、餐廳、計程車、醫院、約會、電話",
      c2F8: "13 位 AI 家教 — 英／中／日 6 位 + 西／越／泰／法／德／印尼／葡 7 位",
      c2Stat7: "學習歌 30",
      c2Stat8: "實戰對話 10 種",
      c2Stat9: "AI 家教 13 位",
      c1F9: "讀空氣·語氣滑桿 100 套（半語 ↔ 敬語 ↔ 正式）— 3 段溫度滑桿",
      c1F10: "韓國必訪景點 Top 20（首爾 · 釜山 · 濟州 · 慶州 · 近郊一日遊）— 計程車韓語、Naver Map、Klook 連結",
      c1F11: "K-FOOD 20 必吃韓國料理 — 韓語點餐句、辣度 🌶️ 0–3、價格帶、Klook 連結",
      c1Stat11: "語氣 100",
      c1Stat12: "景點 20",
      c1Stat13: "韓食 20",
      c2F9: "200 組韓式英語·直譯校正（10 種語言 × 20）— 你常說的話 vs 母語人士的說法",
      c2F10: "10 國海外旅遊生存包 — 60 個必備 App、40 個在地訣竅、30 句抵達生存句、緊急電話",
      c2F11: "140 個職場·商務包（Email、視訊會議、寒暄、婉拒、談判）",
      c2F12: "100 套讀空氣·語氣滑桿（10 種語言 × 10）— 隨性 ↔ 禮貌 ↔ 正式",
      c2F13: "70 題 1 分鐘小測驗（每日 5 題）",
      c2Stat10: "校正 200 組",
      c2Stat11: "旅遊包 10 國",
      c2Stat12: "商務 140",
      c2Stat13: "語氣 100",
    },
    es: {
      docTitle: "MalPop — coreano real en 10 idiomas y 말팝: 10 idiomas en 1 minuto al día",
      docDesc: "MalPop — dos apps estrella en un solo lugar. MalPop Korean: 1.000 dialectos regionales, 800 frases de supervivencia para viajar, 1.000 patrones clave, 200 comparaciones regionales, 2.000 palabras esenciales, 500 de jerga + 600 de K-cine + 100 de K-Pop, 1.500 consejos culturales, un miniálbum K-Pop de 100 canciones (Vol. 1 · 2 · 3), 100 sets del deslizador de tono Nunchi, los 20 mejores lugares de Corea, K-FOOD 20 y Korea Survival Kit (620 clips · catálogo de 1.220 líneas), en 10 idiomas de estudio. 말팝: 13.000 frases de situación y conversación, 1.000 de coqueteo, 3.000 patrones clave (6.000 ejemplos), 2.000 palabras esenciales, 100 de cultura y humor, 200 correcciones de konglish y traducción literal, kit de supervivencia de viaje para 10 países, 140 packs de trabajo y negocios, 100 sets del deslizador de tono, 30 canciones rítmicas, 10 charlas reales interactivas de 1 minuto y 13 tutores de IA en 10 idiomas. Web demo gratis — sin instalar ni registrarte.",
      heroEyebrow: "NUEVO · Dos apps estrella, un solo MalPop — web demos en vivo, sin instalar",
      heroH1: "Un MalPop, dos apps —<br><span class=\"hl\">coreano en 10 idiomas,</span><br>10 idiomas en 1 minuto al día",
      heroSub: "MalPop Korean: 1.000 dialectos, 800 frases de supervivencia, 2.000 palabras, 100 canciones K-Pop, Tono 100, Lugares 20 y Comida K 20 en 10 idiomas. 말팝: 13.000 frases, 3.000 patrones, 2.000 palabras, 200 correcciones, 140 de negocios, 30 canciones y 13 tutores de IA. Prueba ambas gratis en tu navegador.",
      cta1Main: "Probar MalPop Korean (Web)",
      cta1Sub: "Para estudiantes globales · aprende coreano · 10 idiomas",
      cta2Main: "Probar 말팝 (para coreanos)",
      cta2Sub: "Para hablantes de coreano · conversación en 10 idiomas · 13.000 frases",
      heroTrust: "Vista previa web gratis · Sin registro · Funciona en navegadores de iPhone y Android",
      artCaption: "Café hanok de Seúl · coreano de la vida real, sorbo a sorbo",
      artChip: "🎧 Toca para oír 5 regiones de Corea ↓",
      teaserKicker: "PRUÉBALO YA · SIN INSTALAR",
      teaserTitle: "¡Seúl vs Busan vs Jeolla vs Chungcheong vs Jeju!",
      teaserSub: "La misma frase, cinco sabores. Elige una frase, toca una región y pulsa play — el audio en coreano real suena en cualquier navegador, incluso dentro de apps.",
      teaserPick1: "1 · Elige una frase",
      teaserPick2: "2 · Elige una región",
      ttsNote: "Clips de audio en coreano real — suenan en cualquier navegador, incluso en navegadores integrados.",
      play1x: "Escuchar 1.0x",
      playSlow: "0.75x Lento",
      playing: "Reproduciendo…",
      tapAgain: "Toca otra vez para reproducir el audio",
      ttsUnsupported: "Este navegador no puede reproducir audio — ¡lee la fonética en voz alta!",
      sPlay1x: "1.0x",
      sPlaySlow: "0.75x",
      slangKicker: "SLANG VIRAL DE K-DRAMA · TOCA PARA OÍR",
      slangTitle: "Reacciones virales de K-drama y slang (500)",
      slangSub: "Las 500 reacciones y frases virales que aparecen en cada K-drama y Reel. Toca una tarjeta y escucha coreano real — a 1.0x o 0.75x lento.",
      cinemaKicker: "VIBRA DE K-CINE · FRASES ORIGINALES",
      cinemaTitle: "Vibra de K-cine — 600 frases originales",
      cinemaSub: "Seiscientas frases originales con mucha energía de K-drama (no son de ninguna película real). Tócalas y suéltalas con tu mejor voz de protagonista.",
      randomTitle: "¿Te sientes con suerte? Saca una frase en coreano.",
      randomSub: "Un toque elige entre las 1.220 frases — 500 de jerga, 600 de K-cine, 100 de K-Pop y 20 clips de dialecto (620 con clip de audio, las más nuevas con la voz del navegador) — y la reproduce en voz alta.",
      randomBtn: "¡Sorpréndeme!",
      slFilterAll: "Todo (500)",
      slFilterOmg: "OMG",
      slFilterFood: "Comida y diversión",
      slFilterMood: "Ánimo",
      slFilterTrend: "Tendencia",
      cnFilterAll: "Todo (600)",
      cnFilterRomance: "Romance",
      cnFilterDrama: "Drama",
      cnFilterComfort: "Consuelo",
      showAllSlang: "Ver las 500 ↓",
      showAllCinema: "Ver las 600 ↓",
      showLess: "Ver menos ↑",
      spotKicker: "🎲 Al azar",
      spotKindSlang: "Slang viral",
      spotKindCinema: "Vibra de K-cine",
      spotKindDialect: "Clip de dialecto",
      spotAgain: "Otra más",
      spotPlay1x: "Escuchar 1.0x",
      spotPlaySlow: "0.75x Lento",
      appsKicker: "DOS APPS · UN SOLO LUGAR",
      appsTitle: "Dos apps estrella: elige tu MalPop",
      appsSub: "Ambas están en revisión en Google Play ahora — las web demos completas están abiertas para todos desde hoy.",
      c1Tag: "PARA ESTUDIANTES GLOBALES",
      c1Live: "EN VIVO · Web demo abierta",
      c1Desc: "Coreano real que de verdad se oye en la calle — 1.000 dialectos regionales de Seúl a Jeju, 800 frases de supervivencia para viajar, 1.000 patrones clave con 2.000 ejemplos, 200 sets de comparación regional, 2.000 palabras esenciales, un miniálbum K-Pop de 100 canciones, 100 sets del deslizador de tono Nunchi, los 20 mejores lugares de Corea y K-FOOD 20, en 10 idiomas de estudio.",
      c1F1: "1.000 dialectos regionales (5 regiones × 200) — Seúl · Busan · Jeolla · Chungcheong · Jeju",
      c1F2: "800 frases de supervivencia para viajar (16 situaciones × 50)",
      c1F3: "1.000 patrones clave de coreano con 2.000 ejemplos",
      c1F4: "200 sets de comparación regional (1.000 frases)",
      btnDemo: "Abrir web demo",
      btnPlay: "Google Play · Beta cerrada",
      btnPrivacy: "Política de privacidad",
      c1Note: "¿En iPhone? La web demo funciona hoy. La app iOS llegará pronto.",
      c2Tag: "PARA HABLANTES DE COREANO",
      c2Desc: "Para hablantes de coreano: conversación real de 1 minuto al día — 13.000 frases de situación y conversación en 10 idiomas de estudio (EN, 中文, 日本語, ES, VI, TH, FR, DE, ID, PT), 1.000 frases de coqueteo, 3.000 patrones clave con 6.000 ejemplos, 2.000 palabras esenciales, 100 de cultura y humor, 200 correcciones de konglish y traducción literal, kit de supervivencia de viaje para 10 países, 140 packs de trabajo y negocios, 100 sets del deslizador de tono, 30 canciones rítmicas y 13 tutores de IA.",
      c2F1: "13.000 frases de situación y conversación en 10 idiomas (13 situaciones × 100)",
      c2F2: "1.000 frases de coqueteo y citas (10 idiomas × 100)",
      c2F3: "3.000 patrones clave con 6.000 ejemplos · bucle de repetición en 3 pasos",
      c2F4: "2.000 palabras esenciales (10 idiomas × 200) + 50 ilustraciones",
      c2Note: "Funciona en cualquier navegador de móvil — Android, iPhone, PC.",
      statusKicker: "CÓMO VA TODO",
      statusTitle: "Estado honesto — sin humo",
      s1Title: "Web demos — ya disponibles",
      s1Text: "Las dos apps funcionan completas en tu navegador: sin instalar, sin registro, sin pago.",
      s2Title: "Google Play — en revisión · Beta cerrada abierta",
      s2Text: "Las dos apps ya están enviadas y esperando revisión. Los enlaces de prueba de la Beta cerrada están arriba; cuando las aprueben, aquí aparecerán los enlaces de Play Store.",
      s3Title: "iPhone — usa la web hoy",
      s3Text: "Las apps iOS están en planes. Mientras tanto, las web demos funcionan genial en Safari — añádelas a tu pantalla de inicio.",
      footKorean: "MalPop Korean — Web",
      footMalpop: "말팝 (MalPop) — Web",
      footPrivacyMalpop: "Privacidad de 말팝",
      footContact: "Contacto · onviatrading365@gmail.com",
      c1F5: "500 de jerga + 600 líneas originales de K-cine + 100 de K-Pop + 1.500 consejos culturales",
      c1Langs: "10 idiomas de estudio · EN, 日本語, 中文, ES, ID, VI, TH, PT, FR, DE",
      c1Stat1: "10 idiomas",
      c1Stat2: "1.000 dialectos",
      c1Stat3: "800 supervivencia",
      c1Stat4: "1.000 patrones",
      c1Stat5: "500 jerga",
      c1Stat6: "600 K-cine",
      c2F5: "100 packs de cultura, humor y dobles sentidos (10 idiomas × 10)",
      c2Langs: "10 idiomas de estudio · EN, 中文, 日本語, ES, VI, TH, FR, DE, ID, PT",
      c2Stat1: "10 idiomas",
      c2Stat2: "13.000 frases",
      c2Stat3: "1.000 coqueteo",
      c2Stat4: "3.000 patrones",
      c2Stat5: "2.000 palabras",
      c2Stat6: "100 humor",
      c1F6: "2.000 palabras esenciales (10 temas × 200) + 50 ilustraciones + 10 canciones de vocabulario",
      c1F7: "Miniálbum K-Pop de 100 canciones (Vol. 1 · Vol. 2 · Vol. 3) + 4 canciones para cantar · 120 preguntas de quiz",
      c1F8: "Korea Survival Kit (Bonificación Pro) — 12 apps imprescindibles de Corea + números de emergencia 1330 · 119 · 112",
      c1Stat7: "100 K-Pop",
      c1Stat8: "2.000 palabras",
      c1Stat9: "100 canciones K-Pop",
      c1Stat10: "200 comparaciones",
      c2F6: "30 canciones rítmicas para aprender en 10 idiomas",
      c2F7: "10 charlas reales interactivas de 1 minuto — café, aeropuerto, hotel, reunión, compras, restaurante, taxi, hospital, cita, teléfono",
      c2F8: "13 tutores de IA — 6 de inglés, chino y japonés + 7 de español, vietnamita, tailandés, francés, alemán, indonesio y portugués",
      c2Stat7: "30 canciones",
      c2Stat8: "10 charlas reales",
      c2Stat9: "13 tutores IA",
      c1F9: "Deslizador de tono Nunchi — 100 sets (반말 ↔ 해요체 ↔ 합쇼체) con termómetro de 3 niveles",
      c1F10: "Los 20 mejores lugares de Corea (Seúl · Busan · Jeju · Gyeongju · excursiones) — coreano para taxis, Naver Map y enlaces Klook",
      c1F11: "K-FOOD 20 platos coreanos imprescindibles — cómo pedir en coreano, nivel de picante 🌶️ 0–3, precio y enlaces Klook",
      c1Stat11: "Tono 100",
      c1Stat12: "20 lugares",
      c1Stat13: "Comida K 20",
      c2F9: "200 correcciones de konglish y traducción literal (10 idiomas × 20) — lo que dices vs. lo que dicen los nativos",
      c2F10: "Kit de supervivencia de viaje al extranjero para 10 países — 60 apps imprescindibles, 40 consejos locales, 30 frases de llegada y números de emergencia",
      c2F11: "140 packs de trabajo y negocios (correos, videollamadas, charla, negativas corteses, negociación)",
      c2F12: "100 sets del deslizador de tono Nunchi (10 idiomas × 10) — informal ↔ cortés ↔ formal",
      c2F13: "Quiz de 1 minuto con 70 preguntas (5 al día)",
      c2Stat10: "200 correcciones",
      c2Stat11: "10 kits de viaje",
      c2Stat12: "140 negocios",
      c2Stat13: "100 sets de tono",
    },
    id: {
      docTitle: "MalPop — Bahasa Korea Asli dalam 10 Bahasa & 말팝 10 Bahasa dalam 1 Menit Sehari",
      docDesc: "MalPop — dua aplikasi unggulan dalam satu pintu. MalPop Korean: 1.000 dialek daerah, 800 frasa penting buat jalan-jalan, 1.000 pola inti, 200 perbandingan daerah, 2.000 kosakata penting, 500 slang + 600 K-cinema orisinal + 100 ungkapan fan K-Pop, 1.500 tips budaya, mini album K-Pop 100 lagu (Vol. 1 · 2 · 3), 100 set pengatur nada Nunchi, Korea Top 20 Places, K-FOOD 20, dan Korea Survival Kit (620 klip · katalog 1.220 kalimat) dalam 10 bahasa belajar. 말팝: 13.000 kalimat situasi & percakapan, 1.000 kalimat gombal, 3.000 pola inti (6.000 contoh), 2.000 kosakata penting, 100 budaya & humor, 200 koreksi konglish & terjemahan harfiah, kit bertahan hidup wisata luar negeri 10 negara, 140 paket kerja & bisnis, 100 set pengatur nada, 30 lagu belajar, 10 obrolan nyata 1 menit, dan 13 tutor AI dalam 10 bahasa belajar. Demo web gratis — tanpa instal, tanpa daftar.",
      heroEyebrow: "BARU · Dua aplikasi unggulan, satu MalPop — web demo langsung, tanpa instal",
      heroH1: "Satu MalPop, Dua Aplikasi —<br><span class=\"hl\">Bahasa Korea dalam 10 Bahasa,</span><br>10 Bahasa dalam 1 Menit Sehari",
      heroSub: "MalPop Korean: 1.000 dialek, 800 frasa penting, 2.000 kosakata, 100 lagu K-Pop, Nada 100, Tempat 20, dan Kuliner K 20 dalam 10 bahasa. 말팝: 13.000 kalimat, 3.000 pola inti, 2.000 kosakata, 200 koreksi, 140 bisnis, 30 lagu, dan 13 tutor AI. Coba keduanya gratis di browser.",
      cta1Main: "Coba MalPop Korean (Web)",
      cta1Sub: "Untuk pelajar global · belajar bahasa Korea · 10 bahasa",
      cta2Main: "Coba 말팝 (untuk orang Korea)",
      cta2Sub: "Untuk orang Korea · obrolan 10 bahasa · 13.000 kalimat",
      heroTrust: "Pratinjau web gratis · Tanpa daftar · Jalan di browser iPhone & Android",
      artCaption: "Kafe hanok Seoul · bahasa Korea sehari-hari, satu seruput sekali",
      artChip: "🎧 Ketuk buat dengar 5 daerah Korea ↓",
      teaserKicker: "COBA SEKARANG · TANPA INSTAL",
      teaserTitle: "Seoul vs Busan vs Jeolla vs Chungcheong vs Jeju!",
      teaserSub: "Kalimat sama, lima rasa. Pilih kalimat, ketuk daerah, lalu tekan play — audio bahasa Korea asli muter di semua browser, bahkan di browser dalam aplikasi.",
      teaserPick1: "1 · Pilih kalimat",
      teaserPick2: "2 · Pilih daerah",
      ttsNote: "Klip audio bahasa Korea asli — muter di semua browser, termasuk browser dalam aplikasi.",
      play1x: "Dengar 1.0x",
      playSlow: "0.75x Pelan",
      playing: "Memutar…",
      tapAgain: "Ketuk lagi buat memutar audio",
      ttsUnsupported: "Browser ini nggak bisa mutar audio — baca fonetiknya keras-keras ya!",
      sPlay1x: "1.0x",
      sPlaySlow: "0.75x",
      slangKicker: "SLANG VIRAL K-DRAMA · KETUK BUAT DENGAR",
      slangTitle: "Reaksi Slang & K-Drama yang Viral (500)",
      slangSub: "500 reaksi dan ungkapan viral yang selalu muncul di tiap K-drama dan Reel. Ketuk kartunya dan dengar bahasa Korea asli — 1.0x atau 0.75x pelan.",
      cinemaKicker: "VIBE K-CINEMA · KALIMAT ORISINIL",
      cinemaTitle: "Vibe K-Cinema — 600 Kalimat Orisinil",
      cinemaSub: "Enam ratus kalimat orisinal penuh energi K-drama (bukan dari film beneran). Ketuk dan ucapkan dengan suara tokoh utama terbaikmu.",
      randomTitle: "Lagi hoki? Coba cabut satu kalimat Korea.",
      randomSub: "Sekali ketuk memilih dari semua 1.220 kalimat — 500 slang, 600 K-cinema, 100 K-Pop & 20 klip dialek (620 dengan klip audio, yang terbaru lewat suara browser) — lalu langsung dibacakan.",
      randomBtn: "Kejutkan aku!",
      slFilterAll: "Semua (500)",
      slFilterOmg: "OMG",
      slFilterFood: "Makanan & Seru",
      slFilterMood: "Mood",
      slFilterTrend: "Tren",
      cnFilterAll: "Semua (600)",
      cnFilterRomance: "Romantis",
      cnFilterDrama: "Drama",
      cnFilterComfort: "Menenangkan",
      showAllSlang: "Tampilkan 500 ↓",
      showAllCinema: "Tampilkan 600 ↓",
      showLess: "Lihat lebih sedikit ↑",
      spotKicker: "🎲 Pilihan acak",
      spotKindSlang: "Slang Viral",
      spotKindCinema: "Vibe K-Cinema",
      spotKindDialect: "Klip Dialek",
      spotAgain: "Coba lagi",
      spotPlay1x: "Dengar 1.0x",
      spotPlaySlow: "0.75x Pelan",
      appsKicker: "DUA APLIKASI · SATU RUMAH",
      appsTitle: "Dua aplikasi unggulan — pilih MalPop-mu",
      appsSub: "Keduanya sedang direview Google Play — web demo lengkapnya terbuka buat semua orang hari ini.",
      c1Tag: "UNTUK PELAJAR GLOBAL",
      c1Live: "LIVE · Web demo terbuka",
      c1Desc: "Bahasa Korea asli yang beneran kedengaran di jalanan — 1.000 dialek daerah dari Seoul sampai Jeju, 800 frasa penting buat jalan-jalan, 1.000 pola inti dengan 2.000 contoh, 200 set perbandingan daerah, 2.000 kosakata penting, mini album K-Pop 100 lagu, 100 set pengatur nada Nunchi, Korea Top 20 Places, dan K-FOOD 20, dalam 10 bahasa belajar.",
      c1F1: "1.000 dialek daerah (5 daerah × 200) — Seoul · Busan · Jeolla · Chungcheong · Jeju",
      c1F2: "800 frasa penting buat jalan-jalan (16 situasi × 50)",
      c1F3: "1.000 pola inti bahasa Korea dengan 2.000 contoh",
      c1F4: "200 set perbandingan daerah (1.000 kalimat)",
      btnDemo: "Buka Web Demo",
      btnPlay: "Google Play · Closed Beta",
      btnPrivacy: "Kebijakan Privasi",
      c1Note: "Pakai iPhone? Web demo jalan hari ini. Aplikasi iOS segera hadir.",
      c2Tag: "UNTUK PENUTUR BAHASA KOREA",
      c2Desc: "Untuk penutur bahasa Korea: obrolan nyata 1 menit sehari — 13.000 kalimat situasi & percakapan dalam 10 bahasa belajar (EN, 中文, 日本語, ES, VI, TH, FR, DE, ID, PT), 1.000 kalimat gombal, 3.000 pola inti dengan 6.000 contoh, 2.000 kosakata penting, 100 budaya & humor, 200 koreksi konglish & terjemahan harfiah, kit bertahan hidup wisata luar negeri 10 negara, 140 paket kerja & bisnis, 100 set pengatur nada, 30 lagu belajar, dan 13 tutor AI.",
      c2F1: "13.000 kalimat situasi & percakapan dalam 10 bahasa (13 situasi × 100)",
      c2F2: "1.000 kalimat gombal & PDKT (10 bahasa × 100)",
      c2F3: "3.000 pola inti dengan 6.000 contoh · loop ulang 3 langkah",
      c2F4: "2.000 kosakata penting (10 bahasa × 200) + 50 ilustrasi",
      c2Note: "Jalan di browser HP apa aja — Android, iPhone, PC.",
      statusKicker: "POSISI SEKARANG",
      statusTitle: "Status jujur — tanpa lebay",
      s1Title: "Web demo — sudah live",
      s1Text: "Dua aplikasi jalan penuh di browser: tanpa instal, tanpa daftar, tanpa bayar.",
      s2Title: "Google Play — sedang direview · Closed Beta terbuka",
      s2Text: "Dua aplikasi sudah dikirim dan menunggu review. Link tes Closed Beta ada di atas; begitu disetujui, link Play Store akan menggantikannya di sini.",
      s3Title: "iPhone — pakai web dulu hari ini",
      s3Text: "Aplikasi iOS sedang direncanakan. Sementara itu, web demo jalan mulus di Safari — tambahkan ke layar utama.",
      footKorean: "MalPop Korean — Web",
      footMalpop: "말팝 (MalPop) — Web",
      footPrivacyMalpop: "Privasi 말팝",
      footContact: "Kontak · onviatrading365@gmail.com",
      c1F5: "500 slang + 600 lini orisinal K-cinema + 100 ungkapan fan K-Pop + 1.500 tips budaya",
      c1Langs: "10 bahasa belajar · EN, 日本語, 中文, ES, ID, VI, TH, PT, FR, DE",
      c1Stat1: "10 bahasa",
      c1Stat2: "1.000 dialek",
      c1Stat3: "800 frasa penting",
      c1Stat4: "1.000 pola",
      c1Stat5: "500 slang",
      c1Stat6: "600 K-cinema",
      c2F5: "100 paket budaya, humor & makna tersirat (10 bahasa × 10)",
      c2Langs: "10 bahasa belajar · EN, 中文, 日本語, ES, VI, TH, FR, DE, ID, PT",
      c2Stat1: "10 bahasa",
      c2Stat2: "13.000 kalimat",
      c2Stat3: "1.000 gombal",
      c2Stat4: "3.000 pola",
      c2Stat5: "2.000 kosakata",
      c2Stat6: "100 humor",
      c1F6: "2.000 kosakata penting (10 topik × 200) + 50 ilustrasi + 10 lagu kosakata",
      c1F7: "Mini album K-Pop 100 lagu (Vol. 1 · Vol. 2 · Vol. 3) + 4 lagu nyanyi bareng · 120 soal kuis",
      c1F8: "Korea Survival Kit (Bonus Pro) — 12 aplikasi wajib Korea + nomor darurat 1330 · 119 · 112",
      c1Stat7: "100 K-Pop",
      c1Stat8: "2.000 kosakata",
      c1Stat9: "100 lagu K-Pop",
      c1Stat10: "200 perbandingan",
      c2F6: "30 lagu belajar berirama dalam 10 bahasa",
      c2F7: "10 obrolan nyata interaktif 1 menit — kafe, bandara, hotel, rapat, belanja, restoran, taksi, rumah sakit, kencan, telepon",
      c2F8: "13 tutor AI — 6 untuk Inggris, Mandarin & Jepang + 7 untuk Spanyol, Vietnam, Thailand, Prancis, Jerman, Indonesia & Portugal",
      c2Stat7: "30 lagu",
      c2Stat8: "10 obrolan nyata",
      c2Stat9: "13 tutor AI",
      c1F9: "Pengatur nada Nunchi — 100 set (반말 ↔ 해요체 ↔ 합쇼체) dengan termometer 3 tingkat",
      c1F10: "Korea Top 20 Places (Seoul · Busan · Jeju · Gyeongju · day trip) — bahasa Korea untuk taksi, Naver Map & tautan Klook",
      c1F11: "K-FOOD 20 makanan Korea wajib coba — cara pesan dalam bahasa Korea, level pedas 🌶️ 0–3, kisaran harga & tautan Klook",
      c1Stat11: "Nada 100",
      c1Stat12: "20 tempat",
      c1Stat13: "Kuliner K 20",
      c2F9: "200 koreksi konglish & terjemahan harfiah (10 bahasa × 20) — yang kamu bilang vs yang bilang penutur asli",
      c2F10: "Kit bertahan hidup wisata luar negeri 10 negara — 60 aplikasi wajib, 40 tips lokal, 30 kalimat tiba-tiba & nomor darurat",
      c2F11: "140 paket kerja & bisnis (email, video meeting, basa-basi, menolak sopan, negosiasi)",
      c2F12: "100 set pengatur nada Nunchi (10 bahasa × 10) — santai ↔ sopan ↔ formal",
      c2F13: "Kuis 1 menit 70 soal (5 soal per hari)",
      c2Stat10: "200 koreksi",
      c2Stat11: "10 kit wisata",
      c2Stat12: "140 bisnis",
      c2Stat13: "100 set nada",
    },
    vi: {
      docTitle: "MalPop — Tiếng Hàn thật bằng 10 ngôn ngữ & 말팝: 10 ngôn ngữ mỗi ngày 1 phút",
      docDesc: "MalPop — hai ứng dụng chủ lực trong một nơi. MalPop Korean: 1.000 phương ngữ vùng miền, 800 câu sinh tồn khi du lịch, 1.000 mẫu câu cốt lõi, 200 bộ so sánh vùng miền, 2.000 từ vựng thiết yếu, 500 tiếng lóng + 600 lời thoại K-cinema gốc + 100 câu fan K-Pop, 1.500 mẹo văn hóa, mini album K-Pop 100 bài hát (Vol. 1 · 2 · 3), 100 bộ thanh trượt giọng điệu Nunchi, 20 địa điểm Hàn Quốc, Ẩm thực Hàn 20 và Korea Survival Kit (620 clip · 1.220 câu) trong 10 ngôn ngữ học. 말팝: 13.000 câu tình huống & hội thoại, 1.000 câu thả thính, 3.000 mẫu câu cốt lõi (6.000 ví dụ), 2.000 từ vựng thiết yếu, 100 gói văn hóa & hài hước, 200 cặp sửa lỗi Konglish & dịch sát nghĩa, bộ sinh tồn du lịch nước ngoài 10 quốc gia, 140 gói công sở & kinh doanh, 100 bộ thanh trượt giọng điệu, 30 bài hát nhịp điệu, 10 cuộc hội thoại thực tế 1 phút và 13 gia sư AI trong 10 ngôn ngữ học. Web demo miễn phí — không cần cài đặt, không đăng ký.",
      heroEyebrow: "MỚI · Hai ứng dụng chủ lực, một MalPop — web demo trực tiếp, không cần cài đặt",
      heroH1: "Một MalPop, hai ứng dụng —<br><span class=\"hl\">Tiếng Hàn bằng 10 ngôn ngữ,</span><br>10 ngôn ngữ mỗi ngày 1 phút",
      heroSub: "MalPop Korean: 1.000 phương ngữ, 800 câu sinh tồn, 2.000 từ vựng, 100 bài hát K-Pop, Giọng điệu 100, Địa điểm 20, Ẩm thực Hàn 20 trong 10 ngôn ngữ. 말팝: 13.000 câu hội thoại, 3.000 mẫu câu, 2.000 từ vựng, 200 bản sửa, 140 kinh doanh, 30 bài hát và 13 gia sư AI. Dùng thử cả hai miễn phí trên trình duyệt.",
      cta1Main: "Thử MalPop Korean (Web)",
      cta1Sub: "Cho người học toàn cầu · học tiếng Hàn · 10 ngôn ngữ",
      cta2Main: "Thử 말팝 (cho người Hàn)",
      cta2Sub: "Dành cho người Hàn · hội thoại 10 ngôn ngữ · 13.000 câu",
      heroTrust: "Xem trước web miễn phí · Không cần đăng ký · Chạy trên trình duyệt iPhone & Android",
      artCaption: "Quán cà phê hanok ở Seoul · tiếng Hàn đời thực, từng ngụm một",
      artChip: "🎧 Chạm để nghe 5 vùng miền Hàn Quốc ↓",
      teaserKicker: "THỬ NGAY · KHÔNG CẦN CÀI ĐẶT",
      teaserTitle: "Seoul vs Busan vs Jeolla vs Chungcheong vs Jeju!",
      teaserSub: "Cùng một câu, năm sắc thái. Chọn một câu, chạm một vùng và nhấn phát — âm thanh tiếng Hàn thật phát được trên mọi trình duyệt, kể cả trình duyệt trong ứng dụng.",
      teaserPick1: "1 · Chọn một câu",
      teaserPick2: "2 · Chọn một vùng",
      ttsNote: "Đoạn âm thanh tiếng Hàn thật — phát được trên mọi trình duyệt, kể cả trình duyệt trong ứng dụng.",
      play1x: "Nghe 1.0x",
      playSlow: "0.75x Chậm",
      playing: "Đang phát…",
      tapAgain: "Chạm lại để phát âm thanh",
      ttsUnsupported: "Trình duyệt này không phát được âm thanh — hãy đọc to phần phiên âm lên nhé!",
      sPlay1x: "1.0x",
      sPlaySlow: "0.75x",
      slangKicker: "TIẾNG LÓNG K-DRAMA VIRAL · CHẠM ĐỂ NGHE",
      slangTitle: "Phản ứng tiếng lóng & K-drama gây sốt (500)",
      slangSub: "500 phản ứng và câu nói viral luôn xuất hiện trong mọi K-drama và Reel. Chạm vào thẻ và nghe tiếng Hàn thật — 1.0x hoặc 0.75x chậm.",
      cinemaKicker: "CHẤT K-CINEMA · LỜI THOẠI GỐC",
      cinemaTitle: "Chất K-Cinema — 600 câu thoại gốc",
      cinemaSub: "Sáu trăm câu thoại gốc đậm chất K-drama (không lấy từ phim thật nào). Chạm và thả hồn với giọng nhân vật chính đỉnh nhất của bạn.",
      randomTitle: "Hôm nay gặp may? Bốc thăm một câu tiếng Hàn nào.",
      randomSub: "Một chạm chọn từ tất cả 1.220 câu — 500 tiếng lóng, 600 lời thoại K-cinema, 100 câu fan K-Pop & 20 đoạn phương ngữ (620 câu có clip âm thanh, câu mới nhất đọc bằng giọng trình duyệt) — và đọc to lên.",
      randomBtn: "Cho tôi bất ngờ!",
      slFilterAll: "Tất cả (500)",
      slFilterOmg: "OMG",
      slFilterFood: "Ăn uống & Vui chơi",
      slFilterMood: "Tâm trạng",
      slFilterTrend: "Xu hướng",
      cnFilterAll: "Tất cả (600)",
      cnFilterRomance: "Lãng mạn",
      cnFilterDrama: "Chính kịch",
      cnFilterComfort: "Chữa lành",
      showAllSlang: "Xem tất cả 500 ↓",
      showAllCinema: "Xem tất cả 600 ↓",
      showLess: "Thu gọn ↑",
      spotKicker: "🎲 Bốc thăm",
      spotKindSlang: "Tiếng lóng viral",
      spotKindCinema: "Chất K-Cinema",
      spotKindDialect: "Đoạn phương ngữ",
      spotAgain: "Câu khác",
      spotPlay1x: "Nghe 1.0x",
      spotPlaySlow: "0.75x Chậm",
      appsKicker: "HAI ỨNG DỤNG · MỘT NHÀ",
      appsTitle: "Hai ứng dụng chủ lực — chọn MalPop hợp với bạn",
      appsSub: "Cả hai đang được Google Play xét duyệt — web demo đầy đủ mở cho mọi người ngay hôm nay.",
      c1Tag: "CHO NGƯỜI HỌC TOÀN CẦU",
      c1Live: "ĐANG MỞ · Web demo",
      c1Desc: "Tiếng Hàn thật bạn nghe thấy trên phố — 1.000 phương ngữ từ Seoul đến Jeju, 800 câu sinh tồn khi du lịch, 1.000 mẫu câu cốt lõi với 2.000 ví dụ, 200 bộ so sánh vùng miền, 2.000 từ vựng thiết yếu, mini album K-Pop 100 bài hát, 100 bộ thanh trượt giọng điệu Nunchi, 20 địa điểm Hàn Quốc và Ẩm thực Hàn 20, trong 10 ngôn ngữ học.",
      c1F1: "1.000 phương ngữ vùng miền (5 vùng × 200) — Seoul · Busan · Jeolla · Chungcheong · Jeju",
      c1F2: "800 câu sinh tồn khi du lịch (16 tình huống × 50)",
      c1F3: "1.000 mẫu câu cốt lõi tiếng Hàn với 2.000 ví dụ",
      c1F4: "200 bộ so sánh vùng miền (1.000 câu)",
      btnDemo: "Mở Web Demo",
      btnPlay: "Google Play · Beta kín",
      btnPrivacy: "Chính sách bảo mật",
      c1Note: "Dùng iPhone? Web demo dùng được ngay. Ứng dụng iOS sắp ra mắt.",
      c2Tag: "CHO NGƯỜI NÓI TIẾNG HÀN",
      c2Desc: "Dành cho người nói tiếng Hàn: hội thoại thực tế 1 phút mỗi ngày — 13.000 câu tình huống & hội thoại trong 10 ngôn ngữ học (EN, 中文, 日本語, ES, VI, TH, FR, DE, ID, PT), 1.000 câu thả thính, 3.000 mẫu câu cốt lõi với 6.000 ví dụ, 2.000 từ vựng thiết yếu, 100 gói văn hóa & hài hước, 200 cặp sửa lỗi Konglish & dịch sát nghĩa, bộ sinh tồn du lịch nước ngoài 10 quốc gia, 140 gói công sở & kinh doanh, 100 bộ thanh trượt giọng điệu, 30 bài hát nhịp điệu và 13 gia sư AI.",
      c2F1: "13.000 câu tình huống & hội thoại trong 10 ngôn ngữ (13 tình huống × 100)",
      c2F2: "1.000 câu thả thính & hẹn hò toàn cầu (10 ngôn ngữ × 100)",
      c2F3: "3.000 mẫu câu cốt lõi với 6.000 ví dụ · vòng lặp 3 bước",
      c2F4: "2.000 từ vựng thiết yếu (10 ngôn ngữ × 200) + 50 minh họa",
      c2Note: "Chạy trên mọi trình duyệt điện thoại — Android, iPhone, PC.",
      statusKicker: "TÌNH HÌNH HIỆN TẠI",
      statusTitle: "Trạng thái thật lòng — không nói quá",
      s1Title: "Web demo — đang chạy",
      s1Text: "Cả hai ứng dụng chạy đầy đủ trên trình duyệt: không cài đặt, không đăng ký, không thanh toán.",
      s2Title: "Google Play — đang xét duyệt · Beta kín mở",
      s2Text: "Cả hai ứng dụng đã gửi và đang chờ xét duyệt. Link thử nghiệm Beta kín ở trên; khi được duyệt, link Play Store sẽ thay vào đây.",
      s3Title: "iPhone — dùng web ngay hôm nay",
      s3Text: "Ứng dụng iOS đang trong kế hoạch. Trong lúc đó, web demo chạy mượt trên Safari — hãy thêm vào màn hình chính.",
      footKorean: "MalPop Korean — Web",
      footMalpop: "말팝 (MalPop) — Web",
      footPrivacyMalpop: "Quyền riêng tư 말팝",
      footContact: "Liên hệ · onviatrading365@gmail.com",
      c1F5: "500 tiếng lóng + 600 lời thoại K-cinema gốc + 100 câu fan K-Pop + 1.500 mẹo văn hóa",
      c1Langs: "10 ngôn ngữ học · EN, 日本語, 中文, ES, ID, VI, TH, PT, FR, DE",
      c1Stat1: "10 ngôn ngữ",
      c1Stat2: "1.000 phương ngữ",
      c1Stat3: "800 sinh tồn",
      c1Stat4: "1.000 mẫu câu",
      c1Stat5: "500 tiếng lóng",
      c1Stat6: "600 K-cinema",
      c2F5: "100 gói văn hóa, hài hước & hàm ý (10 ngôn ngữ × 10)",
      c2Langs: "10 ngôn ngữ học · EN, 中文, 日本語, ES, VI, TH, FR, DE, ID, PT",
      c2Stat1: "10 ngôn ngữ",
      c2Stat2: "13.000 câu",
      c2Stat3: "1.000 thả thính",
      c2Stat4: "3.000 mẫu câu",
      c2Stat5: "2.000 từ vựng",
      c2Stat6: "100 hài hước",
      c1F6: "2.000 từ vựng thiết yếu (10 chủ đề × 200) + 50 minh họa + 10 bài hát từ vựng",
      c1F7: "Mini album K-Pop 100 bài hát (Vol. 1 · Vol. 2 · Vol. 3) + 4 bài hát cùng hát · 120 câu quiz",
      c1F8: "Korea Survival Kit (Quà Pro) — 12 ứng dụng cần thiết tại Hàn + số khẩn cấp 1330 · 119 · 112",
      c1Stat7: "100 K-Pop",
      c1Stat8: "2.000 từ vựng",
      c1Stat9: "100 bài K-Pop",
      c1Stat10: "200 so sánh",
      c2F6: "30 bài hát học nhịp điệu bằng 10 ngôn ngữ",
      c2F7: "10 cuộc hội thoại thực tế 1 phút — quán cà phê, sân bay, khách sạn, cuộc họp, mua sắm, nhà hàng, taxi, bệnh viện, hẹn hò, điện thoại",
      c2F8: "13 gia sư AI — 6 cho tiếng Anh, Trung, Nhật + 7 cho tiếng Tây Ban Nha, Việt, Thái, Pháp, Đức, Indonesia, Bồ Đào Nha",
      c2Stat7: "30 bài hát",
      c2Stat8: "10 hội thoại thực",
      c2Stat9: "13 gia sư AI",
      c1F9: "Thanh trượt giọng điệu Nunchi — 100 bộ (반말 ↔ 해요체 ↔ 합쇼체) với nhiệt kế 3 mức",
      c1F10: "20 địa điểm phải ghé ở Hàn Quốc (Seoul · Busan · Jeju · Gyeongju · tour trong ngày) — tiếng Hàn cho taxi, Naver Map & liên kết Klook",
      c1F11: "Ẩm thực Hàn 20 món phải thử — cách gọi món bằng tiếng Hàn, độ cay 🌶️ 0–3, khoảng giá & liên kết Klook",
      c1Stat11: "Giọng điệu 100",
      c1Stat12: "20 địa điểm",
      c1Stat13: "Ẩm thực 20",
      c2F9: "200 cặp sửa lỗi Konglish & dịch sát nghĩa (10 ngôn ngữ × 20) — bạn hay nói vs người bản xứ nói",
      c2F10: "Bộ sinh tồn du lịch nước ngoài 10 quốc gia — 60 ứng dụng thiết yếu, 40 mẹo địa phương, 30 câu sinh tồn khi đến & số khẩn cấp",
      c2F11: "140 gói công sở & kinh doanh (email, họp video, chuyện phiếm, từ chối lịch sự, đàm phán)",
      c2F12: "100 bộ thanh trượt giọng điệu Nunchi (10 ngôn ngữ × 10) — thân mật ↔ lịch sự ↔ trang trọng",
      c2F13: "Quiz 1 phút 70 câu (5 câu mỗi ngày)",
      c2Stat10: "200 bản sửa",
      c2Stat11: "10 bộ du lịch",
      c2Stat12: "140 kinh doanh",
      c2Stat13: "100 giọng điệu",
    },
    ko: {
      docTitle: "MalPop — 10개 언어로 배우는 진짜 한국어와 말팝 10개 언어 회화, 하루 1분",
      docDesc: "MalPop — 두 대표 앱을 한 곳에서. MalPop Korean: 지역 사투리 1,000, 여행 생존 800문장, 핵심 패턴 1,000(예문 2,000), 지역 비교 200세트, 필수 단어 2,000, 신조어 500 + K-시네마 600 + K-POP 덕질·콘서트 100, 문화 팁 1,500, K-POP 미니앨범 100곡(Vol. 1·2·3), 눈치·온도 슬라이더 100세트, 한국 명소 TOP 20, K-Food 20, Korea Survival Kit(음성 620개 · 1,220줄 카탈로그)을 10개 언어로. 말팝: 상황·회화 13,000문장, 플러팅 1,000, 핵심 패턴 3,000(예문 6,000), 필수 단어 2,000, 문화·유머 100, 콩글리시·직역 교정 200쌍, 해외여행 생존 키트 10개국, 직장·비즈니스 팩 140, 눈치·온도 슬라이더 100세트, 리듬 학습곡 30곡, 실전 대화 10종, AI 튜터 13명을 10개 언어로. 무료 웹 데모, 설치 없음.",
      heroEyebrow: "NEW · 두 대표 앱, 하나의 말팝 — 웹 데모 공개, 설치 없이 바로",
      heroH1: "두 앱, 하나의 말팝 —<br><span class=\"hl\">한국어는 10개 언어로,</span><br>10개 언어 회화는 하루 1분",
      heroSub: "MalPop Korean: 10개 언어로 배우는 사투리 1,000 · 여행 회화 800 · 단어 2,000 · K-POP 100곡 · 눈치·온도 100 · 명소 20 · K-Food 20. 말팝: 회화 13,000문장 · 핵심 패턴 3,000 · 단어 2,000 · 교정 200 · 비즈니스 140 · 학습곡 30곡 · AI 튜터 13명. 둘 다 브라우저에서 무료로 바로 체험하세요.",
      cta1Main: "MalPop Korean 체험하기 (웹)",
      cta1Sub: "외국인용 · 한국어 배우기 · 10개 언어",
      cta2Main: "말팝 (한국인용) 체험하기",
      cta2Sub: "한국인용 · 10개 언어 회화 · 13,000문장",
      heroTrust: "무료 웹 미리보기 · 가입 없음 · 아이폰·안드로이드 브라우저에서 동작",
      artCaption: "서울 한옥 카페 · 한 모금에 한마디",
      artChip: "🎧 5개 지역 한국어 들어보기 ↓",
      teaserKicker: "설치 없이 지금 바로 들어 보세요",
      teaserTitle: "서울 vs 부산 vs 전라 vs 충청 vs 제주!",
      teaserSub: "같은 말도 지역마다 다섯 가지 맛. 문장을 고르고 지역을 누른 뒤 재생만 누르면, 인앱 브라우저에서도 바로 한국어 음성이 나옵니다.",
      teaserPick1: "1 · 문장 고르기",
      teaserPick2: "2 · 지역 고르기",
      ttsNote: "진짜 한국어 음성 파일 — 인앱 브라우저에서도 바로 재생돼요.",
      play1x: "1.0x 듣기",
      playSlow: "0.75x 느리게",
      playing: "재생 중…",
      tapAgain: "한 번 더 누르면 소리가 나요",
      ttsUnsupported: "이 브라우저는 음성 재생을 지원하지 않아요 — 발음을 소리 내어 읽어 보세요!",
      sPlay1x: "1.0x",
      sPlaySlow: "0.75x",
      slangKicker: "K드라마·밈 리액션 · 눌러서 듣기",
      slangTitle: "K드라마·신조어 리액션 500종",
      slangSub: "K드라마와 릴스에서 매번 보이는 신조어·리액션 500종. 카드를 눌러 1.0x 또는 0.75x로 들어 보세요.",
      cinemaKicker: "K-시네마 바이브 · 오리지널 대사",
      cinemaTitle: "K-시네마 바이브 — 오리지널 600선",
      cinemaSub: "실제 영화 대사가 아닌, K드라마 감성의 오리지널 600문장. 카드를 눌러 주인공처럼 말해 보세요.",
      randomTitle: "오늘의 한마디, 랜덤으로 뽑아 볼까요?",
      randomSub: "한 번 누르면 전체 1,220줄 — 신조어 500 · K-시네마 600 · K-POP 덕질 100 · 지역 사투리 20(음성 클립 620개, 새 문장은 브라우저 음성) — 중 하나를 골라 바로 들려줘요.",
      randomBtn: "랜덤 한마디 뽑기",
      slFilterAll: "전체 (500)",
      slFilterOmg: "OMG",
      slFilterFood: "먹방·놀거리",
      slFilterMood: "기분",
      slFilterTrend: "트렌드",
      cnFilterAll: "전체 (600)",
      cnFilterRomance: "로맨스",
      cnFilterDrama: "드라마",
      cnFilterComfort: "위로",
      showAllSlang: "500개 모두 보기 ↓",
      showAllCinema: "600개 모두 보기 ↓",
      showLess: "접기 ↑",
      spotKicker: "🎲 랜덤 한마디",
      spotKindSlang: "신조어 리액션",
      spotKindCinema: "K-시네마 바이브",
      spotKindDialect: "지역 사투리",
      spotAgain: "다른 거 뽑기",
      spotPlay1x: "1.0x 듣기",
      spotPlaySlow: "0.75x 느리게",
      appsKicker: "두 가지 앱 · 한 곳에서",
      appsTitle: "두 대표 앱 — 나에게 맞는 말팝 고르기",
      appsSub: "두 앱 모두 지금 Google Play 심사 중 — 전체 웹 데모는 오늘부터 누구나 무료로 써볼 수 있어요.",
      c1Tag: "해외 학습자용",
      c1Live: "운영 중 · 웹 데모",
      c1Desc: "거리에서 실제로 들리는 진짜 한국어 — 서울부터 제주까지 지역 사투리 1,000개, 여행 생존 회화 800문장, 예문 2,000개가 붙은 핵심 패턴 1,000개, 지역 비교 세트 200개, 필수 단어 2,000개, K-POP 미니앨범 100곡, 눈치·온도 슬라이더 100세트, 한국 명소 TOP 20, K-Food 20을 10개 언어로 배워요.",
      c1F1: "지역 사투리 1,000개 (5개 지역 × 200) — 서울 · 부산 · 전라 · 충청 · 제주",
      c1F2: "여행 생존 회화 800문장 (16개 상황 × 50)",
      c1F3: "핵심 한국어 패턴 1,000개 · 예문 2,000개",
      c1F4: "지역 비교 세트 200개 (1,000문장)",
      btnDemo: "웹 데모 열기",
      btnPlay: "Google Play · 클로즈드 베타",
      btnPrivacy: "개인정보처리방침",
      c1Note: "아이폰이어도 웹 데모는 지금 바로 돼요. iOS 앱은 곧 나옵니다.",
      c2Tag: "한국인 사용자용",
      c2Desc: "한국인을 위한 하루 1분 실전 회화 — 10개 언어(EN, 中文, 日本語, ES, VI, TH, FR, DE, ID, PT) 상황·회화 13,000문장, 세계 플러팅 1,000개, 예문 6,000개가 붙은 핵심 패턴 3,000개, 필수 단어 2,000개, 문화·유머 100팩, 콩글리시·직역 교정 200쌍, 해외여행 생존 키트 10개국, 직장·비즈니스 팩 140, 눈치·온도 슬라이더 100세트, 리듬 학습곡 30곡, AI 튜터 13명.",
      c2F1: "10개 언어 상황·회화 13,000문장 (13개 상황 × 100)",
      c2F2: "세계 플러팅·작업 멘트 1,000개 (10개 언어 × 100)",
      c2F3: "핵심 패턴 3,000개 · 예문 6,000개 · 3단계 반복 루프",
      c2F4: "필수 단어 2,000개 (10개 언어 × 200) + 일러스트 50장",
      c2Note: "안드로이드·아이폰·PC 브라우저 어디서든 바로 돼요.",
      statusKicker: "현재 상황",
      statusTitle: "솔직한 현황 — 과장 없음",
      s1Title: "웹 데모 — 지금 사용 가능",
      s1Text: "두 앱 모두 브라우저에서 전부 동작: 설치·가입·결제 없음.",
      s2Title: "Google Play — 심사 중 · 클로즈드 베타 모집 중",
      s2Text: "두 앱 모두 제출 후 심사를 기다리고 있어요. 위의 클로즈드 베타 링크로 참여할 수 있고, 승인되면 여기가 스토어 링크로 바뀝니다.",
      s3Title: "아이폰 — 지금은 웹으로",
      s3Text: "iOS 앱은 준비 중. 그때까지는 Safari에서 웹 데모를 그대로 쓰고 홈 화면에 추가해도 돼요.",
      footKorean: "MalPop Korean — 웹",
      footMalpop: "말팝 (MalPop) — 웹",
      footPrivacyMalpop: "말팝 개인정보",
      footContact: "문의 · onviatrading365@gmail.com",
      c1F5: "신조어 500 + 오리지널 K-시네마 600문장 + K-POP 덕질 100문장 + 문화 팁 1,500",
      c1Langs: "배우는 언어 10개 · EN, 日本語, 中文, ES, ID, VI, TH, PT, FR, DE",
      c1Stat1: "10개 언어",
      c1Stat2: "사투리 1,000",
      c1Stat3: "여행 생존 800",
      c1Stat4: "핵심 패턴 1,000",
      c1Stat5: "신조어 500",
      c1Stat6: "영화 600",
      c2F5: "나라별 유머·속뜻·문화 100팩 (10개국 × 10)",
      c2Langs: "배우는 언어 10개 · EN, 中文, 日本語, ES, VI, TH, FR, DE, ID, PT",
      c2Stat1: "10개 언어",
      c2Stat2: "13,000문장",
      c2Stat3: "플러팅 1,000",
      c2Stat4: "핵심 패턴 3,000",
      c2Stat5: "단어 2,000",
      c2Stat6: "유머 100",
      c1F6: "필수 단어 2,000개 (10주제 × 200) + 일러스트 50장 + 단어 송 10곡",
      c1F7: "K-POP 미니앨범 100곡 (Vol. 1 · Vol. 2 · Vol. 3) + 따라 부르기 4곡 · 1분 퀴즈 120문제",
      c1F8: "Korea Survival Kit (Pro 보너스) — 한국 필수 앱 12개 + 긴급번호 1330 · 119 · 112",
      c1Stat7: "K-POP 100",
      c1Stat8: "단어 2,000",
      c1Stat9: "K-POP 100곡",
      c1Stat10: "지역 비교 200",
      c2F6: "10개국 리듬 학습곡 30곡",
      c2F7: "1분 실전 대화 10종 — 카페, 공항, 호텔, 미팅, 쇼핑, 식당, 택시, 병원, 데이트, 전화",
      c2F8: "AI 튜터 13명 — 영·중·일 6명 + 스·베·태·프·독·인니·포 7명",
      c2Stat7: "학습곡 30곡",
      c2Stat8: "실전 대화 10종",
      c2Stat9: "AI 튜터 13명",
      c1F9: "눈치·온도 슬라이더 100세트 (반말 ↔ 해요체 ↔ 합쇼체) · 3단계 온도 슬라이더",
      c1F10: "한국 명소 TOP 20 (서울 · 부산 · 제주 · 경주 · 근교) — 택시 한국어 · Naver Map · Klook 링크",
      c1F11: "K-Food 20 한국 대표 음식 — 주문 한국어 · 매운맛 🌶️ 0–3 · 가격대 · Klook 링크",
      c1Stat11: "눈치·온도 100",
      c1Stat12: "명소 20",
      c1Stat13: "K-Food 20",
      c2F9: "콩글리시·직역 교정 200쌍 (10개 언어 × 20) — 내가 하던 말 vs 원어민 표현",
      c2F10: "해외여행 생존 키트 10개국 — 공식 앱 60개 · 현지 꿀팁 40 · 도착 1초 생존 문장 30 · 긴급번호",
      c2F11: "직장·비즈니스 팩 140 (이메일 · 화상회의 · 스몰토크 · 정중한 거절 · 협상)",
      c2F12: "눈치·온도 슬라이더 100세트 (10개 언어 × 10) — 캐주얼 ↔ 정중 ↔ 격식",
      c2F13: "오늘의 1분 퀴즈 70문제 (매일 5문제)",
      c2Stat10: "교정 200쌍",
      c2Stat11: "여행 키트 10개국",
      c2Stat12: "비즈니스 140",
      c2Stat13: "눈치·온도 100",
    },
    th: {
      docTitle: "MalPop — ภาษาเกาหลีจริงใน 10 ภาษา และ 말팝: 10 ภาษา วันละ 1 นาที",
      docDesc: "MalPop — สองแอปหลักในที่เดียว MalPop Korean: สำเนียงท้องถิ่น 1,000, ประโยคเอาตัวรอดสำหรับเที่ยว 800, แพตเทิร์นหลัก 1,000, ชุดเปรียบเทียบภูมิภาค 200, คำศัพท์สำคัญ 2,000, สแลง 500 + K-Cinema 600 + K-Pop แฟนคลับ 100, เกร็ดวัฒนธรรม 1,500, มินิอัลบั้ม K-Pop 100 เพลง (Vol. 1 · 2 · 3), สไลเดอร์โทนเสียงนุนชิ 100 ชุด, 20 สถานที่ห้ามพลาดในเกาหลี, อาหารเกาหลี 20 เมนู และ Korea Survival Kit (620 คลิปเสียง · แคตตาล็อก 1,220 ประโยค) ใน 10 ภาษาที่เรียนได้ 말팝: 13,000 ประโยคตามสถานการณ์และการสนทนา, ประโยคจีบ 1,000, แพตเทิร์นหลัก 3,000 (6,000 ตัวอย่าง), คำศัพท์สำคัญ 2,000, วัฒนธรรมและอารมณ์ขัน 100, 200 คู่แก้คำคองลิชและการแปลตรงตัว, ชุดเอาตัวรอดเที่ยวต่างประเทศ 10 ประเทศ, แพ็กงานและธุรกิจ 140, สไลเดอร์โทนเสียง 100 ชุด, เพลงจังหวะ 30 เพลง, บทสนทนาจริง 10 แบบ และ AI ติวเตอร์ 13 คน ใน 10 ภาษาที่เรียนได้ เดโมเว็บฟรี — ไม่ต้องติดตั้ง ไม่ต้องสมัคร",
      heroEyebrow: "ใหม่ · สองแอปหลัก MalPop เดียว — เว็บเดโมสด ไม่ต้องติดตั้ง",
      heroH1: "MalPop เดียว สองแอป —<br><span class=\"hl\">เกาหลีใน 10 ภาษา</span><br>และ 10 ภาษา วันละ 1 นาที",
      heroSub: "MalPop Korean: 1,000 สำเนียง · 800 ประโยคเอาตัวรอด · 2,000 คำศัพท์ · 100 เพลง K-Pop · โทนเสียง 100 · สถานที่ 20 · อาหารเกาหลี 20 ใน 10 ภาษา. 말팝: 13,000 ประโยค · 3,000 แพตเทิร์น · 2,000 คำศัพท์ · 200 การแก้ไข · 140 ธุรกิจ · 30 เพลง · AI ติวเตอร์ 13 คน ลองฟรีได้ในเบราว์เซอร์",
      cta1Main: "ลอง MalPop Korean (เว็บ)",
      cta1Sub: "สำหรับผู้เรียนทั่วโลก · เรียนภาษาเกาหลี · 10 ภาษา",
      cta2Main: "ลอง 말팝 (สำหรับคนเกาหลี)",
      cta2Sub: "สำหรับคนเกาหลี · สนทนา 10 ภาษา · 13,000 ประโยค",
      heroTrust: "ดูเว็บฟรี · ไม่ต้องสมัคร · ใช้ได้บนเบราว์เซอร์ iPhone และ Android",
      artCaption: "คาเฟ่ฮันอกในโซล · ภาษาเกาหลีจริง ๆ ทีละจิบ",
      artChip: "🎧 แตะเพื่อฟังภาษาเกาหลี 5 ภูมิภาค ↓",
      teaserKicker: "ลองเลยตอนนี้ · ไม่ต้องติดตั้ง",
      teaserTitle: "โซล vs ปูซาน vs ชอลลา vs ชุงชอง vs เชจู!",
      teaserSub: "ประโยคเดียวกัน ห้ารสชาติ เลือกประโยค แตะภูมิภาค แล้วกดเล่น — เสียงภาษาเกาหลีจริง ๆ ดังในทุกเบราว์เซอร์ แม้อยู่ในแอป",
      teaserPick1: "1 · เลือกประโยค",
      teaserPick2: "2 · เลือกภูมิภาค",
      ttsNote: "คลิปเสียงภาษาเกาหลีจริง — เล่นได้ในทุกเบราว์เซอร์ แม้ในเบราว์เซอร์ในแอป",
      play1x: "ฟัง 1.0x",
      playSlow: "ช้า 0.75x",
      playing: "กำลังเล่น…",
      tapAgain: "แตะอีกครั้งเพื่อเล่นเสียง",
      ttsUnsupported: "เบราว์เซอร์นี้เล่นเสียงไม่ได้ — ลองอ่านคำอ่านออกเสียงดูสิ!",
      sPlay1x: "1.0x",
      sPlaySlow: "0.75x",
      slangKicker: "สแลงไวรัลจาก K-DRAMA · แตะเพื่อฟัง",
      slangTitle: "รีแอ็กชันและสแลงไวรัลจาก K-Drama (500)",
      slangSub: "500 รีแอ็กชันและประโยคยอดฮิตที่โผล่ในทุก K-Drama และ Reel แตะการ์ดเพื่อฟังภาษาเกาหลีจริง — 1.0x หรือ 0.75x ช้า",
      cinemaKicker: "อารมณ์ K-CINEMA · บทพูดออริจินัล",
      cinemaTitle: "อารมณ์ K-Cinema — 600 บทออริจินัล",
      cinemaSub: "600 บทออริจินัลที่เต็มไปด้วยพลังแบบ K-Drama (ไม่ใช่บทจากภาพยนตร์จริง) แตะแล้วพูดด้วยเสียงพระเอกนางเอกของคุณ",
      randomTitle: "วันนี้ดวงดีไหม? สุ่มประโยคเกาหลีกัน",
      randomSub: "แตะครั้งเดียวสุ่มจากทั้งหมด 1,220 บรรทัด — สแลง 500 · K-Cinema 600 · K-Pop 100 · สำเนียงท้องถิ่น 20 (620 บรรทัดมีคลิปเสียง ส่วนบรรทัดใหม่ใช้เสียงเบราว์เซอร์) — แล้วเล่นให้ฟัง",
      randomBtn: "เซอร์ไพรส์ฉัน!",
      slFilterAll: "ทั้งหมด (500)",
      slFilterOmg: "OMG",
      slFilterFood: "อาหาร · ของอร่อย",
      slFilterMood: "อารมณ์",
      slFilterTrend: "เทรนด์",
      cnFilterAll: "ทั้งหมด (600)",
      cnFilterRomance: "โรแมนซ์",
      cnFilterDrama: "ดราม่า",
      cnFilterComfort: "ปลอบใจ",
      showAllSlang: "ดูทั้งหมด 500 ↓",
      showAllCinema: "ดูทั้งหมด 600 ↓",
      showLess: "ย่อ ↑",
      spotKicker: "🎲 สุ่มวันนี้",
      spotKindSlang: "สแลงไวรัล",
      spotKindCinema: "อารมณ์ K-Cinema",
      spotKindDialect: "คลิปสำเนียงถิ่น",
      spotAgain: "ลองอีกอัน",
      spotPlay1x: "ฟัง 1.0x",
      spotPlaySlow: "ช้า 0.75x",
      appsKicker: "สองแอป · บ้านเดียว",
      appsTitle: "สองแอปหลัก — เลือก MalPop ที่ใช่สำหรับคุณ",
      appsSub: "ทั้งสองแอปอยู่ระหว่างการตรวจสอบใน Google Play — เว็บเดโมเต็มเปิดให้ทุกคนใช้ได้วันนี้",
      c1Tag: "สำหรับผู้เรียนทั่วโลก",
      c1Live: "สด · เปิดเว็บเดโม",
      c1Desc: "ภาษาเกาหลีจริงที่คุณได้ยินตามท้องถนน — สำเนียงท้องถิ่น 1,000 แบบจากโซลถึงเชจู 800 ประโยคเอาตัวรอดสำหรับเที่ยว 1,000 แพตเทิร์นหลักพร้อม 2,000 ตัวอย่าง 200 ชุดเปรียบเทียบภูมิภาค และคำศัพท์สำคัญ 2,000 คำ มินิอัลบั้ม K-Pop 100 เพลง สไลเดอร์โทนเสียงนุนชิ 100 ชุด 20 สถานที่ห้ามพลาดในเกาหลี และอาหารเกาหลี 20 เมนู เรียนได้ใน 10 ภาษา",
      c1F1: "สำเนียงท้องถิ่น 1,000 แบบ (5 ภูมิภาค × 200) — โซล · ปูซาน · ชอลลา · ชุงชอง · เชจู",
      c1F2: "800 ประโยคเอาตัวรอดสำหรับเที่ยว (16 สถานการณ์ × 50)",
      c1F3: "1,000 แพตเทิร์นภาษาเกาหลีหลัก · 2,000 ตัวอย่าง",
      c1F4: "200 ชุดเปรียบเทียบภูมิภาค (1,000 ประโยค)",
      btnDemo: "เปิดเว็บเดโม",
      btnPlay: "Google Play · ปิดเบต้า",
      btnPrivacy: "นโยบายความเป็นส่วนตัว",
      c1Note: "ใช้ iPhone อยู่เหรอ? เว็บเดโมใช้ได้แล้ววันนี้ แอป iOS กำลังจะมาอีกไม่นาน",
      c2Tag: "สำหรับคนเกาหลี",
      c2Desc: "สำหรับคนเกาหลี: บทสนทนาจริงวันละ 1 นาที — 13,000 ประโยคตามสถานการณ์และการสนทนาใน 10 ภาษาที่เรียนได้ (EN, 中文, 日本語, ES, VI, TH, FR, DE, ID, PT), 1,000 ประโยคจีบ, 3,000 แพตเทิร์นหลักพร้อม 6,000 ตัวอย่าง, คำศัพท์สำคัญ 2,000 คำ, วัฒนธรรมและอารมณ์ขัน 100, 200 คู่แก้คำคองลิชและการแปลตรงตัว, ชุดเอาตัวรอดเที่ยวต่างประเทศ 10 ประเทศ, แพ็กงานและธุรกิจ 140, สไลเดอร์โทนเสียง 100 ชุด, เพลงจังหวะ 30 เพลง และ AI ติวเตอร์ 13 คน",
      c2F1: "13,000 ประโยคตามสถานการณ์และการสนทนาใน 10 ภาษา (13 สถานการณ์ × 100)",
      c2F2: "1,000 ประโยคจีบ·เดททั่วโลก (10 ภาษา × 100)",
      c2F3: "3,000 แพตเทิร์นหลัก · 6,000 ตัวอย่าง · ลูปทวน 3 ขั้น",
      c2F4: "คำศัพท์สำคัญ 2,000 คำ (10 ภาษา × 200) + ภาพประกอบ 50 ภาพ",
      c2Note: "ใช้ได้บนเบราว์เซอร์มือถือทุกเครื่อง — Android, iPhone, PC",
      statusKicker: "สถานะตอนนี้",
      statusTitle: "สถานะตรงไปตรงมา — ไม่โม้",
      s1Title: "เว็บเดโม — ใช้ได้แล้วตอนนี้",
      s1Text: "ทั้งสองแอปทำงานเต็มรูปแบบในเบราว์เซอร์: ไม่ต้องติดตั้ง ไม่ต้องสมัคร ไม่ต้องจ่าย",
      s2Title: "Google Play — กำลังตรวจสอบ · เปิดปิดเบต้า",
      s2Text: "ทั้งสองแอปส่งแล้วและรอการตรวจสอบ ลิงก์ทดสอบปิดเบต้าอยู่ด้านบน หลังอนุมัติ ลิงก์ Play Store จะมาแทนที่ตรงนี้",
      s3Title: "iPhone — ใช้เว็บได้เลยวันนี้",
      s3Text: "แอป iOS มีแผนไว้ ระหว่างนี้เว็บเดโมใช้ได้ดีใน Safari — เพิ่มไปที่หน้าจอโฮมได้เลย",
      footKorean: "MalPop Korean — เว็บ",
      footMalpop: "말팝 (MalPop) — เว็บ",
      footPrivacyMalpop: "ความเป็นส่วนตัว 말팝",
      footContact: "ติดต่อ · onviatrading365@gmail.com",
      c1F5: "สแลง 500 + บทพูด K-Cinema ต้นฉบับ 600 + K-Pop แฟนคลับ 100 + เกร็ดวัฒนธรรม 1,500",
      c1Langs: "10 ภาษาที่เรียนได้ · EN, 日本語, 中文, ES, ID, VI, TH, PT, FR, DE",
      c1Stat1: "10 ภาษา",
      c1Stat2: "สำเนียง 1,000",
      c1Stat3: "เอาตัวรอด 800",
      c1Stat4: "แพตเทิร์น 1,000",
      c1Stat5: "สแลง 500",
      c1Stat6: "K-Cinema 600",
      c2F5: "แพ็กวัฒนธรรม อารมณ์ขัน และความหมายแฝง 100 (10 ภาษา × 10)",
      c2Langs: "10 ภาษาที่เรียนได้ · EN, 中文, 日本語, ES, VI, TH, FR, DE, ID, PT",
      c2Stat1: "10 ภาษา",
      c2Stat2: "13,000 ประโยค",
      c2Stat3: "จีบ 1,000",
      c2Stat4: "แพตเทิร์น 3,000",
      c2Stat5: "คำศัพท์ 2,000",
      c2Stat6: "อารมณ์ขัน 100",
      c1F6: "คำศัพท์สำคัญ 2,000 คำ (10 หัวข้อ × 200) + ภาพประกอบ 50 ภาพ + เพลงคำศัพท์ 10 เพลง",
      c1F7: "มินิอัลบั้ม K-Pop 100 เพลง (Vol. 1 · Vol. 2 · Vol. 3) + เพลงร้องตาม 4 เพลง · ควิซ 120 ข้อ",
      c1F8: "Korea Survival Kit (โบนัส Pro) — 12 แอปจำเป็นในเกาหลี + เบอร์ฉุกเฉิน 1330 · 119 · 112",
      c1Stat7: "K-Pop 100",
      c1Stat8: "คำศัพท์ 2,000",
      c1Stat9: "K-Pop 100 เพลง",
      c1Stat10: "เปรียบเทียบ 200",
      c2F6: "30 เพลงจังหวะเพื่อการเรียนรู้ใน 10 ภาษา",
      c2F7: "10 บทสนทนาจริงโต้ตอบ 1 นาที — คาเฟ่ สนามบิน โรงแรม ประชุม ช้อปปิ้ง ร้านอาหาร แท็กซี่ โรงพยาบาล เดท โทรศัพท์",
      c2F8: "AI ติวเตอร์ 13 คน — อังกฤษ/จีน/ญี่ปุ่น 6 + สเปน/เวียดนาม/ไทย/ฝรั่งเศส/เยอรมัน/อินโดนีเซีย/โปรตุเกส 7",
      c2Stat7: "30 เพลง",
      c2Stat8: "บทสนทนาจริง 10",
      c2Stat9: "AI ติวเตอร์ 13",
      c1F9: "สไลเดอร์โทนเสียงนุนชิ 100 ชุด (반말 ↔ 해요체 ↔ 합쇼체) — สไลเดอร์อุณหภูมิ 3 ระดับ",
      c1F10: "20 สถานที่ห้ามพลาดในเกาหลี (โซล · ปูซาน · เชจู · คยองจู · ทริปวันเดียว) — ภาษาเกาหลีสำหรับแท็กซี่ · Naver Map · ลิงก์ Klook",
      c1F11: "อาหารเกาหลี 20 เมนูที่ต้องลอง — วิธีสั่งเป็นภาษาเกาหลี · ระดับความเผ็ด 🌶️ 0–3 · ช่วงราคา · ลิงก์ Klook",
      c1Stat11: "โทนเสียง 100",
      c1Stat12: "สถานที่ 20",
      c1Stat13: "อาหารเกาหลี 20",
      c2F9: "200 คู่แก้คำคองลิชและการแปลตรงตัว (10 ภาษา × 20) — ที่คุณพูด vs ที่เจ้าของภาษาพูด",
      c2F10: "ชุดเอาตัวรอดเที่ยวต่างประเทศ 10 ประเทศ — แอปจำเป็น 60 · เคล็ดลับท้องถิ่น 40 · ประโยคเอาตัวรอดถึงที่หมาย 30 · เบอร์ฉุกเฉิน",
      c2F11: "แพ็กงานและธุรกิจ 140 (อีเมล · วิดีโอคอล · สมอลทอล์ก · ปฏิเสธอย่างสุภาพ · เจรจา)",
      c2F12: "สไลเดอร์โทนเสียงนุนชิ 100 ชุด (10 ภาษา × 10) — เป็นกันเอง ↔ สุภาพ ↔ ทางการ",
      c2F13: "ควิซ 1 นาที 70 ข้อ (วันละ 5 ข้อ)",
      c2Stat10: "แก้ไข 200",
      c2Stat11: "ชุดเที่ยว 10 ประเทศ",
      c2Stat12: "ธุรกิจ 140",
      c2Stat13: "โทนเสียง 100",
    },
    pt: {
      docTitle: "MalPop — coreano de verdade em 10 idiomas e 말팝: 10 idiomas em 1 minuto por dia",
      docDesc: "MalPop — dois apps principais num só lugar. MalPop Korean: 1.000 dialetos regionais, 800 frases de sobrevivência para viagem, 1.000 padrões essenciais, 200 comparações regionais, 2.000 palavras essenciais, 500 gírias + 600 falas de K-cinema + 100 frases de fã K-Pop, 1.500 dicas culturais, um miniálbum K-Pop de 100 músicas (Vol. 1 · 2 · 3), 100 conjuntos do deslizador de tom Nunchi, os 20 melhores lugares da Coreia, Comida K 20 e o Korea Survival Kit (620 clipes · catálogo de 1.220 falas) em 10 idiomas de estudo. 말팝: 13.000 frases de situação e conversação, 1.000 de paquera, 3.000 padrões essenciais (6.000 exemplos), 2.000 palavras essenciais, 100 de cultura e humor, 200 correções de konglish e tradução literal, kit de sobrevivência de viagem ao exterior para 10 países, 140 pacotes de trabalho e negócios, 100 conjuntos do deslizador de tom, 30 músicas rítmicas, 10 conversas reais interativas de 1 minuto e 13 tutores de IA em 10 idiomas. Demo web grátis — sem instalar, sem cadastro.",
      heroEyebrow: "NOVO · Dois apps principais, um só MalPop — web demos ao vivo, sem instalar",
      heroH1: "Um MalPop, dois apps —<br><span class=\"hl\">coreano em 10 idiomas,</span><br>10 idiomas em 1 minuto por dia",
      heroSub: "MalPop Korean: 1.000 dialetos, 800 frases de sobrevivência, 2.000 palavras, 100 músicas K-Pop, Tom 100, Lugares 20 e Comida K 20 em 10 idiomas. 말팝: 13.000 frases, 3.000 padrões, 2.000 palavras, 200 correções, 140 de negócios, 30 músicas e 13 tutores de IA. Teste os dois grátis no navegador.",
      cta1Main: "Testar MalPop Korean (Web)",
      cta1Sub: "Para learners globais · aprenda coreano · 10 idiomas",
      cta2Main: "Testar 말팝 (para falantes de coreano)",
      cta2Sub: "Para falantes de coreano · conversa em 10 idiomas · 13.000 frases",
      heroTrust: "Prévia web grátis · Sem cadastro · Funciona nos navegadores do iPhone e Android",
      artCaption: "Café hanok em Seul · coreano de verdade, um gole por vez",
      artChip: "🎧 Toque para ouvir 5 regiões da Coreia ↓",
      teaserKicker: "EXPERIMENTE AGORA · SEM INSTALAR",
      teaserTitle: "Seul vs Busan vs Jeolla vs Chungcheong vs Jeju!",
      teaserSub: "A mesma frase, cinco sabores. Escolha uma frase, toque numa região e aperte play — o áudio em coreano de verdade toca em qualquer navegador, até dentro de apps.",
      teaserPick1: "1 · Escolha uma frase",
      teaserPick2: "2 · Escolha uma região",
      ttsNote: "Clipes de áudio em coreano de verdade — tocam em qualquer navegador, até nos navegadores internos de apps.",
      play1x: "Ouvir 1.0x",
      playSlow: "0.75x Lento",
      playing: "Tocando…",
      tapAgain: "Toque de novo para tocar o áudio",
      ttsUnsupported: "Este navegador não reproduz áudio — leia a fonética em voz alta!",
      sPlay1x: "1.0x",
      sPlaySlow: "0.75x",
      slangKicker: "SLANG VIRAL DE K-DRAMA · TOQUE PARA OUVIR",
      slangTitle: "Reações virais de K-drama e gírias (500)",
      slangSub: "As 500 reações e frases do dia a dia que bombam em todo K-drama e Reel. Toque num card e ouça coreano de verdade — a 1.0x ou 0.75x lento.",
      cinemaKicker: "CLIMA DE K-CINEMA · FALAS ORIGINAIS",
      cinemaTitle: "Clima de K-cinema — 600 falas originais",
      cinemaSub: "Seiscentas falas originais com muita energia de K-drama (não são de nenhum filme real). Toque e solte com sua melhor voz de protagonista.",
      randomTitle: "Se sentindo com sorte? Sorteie uma frase em coreano.",
      randomSub: "Um toque escolhe entre as 1.220 falas — 500 de gíria, 600 de K-cinema, 100 de K-Pop e 20 clipes de dialeto (620 com clipe de áudio, as mais novas pela voz do navegador) — e toca em voz alta.",
      randomBtn: "Me surpreenda!",
      slFilterAll: "Tudo (500)",
      slFilterOmg: "OMG",
      slFilterFood: "Comida e diversão",
      slFilterMood: "Humor",
      slFilterTrend: "Trend",
      cnFilterAll: "Tudo (600)",
      cnFilterRomance: "Romance",
      cnFilterDrama: "Drama",
      cnFilterComfort: "Conforto",
      showAllSlang: "Ver todos os 500 ↓",
      showAllCinema: "Ver todas as 600 ↓",
      showLess: "Ver menos ↑",
      spotKicker: "🎲 Sorteio",
      spotKindSlang: "Gíria viral",
      spotKindCinema: "Clima de K-cinema",
      spotKindDialect: "Clipe de dialeto",
      spotAgain: "Tentar outra",
      spotPlay1x: "Ouvir 1.0x",
      spotPlaySlow: "0.75x Lento",
      appsKicker: "DOIS APPS · UM LAR",
      appsTitle: "Dois apps principais — escolha seu MalPop",
      appsSub: "Os dois estão em análise no Google Play agora — as web demos completas estão abertas para todo mundo hoje.",
      c1Tag: "PARA LEARNERS GLOBAIS",
      c1Live: "AO VIVO · Web demo aberta",
      c1Desc: "Coreano de verdade que se ouve na rua — 1.000 dialetos regionais de Seul a Jeju, 800 frases de sobrevivência para viagem, 1.000 padrões essenciais com 2.000 exemplos, 200 conjuntos de comparação regional, 2.000 palavras essenciais, um miniálbum K-Pop de 100 músicas, 100 conjuntos do deslizador de tom Nunchi, os 20 melhores lugares da Coreia e Comida K 20, em 10 idiomas de estudo.",
      c1F1: "1.000 dialetos regionais (5 regiões × 200) — Seul · Busan · Jeolla · Chungcheong · Jeju",
      c1F2: "800 frases de sobrevivência para viagem (16 situações × 50)",
      c1F3: "1.000 padrões essenciais de coreano com 2.000 exemplos",
      c1F4: "200 conjuntos de comparação regional (1.000 frases)",
      btnDemo: "Abrir web demo",
      btnPlay: "Google Play · Beta fechado",
      btnPrivacy: "Política de privacidade",
      c1Note: "No iPhone? A web demo já funciona hoje. O app para iOS chega em breve.",
      c2Tag: "PARA FALANTES DE COREANO",
      c2Desc: "Para falantes de coreano: conversação real de 1 minuto por dia — 13.000 frases de situação e conversação em 10 idiomas de estudo (EN, 中文, 日本語, ES, VI, TH, FR, DE, ID, PT), 1.000 frases de paquera, 3.000 padrões essenciais com 6.000 exemplos, 2.000 palavras essenciais, 100 de cultura e humor, 200 correções de konglish e tradução literal, kit de sobrevivência de viagem ao exterior para 10 países, 140 pacotes de trabalho e negócios, 100 conjuntos do deslizador de tom, 30 músicas rítmicas e 13 tutores de IA.",
      c2F1: "13.000 frases de situação e conversação em 10 idiomas (13 situações × 100)",
      c2F2: "1.000 frases de paquera e encontros (10 idiomas × 100)",
      c2F3: "3.000 padrões essenciais com 6.000 exemplos · loop de repetição em 3 passos",
      c2F4: "2.000 palavras essenciais (10 idiomas × 200) + 50 ilustrações",
      c2Note: "Funciona em qualquer navegador de celular — Android, iPhone, PC.",
      statusKicker: "ONDE AS COISAS ESTÃO",
      statusTitle: "Status honesto — sem enrolação",
      s1Title: "Web demos — ao vivo agora",
      s1Text: "Os dois apps rodam totalmente no seu navegador: sem instalar, sem cadastro, sem pagamento.",
      s2Title: "Google Play — em análise · Beta fechado aberto",
      s2Text: "Os dois apps foram enviados e aguardam análise. Os links do teste Beta fechado estão abertos acima; quando forem aprovados, os links da Play Store vão substituí-los aqui.",
      s3Title: "iPhone — use a web hoje",
      s3Text: "Apps para iOS estão nos planos. Até lá, as web demos funcionam muito bem no Safari — adicione à tela de início.",
      footKorean: "MalPop Korean — Web",
      footMalpop: "말팝 (MalPop) — Web",
      footPrivacyMalpop: "Privacidade do 말팝",
      footContact: "Contato · onviatrading365@gmail.com",
      c1F5: "500 gírias + 600 falas originais de K-cinema + 100 de K-Pop + 1.500 dicas culturais",
      c1Langs: "10 idiomas de estudo · EN, 日本語, 中文, ES, ID, VI, TH, PT, FR, DE",
      c1Stat1: "10 idiomas",
      c1Stat2: "1.000 dialetos",
      c1Stat3: "800 sobrevivência",
      c1Stat4: "1.000 padrões",
      c1Stat5: "500 gírias",
      c1Stat6: "600 K-cinema",
      c2F5: "100 pacotes de cultura, humor e sentido oculto (10 idiomas × 10)",
      c2Langs: "10 idiomas de estudo · EN, 中文, 日本語, ES, VI, TH, FR, DE, ID, PT",
      c2Stat1: "10 idiomas",
      c2Stat2: "13.000 frases",
      c2Stat3: "1.000 paquera",
      c2Stat4: "3.000 padrões",
      c2Stat5: "2.000 palavras",
      c2Stat6: "100 humor",
      c1F6: "2.000 palavras essenciais (10 temas × 200) + 50 ilustrações + 10 músicas de vocabulário",
      c1F7: "Miniálbum K-Pop de 100 músicas (Vol. 1 · Vol. 2 · Vol. 3) + 4 músicas para cantar · 120 perguntas de quiz",
      c1F8: "Korea Survival Kit (Bônus Pro) — 12 apps essenciais na Coreia + números de emergência 1330 · 119 · 112",
      c1Stat7: "100 K-Pop",
      c1Stat8: "2.000 palavras",
      c1Stat9: "100 músicas K-Pop",
      c1Stat10: "200 comparações",
      c2F6: "30 músicas rítmicas de aprendizagem em 10 idiomas",
      c2F7: "10 conversas reais interativas de 1 minuto — café, aeroporto, hotel, reunião, compras, restaurante, táxi, hospital, encontro, telefone",
      c2F8: "13 tutores de IA — 6 de inglês, chinês e japonês + 7 de espanhol, vietnamita, tailandês, francês, alemão, indonésio e português",
      c2Stat7: "30 músicas",
      c2Stat8: "10 conversas reais",
      c2Stat9: "13 tutores IA",
      c1F9: "Deslizador de tom Nunchi — 100 conjuntos (반말 ↔ 해요체 ↔ 합쇼체) com termômetro de 3 níveis",
      c1F10: "Os 20 melhores lugares da Coreia (Seul · Busan · Jeju · Gyeongju · bate-voltas) — coreano para táxi, Naver Map e links Klook",
      c1F11: "Comida K 20 pratos coreanos imperdíveis — como pedir em coreano, nível de pimenta 🌶️ 0–3, faixa de preço e links Klook",
      c1Stat11: "Tom 100",
      c1Stat12: "20 lugares",
      c1Stat13: "Comida K 20",
      c2F9: "200 correções de konglish e tradução literal (10 idiomas × 20) — o que você diz vs. o que os nativos dizem",
      c2F10: "Kit de sobrevivência de viagem ao exterior para 10 países — 60 apps essenciais, 40 dicas locais, 30 frases de chegada e números de emergência",
      c2F11: "140 pacotes de trabalho e negócios (e-mails, reuniões por vídeo, bate-papo, recusas educadas, negociação)",
      c2F12: "100 conjuntos do deslizador de tom Nunchi (10 idiomas × 10) — casual ↔ educado ↔ formal",
      c2F13: "Quiz de 1 minuto com 70 perguntas (5 por dia)",
      c2Stat10: "200 correções",
      c2Stat11: "10 kits de viagem",
      c2Stat12: "140 negócios",
      c2Stat13: "100 tom",
    },
    fr: {
      docTitle: "MalPop — le vrai coréen en 10 langues et 말팝 : 10 langues en 1 minute par jour",
      docDesc: "MalPop — deux applis phares en un seul endroit. MalPop Korean : 1 000 dialectes régionaux, 800 phrases de survie en voyage, 1 000 structures clés, 200 comparaisons régionales, 2 000 mots essentiels, 500 argots + 600 répliques de K-cinéma + 100 phrases de fans K-Pop, 1 500 astuces culturelles, un mini-album K-Pop de 100 chansons (Vol. 1 · 2 · 3), 100 ensembles de curseur de ton Nunchi, les 20 lieux incontournables de Corée, Cuisine K 20 et le Korea Survival Kit (620 clips · catalogue de 1 220 répliques) en 10 langues d'apprentissage. 말팝 : 13 000 phrases de situation et de conversation, 1 000 de drague, 3 000 structures clés (6 000 exemples), 2 000 mots essentiels, 100 de culture et d'humour, 200 corrections de konglish et de traduction littérale, kit de survie en voyage à l'étranger pour 10 pays, 140 packs travail et business, 100 ensembles de curseur de ton, 30 chansons rythmées, 10 discussions réelles interactives d'1 minute et 13 tuteurs IA en 10 langues d'apprentissage. Web démo gratuite — sans installation ni inscription.",
      heroEyebrow: "NOUVEAU · Deux applis phares, un seul MalPop — web démos en direct, rien à installer",
      heroH1: "Un seul MalPop, deux applis —<br><span class=\"hl\">le coréen en 10 langues,</span><br>10 langues en 1 minute par jour",
      heroSub: "MalPop Korean : 1 000 dialectes, 800 phrases de survie, 2 000 mots, 100 chansons K-Pop, Ton 100, Lieux 20 et Cuisine K 20 en 10 langues. 말팝 : 13 000 phrases, 3 000 structures, 2 000 mots, 200 corrections, 140 business, 30 chansons et 13 tuteurs IA. Essayez les deux gratuitement dans votre navigateur.",
      cta1Main: "Essayer MalPop Korean (Web)",
      cta1Sub: "Pour les apprenants du monde · apprendre le coréen · 10 langues",
      cta2Main: "Essayer 말팝 (pour les coréanophones)",
      cta2Sub: "Pour les coréanophones · conversation en 10 langues · 13 000 phrases",
      heroTrust: "Aperçu web gratuit · Sans inscription · Fonctionne sur les navigateurs iPhone et Android",
      artCaption: "Café hanok à Séoul · du coréen authentique, une gorgée à la fois",
      artChip: "🎧 Touchez pour écouter 5 régions de Corée ↓",
      teaserKicker: "ESSAYEZ MAINTENANT · SANS INSTALLATION",
      teaserTitle: "Séoul vs Busan vs Jeolla vs Chungcheong vs Jeju !",
      teaserSub: "La même phrase, cinq saveurs. Choisissez une phrase, touchez une région et appuyez sur play — le vrai audio coréen se lance dans tous les navigateurs, même intégrés.",
      teaserPick1: "1 · Choisissez une phrase",
      teaserPick2: "2 · Choisissez une région",
      ttsNote: "De vrais clips audio coréens — lisibles dans tous les navigateurs, même dans les navigateurs intégrés aux applis.",
      play1x: "Écouter 1.0x",
      playSlow: "0.75x Lent",
      playing: "Lecture…",
      tapAgain: "Touchez à nouveau pour lire l'audio",
      ttsUnsupported: "Ce navigateur ne lit pas l'audio — lisez la phonétique à voix haute !",
      sPlay1x: "1.0x",
      sPlaySlow: "0.75x",
      slangKicker: "SLANG VIRAL DE K-DRAMA · TOUCHEZ POUR ÉCOUTER",
      slangTitle: "Réactions et slang viraux des K-dramas (500)",
      slangSub: "Les 500 réactions et phrases du quotidien qui cartonnent dans chaque K-drama et Reel. Touchez une carte et écoutez du vrai coréen — à 1.0x ou 0.75x lent.",
      cinemaKicker: "AMBIANCE K-CINÉMA · RÉPLIQUES ORIGINALES",
      cinemaTitle: "Ambiance K-cinéma — 600 répliques originales",
      cinemaSub: "Six cents répliques originales au fort parfum de K-drama (aucune ne vient d'un vrai film). Touchez et lancez-les avec votre meilleure voix de personnage principal.",
      randomTitle: "Vous vous sentez chanceux ? Tirez une phrase en coréen.",
      randomSub: "Un tap choisit parmi les 1 220 répliques — 500 de slang, 600 de K-cinéma, 100 de K-Pop et 20 clips de dialecte (620 avec clip audio, les plus récentes via la voix du navigateur) — et les lit à voix haute.",
      randomBtn: "Surprise-moi !",
      slFilterAll: "Tout (500)",
      slFilterOmg: "OMG",
      slFilterFood: "Food & fun",
      slFilterMood: "Humeur",
      slFilterTrend: "Tendance",
      cnFilterAll: "Tout (600)",
      cnFilterRomance: "Romance",
      cnFilterDrama: "Drame",
      cnFilterComfort: "Réconfort",
      showAllSlang: "Voir les 500 ↓",
      showAllCinema: "Voir les 600 ↓",
      showLess: "Voir moins ↑",
      spotKicker: "🎲 Tirage aléatoire",
      spotKindSlang: "Slang viral",
      spotKindCinema: "Ambiance K-cinéma",
      spotKindDialect: "Clip dialecte",
      spotAgain: "Un autre",
      spotPlay1x: "Écouter 1.0x",
      spotPlaySlow: "0.75x Lent",
      appsKicker: "DEUX APPLIS · UN SEUL LIEU",
      appsTitle: "Deux applis phares — choisissez votre MalPop",
      appsSub: "Les deux sont en cours d'examen sur Google Play — les web démos complètes sont ouvertes à tous dès aujourd'hui.",
      c1Tag: "POUR LES APPRENANTS DU MONDE",
      c1Live: "EN LIGNE · Web démo ouverte",
      c1Desc: "Du vrai coréen qu'on entend vraiment dans la rue — 1 000 dialectes régionaux de Séoul à Jeju, 800 phrases de survie en voyage, 1 000 structures clés avec 2 000 exemples, 200 ensembles de comparaison régionale, 2 000 mots essentiels, un mini-album K-Pop de 100 chansons, 100 ensembles de curseur de ton Nunchi, les 20 lieux incontournables de Corée et Cuisine K 20, en 10 langues d'apprentissage.",
      c1F1: "1 000 dialectes régionaux (5 régions × 200) — Séoul · Busan · Jeolla · Chungcheong · Jeju",
      c1F2: "800 phrases de survie en voyage (16 situations × 50)",
      c1F3: "1 000 structures clés de coréen avec 2 000 exemples",
      c1F4: "200 ensembles de comparaison régionale (1 000 phrases)",
      btnDemo: "Ouvrir la web démo",
      btnPlay: "Google Play · Bêta fermée",
      btnPrivacy: "Politique de confidentialité",
      c1Note: "Sur iPhone ? La web démo marche déjà aujourd'hui. L'appli iOS arrive bientôt.",
      c2Tag: "POUR LES CORÉANOPHONES",
      c2Desc: "Pour les coréanophones : une vraie conversation d'1 minute par jour — 13 000 phrases de situation et de conversation en 10 langues d'apprentissage (EN, 中文, 日本語, ES, VI, TH, FR, DE, ID, PT), 1 000 phrases de drague, 3 000 structures clés avec 6 000 exemples, 2 000 mots essentiels, 100 de culture et d'humour, 200 corrections de konglish et de traduction littérale, kit de survie en voyage à l'étranger pour 10 pays, 140 packs travail et business, 100 ensembles de curseur de ton, 30 chansons rythmées et 13 tuteurs IA.",
      c2F1: "13 000 phrases de situation et de conversation en 10 langues (13 situations × 100)",
      c2F2: "1 000 phrases de drague et de rendez-vous (10 langues × 100)",
      c2F3: "3 000 structures clés avec 6 000 exemples · boucle de répétition en 3 étapes",
      c2F4: "2 000 mots essentiels (10 langues × 200) + 50 illustrations",
      c2Note: "Fonctionne sur n'importe quel navigateur mobile — Android, iPhone, PC.",
      statusKicker: "OÙ ON EN EST",
      statusTitle: "Statut honnête — sans blabla",
      s1Title: "Web démos — en ligne maintenant",
      s1Text: "Les deux applis tournent entièrement dans votre navigateur : sans installation, sans inscription, sans paiement.",
      s2Title: "Google Play — en examen · Bêta fermée ouverte",
      s2Text: "Les deux applis sont soumises et attendent l'examen. Les liens de test de la bêta fermée sont ouverts ci-dessus ; une fois approuvées, les liens Play Store les remplaceront ici.",
      s3Title: "iPhone — utilisez le web aujourd'hui",
      s3Text: "Des applis iOS sont prévues. En attendant, les web démos marchent très bien dans Safari — ajoutez-les à votre écran d'accueil.",
      footKorean: "MalPop Korean — Web",
      footMalpop: "말팝 (MalPop) — Web",
      footPrivacyMalpop: "Confidentialité 말팝",
      footContact: "Contact · onviatrading365@gmail.com",
      c1F5: "500 argots + 600 répliques originales de K-cinéma + 100 de fans K-Pop + 1 500 astuces culturelles",
      c1Langs: "10 langues d'apprentissage · EN, 日本語, 中文, ES, ID, VI, TH, PT, FR, DE",
      c1Stat1: "10 langues",
      c1Stat2: "1 000 dialectes",
      c1Stat3: "800 survie",
      c1Stat4: "1 000 structures",
      c1Stat5: "500 argots",
      c1Stat6: "600 K-cinéma",
      c2F5: "100 packs de culture, d'humour et de sous-entendus (10 langues × 10)",
      c2Langs: "10 langues d'apprentissage · EN, 中文, 日本語, ES, VI, TH, FR, DE, ID, PT",
      c2Stat1: "10 langues",
      c2Stat2: "13 000 phrases",
      c2Stat3: "1 000 drague",
      c2Stat4: "3 000 structures",
      c2Stat5: "2 000 mots",
      c2Stat6: "100 humour",
      c1F6: "2 000 mots essentiels (10 thèmes × 200) + 50 illustrations + 10 chansons de vocabulaire",
      c1F7: "Mini-album K-Pop de 100 chansons (Vol. 1 · Vol. 2 · Vol. 3) + 4 chansons à reprendre · 120 questions de quiz",
      c1F8: "Korea Survival Kit (Bonus Pro) — 12 applis indispensables en Corée + numéros d'urgence 1330 · 119 · 112",
      c1Stat7: "100 K-Pop",
      c1Stat8: "2 000 mots",
      c1Stat9: "100 chansons K-Pop",
      c1Stat10: "200 comparaisons",
      c2F6: "30 chansons rythmées pour apprendre en 10 langues",
      c2F7: "10 discussions réelles interactives d'1 minute — café, aéroport, hôtel, réunion, shopping, restaurant, taxi, hôpital, rendez-vous, téléphone",
      c2F8: "13 tuteurs IA — 6 en anglais, chinois et japonais + 7 en espagnol, vietnamien, thaï, français, allemand, indonésien et portugais",
      c2Stat7: "30 chansons",
      c2Stat8: "10 discussions réelles",
      c2Stat9: "13 tuteurs IA",
      c1F9: "Curseur de ton Nunchi — 100 ensembles (반말 ↔ 해요체 ↔ 합쇼체) avec thermomètre à 3 niveaux",
      c1F10: "Les 20 lieux incontournables de Corée (Séoul · Busan · Jeju · Gyeongju · excursions) — coréen pour le taxi, Naver Map et liens Klook",
      c1F11: "Cuisine K 20 plats coréens à goûter — comment commander en coréen, niveau de piment 🌶️ 0–3, gamme de prix et liens Klook",
      c1Stat11: "Ton 100",
      c1Stat12: "20 lieux",
      c1Stat13: "Cuisine K 20",
      c2F9: "200 corrections de konglish et de traduction littérale (10 langues × 20) — ce qu'on dit vs ce que disent les natifs",
      c2F10: "Kit de survie en voyage à l'étranger pour 10 pays — 60 applis indispensables, 40 astuces locales, 30 phrases d'arrivée et numéros d'urgence",
      c2F11: "140 packs travail et business (e-mails, visioconférences, small talk, refus polis, négociation)",
      c2F12: "100 ensembles de curseur de ton Nunchi (10 langues × 10) — familier ↔ poli ↔ formel",
      c2F13: "Quiz d'1 minute — 70 questions (5 par jour)",
      c2Stat10: "200 corrections",
      c2Stat11: "10 kits voyage",
      c2Stat12: "140 business",
      c2Stat13: "100 tons",
    },
    de: {
      docTitle: "MalPop — echtes Koreanisch in 10 Sprachen & 말팝: 10 Sprachen in 1 Minute am Tag",
      docDesc: "MalPop — zwei Flaggschiff-Apps an einem Ort. MalPop Korean: 1.000 regionale Dialekte, 800 Reise-Survival-Sätze, 1.000 Kernmuster, 200 regionale Vergleiche, 2.000 Grundwortschatz-Wörter, 500 Slang + 600 K-Kino-Zeilen + 100 K-Pop-Fan-Zeilen, 1.500 Kultur-Tipps, ein 100-Lieder-K-Pop-Mini-Album (Vol. 1 · 2 · 3), 100 Nunchi-Ton-Slider-Sets, Koreas Top 20 Sehenswürdigkeiten, K-Food 20 und das Korea Survival Kit (620 Clips · 1.220 Zeilen) in 10 Lernsprachen. 말팝: 13.000 Situations- und Gesprächssätze, 1.000 Flirt-Sprüche, 3.000 Kernmuster (6.000 Beispiele), 2.000 Grundwortschatz-Wörter, 100 Kultur- & Humor-Packs, 200 Konglish- & wörtliche Übersetzungs-Korrekturen, Auslandsreise-Survival-Kit für 10 Länder, 140 Arbeits- & Business-Pakete, 100 Nunchi-Ton-Slider-Sets, 30 Rhythmus-Lernlieder, 10 interaktive 1-Minuten-Echtchats und 13 KI-Tutoren in 10 Lernsprachen. Kostenlose Web-Demo — ohne Installation, ohne Registrierung.",
      heroEyebrow: "NEU · Zwei Flaggschiff-Apps, ein MalPop — Live-Web-Demos, keine Installation",
      heroH1: "Ein MalPop, zwei Apps —<br><span class=\"hl\">Koreanisch in 10 Sprachen,</span><br>10 Sprachen in 1 Minute am Tag",
      heroSub: "MalPop Korean: 1.000 Dialekte, 800 Survival-Sätze, 2.000 Wörter, 100 K-Pop-Lieder, Ton 100, Orte 20 und K-Food 20 in 10 Sprachen. 말팝: 13.000 Sätze, 3.000 Muster, 2.000 Wörter, 200 Korrekturen, 140 Business, 30 Lieder und 13 KI-Tutoren. Beide gratis im Browser testen.",
      cta1Main: "MalPop Korean testen (Web)",
      cta1Sub: "Für Lernende weltweit · Koreanisch lernen · 10 Sprachen",
      cta2Main: "말팝 testen (für Koreanischsprechende)",
      cta2Sub: "Für Koreanischsprechende · 10-Sprachen-Talk · 13.000 Sätze",
      heroTrust: "Kostenlose Web-Vorschau · Keine Registrierung · Läuft in iPhone- & Android-Browsern",
      artCaption: "Seouler Hanok-Café · echtes Koreanisch, Schluck für Schluck",
      artChip: "🎧 Tippen, um 5 koreanische Regionen zu hören ↓",
      teaserKicker: "JETZT AUSPROBIEREN · OHNE INSTALLATION",
      teaserTitle: "Seoul vs. Busan vs. Jeolla vs. Chungcheong vs. Jeju!",
      teaserSub: "Derselbe Satz, fünf Geschmäcker. Wähl einen Satz, tippe eine Region an und drück Play — echter koreanischer Ton läuft in jedem Browser, sogar in In-App-Browsern.",
      teaserPick1: "1 · Satz wählen",
      teaserPick2: "2 · Region wählen",
      ttsNote: "Echte koreanische Audioclips — laufen in jedem Browser, sogar in In-App-Browsern.",
      play1x: "1.0x Anhören",
      playSlow: "0.75x Langsam",
      playing: "Läuft…",
      tapAgain: "Nochmal tippen, um Audio abzuspielen",
      ttsUnsupported: "Dieser Browser kann kein Audio abspielen — lies die Lautschrift einfach laut vor!",
      sPlay1x: "1.0x",
      sPlaySlow: "0.75x",
      slangKicker: "VIRALER K-DRAMA-SLANG · TIPPEN ZUM HÖREN",
      slangTitle: "Virale K-Drama- und Slang-Reaktionen (500)",
      slangSub: "Die 500 Reaktionen und Alltagssätze, die in jedem K-Drama und Reel abgehen. Tipp eine Karte an und hör echtes Koreanisch — bei 1.0x oder 0.75x langsam.",
      cinemaKicker: "K-CINEMA-FEELING · ORIGINALE ZEILEN",
      cinemaTitle: "K-Cinema-Feeling — 600 originale Zeilen",
      cinemaSub: "Sechshundert originale Zeilen mit viel K-Drama-Energie (keine aus echten Filmen). Tippen und mit deiner besten Hauptdarsteller-Stimme vortragen.",
      randomTitle: "Lust auf Glück? Zieh eine koreanische Zeile.",
      randomSub: "Ein Tipp wählt aus allen 1.220 Zeilen — 500 Slang, 600 K-Cinema, 100 K-Pop und 20 Dialekt-Clips (620 mit Audioclip, die neuesten über die Browser-Stimme) — und spielt sie laut ab.",
      randomBtn: "Überrasch mich!",
      slFilterAll: "Alle (500)",
      slFilterOmg: "OMG",
      slFilterFood: "Food & Fun",
      slFilterMood: "Stimmung",
      slFilterTrend: "Trend",
      cnFilterAll: "Alle (600)",
      cnFilterRomance: "Romance",
      cnFilterDrama: "Drama",
      cnFilterComfort: "Trost",
      showAllSlang: "Alle 500 zeigen ↓",
      showAllCinema: "Alle 600 zeigen ↓",
      showLess: "Weniger zeigen ↑",
      spotKicker: "🎲 Zufallstreffer",
      spotKindSlang: "Viraler Slang",
      spotKindCinema: "K-Cinema-Feeling",
      spotKindDialect: "Dialekt-Clip",
      spotAgain: "Nochmal",
      spotPlay1x: "1.0x Anhören",
      spotPlaySlow: "0.75x Langsam",
      appsKicker: "ZWEI APPS · EIN ZUHAUSE",
      appsTitle: "Zwei Flaggschiff-Apps — wähl deinen MalPop",
      appsSub: "Beide sind gerade in der Google-Play-Prüfung — die kompletten Web-Demos sind heute für alle offen.",
      c1Tag: "FÜR LERNENDE WELTWEIT",
      c1Live: "LIVE · Web-Demo offen",
      c1Desc: "Echtes Koreanisch, wie man es auf der Straße hört — 1.000 regionale Dialekte von Seoul bis Jeju, 800 Reise-Survival-Sätze, 1.000 Kernmuster mit 2.000 Beispielen, 200 regionale Vergleichssets, 2.000 Grundwortschatz-Wörter, ein 100-Lieder-K-Pop-Mini-Album, 100 Nunchi-Ton-Slider-Sets, Koreas Top 20 Sehenswürdigkeiten und K-Food 20 — in 10 Lernsprachen.",
      c1F1: "1.000 regionale Dialekte (5 Regionen × 200) — Seoul · Busan · Jeolla · Chungcheong · Jeju",
      c1F2: "800 Reise-Survival-Sätze (16 Situationen × 50)",
      c1F3: "1.000 koreanische Kernmuster mit 2.000 Beispielen",
      c1F4: "200 regionale Vergleichssets (1.000 Sätze)",
      btnDemo: "Web-Demo öffnen",
      btnPlay: "Google Play · Closed Beta",
      btnPrivacy: "Datenschutzerklärung",
      c1Note: "Auf dem iPhone? Die Web-Demo funktioniert schon heute. Die iOS-App kommt bald.",
      c2Tag: "FÜR KOREANISCHSPRECHENDE",
      c2Desc: "Für Koreanischsprechende: echtes 1-Minuten-Gespräch am Tag — 13.000 Situations- und Gesprächssätze in 10 Lernsprachen (EN, 中文, 日本語, ES, VI, TH, FR, DE, ID, PT), 1.000 Flirt-Sprüche, 3.000 Kernmuster mit 6.000 Beispielen, 2.000 Grundwortschatz-Wörter, 100 Kultur- & Humor-Packs, 200 Konglish- & wörtliche Übersetzungs-Korrekturen, Auslandsreise-Survival-Kit für 10 Länder, 140 Arbeits- & Business-Pakete, 100 Nunchi-Ton-Slider-Sets, 30 Rhythmus-Lernlieder und 13 KI-Tutoren.",
      c2F1: "13.000 Situations- und Gesprächssätze in 10 Sprachen (13 Situationen × 100)",
      c2F2: "1.000 globale Flirt- und Dating-Sprüche (10 Sprachen × 100)",
      c2F3: "3.000 Kernmuster mit 6.000 Beispielen · 3-Schritte-Wiederholungsschleife",
      c2F4: "2.000 Grundwortschatz-Wörter (10 Sprachen × 200) + 50 Illustrationen",
      c2Note: "Läuft in jedem Handy-Browser — Android, iPhone, PC.",
      statusKicker: "WO WIR STEHEN",
      statusTitle: "Ehrlicher Status — ohne Hype",
      s1Title: "Web-Demos — jetzt live",
      s1Text: "Beide Apps laufen komplett in deinem Browser: ohne Installation, ohne Registrierung, ohne Zahlung.",
      s2Title: "Google Play — in Prüfung · Closed Beta offen",
      s2Text: "Beide Apps sind eingereicht und warten auf die Prüfung. Die Testlinks für die Closed Beta stehen oben; nach der Freigabe ersetzen die Play-Store-Links sie hier.",
      s3Title: "iPhone — heute das Web nutzen",
      s3Text: "iOS-Apps sind geplant. Bis dahin laufen die Web-Demos super in Safari — füg sie einfach zum Home-Bildschirm hinzu.",
      footKorean: "MalPop Korean — Web",
      footMalpop: "말팝 (MalPop) — Web",
      footPrivacyMalpop: "말팝 Datenschutz",
      footContact: "Kontakt · onviatrading365@gmail.com",
      c1F5: "500 Slang + 600 eigene K-Kino-Zeilen + 100 K-Pop-Fan-Zeilen + 1.500 Kultur-Tipps",
      c1Langs: "10 Lernsprachen · EN, 日本語, 中文, ES, ID, VI, TH, PT, FR, DE",
      c1Stat1: "10 Sprachen",
      c1Stat2: "1.000 Dialekte",
      c1Stat3: "800 Survival",
      c1Stat4: "1.000 Muster",
      c1Stat5: "500 Slang",
      c1Stat6: "600 K-Kino",
      c2F5: "100 Kultur-, Humor- & Zwischenton-Packs (10 Sprachen × 10)",
      c2Langs: "10 Lernsprachen · EN, 中文, 日本語, ES, VI, TH, FR, DE, ID, PT",
      c2Stat1: "10 Sprachen",
      c2Stat2: "13.000 Sätze",
      c2Stat3: "1.000 Flirt",
      c2Stat4: "3.000 Muster",
      c2Stat5: "2.000 Wörter",
      c2Stat6: "100 Humor",
      c1F6: "2.000 Grundwortschatz-Wörter (10 Themen × 200) + 50 Illustrationen + 10 Wortschatz-Lieder",
      c1F7: "100-Lieder-K-Pop-Mini-Album (Vol. 1 · Vol. 2 · Vol. 3) + 4 Mitsing-Lieder · 120 Quizfragen",
      c1F8: "Korea Survival Kit (Pro-Bonus) — 12 unverzichtbare Korea-Apps + Notrufnummern 1330 · 119 · 112",
      c1Stat7: "100 K-Pop",
      c1Stat8: "2.000 Wörter",
      c1Stat9: "100 K-Pop-Lieder",
      c1Stat10: "200 Vergleiche",
      c2F6: "30 Rhythmus-Lernlieder in 10 Sprachen",
      c2F7: "10 interaktive 1-Minuten-Echtchats — Café, Flughafen, Hotel, Meeting, Shopping, Restaurant, Taxi, Krankenhaus, Date, Telefon",
      c2F8: "13 KI-Tutoren — 6 für Englisch, Chinesisch & Japanisch + 7 für Spanisch, Vietnamesisch, Thai, Französisch, Deutsch, Indonesisch & Portugiesisch",
      c2Stat7: "30 Lieder",
      c2Stat8: "10 echte Chats",
      c2Stat9: "13 KI-Tutoren",
      c1F9: "Nunchi-Ton-Slider — 100 Sets (반말 ↔ 해요체 ↔ 합쇼체) mit 3-Stufen-Thermometer",
      c1F10: "Koreas Top 20 Sehenswürdigkeiten (Seoul · Busan · Jeju · Gyeongju · Tagesausflüge) — Taxi-Koreanisch, Naver Map & Klook-Links",
      c1F11: "K-Food 20 — 20 koreanische Gerichte, die du probieren musst: Bestell-Koreanisch, Schärfe 🌶️ 0–3, Preis & Klook-Links",
      c1Stat11: "Ton 100",
      c1Stat12: "20 Orte",
      c1Stat13: "K-Food 20",
      c2F9: "200 Konglish- & wörtliche Übersetzungs-Korrekturen (10 Sprachen × 20) — was du sagst vs. was Muttersprachler sagen",
      c2F10: "Auslandsreise-Survival-Kit für 10 Länder — 60 wichtige Apps, 40 lokale Tipps, 30 Ankunfts-Sätze & Notrufnummern",
      c2F11: "140 Arbeits- & Business-Pakete (E-Mails, Videocalls, Small Talk, höfliches Ablehnen, Verhandlung)",
      c2F12: "100 Nunchi-Ton-Slider-Sets (10 Sprachen × 10) — locker ↔ höflich ↔ formell",
      c2F13: "70-Fragen-1-Minuten-Quiz (täglich 5 Fragen)",
      c2Stat10: "200 Korrekturen",
      c2Stat11: "10 Reise-Kits",
      c2Stat12: "140 Business",
      c2Stat13: "100 Ton-Sets",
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
      "songKicker": "🎤 SING-ALONG · FREE",
      "songTitle": "K-Pop Korean Sing-Along",
      "songSub": "Four short original, copyright-free songs — pick a track and sing along!",
      "songPlay": "Play",
      "songPause": "Pause",
      "songLyrics": "Sing-along lyrics",
      "songNote": "Original songs made for MalPop — 100% copyright-free",
      "songTrackLabel": "Track",
      "songT1": "Say Hi & React!",
      "songT1s": "Greetings · reactions",
      "songT2": "Cafe & Shopping!",
      "songT2s": "Ordering · paying",
      "songT3": "Concert & Love!",
      "songT3s": "Cheering · love",
      "songT4": "5-Region Dialect Rap!",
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
      "songKicker": "🎤 一緒に歌おう · 無料",
      "songTitle": "K-POP韓国語 歌って覚えるミニプレイリスト",
      "songSub": "著作権フリーのオリジナル曲が4曲。トラックを選んで一緒に歌おう！",
      "songPlay": "再生",
      "songPause": "一時停止",
      "songLyrics": "歌詞（一緒に歌おう）",
      "songNote": "MalPopのためのオリジナル曲 — 著作権フリー",
      "songTrackLabel": "トラック",
      "songT1": "あいさつ＆リアクション！",
      "songT1s": "あいさつ・リアクション",
      "songT2": "カフェ＆ショッピング！",
      "songT2s": "注文・支払い",
      "songT3": "コンサート＆ラブ！",
      "songT3s": "応援・愛",
      "songT4": "5地域方言ラップ！",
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
      "songKicker": "🎤 跟唱 · 免費",
      "songTitle": "K-POP 韓語跟唱小歌單",
      "songSub": "4 首原創、無版權問題的短歌 — 選一首一起唱！",
      "songPlay": "播放",
      "songPause": "暫停",
      "songLyrics": "跟唱歌詞",
      "songNote": "MalPop 原創歌曲 — 100% 無版權",
      "songTrackLabel": "曲目",
      "songT1": "打招呼＆反應！",
      "songT1s": "問候・反應",
      "songT2": "咖啡廳＆購物！",
      "songT2s": "點餐・付款",
      "songT3": "演唱會＆愛！",
      "songT3s": "應援・愛",
      "songT4": "五地區方言饒舌！",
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
      "songKicker": "🎤 CANTA CON NOSOTROS · GRATIS",
      "songTitle": "K-Pop Coreano: canta y aprende",
      "songSub": "Cuatro canciones originales cortas y libres de derechos — ¡elige una y canta!",
      "songPlay": "Reproducir",
      "songPause": "Pausa",
      "songLyrics": "Letra para cantar",
      "songNote": "Canciones originales creadas para MalPop — 100 % libres de derechos",
      "songTrackLabel": "Pista",
      "songT1": "¡Saluda y reacciona!",
      "songT1s": "Saludos · reacciones",
      "songT2": "¡Café y compras!",
      "songT2s": "Pedir · pagar",
      "songT3": "¡Concierto y amor!",
      "songT3s": "Ánimo · amor",
      "songT4": "¡Rap de dialectos de 5 regiones!",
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
      "songKicker": "🎤 NYANYI BARENG · GRATIS",
      "songTitle": "Nyanyi Bareng K-Pop Korea",
      "songSub": "Empat lagu orisinal pendek bebas hak cipta — pilih trek dan nyanyi bareng!",
      "songPlay": "Putar",
      "songPause": "Jeda",
      "songLyrics": "Lirik untuk bernyanyi",
      "songNote": "Lagu orisinal untuk MalPop — 100% bebas hak cipta",
      "songTrackLabel": "Trek",
      "songT1": "Sapa & Reaksi!",
      "songT1s": "Sapaan · reaksi",
      "songT2": "Kafe & Belanja!",
      "songT2s": "Pesan · bayar",
      "songT3": "Konser & Cinta!",
      "songT3s": "Sorak · cinta",
      "songT4": "Rap Dialek 5 Daerah!",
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
      "songKicker": "🎤 HÁT CÙNG · MIỄN PHÍ",
      "songTitle": "Hát cùng K-Pop tiếng Hàn",
      "songSub": "Bốn bài hát ngắn nguyên bản, không bản quyền — chọn bài và hát cùng nhé!",
      "songPlay": "Phát",
      "songPause": "Tạm dừng",
      "songLyrics": "Lời hát cùng",
      "songNote": "Bài hát nguyên bản làm cho MalPop — 100% không bản quyền",
      "songTrackLabel": "Bài hát",
      "songT1": "Chào & Phản ứng!",
      "songT1s": "Chào hỏi · phản ứng",
      "songT2": "Cà phê & Mua sắm!",
      "songT2s": "Gọi món · thanh toán",
      "songT3": "Concert & Tình yêu!",
      "songT3s": "Cổ vũ · yêu thương",
      "songT4": "Rap phương ngữ 5 vùng!",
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
      "songKicker": "🎤 같이 부르기 · 무료",
      "songTitle": "K-POP 한국어 따라 부르기",
      "songSub": "짧은 오리지널 무저작권 노래 4곡 — 트랙을 골라 같이 불러 보세요!",
      "songPlay": "재생",
      "songPause": "일시정지",
      "songLyrics": "따라 부르기 가사",
      "songNote": "MalPop을 위해 만든 오리지널 곡 — 100% 저작권 프리",
      "songTrackLabel": "트랙",
      "songT1": "인사 & 리액션!",
      "songT1s": "인사 · 리액션",
      "songT2": "카페 & 쇼핑!",
      "songT2s": "주문 · 결제",
      "songT3": "콘서트 & 사랑!",
      "songT3s": "응원 · 사랑",
      "songT4": "5지역 사투리 랩!",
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
      "songKicker": "🎤 ร้องตาม · ฟรี",
      "songTitle": "ร้องเพลงเกาหลีสไตล์ K-Pop",
      "songSub": "เพลงสั้นออริจินัล 4 เพลง ไม่มีลิขสิทธิ์ — เลือกแทร็กแล้วร้องตามได้เลย!",
      "songPlay": "เล่น",
      "songPause": "หยุด",
      "songLyrics": "เนื้อเพลงร้องตาม",
      "songNote": "เพลงออริจินัลสำหรับ MalPop — ไม่มีลิขสิทธิ์ 100%",
      "songTrackLabel": "แทร็ก",
      "songT1": "ทักทาย & รีแอ็ก!",
      "songT1s": "ทักทาย · รีแอ็ก",
      "songT2": "คาเฟ่ & ช้อปปิง!",
      "songT2s": "สั่ง · จ่ายเงิน",
      "songT3": "คอนเสิร์ต & ความรัก!",
      "songT3s": "เชียร์ · ความรัก",
      "songT4": "แร็ปภาษาถิ่น 5 ภาค!",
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
      "songKicker": "🎤 CANTO JUNTOS · GRÁTIS",
      "songTitle": "K-Pop Coreano para Cantar",
      "songSub": "Quatro músicas originais curtas e livres de direitos — escolha uma e cante junto!",
      "songPlay": "Tocar",
      "songPause": "Pausar",
      "songLyrics": "Letra para cantar junto",
      "songNote": "Músicas originais feitas para o MalPop — 100% livres de direitos",
      "songTrackLabel": "Faixa",
      "songT1": "Oi & Reaja!",
      "songT1s": "Saudações · reações",
      "songT2": "Café & Compras!",
      "songT2s": "Pedir · pagar",
      "songT3": "Show & Amor!",
      "songT3s": "Torcida · amor",
      "songT4": "Rap de dialetos das 5 regiões!",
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
      "songKicker": "🎤 CHANTONS ENSEMBLE · GRATUIT",
      "songTitle": "K-Pop coréen à chanter",
      "songSub": "Quatre chansons originales courtes et libres de droits — choisissez une piste et chantez !",
      "songPlay": "Lire",
      "songPause": "Pause",
      "songLyrics": "Paroles à chanter",
      "songNote": "Chansons originales créées pour MalPop — 100 % libres de droits",
      "songTrackLabel": "Piste",
      "songT1": "Salut & Réaction !",
      "songT1s": "Salutations · réactions",
      "songT2": "Café & Shopping !",
      "songT2s": "Commander · payer",
      "songT3": "Concert & Amour !",
      "songT3s": "Encouragement · amour",
      "songT4": "Rap des 5 dialectes régionaux !",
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
      "songKicker": "🎤 MITSINGEN · GRATIS",
      "songTitle": "K-Pop-Koreanisch zum Mitsingen",
      "songSub": "Vier kurze eigene, rechtefreie Lieder – wähle einen Track und sing mit!",
      "songPlay": "Abspielen",
      "songPause": "Pause",
      "songLyrics": "Mitsing-Text",
      "songNote": "Eigene Lieder für MalPop – 100 % rechtefrei",
      "songTrackLabel": "Track",
      "songT1": "Hallo & Reaktion!",
      "songT1s": "Begrüßung · Reaktion",
      "songT2": "Café & Shopping!",
      "songT2s": "Bestellen · zahlen",
      "songT3": "Konzert & Liebe!",
      "songT3s": "Anfeuern · Liebe",
      "songT4": "Dialekt-Rap aus 5 Regionen!",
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

  /* ───────── 📘 2027 Real Korean Workbook — optional $9.99 Gumroad bundle (MalPop Korean card only) · 11 languages ─────────
     The product name stays English (it is the title printed on the PDF cover); the detail line and the CTA are localized. */
  var WB_I18N = {
    en: { wbTitle: '2027 Real Korean Workbook', wbSub: '(98p PDF + 50 Flashcards) — $9.99', wbCta: 'Get the Workbook →' },
    ja: { wbTitle: '2027 Real Korean Workbook', wbSub: '（98ページ PDF + フラッシュカード50枚）— $9.99', wbCta: 'ワークブックを入手 →' },
    zh: { wbTitle: '2027 Real Korean Workbook', wbSub: '（98 頁 PDF + 50 張字卡）— $9.99', wbCta: '取得工作簿 →' },
    es: { wbTitle: '2027 Real Korean Workbook', wbSub: '(PDF de 98 págs. + 50 tarjetas de memoria) — $9.99', wbCta: 'Consigue el Workbook →' },
    id: { wbTitle: '2027 Real Korean Workbook', wbSub: '(PDF 98 hlm + 50 kartu flash) — $9.99', wbCta: 'Dapatkan Workbook →' },
    vi: { wbTitle: '2027 Real Korean Workbook', wbSub: '(PDF 98 trang + 50 thẻ ghi nhớ) — $9.99', wbCta: 'Nhận Workbook →' },
    ko: { wbTitle: '2027 Real Korean Workbook', wbSub: '(98쪽 PDF + 50장 플래시카드) — $9.99', wbCta: '워크북 받기 →' },
    th: { wbTitle: '2027 Real Korean Workbook', wbSub: '(PDF 98 หน้า + แฟลชการ์ด 50 ใบ) — $9.99', wbCta: 'รับสมุดแบบฝึกหัด →' },
    pt: { wbTitle: '2027 Real Korean Workbook', wbSub: '(PDF de 98 pág. + 50 cartões de memória) — $9.99', wbCta: 'Obter o Workbook →' },
    fr: { wbTitle: '2027 Real Korean Workbook', wbSub: '(PDF de 98 p. + 50 cartes mémo) — $9.99', wbCta: 'Obtenir le Workbook →' },
    de: { wbTitle: '2027 Real Korean Workbook', wbSub: '(98-Seiten-PDF + 50 Lernkarten) — $9.99', wbCta: 'Workbook holen →' }
  };
  Object.keys(WB_I18N).forEach(function (code) {
    if (!I18N[code]) return;
    Object.keys(WB_I18N[code]).forEach(function (key) { I18N[code][key] = WB_I18N[code][key]; });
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

  /* ───────── 🎤 K-Pop sing-along mini-player — 4 original, copyright-free tracks ─────────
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
        try { card.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) { /* ignore */ }
      }
    }
    openSpot();
    var btn = $('#spotlight .sl-play[data-rate="1.0"]');
    playItemAudio(spotItem.clip, spotItem.ko, 1.0, btn);
  }

  /* ───────── Language switching ───────── */
  function applyLang(next) {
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
    $$('.lang-btn').forEach(function (b) {
      var active = b.getAttribute('data-lang') === lang;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    // Mobile: the language strip is a single scrollable row — keep the active language visible.
    var langStrip = $('.lang-switch');
    var activeLangBtn = langStrip ? langStrip.querySelector('.lang-btn.is-active') : null;
    if (langStrip && activeLangBtn && langStrip.scrollWidth > langStrip.clientWidth + 2) {
      var sr = langStrip.getBoundingClientRect(), ar = activeLangBtn.getBoundingClientRect();
      var delta = (ar.left - sr.left) - (langStrip.clientWidth - ar.width) / 2;
      if (Math.abs(delta) > 1) langStrip.scrollLeft = Math.max(0, langStrip.scrollLeft + delta);
    }

    renderTeaser();
    renderCatalogTexts();
    applyFilters();
    syncSpot();
    songPaintTrack();
    songPaintButton();
    if (speaking && activeBtn) setSpeaking(true, activeBtn);
    try { window.localStorage.setItem(LANG_KEY, lang); } catch (e) { /* private mode */ }
  }

  /* ───────── Init ───────── */
  function init() {
    var stored = null;
    try { stored = window.localStorage.getItem(LANG_KEY); } catch (e) { /* ignore */ }
    renderCatalog();
    applyLang(LANGS.indexOf(stored) !== -1 ? stored : 'en');

    $$('.lang-btn').forEach(function (b) {
      b.addEventListener('click', function () { applyLang(b.getAttribute('data-lang')); });
    });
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
