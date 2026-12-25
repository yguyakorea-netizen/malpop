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
    if (card) card.classList.toggle('is-speaking', on);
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
    stopPlayback();
    var text = PHRASES[phraseIdx].items[regionId].ko;
    var a = getAudio();
    if (!a) { speakWebSpeech(text, rate, btn); return; }

    var fb = { text: text, rate: rate, btn: btn };
    pendingFallback = fb;
    audioRate = rate;

    try { a.pause(); } catch (e) { /* ignore */ }
    a.src = clipUrl(phraseIdx, regionId);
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
