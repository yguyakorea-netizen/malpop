/* MalPop unified hub — 7-language switcher (EN/JA/ZH/ES/ID/VI/KO) + live 5-region Korean audio teaser (bundled MP3) */
(function () {
  'use strict';

  var LANG_KEY = 'malpop_hub_lang_v1';
  var LANGS = ['en', 'ja', 'zh', 'es', 'id', 'vi', 'ko'];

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
    es: {
      docTitle: 'MalPop — Habla coreano real y EN/ZH/JA en 1 minuto al día',
      docDesc: 'MalPop — prueba coreano real (100 dialectos regionales, 50 frases de supervivencia) y 말팝 (3,000 frases por situación, 300 patrones, 6 tutores de IA) en vivo en tu navegador. Web demo gratis — sin instalar ni registrarte.',
      heroEyebrow: 'NUEVO · Web demo en vivo — sin instalar nada',
      heroH1: 'Habla coreano real —<br><span class="hl">&amp; EN/ZH/JA —</span><br>en 1 minuto al día',
      heroSub: 'Coreano regional real (Seúl · Busan · Jeolla · Chungcheong · Jeju), 50 frases de supervivencia y 3,000 frases por situación para hablantes de español que aprenden EN / 中文 / 日本語. Prueba las dos apps aquí mismo, en tu navegador: sin instalar ni registrarte.',
      cta1Main: 'Probar MalPop Korean (Web)',
      cta1Sub: 'Para estudiantes globales · EN · 日本語 · 中文',
      cta2Main: 'Probar 말팝 (para coreanos)',
      cta2Sub: 'Para coreanos · EN · 中文 · 日本語',
      heroTrust: 'Vista previa web gratis · Sin registro · Funciona en navegadores de iPhone y Android',
      artCaption: 'Café hanok de Seúl · coreano de la vida real, sorbo a sorbo',
      artChip: '🎧 Toca para oír 5 regiones de Corea ↓',
      teaserKicker: 'PRUÉBALO YA · SIN INSTALAR',
      teaserTitle: '¡Seúl vs Busan vs Jeolla vs Chungcheong vs Jeju!',
      teaserSub: 'La misma frase, cinco sabores. Elige una frase, toca una región y pulsa play — el audio en coreano real suena en cualquier navegador, incluso dentro de apps.',
      teaserPick1: '1 · Elige una frase',
      teaserPick2: '2 · Elige una región',
      ttsNote: 'Clips de audio en coreano real — suenan en cualquier navegador, incluso en navegadores integrados.',
      play1x: 'Escuchar 1.0x',
      playSlow: '0.75x Lento',
      playing: 'Reproduciendo…',
      tapAgain: 'Toca otra vez para reproducir el audio',
      ttsUnsupported: 'Este navegador no puede reproducir audio — ¡lee la fonética en voz alta!',
      sPlay1x: '1.0x',
      sPlaySlow: '0.75x',
      slangKicker: 'SLANG VIRAL DE K-DRAMA · TOCA PARA OÍR',
      slangTitle: 'Reacciones virales de K-drama y slang',
      slangSub: 'Las 18 reacciones que se vuelven virales en cada K-drama y Reel. Toca una tarjeta y escucha coreano real — a 1.0x o 0.75x lento.',
      sg1Tag: 'OMG · Shock',
      sg1Meaning: '¡¿OMG, en serio?!',
      sg2Tag: 'Comodín',
      sg2Meaning: '¡Genial / No puede ser / Jackpot!',
      sg3Tag: 'De locos',
      sg3Meaning: 'De locos / No me lo creo (¡para lo bueno o lo salvaje!)',
      sg4Tag: 'Meme Gen-Z',
      sg4Meaning: 'Molesto pero graciosísimo (¡slang meme de la Gen-Z!)',
      sg5Tag: 'En serio',
      sg5Meaning: '¡Es de verdad / Es legítimo!',
      sg6Tag: 'Giro de guion',
      sg6Meaning: '¡En realidad me encanta! (energía de giro de guion)',
      cinemaKicker: 'VIBRA DE K-CINE · FRASES ORIGINALES',
      cinemaTitle: 'Vibra de K-cine — energía de frase de película',
      cinemaSub: 'Doce frases originales con mucha energía de K-drama (no son de ninguna película real). Tócalas y suéltalas con tu mejor voz de protagonista.',
      cn1Tag: 'Frase de cine #1',
      cn1Meaning: 'No te vayas. Todavía tengo algo que decirte.',
      cn2Tag: 'Frase de cine #2',
      cn2Meaning: 'Escucha con atención lo que estoy a punto de decir.',
      cn3Tag: 'Frase de cine #3',
      cn3Meaning: 'Eres el mejor giro de guion de mi vida.',
      cn4Tag: 'Frase de cine #4',
      cn4Meaning: 'Si nos volvemos a ver, no te dejaré ir.',
      randomTitle: '¿Te sientes con suerte? Saca una frase en coreano.',
      randomSub: 'Un toque elige un slang o una frase de K-cine y la reproduce en voz alta.',
      randomBtn: '¡Sorpréndeme!',
      slFilterAll: 'Todo (18)',
      slFilterOmg: 'OMG',
      slFilterFood: 'Comida y diversión',
      slFilterMood: 'Ánimo',
      slFilterTrend: 'Tendencia',
      cnFilterAll: 'Todo (12)',
      cnFilterRomance: 'Romance',
      cnFilterDrama: 'Drama',
      cnFilterComfort: 'Consuelo',
      showAllSlang: 'Ver los 18 ↓',
      showAllCinema: 'Ver las 12 ↓',
      showLess: 'Ver menos ↑',
      spotKicker: '🎲 Al azar',
      spotKindSlang: 'Slang viral',
      spotKindCinema: 'Vibra de K-cine',
      spotAgain: 'Otra más',
      spotPlay1x: 'Escuchar 1.0x',
      spotPlaySlow: '0.75x Lento',
      sg7Tag: 'Comida · Delicioso',
      sg7Meaning: 'JMT — ¡delicioso hasta el ridículo! (jerga casual entre amigos)',
      sg8Tag: 'Diversión · Adictivo',
      sg8Meaning: '¡Muy divertido / adictivamente bueno!',
      sg9Tag: 'Aburrido',
      sg9Meaning: 'Súper aburrido / nada gracioso',
      sg10Tag: 'Total · De acuerdo',
      sg10Meaning: '¡Total! ¡De acuerdo al 100%!',
      sg11Tag: 'Silencio incómodo',
      sg11Meaning: '¡Silencio incómodo de repente!',
      sg12Tag: 'Golpe de realidad',
      sg12Meaning: 'Me dio duro el golpe de realidad',
      sg13Tag: 'Lee el ambiente',
      sg13Meaning: '¡Lee el ambiente!',
      sg14Tag: 'En shock · Mente derretida',
      sg14Meaning: '¡Mente totalmente derretida / en shock!',
      sg15Tag: 'Vida productiva',
      sg15Meaning: 'Viviendo mi mejor vida productiva',
      sg16Tag: 'En plena forma',
      sg16Meaning: '¡On fire / en plena forma!',
      sg17Tag: 'Reseña honesta',
      sg17Meaning: 'Comprado con mi propio dinero — reseña honesta',
      sg18Tag: 'Suerte de protagonista',
      sg18Meaning: '¡Convirtiendo la mala suerte en suerte de protagonista!',
      cn5Tag: 'Thriller',
      cn5Meaning: 'Cuando salgas por esa puerta, nunca mires atrás.',
      cn6Tag: 'Romance',
      cn6Meaning: 'Solo por esta noche, ¿puedo quedarme a tu lado?',
      cn7Tag: 'Giro de guion',
      cn7Meaning: 'Yo lo sabía todo. Solo fingí que no.',
      cn8Tag: 'Consuelo',
      cn8Meaning: 'Llora si lo necesitas. Nadie está mirando.',
      cn9Tag: 'Regreso',
      cn9Meaning: '¿Te hice esperar? Ahora es mi turno.',
      cn10Tag: 'Amistad',
      cn10Meaning: 'Pase lo que pase, estoy de tu lado.',
      cn11Tag: 'Comedia',
      cn11Meaning: 'Espera un segundo — ¡esto se salió muchísimo del plan!',
      cn12Tag: 'Despedida',
      cn12Meaning: 'Cuídate mucho. No te preocupes por mí.',
      appsKicker: 'DOS APPS · UN SOLO LUGAR',
      appsTitle: 'Elige el MalPop que encaja contigo',
      appsSub: 'Ambas están en revisión en Google Play ahora — las web demos completas están abiertas para todos desde hoy.',
      c1Tag: 'PARA ESTUDIANTES GLOBALES',
      c1Live: 'EN VIVO · Web demo abierta',
      c1Desc: 'Coreano real que de verdad se oye en la calle — 100 dialectos regionales de Seúl a Jeju, 50 frases de supervivencia (café, viaje, K-drama, coqueteo y citas) y un modo para comparar 5 regiones.',
      c1F1: '100 dialectos regionales',
      c1F2: '50 frases de supervivencia — café, viaje, K-drama, coqueteo y citas',
      c1F3: 'Compara 5 regiones lado a lado',
      c1F4: 'Fonética fácil + escucha a 1.0x / 0.75x',
      btnDemo: 'Abrir web demo',
      btnPlay: 'Google Play · Beta cerrada',
      btnPrivacy: 'Política de privacidad',
      c1Note: '¿En iPhone? La web demo funciona hoy. La app iOS llegará pronto.',
      c2Tag: 'PARA HABLANTES DE COREANO',
      c2Desc: 'Habla inglés en solo 1 minuto al día con la tutora de IA Emily — 3,000 frases por situación y 300 patrones clave en inglés, chino y japonés, más un bucle de repetición en 3 pasos para que se quede grabado.',
      c2F1: '3,000 frases por situación',
      c2F2: '300 patrones clave',
      c2F3: '6 tutores de IA',
      c2F4: 'Bucle de repetición en 3 pasos: 1.0x → 0.75x → dilo tú',
      c2Note: 'Funciona en cualquier navegador de móvil — Android, iPhone, PC.',
      statusKicker: 'CÓMO VA TODO',
      statusTitle: 'Estado honesto — sin humo',
      s1Title: 'Web demos — ya disponibles',
      s1Text: 'Las dos apps funcionan completas en tu navegador: sin instalar, sin registro, sin pago.',
      s2Title: 'Google Play — en revisión · Beta cerrada abierta',
      s2Text: 'Las dos apps ya están enviadas y esperando revisión. Los enlaces de prueba de la Beta cerrada están arriba; cuando las aprueben, aquí aparecerán los enlaces de Play Store.',
      s3Title: 'iPhone — usa la web hoy',
      s3Text: 'Las apps iOS están en planes. Mientras tanto, las web demos funcionan genial en Safari — añádelas a tu pantalla de inicio.',
      footKorean: 'MalPop Korean — Web',
      footMalpop: '말팝 (MalPop) — Web',
      footPrivacyMalpop: 'Privacidad de 말팝',
      footContact: 'Contacto · yguyakorea@gmail.com'
    },
    id: {
      docTitle: 'MalPop — Ngobrol Bahasa Korea Asli & EN/ZH/JA dalam 1 Menit Sehari',
      docDesc: 'MalPop — coba bahasa Korea asli (100 dialek daerah, 50 frasa penting) dan 말팝 (3.000 kalimat situasi, 300 pola, 6 tutor AI) langsung di browser. Web demo gratis — tanpa instal, tanpa daftar.',
      heroEyebrow: 'BARU · Web demo langsung — tanpa instal',
      heroH1: 'Ngobrol Korea Asli —<br><span class="hl">&amp; EN/ZH/JA —</span><br>1 Menit Sehari',
      heroSub: 'Bahasa Korea daerah yang asli (Seoul · Busan · Jeolla · Chungcheong · Jeju), 50 frasa penting buat jalan-jalan, dan 3.000 kalimat situasi buat penutur bahasa Korea yang belajar EN / 中文 / 日本語. Coba dua aplikasinya langsung di browser — tanpa instal, tanpa daftar.',
      cta1Main: 'Coba MalPop Korean (Web)',
      cta1Sub: 'Untuk pelajar global · EN · 日本語 · 中文',
      cta2Main: 'Coba 말팝 (untuk orang Korea)',
      cta2Sub: 'Untuk orang Korea · EN · 中文 · 日本語',
      heroTrust: 'Pratinjau web gratis · Tanpa daftar · Jalan di browser iPhone & Android',
      artCaption: 'Kafe hanok Seoul · bahasa Korea sehari-hari, satu seruput sekali',
      artChip: '🎧 Ketuk buat dengar 5 daerah Korea ↓',
      teaserKicker: 'COBA SEKARANG · TANPA INSTAL',
      teaserTitle: 'Seoul vs Busan vs Jeolla vs Chungcheong vs Jeju!',
      teaserSub: 'Kalimat sama, lima rasa. Pilih kalimat, ketuk daerah, lalu tekan play — audio bahasa Korea asli muter di semua browser, bahkan di browser dalam aplikasi.',
      teaserPick1: '1 · Pilih kalimat',
      teaserPick2: '2 · Pilih daerah',
      ttsNote: 'Klip audio bahasa Korea asli — muter di semua browser, termasuk browser dalam aplikasi.',
      play1x: 'Dengar 1.0x',
      playSlow: '0.75x Pelan',
      playing: 'Memutar…',
      tapAgain: 'Ketuk lagi buat memutar audio',
      ttsUnsupported: 'Browser ini nggak bisa mutar audio — baca fonetiknya keras-keras ya!',
      sPlay1x: '1.0x',
      sPlaySlow: '0.75x',
      slangKicker: 'SLANG VIRAL K-DRAMA · KETUK BUAT DENGAR',
      slangTitle: 'Reaksi Slang & K-Drama yang Viral',
      slangSub: '18 reaksi yang selalu viral di tiap K-drama dan Reel. Ketuk kartunya dan dengar bahasa Korea asli — 1.0x atau 0.75x pelan.',
      sg1Tag: 'OMG · Kaget',
      sg1Meaning: 'OMG, serius?!',
      sg2Tag: 'Serbaguna',
      sg2Meaning: 'Keren / Masa sih / Jackpot!',
      sg3Tag: 'Gila',
      sg3Meaning: 'Gila / Nggak bisa dipercaya (bagus ATAU parah!)',
      sg4Tag: 'Meme Gen-Z',
      sg4Meaning: 'Kesel tapi ngakak (slang meme Gen-Z!)',
      sg5Tag: 'Beneran',
      sg5Meaning: 'Ini beneran / Asli!',
      sg6Tag: 'Plot twist',
      sg6Meaning: 'Justru aku suka! (energi plot twist)',
      cinemaKicker: 'VIBE K-CINEMA · KALIMAT ORISINIL',
      cinemaTitle: 'Vibe K-Cinema — Energi Kalimat Film',
      cinemaSub: 'Dua belas kalimat orisinal penuh energi K-drama (bukan dari film beneran). Ketuk dan ucapkan dengan suara tokoh utama terbaikmu.',
      cn1Tag: 'Kalimat Film #1',
      cn1Meaning: 'Jangan pergi. Aku masih ada yang mau bilang.',
      cn2Tag: 'Kalimat Film #2',
      cn2Meaning: 'Dengerin baik-baik yang mau aku bilang.',
      cn3Tag: 'Kalimat Film #3',
      cn3Meaning: 'Kamu plot twist terbaik dalam hidupku.',
      cn4Tag: 'Kalimat Film #4',
      cn4Meaning: 'Kalau ketemu lagi, aku nggak bakal melepasmu.',
      randomTitle: 'Lagi hoki? Coba cabut satu kalimat Korea.',
      randomSub: 'Sekali ketuk, satu slang atau kalimat K-cinema dipilih dan langsung dibacakan.',
      randomBtn: 'Kejutkan aku!',
      slFilterAll: 'Semua (18)',
      slFilterOmg: 'OMG',
      slFilterFood: 'Makanan & Seru',
      slFilterMood: 'Mood',
      slFilterTrend: 'Tren',
      cnFilterAll: 'Semua (12)',
      cnFilterRomance: 'Romantis',
      cnFilterDrama: 'Drama',
      cnFilterComfort: 'Menenangkan',
      showAllSlang: 'Tampilkan 18 ↓',
      showAllCinema: 'Tampilkan 12 ↓',
      showLess: 'Lihat lebih sedikit ↑',
      spotKicker: '🎲 Pilihan acak',
      spotKindSlang: 'Slang Viral',
      spotKindCinema: 'Vibe K-Cinema',
      spotAgain: 'Coba lagi',
      spotPlay1x: 'Dengar 1.0x',
      spotPlaySlow: '0.75x Pelan',
      sg7Tag: 'Makanan · Enak',
      sg7Meaning: 'JMT — enak banget sampai nggak masuk akal! (slang santai buat teman dekat)',
      sg8Tag: 'Seru · Nagih',
      sg8Meaning: 'Seru banget / nagih parah!',
      sg9Tag: 'Bosen',
      sg9Meaning: 'Boring banget / nggak lucu',
      sg10Tag: 'Fakta · Setuju',
      sg10Meaning: 'Fakta! Setuju banget!',
      sg11Tag: 'Canggung mendadak',
      sg11Meaning: 'Tiba-tiba sepi canggung!',
      sg12Tag: 'Sadar kenyataan',
      sg12Meaning: 'Kena tampar kenyataan banget',
      sg13Tag: 'Baca situasi',
      sg13Meaning: 'Baca situasi dong!',
      sg14Tag: 'Syok · Otak ngeblank',
      sg14Meaning: 'Otak ngeblank total / syok!',
      sg15Tag: 'Hidup produktif',
      sg15Meaning: 'Jalani hidup produktif terbaikku',
      sg16Tag: 'Puncak performa',
      sg16Meaning: 'Lagi on fire / puncak performa!',
      sg17Tag: 'Review jujur',
      sg17Meaning: 'Beli pakai uang sendiri — review jujur',
      sg18Tag: 'Hoki tokoh utama',
      sg18Meaning: 'Ubah nasib sial jadi hoki tokoh utama!',
      cn5Tag: 'Thriller',
      cn5Meaning: 'Begitu keluar dari sini, jangan pernah menoleh ke belakang.',
      cn6Tag: 'Romantis',
      cn6Meaning: 'Cuma buat malam ini, boleh aku di sampingmu?',
      cn7Tag: 'Plot twist',
      cn7Meaning: 'Aku tahu semuanya. Cuma pura-pura nggak tahu.',
      cn8Tag: 'Menenangkan',
      cn8Meaning: 'Nangis aja kalau perlu. Nggak ada yang lihat.',
      cn9Tag: 'Comeback',
      cn9Meaning: 'Bikin nunggu? Sekarang giliranku.',
      cn10Tag: 'Persahabatan',
      cn10Meaning: 'Apa pun yang terjadi, aku di pihakmu.',
      cn11Tag: 'Komedi',
      cn11Meaning: 'Sebentar — ini jauh banget dari rencana!',
      cn12Tag: 'Perpisahan',
      cn12Meaning: 'Jaga diri baik-baik. Jangan khawatirin aku.',
      appsKicker: 'DUA APLIKASI · SATU RUMAH',
      appsTitle: 'Pilih MalPop yang cocok buatmu',
      appsSub: 'Keduanya sedang direview Google Play — web demo lengkapnya terbuka buat semua orang hari ini.',
      c1Tag: 'UNTUK PELAJAR GLOBAL',
      c1Live: 'LIVE · Web demo terbuka',
      c1Desc: 'Bahasa Korea asli yang beneran kedengaran di jalanan — 100 dialek daerah dari Seoul sampai Jeju, 50 frasa penting (kafe, jalan-jalan, K-drama, gombal & PDKT), dan mode banding 5 daerah.',
      c1F1: '100 dialek daerah',
      c1F2: '50 frasa penting — kafe, jalan-jalan, K-drama, gombal & PDKT',
      c1F3: 'Bandingin 5 daerah berdampingan',
      c1F4: 'Fonetik gampang + dengar 1.0x / 0.75x',
      btnDemo: 'Buka Web Demo',
      btnPlay: 'Google Play · Closed Beta',
      btnPrivacy: 'Kebijakan Privasi',
      c1Note: 'Pakai iPhone? Web demo jalan hari ini. Aplikasi iOS segera hadir.',
      c2Tag: 'UNTUK PENUTUR BAHASA KOREA',
      c2Desc: 'Lancar bahasa Inggris cuma 1 menit sehari bareng tutor AI Emily — 3.000 kalimat situasi dan 300 pola inti dalam bahasa Inggris, Mandarin, dan Jepang, plus loop ulang 3 langkah biar nempel.',
      c2F1: '3.000 kalimat situasi',
      c2F2: '300 pola inti',
      c2F3: '6 tutor AI',
      c2F4: 'Loop ulang 3 langkah: 1.0x → 0.75x → ucapkan',
      c2Note: 'Jalan di browser HP apa aja — Android, iPhone, PC.',
      statusKicker: 'POSISI SEKARANG',
      statusTitle: 'Status jujur — tanpa lebay',
      s1Title: 'Web demo — sudah live',
      s1Text: 'Dua aplikasi jalan penuh di browser: tanpa instal, tanpa daftar, tanpa bayar.',
      s2Title: 'Google Play — sedang direview · Closed Beta terbuka',
      s2Text: 'Dua aplikasi sudah dikirim dan menunggu review. Link tes Closed Beta ada di atas; begitu disetujui, link Play Store akan menggantikannya di sini.',
      s3Title: 'iPhone — pakai web dulu hari ini',
      s3Text: 'Aplikasi iOS sedang direncanakan. Sementara itu, web demo jalan mulus di Safari — tambahkan ke layar utama.',
      footKorean: 'MalPop Korean — Web',
      footMalpop: '말팝 (MalPop) — Web',
      footPrivacyMalpop: 'Privasi 말팝',
      footContact: 'Kontak · yguyakorea@gmail.com'
    },
    vi: {
      docTitle: 'MalPop — Nói tiếng Hàn thật & EN/ZH/JA mỗi ngày 1 phút',
      docDesc: 'MalPop — trải nghiệm tiếng Hàn thật (100 phương ngữ vùng miền, 50 câu sinh tồn) và 말팝 (3.000 câu theo tình huống, 300 mẫu câu, 6 gia sư AI) ngay trên trình duyệt. Web demo miễn phí — không cần cài đặt, không cần đăng ký.',
      heroEyebrow: 'MỚI · Web demo trực tiếp — không cần cài đặt',
      heroH1: 'Nói tiếng Hàn thật —<br><span class="hl">&amp; EN/ZH/JA —</span><br>mỗi ngày 1 phút',
      heroSub: 'Tiếng Hàn vùng miền thật (Seoul · Busan · Jeolla · Chungcheong · Jeju), 50 câu sinh tồn và 3.000 câu theo tình huống dành cho người nói tiếng Hàn đang học EN / 中文 / 日本語. Thử cả hai ứng dụng ngay trên trình duyệt — không cần cài đặt, không cần đăng ký.',
      cta1Main: 'Thử MalPop Korean (Web)',
      cta1Sub: 'Cho người học toàn cầu · EN · 日本語 · 中文',
      cta2Main: 'Thử 말팝 (cho người Hàn)',
      cta2Sub: 'Dành cho người Hàn · EN · 中文 · 日本語',
      heroTrust: 'Xem trước web miễn phí · Không cần đăng ký · Chạy trên trình duyệt iPhone & Android',
      artCaption: 'Quán cà phê hanok ở Seoul · tiếng Hàn đời thực, từng ngụm một',
      artChip: '🎧 Chạm để nghe 5 vùng miền Hàn Quốc ↓',
      teaserKicker: 'THỬ NGAY · KHÔNG CẦN CÀI ĐẶT',
      teaserTitle: 'Seoul vs Busan vs Jeolla vs Chungcheong vs Jeju!',
      teaserSub: 'Cùng một câu, năm sắc thái. Chọn một câu, chạm một vùng và nhấn phát — âm thanh tiếng Hàn thật phát được trên mọi trình duyệt, kể cả trình duyệt trong ứng dụng.',
      teaserPick1: '1 · Chọn một câu',
      teaserPick2: '2 · Chọn một vùng',
      ttsNote: 'Đoạn âm thanh tiếng Hàn thật — phát được trên mọi trình duyệt, kể cả trình duyệt trong ứng dụng.',
      play1x: 'Nghe 1.0x',
      playSlow: '0.75x Chậm',
      playing: 'Đang phát…',
      tapAgain: 'Chạm lại để phát âm thanh',
      ttsUnsupported: 'Trình duyệt này không phát được âm thanh — hãy đọc to phần phiên âm lên nhé!',
      sPlay1x: '1.0x',
      sPlaySlow: '0.75x',
      slangKicker: 'TIẾNG LÓNG K-DRAMA VIRAL · CHẠM ĐỂ NGHE',
      slangTitle: 'Phản ứng tiếng lóng & K-drama gây sốt',
      slangSub: '18 phản ứng khiến mọi K-drama và Reel bùng nổ. Chạm vào thẻ và nghe tiếng Hàn thật — 1.0x hoặc 0.75x chậm.',
      sg1Tag: 'OMG · Sốc',
      sg1Meaning: 'Trời ơi, thật á?!',
      sg2Tag: 'Đa năng',
      sg2Meaning: 'Tuyệt vời / Không thể tin nổi / Trúng lớn!',
      sg3Tag: 'Điên rồ',
      sg3Meaning: 'Điên rồ / Không thể tin nổi (tốt hay dữ dội đều dùng!)',
      sg4Tag: 'Meme Gen Z',
      sg4Meaning: 'Tức mà buồn cười (tiếng lóng meme Gen Z!)',
      sg5Tag: 'Thật lòng',
      sg5Meaning: 'Đồ xịn thật đấy / Chuẩn luôn!',
      sg6Tag: 'Lật kịch bản',
      sg6Meaning: 'Thật ra tôi thích đấy! (năng lượng lật kịch bản)',
      cinemaKicker: 'CHẤT K-CINEMA · LỜI THOẠI GỐC',
      cinemaTitle: 'Chất K-Cinema — Năng lượng lời thoại điện ảnh',
      cinemaSub: 'Mười hai câu thoại gốc đậm chất K-drama (không lấy từ phim thật nào). Chạm và thả hồn với giọng nhân vật chính đỉnh nhất của bạn.',
      cn1Tag: 'Thoại phim #1',
      cn1Meaning: 'Đừng đi. Tôi vẫn còn điều muốn nói.',
      cn2Tag: 'Thoại phim #2',
      cn2Meaning: 'Hãy nghe kỹ những gì tôi sắp nói.',
      cn3Tag: 'Thoại phim #3',
      cn3Meaning: 'Bạn là cú lật kịch bản tuyệt nhất đời tôi.',
      cn4Tag: 'Thoại phim #4',
      cn4Meaning: 'Nếu gặp lại, tôi sẽ không để bạn đi nữa.',
      randomTitle: 'Hôm nay gặp may? Bốc thăm một câu tiếng Hàn nào.',
      randomSub: 'Một chạm sẽ chọn một câu tiếng lóng hoặc lời thoại K-cinema và đọc to lên.',
      randomBtn: 'Cho tôi bất ngờ!',
      slFilterAll: 'Tất cả (18)',
      slFilterOmg: 'OMG',
      slFilterFood: 'Ăn uống & Vui chơi',
      slFilterMood: 'Tâm trạng',
      slFilterTrend: 'Xu hướng',
      cnFilterAll: 'Tất cả (12)',
      cnFilterRomance: 'Lãng mạn',
      cnFilterDrama: 'Chính kịch',
      cnFilterComfort: 'Chữa lành',
      showAllSlang: 'Xem tất cả 18 ↓',
      showAllCinema: 'Xem tất cả 12 ↓',
      showLess: 'Thu gọn ↑',
      spotKicker: '🎲 Bốc thăm',
      spotKindSlang: 'Tiếng lóng viral',
      spotKindCinema: 'Chất K-Cinema',
      spotAgain: 'Câu khác',
      spotPlay1x: 'Nghe 1.0x',
      spotPlaySlow: '0.75x Chậm',
      sg7Tag: 'Đồ ăn · Ngon tuyệt',
      sg7Meaning: 'JMT — ngon tới mức không tin nổi! (tiếng lóng thân mật)',
      sg8Tag: 'Vui · Gây nghiện',
      sg8Meaning: 'Vui cực / hay gây nghiện!',
      sg9Tag: 'Chán',
      sg9Meaning: 'Chán cực / không buồn cười',
      sg10Tag: 'Chuẩn · Đồng ý',
      sg10Meaning: 'Chuẩn luôn! Đồng ý 100%!',
      sg11Tag: 'Im lặng ngại ngùng',
      sg11Meaning: 'Tự nhiên im lặng ngại ngùng!',
      sg12Tag: 'Thức tỉnh thực tại',
      sg12Meaning: 'Thực tại giáng một đòn đau',
      sg13Tag: 'Đọc không khí',
      sg13Meaning: 'Đọc không khí đi!',
      sg14Tag: 'Sốc · Đơ não',
      sg14Meaning: 'Đơ toàn tập / sốc nặng!',
      sg15Tag: 'Sống kỷ luật',
      sg15Meaning: 'Sống phiên bản kỷ luật nhất của mình',
      sg16Tag: 'Phong độ đỉnh',
      sg16Meaning: 'Bùng nổ / phong độ đỉnh cao!',
      sg17Tag: 'Review thật lòng',
      sg17Meaning: 'Tự bỏ tiền mua — review thật lòng',
      sg18Tag: 'May mắn nhân vật chính',
      sg18Meaning: 'Biến vận rủi thành may mắn nhân vật chính!',
      cn5Tag: 'Giật gân',
      cn5Meaning: 'Bước ra khỏi đây rồi, tuyệt đối đừng ngoảnh lại.',
      cn6Tag: 'Lãng mạn',
      cn6Meaning: 'Chỉ đêm nay thôi, tôi ở bên cạnh bạn được không?',
      cn7Tag: 'Lật kịch bản',
      cn7Meaning: 'Tôi biết hết rồi. Chỉ giả vờ không biết thôi.',
      cn8Tag: 'Chữa lành',
      cn8Meaning: 'Muốn khóc thì cứ khóc. Không ai nhìn đâu.',
      cn9Tag: 'Tái xuất',
      cn9Meaning: 'Đợi lâu rồi nhỉ? Giờ đến lượt tôi.',
      cn10Tag: 'Tình bạn',
      cn10Meaning: 'Dù có chuyện gì, tôi vẫn đứng về phía bạn.',
      cn11Tag: 'Hài hước',
      cn11Meaning: 'Khoan đã — cái này lệch kế hoạch ban đầu quá trời!',
      cn12Tag: 'Tạm biệt',
      cn12Meaning: 'Giữ gìn sức khỏe nhé. Đừng lo cho tôi.',
      appsKicker: 'HAI ỨNG DỤNG · MỘT NHÀ',
      appsTitle: 'Chọn MalPop hợp với bạn',
      appsSub: 'Cả hai đang được Google Play xét duyệt — web demo đầy đủ mở cho mọi người ngay hôm nay.',
      c1Tag: 'CHO NGƯỜI HỌC TOÀN CẦU',
      c1Live: 'ĐANG MỞ · Web demo',
      c1Desc: 'Tiếng Hàn thật bạn nghe thấy trên phố — 100 phương ngữ từ Seoul đến Jeju, 50 câu sinh tồn (cà phê, du lịch, K-drama, tán tỉnh & hẹn hò) và chế độ so sánh 5 vùng miền.',
      c1F1: '100 phương ngữ vùng miền',
      c1F2: '50 câu sinh tồn — cà phê, du lịch, K-drama, tán tỉnh & hẹn hò',
      c1F3: 'So sánh 5 vùng miền cạnh nhau',
      c1F4: 'Phiên âm dễ hiểu + nghe 1.0x / 0.75x',
      btnDemo: 'Mở Web Demo',
      btnPlay: 'Google Play · Beta kín',
      btnPrivacy: 'Chính sách bảo mật',
      c1Note: 'Dùng iPhone? Web demo dùng được ngay. Ứng dụng iOS sắp ra mắt.',
      c2Tag: 'CHO NGƯỜI NÓI TIẾNG HÀN',
      c2Desc: 'Nói tiếng Anh chỉ với 1 phút mỗi ngày cùng gia sư AI Emily — 3.000 câu theo tình huống và 300 mẫu câu cốt lõi bằng tiếng Anh, tiếng Trung và tiếng Nhật, kèm vòng lặp 3 bước để nhớ lâu.',
      c2F1: '3.000 câu theo tình huống',
      c2F2: '300 mẫu câu cốt lõi',
      c2F3: '6 gia sư AI',
      c2F4: 'Vòng lặp 3 bước: 1.0x → 0.75x → nói theo',
      c2Note: 'Chạy trên mọi trình duyệt điện thoại — Android, iPhone, PC.',
      statusKicker: 'TÌNH HÌNH HIỆN TẠI',
      statusTitle: 'Trạng thái thật lòng — không nói quá',
      s1Title: 'Web demo — đang chạy',
      s1Text: 'Cả hai ứng dụng chạy đầy đủ trên trình duyệt: không cài đặt, không đăng ký, không thanh toán.',
      s2Title: 'Google Play — đang xét duyệt · Beta kín mở',
      s2Text: 'Cả hai ứng dụng đã gửi và đang chờ xét duyệt. Link thử nghiệm Beta kín ở trên; khi được duyệt, link Play Store sẽ thay vào đây.',
      s3Title: 'iPhone — dùng web ngay hôm nay',
      s3Text: 'Ứng dụng iOS đang trong kế hoạch. Trong lúc đó, web demo chạy mượt trên Safari — hãy thêm vào màn hình chính.',
      footKorean: 'MalPop Korean — Web',
      footMalpop: '말팝 (MalPop) — Web',
      footPrivacyMalpop: 'Quyền riêng tư 말팝',
      footContact: 'Liên hệ · yguyakorea@gmail.com'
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

  var HTML_LANG = { en: 'en', ja: 'ja', zh: 'zh-Hant', es: 'es', id: 'id', vi: 'vi', ko: 'ko' };

  /* ───────── Teaser data — verbatim from play-apps/malpop-korean/www/data-dialects.js ───────── */
  var REGION_ORDER = ['seoul', 'gyeongsang', 'jeolla', 'chungcheong', 'jeju'];
  var REGIONS = {
    seoul: {
      cls: 'r-seoul', flag: '🏙️',
      name: { en: 'Seoul · Standard', ja: 'ソウル・標準語', zh: '首爾・標準語', ko: '서울 · 표준어', es: 'Seúl · Estándar', id: 'Seoul · Standar', vi: 'Seoul · Chuẩn' },
      vibe: { en: 'Clean & neutral', ja: 'きれいで中立', zh: '乾淨中性', ko: '깔끔하고 표준적인 말투', es: 'Claro y neutro', id: 'Bersih & netral', vi: 'Gọn gàng & trung tính' }
    },
    gyeongsang: {
      cls: 'r-busan', flag: '🌊',
      name: { en: 'Busan · Gyeongsang', ja: '釜山・慶尚道', zh: '釜山・慶尚道', ko: '부산 · 경상도', es: 'Busan · Gyeongsang', id: 'Busan · Gyeongsang', vi: 'Busan · Gyeongsang' },
      vibe: { en: 'Bold & warm-hearted', ja: '直球で心は熱い', zh: '直率又熱情', ko: '시원하고 정감 있는 말투', es: 'Directo y cálido', id: 'Blak-blakan & hangat', vi: 'Thẳng thắn & ấm áp' }
    },
    jeolla: {
      cls: 'r-jeolla', flag: '🌾',
      name: { en: 'Jeolla', ja: '全羅道', zh: '全羅道', ko: '전라도', es: 'Jeolla', id: 'Jeolla', vi: 'Jeolla' },
      vibe: { en: 'Melodic & affectionate', ja: 'おだやかで情が深い', zh: '柔和又深情', ko: '정겹고 구수한 전라도 말투', es: 'Melódico y cariñoso', id: 'Lembut & penuh sayang', vi: 'Ngọt ngào & trìu mến' }
    },
    chungcheong: {
      cls: 'r-chungcheong', flag: '🍃',
      name: { en: 'Chungcheong', ja: '忠清道', zh: '忠清道', ko: '충청도', es: 'Chungcheong', id: 'Chungcheong', vi: 'Chungcheong' },
      vibe: { en: 'Slow & easygoing', ja: 'のんびりマイペース', zh: '慢悠悠又從容', ko: '느긋하고 여유로운 충청도 말투', es: 'Lento y relajado', id: 'Lambat & santai', vi: 'Chậm rãi & thong thả' }
    },
    jeju: {
      cls: 'r-jeju', flag: '🍊',
      name: { en: 'Jeju', ja: '済州島', zh: '濟州島', ko: '제주', es: 'Jeju', id: 'Jeju', vi: 'Jeju' },
      vibe: { en: 'Soft island speech', ja: '島のやわらかな言葉', zh: '溫柔的島嶼腔', ko: '정겹고 독특한 섬 사투리', es: 'Habla suave de isla', id: 'Halus khas pulau', vi: 'Giọng đảo nhẹ nhàng' }
    }
  };

  var PHRASES = [
    {
      emoji: '🍚', clip: 'set1',
      label: { en: 'Have you eaten?', ja: 'ご飯食べた？', zh: '吃飯了嗎？', ko: '밥 먹었어?', es: '¿Ya comiste?', id: 'Udah makan?', vi: 'Bạn ăn cơm chưa?' },
      items: {
        seoul: { ko: '밥 먹었어요?', easy: 'bop mug-uh-ssuh-yo?', kana: 'パプ モゴッソヨ？', zhPhon: '帕普 莫勾搜喲？', roman: 'bap meogeosseoyo?', en: 'Have you eaten?', ja: 'ご飯食べた？', zh: '吃飯了嗎？', es: '¿Ya comiste?', id: 'Udah makan?', vi: 'Bạn ăn cơm chưa?', standard: '밥 먹었어요?' },
        gyeongsang: { ko: '밥 뭇나?', easy: 'bop moot-nah?', kana: 'パプ ムンナ？', zhPhon: '帕普 穆納？', roman: 'bap mutna?', en: 'Have you eaten?', ja: 'ご飯食べた？', zh: '吃飯了嗎？', es: '¿Ya comiste?', id: 'Udah makan?', vi: 'Bạn ăn cơm chưa?', standard: '밥 먹었어요?' },
        jeolla: { ko: '밥 묵었어?', easy: 'bop mug-uh-suh?', kana: 'パプ ムゴッソ？', zhPhon: '帕普 穆勾搜？', roman: 'bap mugeosseo?', en: 'Have you eaten?', ja: 'ご飯食べた？', zh: '吃飯了嗎？', es: '¿Ya comiste?', id: 'Udah makan?', vi: 'Bạn ăn cơm chưa?', standard: '밥 먹었어요?' },
        chungcheong: { ko: '밥 먹었슈?', easy: 'bop mug-uh-ssyoo?', kana: 'パプ モゴッシュ？', zhPhon: '帕普 莫勾修？', roman: 'bap meogeossyu?', en: 'Have you eaten?', ja: 'ご飯食べた？', zh: '吃飯了嗎？', es: '¿Ya comiste?', id: 'Udah makan?', vi: 'Bạn ăn cơm chưa?', standard: '밥 먹었어요?' },
        jeju: { ko: '밥 먹었수과?', easy: 'bop mug-uh-ssu-gwah?', kana: 'パプ モゴッスグァ？', zhPhon: '帕普 莫勾蘇瓜？', roman: 'bap meogeotsugwa?', en: 'Have you eaten?', ja: 'ご飯食べた？', zh: '吃飯了嗎？', es: '¿Ya comiste?', id: 'Udah makan?', vi: 'Bạn ăn cơm chưa?', standard: '밥 먹었어요?' }
      }
    },
    {
      emoji: '😱', clip: 'set2',
      label: { en: 'Really? No way!', ja: '本当？ありえない！', zh: '真的？不可能！', ko: '진짜? 말도 안 돼!', es: '¿En serio? ¡No puede ser!', id: 'Serius? Masa sih!', vi: 'Thật á? Không thể nào!' },
      items: {
        seoul: { ko: '진짜예요? 말도 안 돼!', easy: 'jeen-jjah-yeh-yo? mahl-doh ahn dwel!', kana: 'チンチャエヨ？ マルト アン トゥェ！', zhPhon: '金佳耶喲？ 馬爾多 安 德韋！', roman: 'jinjjayeyo? maldo an dwae!', en: 'Really? No way!', ja: '本当？ありえない！', zh: '真的？不可能！', es: '¿En serio? ¡No puede ser!', id: 'Serius? Masa sih!', vi: 'Thật á? Không thể nào!', standard: '진짜예요? 말도 안 돼!' },
        gyeongsang: { ko: '뭐라노? 말도 안 된다!', easy: 'mwuh-rah-noh? mahl-doh ahn dwen-dah!', kana: 'ムォラノ？ マルト アン トゥェンダ！', zhPhon: '穆沃拉諾？ 馬爾多 安 德溫達！', roman: 'mworano? maldo an doenda!', en: 'Really? No way!', ja: '何て？ありえない！', zh: '什麼？不可能！', es: '¿En serio? ¡No puede ser!', id: 'Serius? Masa sih!', vi: 'Thật á? Không thể nào!', standard: '진짜예요? 말도 안 돼!' },
        jeolla: { ko: '뭐시여? 말도 안 된당!', easy: 'mwuh-shee-yuh? mahl-doh ahn dwen-dahng!', kana: 'ムォシヨ？ マルト アン トェンダン！', zhPhon: '穆沃西耶？ 馬爾多 安 德溫當！', roman: 'mwosiyo? maldo an doendang!', en: 'Really? No way!', ja: '何それ？ありえない！', zh: '什麼？不可能！', es: '¿En serio? ¡No puede ser!', id: 'Serius? Masa sih!', vi: 'Thật á? Không thể nào!', standard: '진짜예요? 말도 안 돼!' },
        chungcheong: { ko: '진짜여유? 말도 안 되네유.', easy: 'jeen-jjah-yuh-yoo? mahl-doh ahn dweh-neh-yoo.', kana: 'チンチャヨユ？ マルト アン トェネユ。', zhPhon: '金佳耶尤？ 馬爾多 安 德韋內尤。', roman: 'jinjjayeoyu? maldo an doineyu.', en: 'Really? No way!', ja: '本当？ありえないね。', zh: '真的？真不敢相信。', es: '¿En serio? ¡No puede ser!', id: 'Serius? Masa sih!', vi: 'Thật á? Không thể nào!', standard: '진짜예요? 말도 안 돼!' },
        jeju: { ko: '진짜꽈? 말도 안 되수다.', easy: 'jeen-jjah-kkwah? mahl-doh ahn dweh-soo-dah.', kana: 'チンチャッカ？ マルト アン トゥェスダ。', zhPhon: '金佳瓜？ 馬爾多 安 德韋蘇達。', roman: 'jinjjakkwa? maldo an doesuda.', en: 'Really? No way!', ja: '本当？ありえないです。', zh: '真的？太扯了吧。', es: '¿En serio? ¡No puede ser!', id: 'Serius? Masa sih!', vi: 'Thật á? Không thể nào!', standard: '진짜예요? 말도 안 돼!' }
      }
    },
    {
      emoji: '🤔', clip: 'set3',
      label: { en: 'What are you doing?', ja: '今何してるの？', zh: '你現在在幹嘛？', ko: '지금 뭐 해?', es: '¿Qué estás haciendo?', id: 'Lagi ngapain?', vi: 'Bạn đang làm gì đấy?' },
      items: {
        seoul: { ko: '지금 뭐 하는 거예요?', easy: 'jee-geum mwuh hah-neun guh-yeh-yo?', kana: 'チグム ムォ ハヌン コエヨ？', zhPhon: '吉根 穆沃 哈嫩 勾耶喲？', roman: 'jigeum mwo haneun geoyeyo?', en: 'What are you doing right now?', ja: '今何してるの？', zh: '你現在在幹嘛？', es: '¿Qué estás haciendo ahora?', id: 'Lagi ngapain sekarang?', vi: 'Bạn đang làm gì bây giờ?', standard: '지금 뭐 하는 거예요?' },
        gyeongsang: { ko: '지금 뭐하노?', easy: 'jee-geum mwuh-hah-noh?', kana: 'チグム ムォハノ？', zhPhon: '吉根 穆沃哈諾？', roman: 'jigeum mwohano?', en: 'What are you doing right now?', ja: '今何してるの？', zh: '現在在幹嘛？', es: '¿Qué estás haciendo ahora?', id: 'Lagi ngapain sekarang?', vi: 'Bạn đang làm gì bây giờ?', standard: '지금 뭐 하는 거예요?' },
        jeolla: { ko: '지금 뭐하시여?', easy: 'jee-geum mwuh-hah-shee-yuh?', kana: 'チグム ムォハシヨ？', zhPhon: '吉根 穆沃哈西耶？', roman: 'jigeum mwohasyeo?', en: 'What are you doing right now?', ja: '今何してるの？', zh: '現在在幹嘛？', es: '¿Qué estás haciendo ahora?', id: 'Lagi ngapain sekarang?', vi: 'Bạn đang làm gì bây giờ?', standard: '지금 뭐 하는 거예요?' },
        chungcheong: { ko: '지금 뭐하슈?', easy: 'jee-geum mwuh-hah-syoo?', kana: 'チグム ムォハシュ？', zhPhon: '吉根 穆沃哈修？', roman: 'jigeum mwohasyu?', en: 'What are you doing right now?', ja: '今何してるの？', zh: '現在在幹嘛？', es: '¿Qué estás haciendo ahora?', id: 'Lagi ngapain sekarang?', vi: 'Bạn đang làm gì bây giờ?', standard: '지금 뭐 하는 거예요?' },
        jeju: { ko: '지금 뭐하우꽈?', easy: 'jee-geum mwuh-hah-oo-kkwah?', kana: 'チグム ムォハウッカ？', zhPhon: '吉根 穆沃哈烏瓜？', roman: 'jigeum mwohaukkwa?', en: 'What are you doing right now?', ja: '今何してるの？', zh: '現在在幹嘛？', es: '¿Qué estás haciendo ahora?', id: 'Lagi ngapain sekarang?', vi: 'Bạn đang làm gì bây giờ?', standard: '지금 뭐 하는 거예요?' }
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
