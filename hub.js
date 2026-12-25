/* MalPop unified hub — 11-language switcher (EN/JA/ZH/ES/ID/VI/KO/TH/PT/FR/DE) + 180-line catalog (100 slang · 60 K-cinema · 4×5 dialect clips) */
(function () {
  'use strict';

  var LANG_KEY = 'malpop_hub_lang_v1';
  var LANGS = ['en', 'ja', 'zh', 'es', 'id', 'vi', 'ko', 'th', 'pt', 'fr', 'de'];

  /* ───────── Static UI strings ───────── */
  var I18N = {
    en: {
      docTitle: "MalPop — Speak Real Korean & EN/ZH/JA in 1 Minute a Day",
      docDesc: "MalPop — try real Korean (100 regional dialects, 50 survival phrases) and 말팝 (3,000 situation lines, 300 patterns, 6 AI tutors) live in your browser. Free web demo — no install, no sign-up.",
      heroEyebrow: "NEW · Live web demo — no install needed",
      heroH1: "Speak Real Korean —<br><span class=\"hl\">&amp; EN/ZH/JA —</span><br>in 1 Minute a Day",
      heroSub: "Real regional Korean (Seoul · Busan · Jeolla · Chungcheong · Jeju), 50 survival phrases, and 3,000 situation lines for Korean speakers learning EN / 中文 / 日本語. Try both apps right here in your browser — no install, no sign-up.",
      cta1Main: "Try MalPop Korean (Web)",
      cta1Sub: "For global learners · EN · 日本語 · 中文",
      cta2Main: "Try 말팝 (for Korean speakers)",
      cta2Sub: "한국인용 · EN · 中文 · 日本語",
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
      slangTitle: "Viral K-Drama & Slang Reactions (100)",
      slangSub: "The 100 reactions and everyday lines that blow up every K-drama and Reel. Tap a card and hear real Korean — 1.0x or 0.75x slow.",
      cinemaKicker: "K-CINEMA VIBES · ORIGINAL LINES",
      cinemaTitle: "K-Cinema Vibes — 60 Original Lines",
      cinemaSub: "Sixty original lines with big K-drama energy (not from any real movie). Tap and deliver them with your best main-character voice.",
      randomTitle: "Feeling lucky? Roll a Korean line.",
      randomSub: "One tap picks from all 180 lines — 100 slang, 60 K-cinema & 20 dialect clips — and plays it out loud.",
      randomBtn: "Surprise me!",
      slFilterAll: "All (100)",
      slFilterOmg: "OMG",
      slFilterFood: "Food & Fun",
      slFilterMood: "Mood",
      slFilterTrend: "Trend",
      cnFilterAll: "All (60)",
      cnFilterRomance: "Romance",
      cnFilterDrama: "Drama",
      cnFilterComfort: "Comfort",
      showAllSlang: "Show all 100 ↓",
      showAllCinema: "Show all 60 ↓",
      showLess: "Show less ↑",
      spotKicker: "🎲 Random pick",
      spotKindSlang: "Viral Slang",
      spotKindCinema: "K-Cinema Vibe",
      spotKindDialect: "Dialect Clip",
      spotAgain: "Try another",
      spotPlay1x: "1.0x Listen",
      spotPlaySlow: "0.75x Slow",
      appsKicker: "TWO APPS · ONE HOME",
      appsTitle: "Pick the MalPop that fits you",
      appsSub: "Both are in Google Play review right now — the full web demos are open to everyone today.",
      c1Tag: "FOR GLOBAL LEARNERS",
      c1Live: "LIVE · Web demo open",
      c1Desc: "Real Korean you actually hear on the street — 100 regional dialects from Seoul to Jeju, 50 survival phrases (café, travel, K-drama, flirting & dating), and a 5-region compare mode.",
      c1F1: "100 regional dialects",
      c1F2: "50 survival phrases — café, travel, K-drama, flirting & dating",
      c1F3: "Compare 5 regions side by side",
      c1F4: "Easy Phonetic + 1.0x / 0.75x listen",
      btnDemo: "Live Web Demo",
      btnPlay: "Google Play · Closed Beta",
      btnPrivacy: "Privacy Policy",
      c1Note: "On iPhone? The web demo works today. The iOS app is coming soon.",
      c2Tag: "FOR KOREAN SPEAKERS",
      c2Desc: "Speak English in just 1 minute a day with AI tutor Emily — 3,000 situation lines and 300 core patterns in English, Chinese and Japanese, plus a 3-step repeat loop that makes it stick.",
      c2F1: "3,000 situation lines",
      c2F2: "300 core patterns",
      c2F3: "6 AI tutors",
      c2F4: "3-step repeat loop: 1.0x → 0.75x → say it",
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
      footContact: "Contact · onviatrading365@gmail.com"
    },
    ja: {
      docTitle: "MalPop — 1日1分で本物の韓国語・英語・中国語・日本語",
      docDesc: "MalPop — リアルな韓国語（地域方言100・旅の50フレーズ）と、말팝（場面別3,000フレーズ・300パターン・AIチューター6人）をブラウザで今すぐ体験。無料Webデモ、インストール不要。",
      heroEyebrow: "NEW · Webデモ公開中 — インストール不要",
      heroH1: "1日1分で、<span class=\"hl\">本物の韓国語</span><br>そして英・中・日も",
      heroSub: "ソウル・釜山・全羅道・忠清道・済州島のリアルな韓国語100表現、旅で使える50フレーズ、そして韓国語話者向けの英・中・日フレーズ3,000。どちらもブラウザですぐ体験できます（インストール・登録不要）。",
      cta1Main: "MalPop Korean を体験 (Web)",
      cta1Sub: "海外の方向け · EN · 日本語 · 中文",
      cta2Main: "말팝（韓国語話者向け）を体験",
      cta2Sub: "韓国語話者向け · EN · 中文 · 日本語",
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
      slangTitle: "Kドラマでバズるスラング・リアクション100選",
      slangSub: "Kドラマやリールで毎回見かけるリアクション・流行語100選。カードを押して、本物の韓国語を1.0x／0.75xスローで聴いてみよう。",
      cinemaKicker: "Kシネマの空気 · オリジナルセリフ",
      cinemaTitle: "Kシネマ・バイブス — オリジナル60セリフ",
      cinemaSub: "Kドラマの空気をまとったオリジナル60セリフ（実際の映画の引用ではありません）。カードを押して、主役っぽく言ってみよう。",
      randomTitle: "今日の運だめし？韓国語ワンフレーズを引いてみよう。",
      randomSub: "1タップで全180フレーズ（スラング100・Kシネマ60・方言20）から一枚選んで、そのまま読み上げます。",
      randomBtn: "おまかせ！",
      slFilterAll: "すべて (100)",
      slFilterOmg: "OMG",
      slFilterFood: "グルメ・遊び",
      slFilterMood: "気分",
      slFilterTrend: "トレンド",
      cnFilterAll: "すべて (60)",
      cnFilterRomance: "ロマンス",
      cnFilterDrama: "ドラマ",
      cnFilterComfort: "癒し",
      showAllSlang: "100枚すべて見る ↓",
      showAllCinema: "60枚すべて見る ↓",
      showLess: "折りたたむ ↑",
      spotKicker: "🎲 おまかせ一枚",
      spotKindSlang: "バズるスラング",
      spotKindCinema: "Kシネマの空気",
      spotKindDialect: "方言クリップ",
      spotAgain: "もう一枚引く",
      spotPlay1x: "1.0x 再生",
      spotPlaySlow: "0.75x スロー",
      appsKicker: "2つのアプリ · ひとつの入り口",
      appsTitle: "あなたに合う MalPop を",
      appsSub: "どちらも現在 Google Play の審査中 — フルの Web デモは今日から誰でも体験できます。",
      c1Tag: "海外の方向け",
      c1Live: "公開中 · Webデモ",
      c1Desc: "ソウルから済州まで、街で本当に聞こえてくるリアルな韓国語 — 地域方言100、旅で使える50フレーズ（カフェ・旅行・Kドラマ・恋愛）、5地域比較モード。",
      c1F1: "地域方言100表現",
      c1F2: "旅の50フレーズ（カフェ・旅行・Kドラマ・恋愛）",
      c1F3: "5地域を並べて比較",
      c1F4: "イージーフォネティック + 1.0x / 0.75x 再生",
      btnDemo: "Webデモを開く",
      btnPlay: "Google Play · クローズドベータ",
      btnPrivacy: "プライバシーポリシー",
      c1Note: "iPhone でも Web デモは今すぐ使えます。iOS アプリは近日公開予定。",
      c2Tag: "韓国語話者向け",
      c2Desc: "AIチューターのエミリーと1日1分の英会話 — 英・中・日の場面別フレーズ3,000、コアパターン300、3ステップ反復ループでしっかり身につく。",
      c2F1: "場面別フレーズ3,000",
      c2F2: "コアパターン300",
      c2F3: "AIチューター6人",
      c2F4: "3ステップ反復：1.0x → 0.75x → 言う",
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
      footContact: "お問い合わせ · onviatrading365@gmail.com"
    },
    zh: {
      docTitle: "MalPop — 每天 1 分鐘說出真正的韓語、英語、中文、日語",
      docDesc: "MalPop — 在瀏覽器直接體驗真實韓語（100 句地域方言、50 句生存韓語）與 말팝（3,000 句情境表達、300 句型、6 位 AI 家教）。免費網頁版，免安裝。",
      heroEyebrow: "NEW · 網頁版上線 — 免安裝",
      heroH1: "每天 1 分鐘，說出<span class=\"hl\">真正的韓語</span> —<br>還有英／中／日語",
      heroSub: "首爾、釜山、全羅道、忠清道、濟州島的真實韓語 100 句、50 句旅遊生存韓語，以及給韓語母語者的英／中／日 3,000 句。兩個 App 都能直接在瀏覽器體驗，免安裝、免註冊。",
      cta1Main: "體驗 MalPop Korean（網頁版）",
      cta1Sub: "給全球學習者 · EN · 日本語 · 中文",
      cta2Main: "體驗 말팝（韓語使用者）",
      cta2Sub: "韓語使用者 · EN · 中文 · 日本語",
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
      slangTitle: "韓劇爆紅反應詞 & 流行語 100 句",
      slangSub: "每部韓劇和 Reels 都會出現的 100 句反應與流行語。點卡片，用 1.0x 或 0.75x 慢速聽真實韓語。",
      cinemaKicker: "韓電影氛圍 · 原創台詞",
      cinemaTitle: "K-Cinema Vibes — 60 句原創台詞",
      cinemaSub: "六十句充滿韓劇感的原創台詞（不是真實電影台詞）。點一下，用主角的語氣說出來。",
      randomTitle: "今天手氣如何？抽一句韓語試試看。",
      randomSub: "點一下，從全部 180 句中（流行語 100・K電影台詞 60・方言 20）隨機抽一句，立刻唸給你聽。",
      randomBtn: "隨機抽一句！",
      slFilterAll: "全部 (100)",
      slFilterOmg: "OMG",
      slFilterFood: "美食・玩樂",
      slFilterMood: "心情",
      slFilterTrend: "潮流",
      cnFilterAll: "全部 (60)",
      cnFilterRomance: "浪漫",
      cnFilterDrama: "戲劇",
      cnFilterComfort: "療癒",
      showAllSlang: "展開全部 100 句 ↓",
      showAllCinema: "展開全部 60 句 ↓",
      showLess: "收合 ↑",
      spotKicker: "🎲 隨機抽一句",
      spotKindSlang: "爆紅流行語",
      spotKindCinema: "韓電影氛圍",
      spotKindDialect: "方言片段",
      spotAgain: "再抽一句",
      spotPlay1x: "1.0x 播放",
      spotPlaySlow: "0.75x 慢速",
      appsKicker: "兩個 App · 同一個入口",
      appsTitle: "選擇適合你的 MalPop",
      appsSub: "兩款都正在 Google Play 審核中 — 完整網頁版今天就能免費體驗。",
      c1Tag: "給全球學習者",
      c1Live: "開放中 · 網頁版",
      c1Desc: "街頭真的聽得到的韓語 — 100 句各地域方言（首爾到濟州）、50 句生存韓語（咖啡廳・旅行・韓劇・曖昧約會）、還有 5 地區比較模式。",
      c1F1: "100 句地域方言",
      c1F2: "50 句生存韓語 — 咖啡廳、旅行、韓劇、曖昧約會",
      c1F3: "5 地區並排比較",
      c1F4: "Easy Phonetic 發音 + 1.0x / 0.75x 播放",
      btnDemo: "開啟網頁版",
      btnPlay: "Google Play · 封閉測試",
      btnPrivacy: "隱私權政策",
      c1Note: "用 iPhone？網頁版今天就能用，iOS App 即將推出。",
      c2Tag: "給韓語使用者",
      c2Desc: "跟著 AI 家教 Emily 每天 1 分鐘說英文 — 英／中／日 3,000 句情境表達、300 個核心句型、3 步驟重複練習，越說越順。",
      c2F1: "3,000 句情境表達",
      c2F2: "300 個核心句型",
      c2F3: "6 位 AI 家教",
      c2F4: "3 步驟重複：1.0x → 0.75x → 跟著說",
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
      footContact: "聯絡我們 · onviatrading365@gmail.com"
    },
    es: {
      docTitle: "MalPop — Habla coreano real y EN/ZH/JA en 1 minuto al día",
      docDesc: "MalPop — prueba coreano real (100 dialectos regionales, 50 frases de supervivencia) y 말팝 (3,000 frases por situación, 300 patrones, 6 tutores de IA) en vivo en tu navegador. Web demo gratis — sin instalar ni registrarte.",
      heroEyebrow: "NUEVO · Web demo en vivo — sin instalar nada",
      heroH1: "Habla coreano real —<br><span class=\"hl\">&amp; EN/ZH/JA —</span><br>en 1 minuto al día",
      heroSub: "Coreano regional real (Seúl · Busan · Jeolla · Chungcheong · Jeju), 50 frases de supervivencia y 3,000 frases por situación para hablantes de español que aprenden EN / 中文 / 日本語. Prueba las dos apps aquí mismo, en tu navegador: sin instalar ni registrarte.",
      cta1Main: "Probar MalPop Korean (Web)",
      cta1Sub: "Para estudiantes globales · EN · 日本語 · 中文",
      cta2Main: "Probar 말팝 (para coreanos)",
      cta2Sub: "Para coreanos · EN · 中文 · 日本語",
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
      slangTitle: "Reacciones virales de K-drama y slang (100)",
      slangSub: "Las 100 reacciones y frases virales que aparecen en cada K-drama y Reel. Toca una tarjeta y escucha coreano real — a 1.0x o 0.75x lento.",
      cinemaKicker: "VIBRA DE K-CINE · FRASES ORIGINALES",
      cinemaTitle: "Vibra de K-cine — 60 frases originales",
      cinemaSub: "Sesenta frases originales con mucha energía de K-drama (no son de ninguna película real). Tócalas y suéltalas con tu mejor voz de protagonista.",
      randomTitle: "¿Te sientes con suerte? Saca una frase en coreano.",
      randomSub: "Un toque elige entre las 180 frases — 100 de slang, 60 de K-cine y 20 clips de dialecto — y la reproduce en voz alta.",
      randomBtn: "¡Sorpréndeme!",
      slFilterAll: "Todo (100)",
      slFilterOmg: "OMG",
      slFilterFood: "Comida y diversión",
      slFilterMood: "Ánimo",
      slFilterTrend: "Tendencia",
      cnFilterAll: "Todo (60)",
      cnFilterRomance: "Romance",
      cnFilterDrama: "Drama",
      cnFilterComfort: "Consuelo",
      showAllSlang: "Ver los 100 ↓",
      showAllCinema: "Ver las 60 ↓",
      showLess: "Ver menos ↑",
      spotKicker: "🎲 Al azar",
      spotKindSlang: "Slang viral",
      spotKindCinema: "Vibra de K-cine",
      spotKindDialect: "Clip de dialecto",
      spotAgain: "Otra más",
      spotPlay1x: "Escuchar 1.0x",
      spotPlaySlow: "0.75x Lento",
      appsKicker: "DOS APPS · UN SOLO LUGAR",
      appsTitle: "Elige el MalPop que encaja contigo",
      appsSub: "Ambas están en revisión en Google Play ahora — las web demos completas están abiertas para todos desde hoy.",
      c1Tag: "PARA ESTUDIANTES GLOBALES",
      c1Live: "EN VIVO · Web demo abierta",
      c1Desc: "Coreano real que de verdad se oye en la calle — 100 dialectos regionales de Seúl a Jeju, 50 frases de supervivencia (café, viaje, K-drama, coqueteo y citas) y un modo para comparar 5 regiones.",
      c1F1: "100 dialectos regionales",
      c1F2: "50 frases de supervivencia — café, viaje, K-drama, coqueteo y citas",
      c1F3: "Compara 5 regiones lado a lado",
      c1F4: "Fonética fácil + escucha a 1.0x / 0.75x",
      btnDemo: "Abrir web demo",
      btnPlay: "Google Play · Beta cerrada",
      btnPrivacy: "Política de privacidad",
      c1Note: "¿En iPhone? La web demo funciona hoy. La app iOS llegará pronto.",
      c2Tag: "PARA HABLANTES DE COREANO",
      c2Desc: "Habla inglés en solo 1 minuto al día con la tutora de IA Emily — 3,000 frases por situación y 300 patrones clave en inglés, chino y japonés, más un bucle de repetición en 3 pasos para que se quede grabado.",
      c2F1: "3,000 frases por situación",
      c2F2: "300 patrones clave",
      c2F3: "6 tutores de IA",
      c2F4: "Bucle de repetición en 3 pasos: 1.0x → 0.75x → dilo tú",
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
      footContact: "Contacto · onviatrading365@gmail.com"
    },
    id: {
      docTitle: "MalPop — Ngobrol Bahasa Korea Asli & EN/ZH/JA dalam 1 Menit Sehari",
      docDesc: "MalPop — coba bahasa Korea asli (100 dialek daerah, 50 frasa penting) dan 말팝 (3.000 kalimat situasi, 300 pola, 6 tutor AI) langsung di browser. Web demo gratis — tanpa instal, tanpa daftar.",
      heroEyebrow: "BARU · Web demo langsung — tanpa instal",
      heroH1: "Ngobrol Korea Asli —<br><span class=\"hl\">&amp; EN/ZH/JA —</span><br>1 Menit Sehari",
      heroSub: "Bahasa Korea daerah yang asli (Seoul · Busan · Jeolla · Chungcheong · Jeju), 50 frasa penting buat jalan-jalan, dan 3.000 kalimat situasi buat penutur bahasa Korea yang belajar EN / 中文 / 日本語. Coba dua aplikasinya langsung di browser — tanpa instal, tanpa daftar.",
      cta1Main: "Coba MalPop Korean (Web)",
      cta1Sub: "Untuk pelajar global · EN · 日本語 · 中文",
      cta2Main: "Coba 말팝 (untuk orang Korea)",
      cta2Sub: "Untuk orang Korea · EN · 中文 · 日本語",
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
      slangTitle: "Reaksi Slang & K-Drama yang Viral (100)",
      slangSub: "100 reaksi dan ungkapan viral yang selalu muncul di tiap K-drama dan Reel. Ketuk kartunya dan dengar bahasa Korea asli — 1.0x atau 0.75x pelan.",
      cinemaKicker: "VIBE K-CINEMA · KALIMAT ORISINIL",
      cinemaTitle: "Vibe K-Cinema — 60 Kalimat Orisinil",
      cinemaSub: "Enam puluh kalimat orisinal penuh energi K-drama (bukan dari film beneran). Ketuk dan ucapkan dengan suara tokoh utama terbaikmu.",
      randomTitle: "Lagi hoki? Coba cabut satu kalimat Korea.",
      randomSub: "Sekali ketuk memilih dari semua 180 kalimat — 100 slang, 60 K-cinema & 20 klip dialek — lalu langsung dibacakan.",
      randomBtn: "Kejutkan aku!",
      slFilterAll: "Semua (100)",
      slFilterOmg: "OMG",
      slFilterFood: "Makanan & Seru",
      slFilterMood: "Mood",
      slFilterTrend: "Tren",
      cnFilterAll: "Semua (60)",
      cnFilterRomance: "Romantis",
      cnFilterDrama: "Drama",
      cnFilterComfort: "Menenangkan",
      showAllSlang: "Tampilkan 100 ↓",
      showAllCinema: "Tampilkan 60 ↓",
      showLess: "Lihat lebih sedikit ↑",
      spotKicker: "🎲 Pilihan acak",
      spotKindSlang: "Slang Viral",
      spotKindCinema: "Vibe K-Cinema",
      spotKindDialect: "Klip Dialek",
      spotAgain: "Coba lagi",
      spotPlay1x: "Dengar 1.0x",
      spotPlaySlow: "0.75x Pelan",
      appsKicker: "DUA APLIKASI · SATU RUMAH",
      appsTitle: "Pilih MalPop yang cocok buatmu",
      appsSub: "Keduanya sedang direview Google Play — web demo lengkapnya terbuka buat semua orang hari ini.",
      c1Tag: "UNTUK PELAJAR GLOBAL",
      c1Live: "LIVE · Web demo terbuka",
      c1Desc: "Bahasa Korea asli yang beneran kedengaran di jalanan — 100 dialek daerah dari Seoul sampai Jeju, 50 frasa penting (kafe, jalan-jalan, K-drama, gombal & PDKT), dan mode banding 5 daerah.",
      c1F1: "100 dialek daerah",
      c1F2: "50 frasa penting — kafe, jalan-jalan, K-drama, gombal & PDKT",
      c1F3: "Bandingin 5 daerah berdampingan",
      c1F4: "Fonetik gampang + dengar 1.0x / 0.75x",
      btnDemo: "Buka Web Demo",
      btnPlay: "Google Play · Closed Beta",
      btnPrivacy: "Kebijakan Privasi",
      c1Note: "Pakai iPhone? Web demo jalan hari ini. Aplikasi iOS segera hadir.",
      c2Tag: "UNTUK PENUTUR BAHASA KOREA",
      c2Desc: "Lancar bahasa Inggris cuma 1 menit sehari bareng tutor AI Emily — 3.000 kalimat situasi dan 300 pola inti dalam bahasa Inggris, Mandarin, dan Jepang, plus loop ulang 3 langkah biar nempel.",
      c2F1: "3.000 kalimat situasi",
      c2F2: "300 pola inti",
      c2F3: "6 tutor AI",
      c2F4: "Loop ulang 3 langkah: 1.0x → 0.75x → ucapkan",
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
      footContact: "Kontak · onviatrading365@gmail.com"
    },
    vi: {
      docTitle: "MalPop — Nói tiếng Hàn thật & EN/ZH/JA mỗi ngày 1 phút",
      docDesc: "MalPop — trải nghiệm tiếng Hàn thật (100 phương ngữ vùng miền, 50 câu sinh tồn) và 말팝 (3.000 câu theo tình huống, 300 mẫu câu, 6 gia sư AI) ngay trên trình duyệt. Web demo miễn phí — không cần cài đặt, không cần đăng ký.",
      heroEyebrow: "MỚI · Web demo trực tiếp — không cần cài đặt",
      heroH1: "Nói tiếng Hàn thật —<br><span class=\"hl\">&amp; EN/ZH/JA —</span><br>mỗi ngày 1 phút",
      heroSub: "Tiếng Hàn vùng miền thật (Seoul · Busan · Jeolla · Chungcheong · Jeju), 50 câu sinh tồn và 3.000 câu theo tình huống dành cho người nói tiếng Hàn đang học EN / 中文 / 日本語. Thử cả hai ứng dụng ngay trên trình duyệt — không cần cài đặt, không cần đăng ký.",
      cta1Main: "Thử MalPop Korean (Web)",
      cta1Sub: "Cho người học toàn cầu · EN · 日本語 · 中文",
      cta2Main: "Thử 말팝 (cho người Hàn)",
      cta2Sub: "Dành cho người Hàn · EN · 中文 · 日本語",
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
      slangTitle: "Phản ứng tiếng lóng & K-drama gây sốt (100)",
      slangSub: "100 phản ứng và câu nói viral luôn xuất hiện trong mọi K-drama và Reel. Chạm vào thẻ và nghe tiếng Hàn thật — 1.0x hoặc 0.75x chậm.",
      cinemaKicker: "CHẤT K-CINEMA · LỜI THOẠI GỐC",
      cinemaTitle: "Chất K-Cinema — 60 câu thoại gốc",
      cinemaSub: "Sáu mươi câu thoại gốc đậm chất K-drama (không lấy từ phim thật nào). Chạm và thả hồn với giọng nhân vật chính đỉnh nhất của bạn.",
      randomTitle: "Hôm nay gặp may? Bốc thăm một câu tiếng Hàn nào.",
      randomSub: "Một chạm chọn từ tất cả 180 câu — 100 tiếng lóng, 60 lời thoại K-cinema & 20 đoạn phương ngữ — và đọc to lên.",
      randomBtn: "Cho tôi bất ngờ!",
      slFilterAll: "Tất cả (100)",
      slFilterOmg: "OMG",
      slFilterFood: "Ăn uống & Vui chơi",
      slFilterMood: "Tâm trạng",
      slFilterTrend: "Xu hướng",
      cnFilterAll: "Tất cả (60)",
      cnFilterRomance: "Lãng mạn",
      cnFilterDrama: "Chính kịch",
      cnFilterComfort: "Chữa lành",
      showAllSlang: "Xem tất cả 100 ↓",
      showAllCinema: "Xem tất cả 60 ↓",
      showLess: "Thu gọn ↑",
      spotKicker: "🎲 Bốc thăm",
      spotKindSlang: "Tiếng lóng viral",
      spotKindCinema: "Chất K-Cinema",
      spotKindDialect: "Đoạn phương ngữ",
      spotAgain: "Câu khác",
      spotPlay1x: "Nghe 1.0x",
      spotPlaySlow: "0.75x Chậm",
      appsKicker: "HAI ỨNG DỤNG · MỘT NHÀ",
      appsTitle: "Chọn MalPop hợp với bạn",
      appsSub: "Cả hai đang được Google Play xét duyệt — web demo đầy đủ mở cho mọi người ngay hôm nay.",
      c1Tag: "CHO NGƯỜI HỌC TOÀN CẦU",
      c1Live: "ĐANG MỞ · Web demo",
      c1Desc: "Tiếng Hàn thật bạn nghe thấy trên phố — 100 phương ngữ từ Seoul đến Jeju, 50 câu sinh tồn (cà phê, du lịch, K-drama, tán tỉnh & hẹn hò) và chế độ so sánh 5 vùng miền.",
      c1F1: "100 phương ngữ vùng miền",
      c1F2: "50 câu sinh tồn — cà phê, du lịch, K-drama, tán tỉnh & hẹn hò",
      c1F3: "So sánh 5 vùng miền cạnh nhau",
      c1F4: "Phiên âm dễ hiểu + nghe 1.0x / 0.75x",
      btnDemo: "Mở Web Demo",
      btnPlay: "Google Play · Beta kín",
      btnPrivacy: "Chính sách bảo mật",
      c1Note: "Dùng iPhone? Web demo dùng được ngay. Ứng dụng iOS sắp ra mắt.",
      c2Tag: "CHO NGƯỜI NÓI TIẾNG HÀN",
      c2Desc: "Nói tiếng Anh chỉ với 1 phút mỗi ngày cùng gia sư AI Emily — 3.000 câu theo tình huống và 300 mẫu câu cốt lõi bằng tiếng Anh, tiếng Trung và tiếng Nhật, kèm vòng lặp 3 bước để nhớ lâu.",
      c2F1: "3.000 câu theo tình huống",
      c2F2: "300 mẫu câu cốt lõi",
      c2F3: "6 gia sư AI",
      c2F4: "Vòng lặp 3 bước: 1.0x → 0.75x → nói theo",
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
      footContact: "Liên hệ · onviatrading365@gmail.com"
    },
    ko: {
      docTitle: "MalPop — 하루 1분, 진짜 한국어와 영·중·일",
      docDesc: "MalPop — 서울·부산·전라·충청·제주 실제 사투리 100개와 여행 생존 한국어 50문장, 그리고 말팝(3,000문장·300패턴·AI 튜터 6명)을 브라우저에서 바로 체험. 무료 웹 데모, 설치 없음.",
      heroEyebrow: "NEW · 웹 데모 공개 — 설치 없이 바로",
      heroH1: "하루 1분, <span class=\"hl\">진짜 한국어</span> —<br>그리고 영·중·일까지",
      heroSub: "서울·부산·전라·충청·제주 실제 사투리 100개, 여행 생존 한국어 50문장, 그리고 한국인을 위한 영·중·일 상황 표현 3,000개. 두 앱 모두 설치 없이 지금 브라우저에서 바로 체험해 보세요.",
      cta1Main: "MalPop Korean 체험하기 (웹)",
      cta1Sub: "해외 학습자용 · EN · 日本語 · 中文",
      cta2Main: "말팝 (한국인용) 체험하기",
      cta2Sub: "한국인용 · EN · 中文 · 日本語",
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
      slangTitle: "K드라마·신조어 리액션 100종",
      slangSub: "K드라마와 릴스에서 매번 보이는 신조어·리액션 100종. 카드를 눌러 1.0x 또는 0.75x로 들어 보세요.",
      cinemaKicker: "K-시네마 바이브 · 오리지널 대사",
      cinemaTitle: "K-시네마 바이브 — 오리지널 60선",
      cinemaSub: "실제 영화 대사가 아닌, K드라마 감성의 오리지널 60문장. 카드를 눌러 주인공처럼 말해 보세요.",
      randomTitle: "오늘의 한마디, 랜덤으로 뽑아 볼까요?",
      randomSub: "한 번 누르면 전체 180줄 — 신조어 100 · K-시네마 60 · 지역 사투리 20 — 중 하나를 골라 바로 들려줘요.",
      randomBtn: "랜덤 한마디 뽑기",
      slFilterAll: "전체 (100)",
      slFilterOmg: "OMG",
      slFilterFood: "먹방·놀거리",
      slFilterMood: "기분",
      slFilterTrend: "트렌드",
      cnFilterAll: "전체 (60)",
      cnFilterRomance: "로맨스",
      cnFilterDrama: "드라마",
      cnFilterComfort: "위로",
      showAllSlang: "100개 모두 보기 ↓",
      showAllCinema: "60개 모두 보기 ↓",
      showLess: "접기 ↑",
      spotKicker: "🎲 랜덤 한마디",
      spotKindSlang: "신조어 리액션",
      spotKindCinema: "K-시네마 바이브",
      spotKindDialect: "지역 사투리",
      spotAgain: "다른 거 뽑기",
      spotPlay1x: "1.0x 듣기",
      spotPlaySlow: "0.75x 느리게",
      appsKicker: "두 가지 앱 · 한 곳에서",
      appsTitle: "나에게 맞는 말팝 고르기",
      appsSub: "두 앱 모두 지금 Google Play 심사 중 — 전체 웹 데모는 오늘부터 누구나 무료로 써볼 수 있어요.",
      c1Tag: "해외 학습자용",
      c1Live: "운영 중 · 웹 데모",
      c1Desc: "거리에서 실제로 들리는 진짜 한국어 — 서울부터 제주까지 지역 사투리 100개, 여행 생존 회화 50문장(카페·여행·K드라마·연애), 5개 지역 비교 모드.",
      c1F1: "지역 사투리 100개",
      c1F2: "여행 생존 회화 50문장 — 카페·여행·K드라마·연애",
      c1F3: "5개 지역 나란히 비교",
      c1F4: "Easy Phonetic 발음 + 1.0x / 0.75x 듣기",
      btnDemo: "웹 데모 열기",
      btnPlay: "Google Play · 클로즈드 베타",
      btnPrivacy: "개인정보처리방침",
      c1Note: "아이폰이어도 웹 데모는 지금 바로 돼요. iOS 앱은 곧 나옵니다.",
      c2Tag: "한국인 사용자용",
      c2Desc: "AI 튜터 에밀리와 하루 딱 1분 영어회화 — 영어·중국어·일본어 상황별 센스 멘트 3,000개, 300개 핵심 패턴, 3단계 반복 루프로 입에 붙여요.",
      c2F1: "상황별 3,000문장",
      c2F2: "핵심 패턴 300개",
      c2F3: "AI 튜터 6명",
      c2F4: "3단계 반복 루프: 1.0x → 0.75x → 따라 말하기",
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
      footContact: "문의 · onviatrading365@gmail.com"
    },
    th: {
      docTitle: "MalPop — พูดภาษาเกาหลีจริง ๆ และ EN/ZH/JA วันละ 1 นาที",
      docDesc: "MalPop — ลองภาษาเกาหลีจริง ๆ (สำเนียงท้องถิ่น 100 แบบ คำพูดเอาตัวรอด 50 ประโยค) และ 말팝 (ประโยคตามสถานการณ์ 3,000 ประโยค แพตเทิร์น 300 แบบ AI ติวเตอร์ 6 คน) ใช้ได้เลยในเบราว์เซอร์ ฟรี ไม่ต้องติดตั้ง ไม่ต้องสมัคร",
      heroEyebrow: "ใหม่ · เว็บเดโมสด — ไม่ต้องติดตั้ง",
      heroH1: "พูดภาษาเกาหลีจริง ๆ —<br><span class=\"hl\">&amp; EN/ZH/JA —</span><br>วันละ 1 นาที",
      heroSub: "ภาษาเกาหลีท้องถิ่นจริง ๆ (โซล · ปูซาน · ชอลลา · ชุงชอง · เชจู) คำพูดเอาตัวรอด 50 ประโยค และประโยคตามสถานการณ์ 3,000 ประโยคสำหรับคนที่เรียน EN / 中文 / 日本語 ลองทั้งสองแอปได้ตรงนี้ในเบราว์เซอร์ — ไม่ต้องติดตั้ง ไม่ต้องสมัคร",
      cta1Main: "ลอง MalPop Korean (เว็บ)",
      cta1Sub: "สำหรับผู้เรียนทั่วโลก · EN · 日本語 · 中文",
      cta2Main: "ลอง 말팝 (สำหรับคนเกาหลี)",
      cta2Sub: "สำหรับคนเกาหลี · EN · 中文 · 日本語",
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
      slangTitle: "รีแอ็กชันและสแลงไวรัลจาก K-Drama (100)",
      slangSub: "100 รีแอ็กชันและประโยคยอดฮิตที่โผล่ในทุก K-Drama และ Reel แตะการ์ดเพื่อฟังภาษาเกาหลีจริง — 1.0x หรือ 0.75x ช้า",
      cinemaKicker: "อารมณ์ K-CINEMA · บทพูดออริจินัล",
      cinemaTitle: "อารมณ์ K-Cinema — 60 บทออริจินัล",
      cinemaSub: "60 บทออริจินัลที่เต็มไปด้วยพลังแบบ K-Drama (ไม่ใช่บทจากภาพยนตร์จริง) แตะแล้วพูดด้วยเสียงพระเอกนางเอกของคุณ",
      randomTitle: "วันนี้ดวงดีไหม? สุ่มประโยคเกาหลีกัน",
      randomSub: "แตะครั้งเดียวสุ่มจากทั้งหมด 180 บรรทัด — สแลง 100 · K-Cinema 60 · สำเนียงท้องถิ่น 20 — แล้วเล่นให้ฟัง",
      randomBtn: "เซอร์ไพรส์ฉัน!",
      slFilterAll: "ทั้งหมด (100)",
      slFilterOmg: "OMG",
      slFilterFood: "อาหาร · ของอร่อย",
      slFilterMood: "อารมณ์",
      slFilterTrend: "เทรนด์",
      cnFilterAll: "ทั้งหมด (60)",
      cnFilterRomance: "โรแมนซ์",
      cnFilterDrama: "ดราม่า",
      cnFilterComfort: "ปลอบใจ",
      showAllSlang: "ดูทั้งหมด 100 ↓",
      showAllCinema: "ดูทั้งหมด 60 ↓",
      showLess: "ย่อ ↑",
      spotKicker: "🎲 สุ่มวันนี้",
      spotKindSlang: "สแลงไวรัล",
      spotKindCinema: "อารมณ์ K-Cinema",
      spotKindDialect: "คลิปสำเนียงถิ่น",
      spotAgain: "ลองอีกอัน",
      spotPlay1x: "ฟัง 1.0x",
      spotPlaySlow: "ช้า 0.75x",
      appsKicker: "สองแอป · บ้านเดียว",
      appsTitle: "เลือก MalPop ที่ใช่สำหรับคุณ",
      appsSub: "ทั้งสองแอปอยู่ระหว่างการตรวจสอบใน Google Play — เว็บเดโมเต็มเปิดให้ทุกคนใช้ได้วันนี้",
      c1Tag: "สำหรับผู้เรียนทั่วโลก",
      c1Live: "สด · เปิดเว็บเดโม",
      c1Desc: "ภาษาเกาหลีจริงที่คุณได้ยินตามท้องถนน — สำเนียงท้องถิ่น 100 แบบจากโซลถึงเชจู คำพูดเอาตัวรอด 50 ประโยค (คาเฟ่ ท่องเที่ยว K-Drama จีบและเดท) และโหมดเปรียบเทียบ 5 ภูมิภาค",
      c1F1: "สำเนียงท้องถิ่น 100 แบบ",
      c1F2: "คำพูดเอาตัวรอด 50 ประโยค — คาเฟ่ ท่องเที่ยว K-Drama จีบและเดท",
      c1F3: "เปรียบเทียบ 5 ภูมิภาคเคียงข้างกัน",
      c1F4: "คำอ่านง่าย + ฟัง 1.0x / 0.75x",
      btnDemo: "เปิดเว็บเดโม",
      btnPlay: "Google Play · ปิดเบต้า",
      btnPrivacy: "นโยบายความเป็นส่วนตัว",
      c1Note: "ใช้ iPhone อยู่เหรอ? เว็บเดโมใช้ได้แล้ววันนี้ แอป iOS กำลังจะมาอีกไม่นาน",
      c2Tag: "สำหรับคนเกาหลี",
      c2Desc: "พูดภาษาอังกฤษวันละแค่ 1 นาทีกับ AI ติวเตอร์เอมิลี่ — 3,000 ประโยคตามสถานการณ์และ 300 แพตเทิร์นหลักในภาษาอังกฤษ จีน และญี่ปุ่น พร้อมลูปทวน 3 ขั้นที่ทำให้จำขึ้นใจ",
      c2F1: "3,000 ประโยคตามสถานการณ์",
      c2F2: "300 แพตเทิร์นหลัก",
      c2F3: "AI ติวเตอร์ 6 คน",
      c2F4: "ลูปทวน 3 ขั้น: 1.0x → 0.75x → พูดตาม",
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
      footContact: "ติดต่อ · onviatrading365@gmail.com"
    },
    pt: {
      docTitle: "MalPop — Fale coreano de verdade e EN/ZH/JA em 1 minuto por dia",
      docDesc: "MalPop — teste coreano de verdade (100 dialetos regionais, 50 frases de sobrevivência) e 말팝 (3.000 frases por situação, 300 padrões, 6 tutores de IA) ao vivo no seu navegador. Web demo grátis — sem instalar, sem cadastro.",
      heroEyebrow: "NOVO · Web demo ao vivo — sem instalar nada",
      heroH1: "Fale coreano de verdade —<br><span class=\"hl\">&amp; EN/ZH/JA —</span><br>em 1 minuto por dia",
      heroSub: "Coreano regional de verdade (Seul · Busan · Jeolla · Chungcheong · Jeju), 50 frases de sobrevivência e 3.000 frases por situação para quem aprende EN / 中文 / 日本語. Teste os dois apps aqui mesmo, no seu navegador — sem instalar, sem cadastro.",
      cta1Main: "Testar MalPop Korean (Web)",
      cta1Sub: "Para learners do mundo todo · EN · 日本語 · 中文",
      cta2Main: "Testar 말팝 (para falantes de coreano)",
      cta2Sub: "Para falantes de coreano · EN · 中文 · 日本語",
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
      slangTitle: "Reações virais de K-drama e gírias (100)",
      slangSub: "As 100 reações e frases do dia a dia que bombam em todo K-drama e Reel. Toque num card e ouça coreano de verdade — a 1.0x ou 0.75x lento.",
      cinemaKicker: "CLIMA DE K-CINEMA · FALAS ORIGINAIS",
      cinemaTitle: "Clima de K-cinema — 60 falas originais",
      cinemaSub: "Sessenta falas originais com muita energia de K-drama (não são de nenhum filme real). Toque e solte tudo com a sua melhor voz de protagonista.",
      randomTitle: "Se sentindo com sorte? Sorteie uma frase em coreano.",
      randomSub: "Um toque escolhe entre as 180 falas — 100 de gíria, 60 de K-cinema e 20 clipes de dialeto — e toca em voz alta.",
      randomBtn: "Me surpreenda!",
      slFilterAll: "Tudo (100)",
      slFilterOmg: "OMG",
      slFilterFood: "Comida e diversão",
      slFilterMood: "Humor",
      slFilterTrend: "Trend",
      cnFilterAll: "Tudo (60)",
      cnFilterRomance: "Romance",
      cnFilterDrama: "Drama",
      cnFilterComfort: "Conforto",
      showAllSlang: "Ver todos os 100 ↓",
      showAllCinema: "Ver todas as 60 ↓",
      showLess: "Ver menos ↑",
      spotKicker: "🎲 Sorteio",
      spotKindSlang: "Gíria viral",
      spotKindCinema: "Clima de K-cinema",
      spotKindDialect: "Clipe de dialeto",
      spotAgain: "Tentar outra",
      spotPlay1x: "Ouvir 1.0x",
      spotPlaySlow: "0.75x Lento",
      appsKicker: "DOIS APPS · UM LAR",
      appsTitle: "Escolha o MalPop que combina com você",
      appsSub: "Os dois estão em análise no Google Play agora — as web demos completas estão abertas para todo mundo hoje.",
      c1Tag: "PARA LEARNERS GLOBAIS",
      c1Live: "AO VIVO · Web demo aberta",
      c1Desc: "Coreano de verdade que se ouve na rua — 100 dialetos regionais de Seul a Jeju, 50 frases de sobrevivência (café, viagem, K-drama, paquera e namoro) e um modo de comparação de 5 regiões.",
      c1F1: "100 dialetos regionais",
      c1F2: "50 frases de sobrevivência — café, viagem, K-drama, paquera e namoro",
      c1F3: "Compare 5 regiões lado a lado",
      c1F4: "Fonética fácil + ouça a 1.0x / 0.75x",
      btnDemo: "Abrir web demo",
      btnPlay: "Google Play · Beta fechado",
      btnPrivacy: "Política de privacidade",
      c1Note: "No iPhone? A web demo já funciona hoje. O app para iOS chega em breve.",
      c2Tag: "PARA FALANTES DE COREANO",
      c2Desc: "Fale inglês só 1 minuto por dia com a tutora de IA Emily — 3.000 frases por situação e 300 padrões essenciais em inglês, chinês e japonês, além de um loop de repetição em 3 passos que fixa tudo.",
      c2F1: "3.000 frases por situação",
      c2F2: "300 padrões essenciais",
      c2F3: "6 tutores de IA",
      c2F4: "Loop de repetição em 3 passos: 1.0x → 0.75x → repita",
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
      footContact: "Contato · onviatrading365@gmail.com"
    },
    fr: {
      docTitle: "MalPop — Parlez un vrai coréen et EN/ZH/JA en 1 minute par jour",
      docDesc: "MalPop — essayez du vrai coréen (100 dialectes régionaux, 50 phrases de survie) et 말팝 (3 000 phrases par situation, 300 structures, 6 tuteurs IA) directement dans votre navigateur. Web démo gratuite — sans installation ni inscription.",
      heroEyebrow: "NOUVEAU · Web démo en direct — rien à installer",
      heroH1: "Parlez un vrai coréen —<br><span class=\"hl\">&amp; EN/ZH/JA —</span><br>en 1 minute par jour",
      heroSub: "Du coréen régional authentique (Séoul · Busan · Jeolla · Chungcheong · Jeju), 50 phrases de survie et 3 000 phrases par situation pour les apprenants EN / 中文 / 日本語. Essayez les deux applis ici même, dans votre navigateur — sans installation ni inscription.",
      cta1Main: "Essayer MalPop Korean (Web)",
      cta1Sub: "Pour les apprenants du monde entier · EN · 日本語 · 中文",
      cta2Main: "Essayer 말팝 (pour les coréanophones)",
      cta2Sub: "Pour les coréanophones · EN · 中文 · 日本語",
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
      slangTitle: "Réactions et slang viraux des K-dramas (100)",
      slangSub: "Les 100 réactions et phrases du quotidien qui cartonnent dans chaque K-drama et Reel. Touchez une carte et écoutez du vrai coréen — à 1.0x ou 0.75x lent.",
      cinemaKicker: "AMBIANCE K-CINÉMA · RÉPLIQUES ORIGINALES",
      cinemaTitle: "Ambiance K-cinéma — 60 répliques originales",
      cinemaSub: "Soixante répliques originales avec une grosse énergie de K-drama (elles ne viennent d'aucun vrai film). Touchez et lancez-les avec votre meilleure voix de héros.",
      randomTitle: "Vous vous sentez chanceux ? Tirez une phrase en coréen.",
      randomSub: "Un tap choisit parmi les 180 phrases — 100 de slang, 60 de K-cinéma et 20 clips de dialecte — et les lit à voix haute.",
      randomBtn: "Surprise-moi !",
      slFilterAll: "Tout (100)",
      slFilterOmg: "OMG",
      slFilterFood: "Food & fun",
      slFilterMood: "Humeur",
      slFilterTrend: "Tendance",
      cnFilterAll: "Tout (60)",
      cnFilterRomance: "Romance",
      cnFilterDrama: "Drame",
      cnFilterComfort: "Réconfort",
      showAllSlang: "Voir les 100 ↓",
      showAllCinema: "Voir les 60 ↓",
      showLess: "Voir moins ↑",
      spotKicker: "🎲 Tirage aléatoire",
      spotKindSlang: "Slang viral",
      spotKindCinema: "Ambiance K-cinéma",
      spotKindDialect: "Clip dialecte",
      spotAgain: "Un autre",
      spotPlay1x: "Écouter 1.0x",
      spotPlaySlow: "0.75x Lent",
      appsKicker: "DEUX APPLIS · UN SEUL LIEU",
      appsTitle: "Choisissez le MalPop qui vous correspond",
      appsSub: "Les deux sont en cours d'examen sur Google Play — les web démos complètes sont ouvertes à tous dès aujourd'hui.",
      c1Tag: "POUR LES APPRENANTS DU MONDE",
      c1Live: "EN LIGNE · Web démo ouverte",
      c1Desc: "Du vrai coréen qu'on entend vraiment dans la rue — 100 dialectes régionaux de Séoul à Jeju, 50 phrases de survie (café, voyage, K-drama, drague et rendez-vous) et un mode comparaison de 5 régions.",
      c1F1: "100 dialectes régionaux",
      c1F2: "50 phrases de survie — café, voyage, K-drama, drague et rendez-vous",
      c1F3: "Comparez 5 régions côte à côte",
      c1F4: "Phonétique facile + écoute 1.0x / 0.75x",
      btnDemo: "Ouvrir la web démo",
      btnPlay: "Google Play · Bêta fermée",
      btnPrivacy: "Politique de confidentialité",
      c1Note: "Sur iPhone ? La web démo marche déjà aujourd'hui. L'appli iOS arrive bientôt.",
      c2Tag: "POUR LES CORÉANOPHONES",
      c2Desc: "Parlez anglais en 1 minute par jour avec la tutrice IA Emily — 3 000 phrases par situation et 300 structures clés en anglais, chinois et japonais, plus une boucle de répétition en 3 étapes qui ancre tout ça.",
      c2F1: "3 000 phrases par situation",
      c2F2: "300 structures clés",
      c2F3: "6 tuteurs IA",
      c2F4: "Boucle de répétition en 3 étapes : 1.0x → 0.75x → à vous de le dire",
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
      footContact: "Contact · onviatrading365@gmail.com"
    },
    de: {
      docTitle: "MalPop — Echt Koreanisch sprechen & EN/ZH/JA in 1 Minute am Tag",
      docDesc: "MalPop — probier echtes Koreanisch (100 regionale Dialekte, 50 Survival-Sätze) und 말팝 (3.000 Situationssätze, 300 Muster, 6 KI-Tutoren) direkt im Browser. Kostenlose Web-Demo — ohne Installation, ohne Registrierung.",
      heroEyebrow: "NEU · Live-Web-Demo — keine Installation nötig",
      heroH1: "Echt Koreanisch sprechen —<br><span class=\"hl\">&amp; EN/ZH/JA —</span><br>in 1 Minute am Tag",
      heroSub: "Echtes regionales Koreanisch (Seoul · Busan · Jeolla · Chungcheong · Jeju), 50 Survival-Sätze und 3.000 Situationssätze für Koreanisch-Lernende mit EN / 中文 / 日本語. Probier beide Apps direkt hier im Browser — ohne Installation, ohne Registrierung.",
      cta1Main: "MalPop Korean testen (Web)",
      cta1Sub: "Für Lernende weltweit · EN · 日本語 · 中文",
      cta2Main: "말팝 testen (für Koreanischsprechende)",
      cta2Sub: "Für Koreanischsprechende · EN · 中文 · 日本語",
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
      slangTitle: "Virale K-Drama- und Slang-Reaktionen (100)",
      slangSub: "Die 100 Reaktionen und Alltagssätze, die in jedem K-Drama und Reel abgehen. Tipp eine Karte an und hör echtes Koreanisch — bei 1.0x oder 0.75x langsam.",
      cinemaKicker: "K-CINEMA-FEELING · ORIGINALE ZEILEN",
      cinemaTitle: "K-Cinema-Feeling — 60 originale Zeilen",
      cinemaSub: "Sechzig originale Zeilen mit viel K-Drama-Energie (keine aus echten Filmen). Tippen und mit deiner besten Hauptdarsteller-Stimme vortragen.",
      randomTitle: "Lust auf Glück? Zieh eine koreanische Zeile.",
      randomSub: "Ein Tipp wählt aus allen 180 Zeilen — 100 Slang, 60 K-Cinema und 20 Dialekt-Clips — und spielt sie laut ab.",
      randomBtn: "Überrasch mich!",
      slFilterAll: "Alle (100)",
      slFilterOmg: "OMG",
      slFilterFood: "Food & Fun",
      slFilterMood: "Stimmung",
      slFilterTrend: "Trend",
      cnFilterAll: "Alle (60)",
      cnFilterRomance: "Romance",
      cnFilterDrama: "Drama",
      cnFilterComfort: "Trost",
      showAllSlang: "Alle 100 zeigen ↓",
      showAllCinema: "Alle 60 zeigen ↓",
      showLess: "Weniger zeigen ↑",
      spotKicker: "🎲 Zufallstreffer",
      spotKindSlang: "Viraler Slang",
      spotKindCinema: "K-Cinema-Feeling",
      spotKindDialect: "Dialekt-Clip",
      spotAgain: "Nochmal",
      spotPlay1x: "1.0x Anhören",
      spotPlaySlow: "0.75x Langsam",
      appsKicker: "ZWEI APPS · EIN ZUHAUSE",
      appsTitle: "Wähl den MalPop, der zu dir passt",
      appsSub: "Beide sind gerade in der Google-Play-Prüfung — die kompletten Web-Demos sind heute für alle offen.",
      c1Tag: "FÜR LERNENDE WELTWEIT",
      c1Live: "LIVE · Web-Demo offen",
      c1Desc: "Echtes Koreanisch, wie man es auf der Straße hört — 100 regionale Dialekte von Seoul bis Jeju, 50 Survival-Sätze (Café, Reisen, K-Drama, Flirten & Dating) und ein 5-Regionen-Vergleichsmodus.",
      c1F1: "100 regionale Dialekte",
      c1F2: "50 Survival-Sätze — Café, Reisen, K-Drama, Flirten & Dating",
      c1F3: "5 Regionen Seite an Seite vergleichen",
      c1F4: "Einfache Lautschrift + 1.0x / 0.75x anhören",
      btnDemo: "Web-Demo öffnen",
      btnPlay: "Google Play · Closed Beta",
      btnPrivacy: "Datenschutzerklärung",
      c1Note: "Auf dem iPhone? Die Web-Demo funktioniert schon heute. Die iOS-App kommt bald.",
      c2Tag: "FÜR KOREANISCHSPRECHENDE",
      c2Desc: "In nur 1 Minute am Tag Englisch sprechen mit KI-Tutorin Emily — 3.000 Situationssätze und 300 Kernmuster auf Englisch, Chinesisch und Japanisch, dazu eine 3-Schritte-Wiederholungsschleife, die es einprägt.",
      c2F1: "3.000 Situationssätze",
      c2F2: "300 Kernmuster",
      c2F3: "6 KI-Tutoren",
      c2F4: "3-Schritte-Wiederholung: 1.0x → 0.75x → selbst sagen",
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
      footContact: "Kontakt · onviatrading365@gmail.com"
    }
  };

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

  /* ───────── 180-line catalog (catalog-data.js): 100 slang + 60 K-cinema + 4 phrases × 5 regions ───────── */
  var CATALOG = window.MALPOP_CATALOG || { previewCount: 6, slang: [], cinema: [], phrases: [] };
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
  var filters = { slang: { cat: 'all', expanded: false }, cinema: { cat: 'all', expanded: false } };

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

  /* ───────── Catalog cards (rendered from catalog-data.js — index.html stays light) ───────── */
  function itemCardHTML(it, isCinema) {
    var cls = 'slang-card ' + (isCinema ? 'cinema-card ' : '') + (it.theme || (isCinema ? 's-ink' : 's-coral'));
    return '<article class="' + escHtml(cls) + '" data-slang="' + escHtml(it.id) + '" data-clip="' + escHtml(it.clip) + '" data-cat="' + escHtml(it.cat) + '" data-ko="' + escHtml(it.ko) + '" data-easy="' + escHtml(it.easy) + '" data-kana="' + escHtml(it.kana) + '" data-zh="' + escHtml(it.zhPhon) + '">' +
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
    if (sg) sg.innerHTML = (CATALOG.slang || []).map(function (it) { return itemCardHTML(it, false); }).join('');
    var cn = $('#cinemaGrid');
    if (cn) cn.innerHTML = (CATALOG.cinema || []).map(function (it) { return itemCardHTML(it, true); }).join('');
  }

  function renderCatalogTexts() {
    ['slang', 'cinema'].forEach(function (sec) {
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

  /* ───────── Speech fallback (Web Speech API, ko-KR) — only if the MP3 fails ───────── */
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
  function cardsOf(sec) {
    return $$('#' + (sec === 'slang' ? 'slangGrid' : 'cinemaGrid') + ' .slang-card');
  }

  function paintPills(sec) {
    var row = $('#' + (sec === 'slang' ? 'slangFilters' : 'cinemaFilters'));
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
    var more = $('#' + (sec === 'slang' ? 'slangMore' : 'cinemaMore'));
    if (more) {
      more.hidden = matching <= PREVIEW_COUNT;
      more.setAttribute('aria-expanded', st.expanded ? 'true' : 'false');
      more.textContent = st.expanded ? t('showLess') : t(sec === 'slang' ? 'showAllSlang' : 'showAllCinema');
    }
  }

  function applyFilters() {
    applyFilter('slang');
    applyFilter('cinema');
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
    $('#spotKind').textContent = t(spotItem.kind === 'cinema' ? 'spotKindCinema' : (spotItem.kind === 'dialect' ? 'spotKindDialect' : 'spotKindSlang'));
  }

  function openSpot() {
    var box = $('#spotlight');
    if (!box || !spotItem) return;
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
  }

  function buildRandomPool() {
    var pool = [];
    (CATALOG.slang || []).forEach(function (it, i) {
      pool.push({ kind: 'slang', idx: i, clip: it.clip, ko: it.ko, key: 'slang:' + it.id });
    });
    (CATALOG.cinema || []).forEach(function (it, i) {
      pool.push({ kind: 'cinema', idx: i, clip: it.clip, ko: it.ko, key: 'cinema:' + it.id });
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
    playAudio(AUDIO_BASE + spotItem.clip, spotItem.ko, 1.0, btn);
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

    renderTeaser();
    renderCatalogTexts();
    applyFilters();
    syncSpot();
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
        playAudio(AUDIO_BASE + spotItem.clip, spotItem.ko, rate, b);
        return;
      }
      var card = b.closest('.slang-card');
      if (!card) return;
      playAudio(AUDIO_BASE + card.getAttribute('data-clip'), card.getAttribute('data-ko'), rate, b);
    });

    ['slang', 'cinema'].forEach(function (sec) {
      var row = $('#' + (sec === 'slang' ? 'slangFilters' : 'cinemaFilters'));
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
      var more = $('#' + (sec === 'slang' ? 'slangMore' : 'cinemaMore'));
      if (more) more.addEventListener('click', function () {
        filters[sec].expanded = !filters[sec].expanded;
        applyFilter(sec);
      });
    });

    var rand = $('#randomBtn');
    if (rand) rand.addEventListener('click', randomPick);
    var again = $('#spotAgain');
    if (again) again.addEventListener('click', randomPick);
    $$('[data-spot-close]').forEach(function (el) { el.addEventListener('click', closeSpot); });
    document.addEventListener('keydown', function (e) {
      var sp = $('#spotlight');
      if (sp && !sp.hidden && (e.key === 'Escape' || e.key === 'Esc')) closeSpot();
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
