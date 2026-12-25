/* MalPop unified hub — 4-way language switcher + live 5-region Korean audio teaser (bundled MP3) */
(function () {
  'use strict';

  var LANG_KEY = 'malpop_hub_lang_v1';
  var LANGS = ['en', 'ja', 'zh', 'ko'];

  /* ───────── Static UI strings ───────── */
  var I18N = {
    en: {
      docTitle: 'MalPop — Speak Real Korean & EN/ZH/JA in 1 Minute a Day',
      docDesc: 'MalPop — try real Korean (100 regional dialects, 50 survival phrases) and 말팝 (3,000 situation lines, 300 patterns, 6 AI tutors) live in your browser. Free web demo — no install, no sign-up.',
      heroEyebrow: 'NEW · Live web demo — no install needed',
      heroH1: 'Speak Real Korean —<br><span class="hl">&amp; EN/ZH/JA —</span><br>in 1 Minute a Day',
      heroSub: 'Real regional Korean (Seoul · Busan · Jeolla · Chungcheong · Jeju), 50 survival phrases, and 3,000 situation lines for Korean speakers learning EN / 中文 / 日本語. Try both apps right here in your browser — no install, no sign-up.',
      cta1Main: 'Try MalPop Korean (Web)',
      cta1Sub: 'For global learners · EN · 日本語 · 中文',
      cta2Main: 'Try 말팝 (for Korean speakers)',
      cta2Sub: '한국인용 · EN · 中文 · 日本語',
      heroTrust: 'Free web preview · No sign-up · Works on iPhone & Android browsers',
      artCaption: 'Seoul Hanok café · real-life Korean, one sip at a time',
      artChip: '🎧 Tap to hear 5 Korean regions ↓',
      teaserKicker: 'TRY IT NOW · NO INSTALL',
      teaserTitle: 'Seoul vs Busan vs Jeolla vs Chungcheong vs Jeju!',
      teaserSub: 'Same phrase, five flavors. Pick a phrase, tap a region, and press play — real Korean audio plays in every browser, even in-app.',
      teaserPick1: '1 · Pick a phrase',
      teaserPick2: '2 · Pick a region',
      ttsNote: 'Real Korean audio clips — plays in every browser, even inside in-app browsers.',
      play1x: '1.0x Listen',
      playSlow: '0.75x Slow',
      playing: 'Playing…',
      tapAgain: 'Tap again to play audio',
      ttsUnsupported: "This browser can't play audio — read the phonetic out loud!",
      sPlay1x: '1.0x',
      sPlaySlow: '0.75x',
      slangKicker: 'K-DRAMA VIRAL SLANG · TAP TO HEAR',
      slangTitle: 'Viral K-Drama & Slang Reactions',
      slangSub: 'The 18 reactions that blow up every K-drama and Reel. Tap a card and hear real Korean — 1.0x or 0.75x slow.',
      sg1Tag: 'OMG · Shock',
      sg1Meaning: 'OMG, for real?!',
      sg2Tag: 'All-purpose',
      sg2Meaning: 'Awesome / No way / Jackpot!',
      sg3Tag: 'Insane',
      sg3Meaning: 'Insane / Unbelievable (good OR wild!)',
      sg4Tag: 'Gen-Z meme',
      sg4Meaning: 'Annoyingly hilarious (Gen-Z meme slang!)',
      sg5Tag: 'For real',
      sg5Meaning: "It's the real deal / Legit!",
      sg6Tag: 'Plot twist',
      sg6Meaning: 'Actually, I love that! (Plot twist energy)',
      cinemaKicker: 'K-CINEMA VIBES · ORIGINAL LINES',
      cinemaTitle: 'K-Cinema Vibes — Movie-Line Energy',
      cinemaSub: 'Twelve original lines with big K-drama energy (not from any real movie). Tap and deliver them with your best main-character voice.',
      cn1Tag: 'Cinema Line #1',
      cn1Meaning: "Don't go. I still have something to say.",
      cn2Tag: 'Cinema Line #2',
      cn2Meaning: "Listen carefully to what I'm about to say.",
      cn3Tag: 'Cinema Line #3',
      cn3Meaning: "You're the best plot twist of my life.",
      cn4Tag: 'Cinema Line #4',
      cn4Meaning: "If we meet again, I won't let you go.",
      randomTitle: 'Feeling lucky? Roll a Korean line.',
      randomSub: 'One tap picks a slang or K-cinema line and plays it out loud.',
      randomBtn: 'Surprise me!',
      slFilterAll: 'All (18)',
      slFilterOmg: 'OMG',
      slFilterFood: 'Food & Fun',
      slFilterMood: 'Mood',
      slFilterTrend: 'Trend',
      cnFilterAll: 'All (12)',
      cnFilterRomance: 'Romance',
      cnFilterDrama: 'Drama',
      cnFilterComfort: 'Comfort',
      showAllSlang: 'Show all 18 ↓',
      showAllCinema: 'Show all 12 ↓',
      showLess: 'Show less ↑',
      spotKicker: '🎲 Random pick',
      spotKindSlang: 'Viral Slang',
      spotKindCinema: 'K-Cinema Vibe',
      spotAgain: 'Try another',
      spotPlay1x: '1.0x Listen',
      spotPlaySlow: '0.75x Slow',
      sg7Tag: 'Food · Delicious',
      sg7Meaning: 'JMT — ridiculously delicious! (friendly casual slang)',
      sg8Tag: 'Fun · Addictive',
      sg8Meaning: 'So fun / addictively good!',
      sg9Tag: 'Boring',
      sg9Meaning: 'Super boring / not funny',
      sg10Tag: 'Facts · Agree',
      sg10Meaning: 'Facts! Totally agree!',
      sg11Tag: 'Awkward silence',
      sg11Meaning: 'Sudden awkward silence!',
      sg12Tag: 'Reality check',
      sg12Meaning: 'Reality check hit me hard',
      sg13Tag: 'Read the room',
      sg13Meaning: 'Read the room!',
      sg14Tag: 'Shook · Brain melt',
      sg14Meaning: 'Total brain melt / shook!',
      sg15Tag: 'Productive life',
      sg15Meaning: 'Living my best productive life',
      sg16Tag: 'Peak form',
      sg16Meaning: 'On fire / peak form!',
      sg17Tag: 'Honest review',
      sg17Meaning: 'Bought with my own money — honest review',
      sg18Tag: 'Main-character luck',
      sg18Meaning: 'Turning bad luck into main-character luck!',
      cn5Tag: 'Thriller',
      cn5Meaning: 'Once you walk out, never look back.',
      cn6Tag: 'Romance',
      cn6Meaning: 'Just for tonight, can I stay by your side?',
      cn7Tag: 'Plot Twist',
      cn7Meaning: "I knew everything. I just pretended I didn't.",
      cn8Tag: 'Comfort',
      cn8Meaning: "Cry if you need to. Nobody's watching.",
      cn9Tag: 'Comeback',
      cn9Meaning: "Kept you waiting? It's my turn now.",
      cn10Tag: 'Friendship',
      cn10Meaning: "No matter what happens, I'm on your side.",
      cn11Tag: 'Comedy',
      cn11Meaning: 'Wait a second — this is way off the plan!',
      cn12Tag: 'Farewell',
      cn12Meaning: "Take care of yourself. Don't worry about me.",
      appsKicker: 'TWO APPS · ONE HOME',
      appsTitle: 'Pick the MalPop that fits you',
      appsSub: 'Both are in Google Play review right now — the full web demos are open to everyone today.',
      c1Tag: 'FOR GLOBAL LEARNERS',
      c1Live: 'LIVE · Web demo open',
      c1Desc: 'Real Korean you actually hear on the street — 100 regional dialects from Seoul to Jeju, 50 survival phrases (café, travel, K-drama, flirting & dating), and a 5-region compare mode.',
      c1F1: '100 regional dialects',
      c1F2: '50 survival phrases — café, travel, K-drama, flirting & dating',
      c1F3: 'Compare 5 regions side by side',
      c1F4: 'Easy Phonetic + 1.0x / 0.75x listen',
      btnDemo: 'Live Web Demo',
      btnPlay: 'Google Play · Closed Beta',
      btnPrivacy: 'Privacy Policy',
      c1Note: 'On iPhone? The web demo works today. The iOS app is coming soon.',
      c2Tag: 'FOR KOREAN SPEAKERS',
      c2Desc: 'Speak English in just 1 minute a day with AI tutor Emily — 3,000 situation lines and 300 core patterns in English, Chinese and Japanese, plus a 3-step repeat loop that makes it stick.',
      c2F1: '3,000 situation lines',
      c2F2: '300 core patterns',
      c2F3: '6 AI tutors',
      c2F4: '3-step repeat loop: 1.0x → 0.75x → say it',
      c2Note: 'Works on any phone browser — Android, iPhone, PC.',
      statusKicker: 'WHERE THINGS STAND',
      statusTitle: 'Honest status — no hype',
      s1Title: 'Web demos — live now',
      s1Text: 'Both apps run fully in your browser: no install, no sign-up, no payment.',
      s2Title: 'Google Play — in review · Closed Beta open',
      s2Text: 'Both apps are submitted and awaiting review. Closed Beta testing links are open above; once approved, the Play Store links will replace them here.',
      s3Title: 'iPhone — use the web today',
      s3Text: 'iOS apps are planned. Until then, the web demos work great in Safari — add them to your home screen.',
      footKorean: 'MalPop Korean — Web',
      footMalpop: '말팝 (MalPop) — Web',
      footPrivacyMalpop: '말팝 Privacy',
      footContact: 'Contact · yguyakorea@gmail.com'
    },
    ja: {
      docTitle: 'MalPop — 1日1分で本物の韓国語・英語・中国語・日本語',
      docDesc: 'MalPop — リアルな韓国語（地域方言100・旅の50フレーズ）と、말팝（場面別3,000フレーズ・300パターン・AIチューター6人）をブラウザで今すぐ体験。無料Webデモ、インストール不要。',
      heroEyebrow: 'NEW · Webデモ公開中 — インストール不要',
      heroH1: '1日1分で、<span class="hl">本物の韓国語</span><br>そして英・中・日も',
      heroSub: 'ソウル・釜山・全羅道・忠清道・済州島のリアルな韓国語100表現、旅で使える50フレーズ、そして韓国語話者向けの英・中・日フレーズ3,000。どちらもブラウザですぐ体験できます（インストール・登録不要）。',
      cta1Main: 'MalPop Korean を体験 (Web)',
      cta1Sub: '海外の方向け · EN · 日本語 · 中文',
      cta2Main: '말팝（韓国語話者向け）を体験',
      cta2Sub: '韓国語話者向け · EN · 中文 · 日本語',
      heroTrust: '無料Webプレビュー · 登録不要 · iPhone・Androidのブラウザで動作',
      artCaption: 'ソウルの韓屋カフェ · ひと口ごとにリアル韓国語',
      artChip: '🎧 5地域の韓国語を聴いてみる ↓',
      teaserKicker: '今すぐ体験 · インストール不要',
      teaserTitle: 'ソウル vs 釜山 vs 全羅道 vs 忠清道 vs 済州！',
      teaserSub: '同じ意味でも、5つの味わい。フレーズを選んで地域をタップし、再生ボタンを押すだけ — アプリ内ブラウザでも本物の韓国語が鳴ります。',
      teaserPick1: '1 · フレーズを選ぶ',
      teaserPick2: '2 · 地域を選ぶ',
      ttsNote: '本物の韓国語音声クリップ — アプリ内ブラウザでも再生できます。',
      play1x: '1.0x 再生',
      playSlow: '0.75x スロー',
      playing: '再生中…',
      tapAgain: 'もう一度タップして音声を再生',
      ttsUnsupported: 'このブラウザは音声再生に対応していません — 発音を見ながら声に出してみましょう！',
      sPlay1x: '1.0x',
      sPlaySlow: '0.75x',
      slangKicker: 'Kドラマでバズる韓国語リアクション · 押して聴く',
      slangTitle: 'Kドラマでバズるスラング・リアクション',
      slangSub: 'Kドラマやリールで毎回見かけるリアクション18選。カードを押して、本物の韓国語を1.0x／0.75xスローで聴いてみよう。',
      sg1Tag: 'えっ · 衝撃',
      sg1Meaning: 'えっ、マジ？！',
      sg2Tag: '万能リアクション',
      sg2Meaning: 'すごい！／マジで！／大当たり！',
      sg3Tag: 'ヤバい',
      sg3Meaning: 'やばい…／信じられない（いい意味でも悪い意味でも）',
      sg4Tag: 'Z世代ミーム',
      sg4Meaning: 'ムカつくのに笑える（Z世代のミームスラング）',
      sg5Tag: 'ガチ',
      sg5Meaning: '本物だ！ガチだ！',
      sg6Tag: '逆転',
      sg6Meaning: 'むしろ最高！（逆転のノリ）',
      cinemaKicker: 'Kシネマの空気 · オリジナルセリフ',
      cinemaTitle: 'Kシネマ・バイブス — 映画級の名セリフ風',
      cinemaSub: 'Kドラマの空気をまとったオリジナル12セリフ（実際の映画の引用ではありません）。カードを押して、主役っぽく言ってみよう。',
      cn1Tag: '映画級セリフ #1',
      cn1Meaning: '行かないで。まだ言いたいことがあるの。',
      cn2Tag: '映画級セリフ #2',
      cn2Meaning: '今から私が言うことを、よく聞いて。',
      cn3Tag: '映画級セリフ #3',
      cn3Meaning: 'あなたは私の人生最高のどんでん返し。',
      cn4Tag: '映画級セリフ #4',
      cn4Meaning: 'また会えたら、その時はもう離さない。',
      randomTitle: '今日の運だめし？韓国語ワンフレーズを引いてみよう。',
      randomSub: '1タップでスラングかKシネマのセリフを一枚選んで、そのまま読み上げます。',
      randomBtn: 'おまかせ！',
      slFilterAll: 'すべて (18)',
      slFilterOmg: 'OMG',
      slFilterFood: 'グルメ・遊び',
      slFilterMood: '気分',
      slFilterTrend: 'トレンド',
      cnFilterAll: 'すべて (12)',
      cnFilterRomance: 'ロマンス',
      cnFilterDrama: 'ドラマ',
      cnFilterComfort: '癒し',
      showAllSlang: '18枚すべて見る ↓',
      showAllCinema: '12枚すべて見る ↓',
      showLess: '折りたたむ ↑',
      spotKicker: '🎲 おまかせ一枚',
      spotKindSlang: 'バズるスラング',
      spotKindCinema: 'Kシネマの空気',
      spotAgain: 'もう一枚引く',
      spotPlay1x: '1.0x 再生',
      spotPlaySlow: '0.75x スロー',
      sg7Tag: 'グルメ · 激うま',
      sg7Meaning: 'JMT（존맛탱）— めちゃくちゃうまい！の若者スラング（親しい間柄で）',
      sg8Tag: '楽しい · 沼',
      sg8Meaning: '超楽しい／ハマる面白さ！',
      sg9Tag: 'つまらない',
      sg9Meaning: '全然つまらない／笑えない',
      sg10Tag: 'それな · 同意',
      sg10Meaning: 'それな！完全同意！',
      sg11Tag: '突然の気まずさ',
      sg11Meaning: '急に気まずい空気…！',
      sg12Tag: '現実を突きつけられた',
      sg12Meaning: '現実を見せられて我に返った…',
      sg13Tag: '空気を読む',
      sg13Meaning: '空気を読みなよ！',
      sg14Tag: '頭が真っ白',
      sg14Meaning: '頭が真っ白になるほど動揺した…！',
      sg15Tag: '神ライフ',
      sg15Meaning: '「갓생」＝神みたいに充実した毎日を送る！',
      sg16Tag: '絶好調',
      sg16Meaning: '絶好調！ノリに乗りまくってる！',
      sg17Tag: '自腹レビュー',
      sg17Meaning: '自分のお金で買った、忖度なしの正直レビュー',
      sg18Tag: '主役級の運気',
      sg18Meaning: '最悪なことも「ラッキー」に変える主役級の運気！',
      cn5Tag: 'スリラー',
      cn5Meaning: 'ここを出たら、絶対に振り返らないで。',
      cn6Tag: 'ロマンス',
      cn6Meaning: '今夜だけ、あなたのそばにいてもいい？',
      cn7Tag: 'どんでん返し',
      cn7Meaning: '全部知ってた。知らないふりをしてただけ。',
      cn8Tag: '癒し',
      cn8Meaning: '泣きたいなら泣けばいい。誰も見てないよ。',
      cn9Tag: '逆襲',
      cn9Meaning: '待たせたね？今度は僕の番だ。',
      cn10Tag: '友情',
      cn10Meaning: '何が起きても、私は絶対あなたの味方だよ。',
      cn11Tag: 'コメディ',
      cn11Meaning: 'ちょっと待って、これ元の計画と違いすぎない？',
      cn12Tag: '別れ',
      cn12Meaning: '元気でね。私の心配はしなくていいから。',
      appsKicker: '2つのアプリ · ひとつの入り口',
      appsTitle: 'あなたに合う MalPop を',
      appsSub: 'どちらも現在 Google Play の審査中 — フルの Web デモは今日から誰でも体験できます。',
      c1Tag: '海外の方向け',
      c1Live: '公開中 · Webデモ',
      c1Desc: 'ソウルから済州まで、街で本当に聞こえてくるリアルな韓国語 — 地域方言100、旅で使える50フレーズ（カフェ・旅行・Kドラマ・恋愛）、5地域比較モード。',
      c1F1: '地域方言100表現',
      c1F2: '旅の50フレーズ（カフェ・旅行・Kドラマ・恋愛）',
      c1F3: '5地域を並べて比較',
      c1F4: 'イージーフォネティック + 1.0x / 0.75x 再生',
      btnDemo: 'Webデモを開く',
      btnPlay: 'Google Play · クローズドベータ',
      btnPrivacy: 'プライバシーポリシー',
      c1Note: 'iPhone でも Web デモは今すぐ使えます。iOS アプリは近日公開予定。',
      c2Tag: '韓国語話者向け',
      c2Desc: 'AIチューターのエミリーと1日1分の英会話 — 英・中・日の場面別フレーズ3,000、コアパターン300、3ステップ反復ループでしっかり身につく。',
      c2F1: '場面別フレーズ3,000',
      c2F2: 'コアパターン300',
      c2F3: 'AIチューター6人',
      c2F4: '3ステップ反復：1.0x → 0.75x → 言う',
      c2Note: 'Android・iPhone・PC のブラウザで動作します。',
      statusKicker: '現在の状況',
      statusTitle: '正直な状況 — 誇張なし',
      s1Title: 'Webデモ — 公開中',
      s1Text: 'どちらのアプリもブラウザで完全に動作：インストール・登録・支払い不要。',
      s2Title: 'Google Play — 審査中 · クローズドベータ受付中',
      s2Text: '2つのアプリは提出済みで審査待ちです。上のクローズドベータのリンクから参加できます。承認後、ここがストアのリンクに切り替わります。',
      s3Title: 'iPhone — 今はWebで',
      s3Text: 'iOSアプリは準備中。それまではSafariでWebデモをお楽しみください（ホーム画面に追加できます）。',
      footKorean: 'MalPop Korean — Web',
      footMalpop: '말팝 (MalPop) — Web',
      footPrivacyMalpop: '말팝 プライバシー',
      footContact: 'お問い合わせ · yguyakorea@gmail.com'
    },
    zh: {
      docTitle: 'MalPop — 每天 1 分鐘說出真正的韓語、英語、中文、日語',
      docDesc: 'MalPop — 在瀏覽器直接體驗真實韓語（100 句地域方言、50 句生存韓語）與 말팝（3,000 句情境表達、300 句型、6 位 AI 家教）。免費網頁版，免安裝。',
      heroEyebrow: 'NEW · 網頁版上線 — 免安裝',
      heroH1: '每天 1 分鐘，說出<span class="hl">真正的韓語</span> —<br>還有英／中／日語',
      heroSub: '首爾、釜山、全羅道、忠清道、濟州島的真實韓語 100 句、50 句旅遊生存韓語，以及給韓語母語者的英／中／日 3,000 句。兩個 App 都能直接在瀏覽器體驗，免安裝、免註冊。',
      cta1Main: '體驗 MalPop Korean（網頁版）',
      cta1Sub: '給全球學習者 · EN · 日本語 · 中文',
      cta2Main: '體驗 말팝（韓語使用者）',
      cta2Sub: '韓語使用者 · EN · 中文 · 日本語',
      heroTrust: '免費網頁預覽 · 免註冊 · iPhone 與 Android 瀏覽器都能用',
      artCaption: '首爾韓屋咖啡館 · 一口一句真實韓語',
      artChip: '🎧 聽聽 5 個地區的韓語 ↓',
      teaserKicker: '立即試聽 · 免安裝',
      teaserTitle: '首爾 vs 釜山 vs 全羅道 vs 忠清道 vs 濟州！',
      teaserSub: '同一句話，五種口音。選一句、點地區、按播放 — 在 App 內建瀏覽器也能播放真實韓語語音。',
      teaserPick1: '1 · 選一句',
      teaserPick2: '2 · 選地區',
      ttsNote: '真實韓語語音檔 — 在 App 內建瀏覽器也能播放。',
      play1x: '1.0x 播放',
      playSlow: '0.75x 慢速',
      playing: '播放中…',
      tapAgain: '再點一次即可播放語音',
      ttsUnsupported: '此瀏覽器不支援語音播放 — 看著拼音大聲唸出來吧！',
      sPlay1x: '1.0x',
      sPlaySlow: '0.75x',
      slangKicker: '韓劇爆紅反應詞 · 點一下聽',
      slangTitle: '韓劇爆紅反應詞 & 流行語',
      slangSub: '每部韓劇和 Reels 都會出現的 18 句反應。點卡片，用 1.0x 或 0.75x 慢速聽真實韓語。',
      sg1Tag: 'OMG · 驚訝',
      sg1Meaning: '天啊，真的假的？！',
      sg2Tag: '萬用',
      sg2Meaning: '太厲害了！／不會吧！／太神了！',
      sg3Tag: '太扯',
      sg3Meaning: '瘋了…／太扯了（好事壞事都能用）',
      sg4Tag: 'Z世代迷因',
      sg4Meaning: '氣死但又好笑（Z世代迷因流行語）',
      sg5Tag: '真貨',
      sg5Meaning: '是真的！真貨！',
      sg6Tag: '反轉',
      sg6Meaning: '反而更好！（劇情反轉的能量）',
      cinemaKicker: '韓電影氛圍 · 原創台詞',
      cinemaTitle: 'K-Cinema Vibes — 電影名台詞的感覺',
      cinemaSub: '十二句充滿韓劇感的原創台詞（不是真實電影台詞）。點一下，用主角的語氣說出來。',
      cn1Tag: '電影級台詞 #1',
      cn1Meaning: '別走，我還有話要說。',
      cn2Tag: '電影級台詞 #2',
      cn2Meaning: '從現在起，仔細聽我接下來的話。',
      cn3Tag: '電影級台詞 #3',
      cn3Meaning: '你是我人生中最棒的反轉。',
      cn4Tag: '電影級台詞 #4',
      cn4Meaning: '下次再見面，這次我不會放開了。',
      randomTitle: '今天手氣如何？抽一句韓語試試看。',
      randomSub: '點一下，隨機抽一句流行語或韓電影氛圍台詞，立刻唸給你聽。',
      randomBtn: '隨機抽一句！',
      slFilterAll: '全部 (18)',
      slFilterOmg: 'OMG',
      slFilterFood: '美食・玩樂',
      slFilterMood: '心情',
      slFilterTrend: '潮流',
      cnFilterAll: '全部 (12)',
      cnFilterRomance: '浪漫',
      cnFilterDrama: '戲劇',
      cnFilterComfort: '療癒',
      showAllSlang: '展開全部 18 句 ↓',
      showAllCinema: '展開全部 12 句 ↓',
      showLess: '收合 ↑',
      spotKicker: '🎲 隨機抽一句',
      spotKindSlang: '爆紅流行語',
      spotKindCinema: '韓電影氛圍',
      spotAgain: '再抽一句',
      spotPlay1x: '1.0x 播放',
      spotPlaySlow: '0.75x 慢速',
      sg7Tag: '美食 · 超好吃',
      sg7Meaning: 'JMT（존맛탱）— 好吃到不行！年輕人的隨性說法（熟人之間）',
      sg8Tag: '超有趣 · 上癮',
      sg8Meaning: '超好玩／超好看，一追就停不下來！',
      sg9Tag: '好無聊',
      sg9Meaning: '超無聊／一點也不好笑',
      sg10Tag: '認同 · 沒錯',
      sg10Meaning: '沒錯！完全同意！',
      sg11Tag: '突然冷場',
      sg11Meaning: '突然一陣尷尬的沉默…！',
      sg12Tag: '被現實打醒',
      sg12Meaning: '突然被現實感狠狠敲了一下',
      sg13Tag: '看場合',
      sg13Meaning: '識相一點，看一下氣氛！',
      sg14Tag: '腦袋當機',
      sg14Meaning: '整個腦袋當機、徹底崩潰…！',
      sg15Tag: '自律人生',
      sg15Meaning: '「갓생」＝像神一樣自律又充實地過生活！',
      sg16Tag: '狀態爆棚',
      sg16Meaning: '狀態好到炸裂！',
      sg17Tag: '自費開箱',
      sg17Meaning: '自己花錢買的，真心不騙的誠實心得',
      sg18Tag: '主角好運',
      sg18Meaning: '把壞事都變成「我超幸運」的主角體質！',
      cn5Tag: '驚悚',
      cn5Meaning: '從這裡走出去之後，絕對不要回頭。',
      cn6Tag: '浪漫',
      cn6Meaning: '只有今晚，我可以待在你身邊嗎？',
      cn7Tag: '反轉',
      cn7Meaning: '我全都知道。只是裝作不知道而已。',
      cn8Tag: '療癒',
      cn8Meaning: '想哭就哭吧，沒有人看著你。',
      cn9Tag: '逆襲',
      cn9Meaning: '等很久了吧？現在輪到我了。',
      cn10Tag: '友情',
      cn10Meaning: '不管發生什麼事，我都一定站在你這邊。',
      cn11Tag: '喜劇',
      cn11Meaning: '等一下，這跟原本的計畫差太多了吧？',
      cn12Tag: '告別',
      cn12Meaning: '好好保重，別擔心我。',
      appsKicker: '兩個 App · 同一個入口',
      appsTitle: '選擇適合你的 MalPop',
      appsSub: '兩款都正在 Google Play 審核中 — 完整網頁版今天就能免費體驗。',
      c1Tag: '給全球學習者',
      c1Live: '開放中 · 網頁版',
      c1Desc: '街頭真的聽得到的韓語 — 100 句各地域方言（首爾到濟州）、50 句生存韓語（咖啡廳・旅行・韓劇・曖昧約會）、還有 5 地區比較模式。',
      c1F1: '100 句地域方言',
      c1F2: '50 句生存韓語 — 咖啡廳、旅行、韓劇、曖昧約會',
      c1F3: '5 地區並排比較',
      c1F4: 'Easy Phonetic 發音 + 1.0x / 0.75x 播放',
      btnDemo: '開啟網頁版',
      btnPlay: 'Google Play · 封閉測試',
      btnPrivacy: '隱私權政策',
      c1Note: '用 iPhone？網頁版今天就能用，iOS App 即將推出。',
      c2Tag: '給韓語使用者',
      c2Desc: '跟著 AI 家教 Emily 每天 1 分鐘說英文 — 英／中／日 3,000 句情境表達、300 個核心句型、3 步驟重複練習，越說越順。',
      c2F1: '3,000 句情境表達',
      c2F2: '300 個核心句型',
      c2F3: '6 位 AI 家教',
      c2F4: '3 步驟重複：1.0x → 0.75x → 跟著說',
      c2Note: '任何手機瀏覽器都能用 — Android、iPhone、電腦。',
      statusKicker: '目前狀態',
      statusTitle: '老實說現況 — 不誇大',
      s1Title: '網頁版 — 已上線',
      s1Text: '兩款 App 都能在瀏覽器完整操作：免安裝、免註冊、免費。',
      s2Title: 'Google Play — 審核中 · 封閉測試開放',
      s2Text: '兩款 App 都已送審。上方封閉測試連結已開放；通過後這裡會換成商店連結。',
      s3Title: 'iPhone — 先用網頁版',
      s3Text: 'iOS App 正在規劃中。在那之前，網頁版在 Safari 上就能順順用，也能加到主畫面。',
      footKorean: 'MalPop Korean — 網頁版',
      footMalpop: '말팝 (MalPop) — 網頁版',
      footPrivacyMalpop: '말팝 隱私權',
      footContact: '聯絡我們 · yguyakorea@gmail.com'
    },
    ko: {
      docTitle: 'MalPop — 하루 1분, 진짜 한국어와 영·중·일',
      docDesc: 'MalPop — 서울·부산·전라·충청·제주 실제 사투리 100개와 여행 생존 한국어 50문장, 그리고 말팝(3,000문장·300패턴·AI 튜터 6명)을 브라우저에서 바로 체험. 무료 웹 데모, 설치 없음.',
      heroEyebrow: 'NEW · 웹 데모 공개 — 설치 없이 바로',
      heroH1: '하루 1분, <span class="hl">진짜 한국어</span> —<br>그리고 영·중·일까지',
      heroSub: '서울·부산·전라·충청·제주 실제 사투리 100개, 여행 생존 한국어 50문장, 그리고 한국인을 위한 영·중·일 상황 표현 3,000개. 두 앱 모두 설치 없이 지금 브라우저에서 바로 체험해 보세요.',
      cta1Main: 'MalPop Korean 체험하기 (웹)',
      cta1Sub: '해외 학습자용 · EN · 日本語 · 中文',
      cta2Main: '말팝 (한국인용) 체험하기',
      cta2Sub: '한국인용 · EN · 中文 · 日本語',
      heroTrust: '무료 웹 미리보기 · 가입 없음 · 아이폰·안드로이드 브라우저에서 동작',
      artCaption: '서울 한옥 카페 · 한 모금에 한마디',
      artChip: '🎧 5개 지역 한국어 들어보기 ↓',
      teaserKicker: '설치 없이 지금 바로 들어 보세요',
      teaserTitle: '서울 vs 부산 vs 전라 vs 충청 vs 제주!',
      teaserSub: '같은 말도 지역마다 다섯 가지 맛. 문장을 고르고 지역을 누른 뒤 재생만 누르면, 인앱 브라우저에서도 바로 한국어 음성이 나옵니다.',
      teaserPick1: '1 · 문장 고르기',
      teaserPick2: '2 · 지역 고르기',
      ttsNote: '진짜 한국어 음성 파일 — 인앱 브라우저에서도 바로 재생돼요.',
      play1x: '1.0x 듣기',
      playSlow: '0.75x 느리게',
      playing: '재생 중…',
      tapAgain: '한 번 더 누르면 소리가 나요',
      ttsUnsupported: '이 브라우저는 음성 재생을 지원하지 않아요 — 발음을 소리 내어 읽어 보세요!',
      sPlay1x: '1.0x',
      sPlaySlow: '0.75x',
      slangKicker: 'K드라마·밈 리액션 · 눌러서 듣기',
      slangTitle: 'K드라마·신조어 리액션 18종',
      slangSub: 'K드라마와 릴스에서 매번 보이는 리액션 18종. 카드를 눌러 1.0x 또는 0.75x로 들어 보세요.',
      sg1Tag: '황당 · 충격',
      sg1Meaning: '황당할 때 튀어나오는 감탄사 — “어머, 진짜?”의 가벼운 버전',
      sg2Tag: '만능 감탄사',
      sg2Meaning: '뭐든 잘되거나 황당할 때 다 쓰는 만능 감탄사',
      sg3Tag: '극찬 · 소름',
      sg3Meaning: '좋은 것도 황당한 것도 전부 “미쳤다”로 — 요즘 가장 뜨거운 리액션',
      sg4Tag: 'Z세대 밈',
      sg4Meaning: '“킹” + “열받네” — 열받는데 웃긴 상황에 쓰는 Z세대 밈',
      sg5Tag: '진짜 보증',
      sg5Meaning: '“찐(진짜)” + “이다” — 가짜가 아닌 진짜임을 강조할 때',
      sg6Tag: '반전 에너지',
      sg6Meaning: '뜻밖의 전개를 쿨하게 받아치는 반전 에너지',
      cinemaKicker: 'K-시네마 바이브 · 오리지널 대사',
      cinemaTitle: 'K-시네마 바이브 — 영화 명대사 느낌',
      cinemaSub: '실제 영화 대사가 아닌, K드라마 감성의 오리지널 12문장. 카드를 눌러 주인공처럼 말해 보세요.',
      cn1Tag: '영화급 대사 #1',
      cn1Meaning: '떠나려는 사람을 붙잡는 대표 대사 — 살짝 애절하게',
      cn2Tag: '영화급 대사 #2',
      cn2Meaning: '중요한 고백 전, 분위기를 잡는 한 마디 — 또박또박',
      cn3Tag: '영화급 대사 #3',
      cn3Meaning: '상대를 인생 최고의 반전으로 부르는 고백 — 눈을 보며',
      cn4Tag: '영화급 대사 #4',
      cn4Meaning: '재회를 약속하는 여운 있는 마무리 — 천천히',
      randomTitle: '오늘의 한마디, 랜덤으로 뽑아 볼까요?',
      randomSub: '한 번 누르면 신조어나 K-시네마 한 줄을 골라 바로 들려줘요.',
      randomBtn: '랜덤 한마디 뽑기',
      slFilterAll: '전체 (18)',
      slFilterOmg: 'OMG',
      slFilterFood: '먹방·놀거리',
      slFilterMood: '기분',
      slFilterTrend: '트렌드',
      cnFilterAll: '전체 (12)',
      cnFilterRomance: '로맨스',
      cnFilterDrama: '드라마',
      cnFilterComfort: '위로',
      showAllSlang: '18개 모두 보기 ↓',
      showAllCinema: '12개 모두 보기 ↓',
      showLess: '접기 ↑',
      spotKicker: '🎲 랜덤 한마디',
      spotKindSlang: '신조어 리액션',
      spotKindCinema: 'K-시네마 바이브',
      spotAgain: '다른 거 뽑기',
      spotPlay1x: '1.0x 듣기',
      spotPlaySlow: '0.75x 느리게',
      sg7Tag: '음식 · 존맛',
      sg7Meaning: '“존나 맛있다”를 줄인 말 — 친한 사이에서 쓰는 캐주얼한 표현',
      sg8Tag: '꿀잼 · 재미',
      sg8Meaning: '“꿀”만큼 달콤하게 재밌다는 뜻 — 드라마·예능·게임 다 통용',
      sg9Tag: '노잼 · 무료',
      sg9Meaning: '재미없다는 뜻 — “노(no)” + “잼(재미)”의 합성어',
      sg10Tag: '공감 · 인정',
      sg10Meaning: '상대 말에 “맞아, 그렇지”라고 동의할 때 쓰는 한마디',
      sg11Tag: '갑분싸 · 정적',
      sg11Meaning: '“갑자기 분위기 싸해짐”의 줄임말 — 어색한 침묵이 흐를 때',
      sg12Tag: '현타 · 허무',
      sg12Meaning: '“현자타임 왔다”의 줄임말 — 현실을 깨닫고 허무해질 때',
      sg13Tag: '눈치 · 분위기',
      sg13Meaning: '“분위기 좀 살펴라”는 뜻 — 눈치를 챙기라는 말',
      sg14Tag: '멘붕 · 패닉',
      sg14Meaning: '“멘탈 붕괴”의 줄임말 — 정신이 번쩍 무너질 만큼 당황했을 때',
      sg15Tag: '갓생 · 루틴',
      sg15Meaning: '“갓(God) + 인생” — 자기관리·루틴을 알차게 챙기는 삶',
      sg16Tag: '폼 · 절정',
      sg16Meaning: '“폼”은 컨디션·기량 — 지금 완전히 절정이라는 뜻',
      sg17Tag: '자비 구매 후기',
      sg17Meaning: '“내 돈 내고 산” — 광고가 아닌 솔직한 후기라는 표시',
      sg18Tag: '긍정 · 행운',
      sg18Meaning: '“럭키(lucky) + 비키(Vicky)” — 안 좋은 일도 행운으로 바꾸는 긍정 에너지',
      cn5Tag: '스릴러',
      cn5Meaning: '떠나는 순간 미련을 버리라는 스릴러 한 줄 — 차갑게',
      cn6Tag: '로맨스',
      cn6Meaning: '조심스럽게 마음을 여는 로맨스 한 줄 — 낮게, 살짝 떨리게',
      cn7Tag: '반전',
      cn7Meaning: '반전을 고백하는 순간 — 담담하게, 눈을 보며',
      cn8Tag: '위로',
      cn8Meaning: '지친 친구를 다독이는 위로 한 줄 — 부드럽게',
      cn9Tag: '컴백',
      cn9Meaning: '재기하는 주인공의 등장 — 자신만만하게',
      cn10Tag: '우정',
      cn10Meaning: '의리의 우정 한 줄 — 힘 있게, 가슴을 펴고',
      cn11Tag: '코미디',
      cn11Meaning: '진지한 장면을 깨는 코미디 한 줄 — 당황해서 빠르게',
      cn12Tag: '작별',
      cn12Meaning: '작별의 마지막 한마디 — 담담하게, 살짝 미소와 함께',
      appsKicker: '두 가지 앱 · 한 곳에서',
      appsTitle: '나에게 맞는 말팝 고르기',
      appsSub: '두 앱 모두 지금 Google Play 심사 중 — 전체 웹 데모는 오늘부터 누구나 무료로 써볼 수 있어요.',
      c1Tag: '해외 학습자용',
      c1Live: '운영 중 · 웹 데모',
      c1Desc: '거리에서 실제로 들리는 진짜 한국어 — 서울부터 제주까지 지역 사투리 100개, 여행 생존 회화 50문장(카페·여행·K드라마·연애), 5개 지역 비교 모드.',
      c1F1: '지역 사투리 100개',
      c1F2: '여행 생존 회화 50문장 — 카페·여행·K드라마·연애',
      c1F3: '5개 지역 나란히 비교',
      c1F4: 'Easy Phonetic 발음 + 1.0x / 0.75x 듣기',
      btnDemo: '웹 데모 열기',
      btnPlay: 'Google Play · 클로즈드 베타',
      btnPrivacy: '개인정보처리방침',
      c1Note: '아이폰이어도 웹 데모는 지금 바로 돼요. iOS 앱은 곧 나옵니다.',
      c2Tag: '한국인 사용자용',
      c2Desc: 'AI 튜터 에밀리와 하루 딱 1분 영어회화 — 영어·중국어·일본어 상황별 센스 멘트 3,000개, 300개 핵심 패턴, 3단계 반복 루프로 입에 붙여요.',
      c2F1: '상황별 3,000문장',
      c2F2: '핵심 패턴 300개',
      c2F3: 'AI 튜터 6명',
      c2F4: '3단계 반복 루프: 1.0x → 0.75x → 따라 말하기',
      c2Note: '안드로이드·아이폰·PC 브라우저 어디서든 바로 돼요.',
      statusKicker: '현재 상황',
      statusTitle: '솔직한 현황 — 과장 없음',
      s1Title: '웹 데모 — 지금 사용 가능',
      s1Text: '두 앱 모두 브라우저에서 전부 동작: 설치·가입·결제 없음.',
      s2Title: 'Google Play — 심사 중 · 클로즈드 베타 모집 중',
      s2Text: '두 앱 모두 제출 후 심사를 기다리고 있어요. 위의 클로즈드 베타 링크로 참여할 수 있고, 승인되면 여기가 스토어 링크로 바뀝니다.',
      s3Title: '아이폰 — 지금은 웹으로',
      s3Text: 'iOS 앱은 준비 중. 그때까지는 Safari에서 웹 데모를 그대로 쓰고 홈 화면에 추가해도 돼요.',
      footKorean: 'MalPop Korean — 웹',
      footMalpop: '말팝 (MalPop) — 웹',
      footPrivacyMalpop: '말팝 개인정보',
      footContact: '문의 · yguyakorea@gmail.com'
    }
  };

  var HTML_LANG = { en: 'en', ja: 'ja', zh: 'zh-Hant', ko: 'ko' };

  /* ───────── Teaser data — verbatim from play-apps/malpop-korean/www/data-dialects.js ───────── */
  var REGION_ORDER = ['seoul', 'gyeongsang', 'jeolla', 'chungcheong', 'jeju'];
  var REGIONS = {
    seoul: {
      cls: 'r-seoul', flag: '🏙️',
      name: { en: 'Seoul · Standard', ja: 'ソウル・標準語', zh: '首爾・標準語', ko: '서울 · 표준어' },
      vibe: { en: 'Clean & neutral', ja: 'きれいで中立', zh: '乾淨中性', ko: '깔끔하고 표준적인 말투' }
    },
    gyeongsang: {
      cls: 'r-busan', flag: '🌊',
      name: { en: 'Busan · Gyeongsang', ja: '釜山・慶尚道', zh: '釜山・慶尚道', ko: '부산 · 경상도' },
      vibe: { en: 'Bold & warm-hearted', ja: '直球で心は熱い', zh: '直率又熱情', ko: '시원하고 정감 있는 말투' }
    },
    jeolla: {
      cls: 'r-jeolla', flag: '🌾',
      name: { en: 'Jeolla', ja: '全羅道', zh: '全羅道', ko: '전라도' },
      vibe: { en: 'Melodic & affectionate', ja: 'おだやかで情が深い', zh: '柔和又深情', ko: '정겹고 구수한 전라도 말투' }
    },
    chungcheong: {
      cls: 'r-chungcheong', flag: '🍃',
      name: { en: 'Chungcheong', ja: '忠清道', zh: '忠清道', ko: '충청도' },
      vibe: { en: 'Slow & easygoing', ja: 'のんびりマイペース', zh: '慢悠悠又從容', ko: '느긋하고 여유로운 충청도 말투' }
    },
    jeju: {
      cls: 'r-jeju', flag: '🍊',
      name: { en: 'Jeju', ja: '済州島', zh: '濟州島', ko: '제주' },
      vibe: { en: 'Soft island speech', ja: '島のやわらかな言葉', zh: '溫柔的島嶼腔', ko: '정겹고 독특한 섬 사투리' }
    }
  };

  var PHRASES = [
    {
      emoji: '🍚', clip: 'set1',
      label: { en: 'Have you eaten?', ja: 'ご飯食べた？', zh: '吃飯了嗎？', ko: '밥 먹었어?' },
      items: {
        seoul: { ko: '밥 먹었어요?', easy: 'bop mug-uh-ssuh-yo?', kana: 'パプ モゴッソヨ？', zhPhon: '帕普 莫勾搜喲？', roman: 'bap meogeosseoyo?', en: 'Have you eaten?', ja: 'ご飯食べた？', zh: '吃飯了嗎？', standard: '밥 먹었어요?' },
        gyeongsang: { ko: '밥 뭇나?', easy: 'bop moot-nah?', kana: 'パプ ムンナ？', zhPhon: '帕普 穆納？', roman: 'bap mutna?', en: 'Have you eaten?', ja: 'ご飯食べた？', zh: '吃飯了嗎？', standard: '밥 먹었어요?' },
        jeolla: { ko: '밥 묵었어?', easy: 'bop mug-uh-suh?', kana: 'パプ ムゴッソ？', zhPhon: '帕普 穆勾搜？', roman: 'bap mugeosseo?', en: 'Have you eaten?', ja: 'ご飯食べた？', zh: '吃飯了嗎？', standard: '밥 먹었어요?' },
        chungcheong: { ko: '밥 먹었슈?', easy: 'bop mug-uh-ssyoo?', kana: 'パプ モゴッシュ？', zhPhon: '帕普 莫勾修？', roman: 'bap meogeossyu?', en: 'Have you eaten?', ja: 'ご飯食べた？', zh: '吃飯了嗎？', standard: '밥 먹었어요?' },
        jeju: { ko: '밥 먹었수과?', easy: 'bop mug-uh-ssu-gwah?', kana: 'パプ モゴッスグァ？', zhPhon: '帕普 莫勾蘇瓜？', roman: 'bap meogeotsugwa?', en: 'Have you eaten?', ja: 'ご飯食べた？', zh: '吃飯了嗎？', standard: '밥 먹었어요?' }
      }
    },
    {
      emoji: '😱', clip: 'set2',
      label: { en: 'Really? No way!', ja: '本当？ありえない！', zh: '真的？不可能！', ko: '진짜? 말도 안 돼!' },
      items: {
        seoul: { ko: '진짜예요? 말도 안 돼!', easy: 'jeen-jjah-yeh-yo? mahl-doh ahn dwel!', kana: 'チンチャエヨ？ マルト アン トゥェ！', zhPhon: '金佳耶喲？ 馬爾多 安 德韋！', roman: 'jinjjayeyo? maldo an dwae!', en: 'Really? No way!', ja: '本当？ありえない！', zh: '真的？不可能！', standard: '진짜예요? 말도 안 돼!' },
        gyeongsang: { ko: '뭐라노? 말도 안 된다!', easy: 'mwuh-rah-noh? mahl-doh ahn dwen-dah!', kana: 'ムォラノ？ マルト アン トゥェンダ！', zhPhon: '穆沃拉諾？ 馬爾多 安 德溫達！', roman: 'mworano? maldo an doenda!', en: 'Really? No way!', ja: '何て？ありえない！', zh: '什麼？不可能！', standard: '진짜예요? 말도 안 돼!' },
        jeolla: { ko: '뭐시여? 말도 안 된당!', easy: 'mwuh-shee-yuh? mahl-doh ahn dwen-dahng!', kana: 'ムォシヨ？ マルト アン トェンダン！', zhPhon: '穆沃西耶？ 馬爾多 安 德溫當！', roman: 'mwosiyo? maldo an doendang!', en: 'Really? No way!', ja: '何それ？ありえない！', zh: '什麼？不可能！', standard: '진짜예요? 말도 안 돼!' },
        chungcheong: { ko: '진짜여유? 말도 안 되네유.', easy: 'jeen-jjah-yuh-yoo? mahl-doh ahn dweh-neh-yoo.', kana: 'チンチャヨユ？ マルト アン トェネユ。', zhPhon: '金佳耶尤？ 馬爾多 安 德韋內尤。', roman: 'jinjjayeoyu? maldo an doineyu.', en: 'Really? No way!', ja: '本当？ありえないね。', zh: '真的？真不敢相信。', standard: '진짜예요? 말도 안 돼!' },
        jeju: { ko: '진짜꽈? 말도 안 되수다.', easy: 'jeen-jjah-kkwah? mahl-doh ahn dweh-soo-dah.', kana: 'チンチャッカ？ マルト アン トゥェスダ。', zhPhon: '金佳瓜？ 馬爾多 安 德韋蘇達。', roman: 'jinjjakkwa? maldo an doesuda.', en: 'Really? No way!', ja: '本当？ありえないです。', zh: '真的？太扯了吧。', standard: '진짜예요? 말도 안 돼!' }
      }
    },
    {
      emoji: '🤔', clip: 'set3',
      label: { en: 'What are you doing?', ja: '今何してるの？', zh: '你現在在幹嘛？', ko: '지금 뭐 해?' },
      items: {
        seoul: { ko: '지금 뭐 하는 거예요?', easy: 'jee-geum mwuh hah-neun guh-yeh-yo?', kana: 'チグム ムォ ハヌン コエヨ？', zhPhon: '吉根 穆沃 哈嫩 勾耶喲？', roman: 'jigeum mwo haneun geoyeyo?', en: 'What are you doing right now?', ja: '今何してるの？', zh: '你現在在幹嘛？', standard: '지금 뭐 하는 거예요?' },
        gyeongsang: { ko: '지금 뭐하노?', easy: 'jee-geum mwuh-hah-noh?', kana: 'チグム ムォハノ？', zhPhon: '吉根 穆沃哈諾？', roman: 'jigeum mwohano?', en: 'What are you doing right now?', ja: '今何してるの？', zh: '現在在幹嘛？', standard: '지금 뭐 하는 거예요?' },
        jeolla: { ko: '지금 뭐하시여?', easy: 'jee-geum mwuh-hah-shee-yuh?', kana: 'チグム ムォハシヨ？', zhPhon: '吉根 穆沃哈西耶？', roman: 'jigeum mwohasyeo?', en: 'What are you doing right now?', ja: '今何してるの？', zh: '現在在幹嘛？', standard: '지금 뭐 하는 거예요?' },
        chungcheong: { ko: '지금 뭐하슈?', easy: 'jee-geum mwuh-hah-syoo?', kana: 'チグム ムォハシュ？', zhPhon: '吉根 穆沃哈修？', roman: 'jigeum mwohasyu?', en: 'What are you doing right now?', ja: '今何してるの？', zh: '現在在幹嘛？', standard: '지금 뭐 하는 거예요?' },
        jeju: { ko: '지금 뭐하우꽈?', easy: 'jee-geum mwuh-hah-oo-kkwah?', kana: 'チグム ムォハウッカ？', zhPhon: '吉根 穆沃哈烏瓜？', roman: 'jigeum mwohaukkwa?', en: 'What are you doing right now?', ja: '今何してるの？', zh: '現在在幹嘛？', standard: '지금 뭐 하는 거예요?' }
      }
    }
  ];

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
  var spotCard = null;
  var lastPick = null;
  var PREVIEW_COUNT = 6;
  var filters = { slang: { cat: 'all', expanded: false }, cinema: { cat: 'all', expanded: false } };

  function $(sel) { return document.querySelector(sel); }
  function $$(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }
  function t(key) { return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key; }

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
    if (lang === 'ko') return regionId === 'seoul' ? item.en : '표준어: ' + item.standard;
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

  /* ───────── Slang & K-cinema cards: phonetic line per language ───────── */
  function renderSlangPhon() {
    $$('.slang-card').forEach(function (card) {
      var phon = card.querySelector('.sl-phon');
      if (!phon) return;
      var easy = card.getAttribute('data-easy') || '';
      var kana = card.getAttribute('data-kana') || '';
      var zhPhon = card.getAttribute('data-zh') || '';
      if (lang === 'ja') phon.textContent = kana;
      else if (lang === 'zh') phon.textContent = zhPhon;
      else if (lang === 'ko') phon.textContent = '외국인 발음: ' + easy;
      else phon.textContent = easy;
    });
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

  function syncSpot() {
    var box = $('#spotlight');
    if (!box || box.hidden || !spotCard) return;
    var tagEl = spotCard.querySelector('.sl-tag');
    var hangulEl = spotCard.querySelector('.sl-hangul');
    var phonEl = spotCard.querySelector('.sl-phon');
    var meanEl = spotCard.querySelector('.sl-meaning');
    var isCinema = !!spotCard.closest('#cinemaGrid');
    $('#spotTag').textContent = tagEl ? tagEl.textContent : '';
    $('#spotHangul').textContent = hangulEl ? hangulEl.textContent : '';
    $('#spotPhon').textContent = phonEl ? phonEl.textContent : '';
    $('#spotMeaning').textContent = meanEl ? meanEl.textContent : '';
    $('#spotKind').textContent = t(isCinema ? 'spotKindCinema' : 'spotKindSlang');
  }

  function openSpot() {
    var box = $('#spotlight');
    if (!box || !spotCard) return;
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

  function randomPick() {
    var all = cardsOf('slang').concat(cardsOf('cinema'));
    if (!all.length) return;
    var pool = all.filter(function (c) { return c !== lastPick; });
    spotCard = pool[Math.floor(Math.random() * pool.length)] || all[0];
    lastPick = spotCard;
    var sec = spotCard.closest('#cinemaGrid') ? 'cinema' : 'slang';
    var st = filters[sec];
    if (st.cat !== 'all' && spotCard.getAttribute('data-cat') !== st.cat) st.cat = 'all';
    st.expanded = true;
    applyFilter(sec);
    all.forEach(function (c) { c.classList.toggle('is-picked', c === spotCard); });
    openSpot();
    try { spotCard.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) { /* ignore */ }
    var btn = $('#spotlight .sl-play[data-rate="1.0"]');
    playAudio(AUDIO_BASE + spotCard.getAttribute('data-clip'), spotCard.getAttribute('data-ko'), 1.0, btn);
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
    renderSlangPhon();
    applyFilters();
    syncSpot();
    if (speaking && activeBtn) setSpeaking(true, activeBtn);
    try { window.localStorage.setItem(LANG_KEY, lang); } catch (e) { /* private mode */ }
  }

  /* ───────── Init ───────── */
  function init() {
    var stored = null;
    try { stored = window.localStorage.getItem(LANG_KEY); } catch (e) { /* ignore */ }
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
      var card = b.closest('#spotlight') ? spotCard : (b.closest('.slang-card') || null);
      if (!card) return;
      var rate = parseFloat(b.getAttribute('data-rate')) || 1.0;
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
