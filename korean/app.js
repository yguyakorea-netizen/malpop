/* MalPop Korean — prototype app logic (EN | 日本語 | 中文)
   Data: data-dialects.js (100 expressions, 5 regions, 20 compare sets)
         data-survival.js (50 survival expressions, 5 categories, 3 free + 7 pro)
         ../catalog-data.js (100 viral slang + 60 original K-cinema lines, 160 bundled MP3s in ../assets/audio/)
*/
(function () {
  'use strict';

  var D = window.MALPOP_KR_DIALECTS;
  var S = window.MALPOP_KR_SURVIVAL;
  var CAT = window.MALPOP_CATALOG || null;
  if (!D || !S) { console.error('MalPop Korean: data files failed to load'); return; }

  var LS_PHON = 'malpop_kr_phon_v1';
  var LS_LANG = 'malpop_kr_lang_v1';
  var LS_REPEAT = 'malpop_kr_repeat_v1';
  var LS_STREAK = 'malpop_kr_streak_v1';

  /* ───────── i18n ───────── */
  var I18N = {
    en: {
      docTitle: 'MalPop Korean — Learn Real Korean & Regional Dialects',
      heroTitle: 'Speak real Korean,<br>one pop at a time.',
      heroSub: '100 regional dialects · 50 survival phrases · 100 slang · 60 K-cinema',
      phonTitle: 'Easy Phonetic',
      phonSample: '“bop moot-nah?” style',
      tabDialects: 'Real Dialects (100)',
      tabSurvival: 'Survival Korean (50)',
      tabCompare: 'Compare Regions',
      tabSlang: 'Slang (100)',
      tabCinema: 'Cinema (60)',
      metaHintDialect: 'Tap 🔊 to hear it',
      metaHintSurvival: 'First 3 free in every category',
      metaHintSlang: 'Tap ▶ to hear it · 1.0x / 0.75x',
      metaHintCinema: 'Tap ▶ to hear it · 1.0x / 0.75x',
      emptyDialect: 'No expressions match those filters.',
      emptySlang: 'No slang matches that filter.',
      emptyCinema: 'No cinema lines match that mood.',
      slAll: 'All (100)',
      slOmg: 'OMG',
      slFood: 'Food & Fun',
      slMood: 'Mood',
      slTrend: 'Trend',
      cnAll: 'All (60)',
      cnRomance: 'Romance',
      cnDrama: 'Drama',
      cnComfort: 'Comfort',
      cinemaNote: 'Original lines — not from any real movie',
      toastPackFail: 'Audio didn’t play — tap again.',
      compareTitle: 'Same phrase, five flavors',
      compareIntro: 'Tap any phrase to see how <b>Seoul · Busan · Jeolla · Chungcheong · Jeju</b> say the exact same thing.',
      footNote: 'MalPop Korean · Prototype preview — no real payments',
      all: 'All',
      tipTag: 'TIP',
      actListen: '▶ 1.0x Listen',
      actSlow: '🐢 0.75x Slow',
      actRepeat: '🔁 Repeat 3×',
      listen: 'Listen',
      streakOne: '🔥 Day 1 streak',
      streakMany: function (n) { return '🔥 ' + n + '-day streak'; },
      countExpr: function (n) { return n + (n === 1 ? ' expression' : ' expressions'); },
      politeLabel: '🙇 Polite · 존댓말',
      casualLabel: '😎 Casual · 반말',
      lockRow: '🔒 Unlock this phrase with MalPop Pro',
      catFree: '3 free · 7 pro',
      toastPhonOn: 'Easy Phonetic ON — say it like it sounds',
      toastPhonOff: 'Easy Phonetic OFF',
      toastNoAudio: '🔇 No speech audio in this browser — read it out loud!',
      toastRepeat: function (n) { return '🎉 3× repeat complete! Total: ' + n; },
      toastPro: 'Preview only — no payment was taken 👑',
      repKicker: '🔁 3-Step Repeat Loop',
      repStep1: '1.0x Listen',
      repStep2: '0.75x Slow',
      repStep3: 'Say it!',
      repPlay1: '▶ Listen at 1.0x',
      repPlay2: '🐢 Listen slowly at 0.75x',
      repHint1: 'First, hear it at normal speed.',
      repHint2: 'Now hear every sound stretched out.',
      repSkip: 'Skip ›',
      repTurnTitle: 'Your turn — say it out loud!',
      repMic: '🎤 Try with mic',
      repSaid: 'I said it! ✓',
      repListening: '🎙️ Listening… say it out loud!',
      repHeard: '🎙️ Got it! Nice pronunciation!',
      repError: 'Couldn’t hear you — no problem, say it out loud and tap “I said it! ✓”.',
      repUnsupported: 'Mic isn’t available in this browser — just say it out loud and tap “I said it! ✓”.',
      repDoneTitle: 'Great job — 3× complete!',
      repDoneP: function (ko, n) { return 'You practiced <b>' + ko + '</b> · Total repeats: <b>' + n + '</b>'; },
      repAgain: '↺ Practice again',
      repDoneBtn: 'Done',
      repCount: function (n) { return n + (n === 1 ? ' repeat completed' : ' repeats completed'); },
      repAudioNote: '🔇 No speech audio here — read it out loud!',
      proTitle: 'Go <span>Pro</span>',
      proSub: 'Unlock all 50 Survival Korean phrases and master every dialect.',
      proF1t: 'All 50 Survival Korean phrases',
      proF1s: 'Unlock the 7 locked phrases in all 5 categories',
      proF2t: 'Unlimited 3× Repeat Loops',
      proF2s: '1.0x → 0.75x → say it, on every phrase',
      proF3t: 'All 20 region comparisons',
      proF3s: 'Seoul · Busan · Jeolla · Chungcheong · Jeju',
      proF4t: 'Every cultural tip & vibe',
      proF4s: 'Sound like a local, not a textbook',
      priceMonthly: 'Monthly',
      perMo: '/mo',
      priceMonthlySub: 'Cancel anytime',
      ribbon: '★ BEST VALUE',
      priceLifetime: 'Launch Lifetime',
      once: 'once',
      priceLifetimeSub: 'Launch price · keep forever',
      proCta: 'Start 7-day free trial',
      proFine: 'Prototype preview only — no payment will be charged.',
      proLater: 'Maybe later'
    },
    ja: {
      docTitle: 'MalPop Korean — 本物の韓国語と方言をひとくちずつ',
      heroTitle: '本物の韓国語を、<br>ひとくちずつ。',
      heroSub: '地域の方言 100 · サバイバル韓国語 50 · スラング 100 · Kシネマ 60',
      phonTitle: 'かんたん発音',
      phonSample: '「パプ ムンナ？」みたいに',
      tabDialects: 'リアル方言 (100)',
      tabSurvival: 'サバイバル韓国語 (50)',
      tabCompare: '地域くらべ',
      tabSlang: 'スラング (100)',
      tabCinema: 'Kシネマ (60)',
      metaHintDialect: '🔊 をタップして聞く',
      metaHintSurvival: '各カテゴリ最初の3つは無料',
      metaHintSlang: '▶ をタップして聞く · 1.0x / 0.75x',
      metaHintCinema: '▶ をタップして聞く · 1.0x / 0.75x',
      emptyDialect: '条件に合うフレーズがありません。',
      emptySlang: '条件に合うスラングがありません。',
      emptyCinema: 'その気分に合うセリフがありません。',
      slAll: 'すべて (100)',
      slOmg: 'OMG',
      slFood: 'グルメ・遊び',
      slMood: '気分',
      slTrend: 'トレンド',
      cnAll: 'すべて (60)',
      cnRomance: 'ロマンス',
      cnDrama: 'ドラマ',
      cnComfort: '癒し',
      cinemaNote: 'オリジナル台詞 — 実際の映画の引用ではありません',
      toastPackFail: '音声を再生できませんでした — もう一度タップしてね。',
      compareTitle: '同じ意味、5つの味',
      compareIntro: 'フレーズをタップすると、<b>ソウル・釜山・全羅道・忠清道・済州島</b>での言い方を並べて比べられます。',
      footNote: 'MalPop Korean · プロトタイプ — 実際の決済はありません',
      all: 'すべて',
      tipTag: 'ひとこと',
      actListen: '▶ 1.0倍 聞く',
      actSlow: '🐢 0.75倍 ゆっくり',
      actRepeat: '🔁 3回リピート',
      listen: '聞く',
      streakOne: '🔥 1日連続',
      streakMany: function (n) { return '🔥 ' + n + '日連続'; },
      countExpr: function (n) { return n + 'フレーズ'; },
      politeLabel: '🙇 敬語・존댓말',
      casualLabel: '😎 タメ語・반말',
      lockRow: '🔒 MalPop Pro でこのフレーズを解放',
      catFree: '3つ無料・7つPro',
      toastPhonOn: 'かんたん発音 ON — 響きのまま読んでみよう',
      toastPhonOff: 'かんたん発音 OFF',
      toastNoAudio: '🔇 このブラウザでは音声が出ません — 声に出して読んでみよう！',
      toastRepeat: function (n) { return '🎉 3回リピート完了！ 累計 ' + n + '回'; },
      toastPro: 'プレビューのみ — 実際の請求はありません 👑',
      repKicker: '🔁 3ステップ・リピート',
      repStep1: '1.0倍 聞く',
      repStep2: '0.75倍 ゆっくり',
      repStep3: '言ってみる！',
      repPlay1: '▶ 1.0倍で聞く',
      repPlay2: '🐢 0.75倍でゆっくり聞く',
      repHint1: 'まずは普通の速さで聞いてみましょう。',
      repHint2: '今度はゆっくり、音を確かめて。',
      repSkip: 'スキップ ›',
      repTurnTitle: 'あなたの番 — 声に出してみよう！',
      repMic: '🎤 マイクで試す',
      repSaid: '言えた！✓',
      repListening: '🎙️ 聞いています… 声に出してね！',
      repHeard: '🎙️ バッチリ聞こえたよ！',
      repError: '聞き取れませんでした。声に出して「言えた！✓」を押してね。',
      repUnsupported: 'このブラウザではマイクが使えません。声に出して「言えた！✓」を押してね。',
      repDoneTitle: 'お見事 — 3回完了！',
      repDoneP: function (ko, n) { return '<b>' + ko + '</b> を練習しました · 累計リピート <b>' + n + '</b>回'; },
      repAgain: '↺ もう一度',
      repDoneBtn: '完了',
      repCount: function (n) { return 'リピート累計 ' + n + '回'; },
      repAudioNote: '🔇 この環境では音声が出ません — 自分で声に出して読んでみよう！',
      proTitle: '<span>Pro</span> にアップグレード',
      proSub: 'サバイバル韓国語50フレーズと、すべての方言を解放しよう。',
      proF1t: 'サバイバル韓国語 50フレーズすべて',
      proF1s: '全5カテゴリでロック中の7フレーズを解放',
      proF2t: '3回リピートを無制限に',
      proF2s: '1.0倍 → 0.75倍 → 言ってみる、を全フレーズで',
      proF3t: '地域くらべ 20セットすべて',
      proF3s: 'ソウル・釜山・全羅道・忠清道・済州島',
      proF4t: '文化メモと地域の空気感も全部',
      proF4s: '教科書じゃなく、地元の人みたいに',
      priceMonthly: '月額',
      perMo: '/月',
      priceMonthlySub: 'いつでも解約OK',
      ribbon: '★ 一番お得',
      priceLifetime: 'ローンチ永久版',
      once: '一括',
      priceLifetimeSub: 'ローンチ記念価格・ずっと使える',
      proCta: '7日間無料で試す',
      proFine: 'プロトタイプ表示のみ — 実際の請求はありません。',
      proLater: 'あとで'
    },
    zh: {
      docTitle: 'MalPop Korean — 學會真正的韓語與方言',
      heroTitle: '說出真正的韓語，<br>一口一口學會。',
      heroSub: '100 句地方方言 · 50 句生存韓語 · 100 句流行語 · 60 句 K-Cinema',
      phonTitle: '注音發音',
      phonSample: '像「帕普 莫勾搜喲？」這樣',
      tabDialects: '真實方言 (100)',
      tabSurvival: '生存韓語 (50)',
      tabCompare: '地區對比',
      tabSlang: '流行語 (100)',
      tabCinema: 'K-Cinema (60)',
      metaHintDialect: '點 🔊 聆聽發音',
      metaHintSurvival: '每類前 3 句免費',
      metaHintSlang: '點 ▶ 聆聽 · 1.0x / 0.75x',
      metaHintCinema: '點 ▶ 聆聽 · 1.0x / 0.75x',
      emptyDialect: '沒有符合條件的句子。',
      emptySlang: '沒有符合條件的流行語。',
      emptyCinema: '沒有符合這個心情的台詞。',
      slAll: '全部 (100)',
      slOmg: 'OMG',
      slFood: '美食・玩樂',
      slMood: '心情',
      slTrend: '潮流',
      cnAll: '全部 (60)',
      cnRomance: '浪漫',
      cnDrama: '戲劇',
      cnComfort: '療癒',
      cinemaNote: '原創台詞 — 不是任何真實電影的台詞',
      toastPackFail: '語音沒有播放 — 再點一次試試。',
      compareTitle: '同一句話，五種味道',
      compareIntro: '點選任一句子，看看<b>首爾 · 釜山 · 全羅道 · 忠清道 · 濟州島</b>各自怎麼說。',
      footNote: 'MalPop Korean · 原型預覽 — 不會真的收費',
      all: '全部',
      tipTag: '小知識',
      actListen: '▶ 1.0倍 聆聽',
      actSlow: '🐢 0.75倍 慢速',
      actRepeat: '🔁 重複 3 次',
      listen: '聆聽',
      streakOne: '🔥 連續 1 天',
      streakMany: function (n) { return '🔥 連續 ' + n + ' 天'; },
      countExpr: function (n) { return n + ' 句'; },
      politeLabel: '🙇 敬語 · 존댓말',
      casualLabel: '😎 半語 · 반말',
      lockRow: '🔒 用 MalPop Pro 解鎖這句',
      catFree: '3 句免費 · 7 句 Pro',
      toastPhonOn: '注音發音 ON — 照著唸就對了',
      toastPhonOff: '注音發音 OFF',
      toastNoAudio: '🔇 這個瀏覽器沒有語音 — 大聲唸出來試試看！',
      toastRepeat: function (n) { return '🎉 重複 3 次完成！累計 ' + n + ' 次'; },
      toastPro: '僅為預覽 — 不會收取任何費用 👑',
      repKicker: '🔁 三步重複練習',
      repStep1: '1.0倍 聆聽',
      repStep2: '0.75倍 慢速',
      repStep3: '開口說！',
      repPlay1: '▶ 用 1.0 倍聆聽',
      repPlay2: '🐢 用 0.75 倍慢慢聽',
      repHint1: '先用正常速度聽一次。',
      repHint2: '再聽一次放慢的每個音。',
      repSkip: '跳過 ›',
      repTurnTitle: '換你了 — 大聲說出來！',
      repMic: '🎤 用麥克風試試',
      repSaid: '我說了！✓',
      repListening: '🎙️ 正在聆聽… 大聲說出來！',
      repHeard: '🎙️ 收到了！發音很棒！',
      repError: '沒聽清楚 — 沒關係，大聲說出來再按「我說了！✓」。',
      repUnsupported: '這個瀏覽器無法使用麥克風 — 大聲唸出來再按「我說了！✓」。',
      repDoneTitle: '太棒了 — 完成 3 次！',
      repDoneP: function (ko, n) { return '你練習了 <b>' + ko + '</b> · 累計重複 <b>' + n + '</b> 次'; },
      repAgain: '↺ 再練一次',
      repDoneBtn: '完成',
      repCount: function (n) { return '已重複 ' + n + ' 次'; },
      repAudioNote: '🔇 此環境沒有音訊 — 請自己大聲唸出來！',
      proTitle: '升級 <span>Pro</span>',
      proSub: '解鎖全部 50 句生存韓語，精通每一種方言。',
      proF1t: '全部 50 句生存韓語',
      proF1s: '解鎖全部 5 類中鎖住的 7 句',
      proF2t: '無限次 3 次重複練習',
      proF2s: '每句都能 1.0倍 → 0.75倍 → 開口說',
      proF3t: '全部 20 組地區對比',
      proF3s: '首爾 · 釜山 · 全羅道 · 忠清道 · 濟州島',
      proF4t: '所有文化小知識與氛圍',
      proF4s: '像在地人一樣，而不是課本腔',
      priceMonthly: '月付',
      perMo: '/月',
      priceMonthlySub: '隨時可取消',
      ribbon: '★ 最超值',
      priceLifetime: '上市終身版',
      once: '一次',
      priceLifetimeSub: '上市價 · 永久使用',
      proCta: '免費試用 7 天',
      proFine: '僅為原型預覽 — 不會收取任何費用。',
      proLater: '再看看'
    }
  };

  /* ───────── helpers ───────── */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  var store = {
    get: function (k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { window.localStorage.setItem(k, v); } catch (e) { /* private mode */ } }
  };

  /* ───────── lookups ───────── */
  var regionById = {}, sitById = {}, dialectById = {}, setById = {};
  D.regions.forEach(function (r) {
    regionById[r.id] = r;
    r.items.forEach(function (it) { dialectById[it.id] = it; });
  });
  D.situations.forEach(function (s) { sitById[s.id] = s; });
  D.sets.forEach(function (s) { setById[s.setId] = s; });
  var catById = {}, survById = {};
  S.categories.forEach(function (c) { catById[c.id] = c; });
  S.items.forEach(function (it) { survById[it.id] = it; });
  var REGION_ORDER = D.regions.map(function (r) { return r.id; });

  /* ───────── state ───────── */
  var lang = 'en';
  var phonOn = true;
  var activeTab = 'dialects';
  var regionFilter = 'all';
  var sitFilter = 'all';
  var catFilter = S.categories[0].id;
  var openSet = 1;
  var selectedPlan = 'lifetime';
  var repeatTotal = 0;
  var noAudioHinted = false;

  function t(key) { return I18N[lang][key]; }
  function tFn(key, a, b) { return I18N[lang][key](a, b); }

  /* language-aware field pickers */
  function rPill(r) { return lang === 'ja' ? r.pill_ja : lang === 'zh' ? r.pill_zh : r.pill_en; }
  function rShort(r) { return lang === 'ja' ? r.short_ja : lang === 'zh' ? r.short_zh : r.short_en; }
  function rVibe(r) { return lang === 'ja' ? r.vibe_short_ja : lang === 'zh' ? r.vibe_short_zh : r.vibe_short_en; }
  function sitLabel(s) { return lang === 'ja' ? s.label_ja : lang === 'zh' ? s.label_zh : s.label_en; }
  function sitShort(s) { return lang === 'ja' ? s.short_ja : lang === 'zh' ? s.short_zh : s.short_en; }
  function dPhon(it) { return lang === 'ja' ? it.kana : lang === 'zh' ? it.zh_phon : it.easy_phonetic; }
  function dMeaning(it) { return lang === 'ja' ? it.meaning_ja : lang === 'zh' ? it.meaning_zh : it.en; }
  function dTip(it) { return lang === 'ja' ? it.tip_ja : lang === 'zh' ? it.tip_zh : it.tip_en; }
  function catName(c) { return lang === 'ja' ? c.name_ja : lang === 'zh' ? c.name_zh : c.name_en; }
  function catTagline(c) { return lang === 'ja' ? c.tagline_ja : lang === 'zh' ? c.tagline_zh : c.tagline_en; }
  function sPhon(it) { return lang === 'ja' ? it.kana : lang === 'zh' ? it.zh_phon : it.easy_phonetic; }
  function sMeaning(it) { return lang === 'ja' ? it.meaning_ja : lang === 'zh' ? it.meaning_zh : it.meaning_en; }
  function sTip(it) { return lang === 'ja' ? it.tip_ja : lang === 'zh' ? it.tip_zh : it.tip_en; }
  function setMeaning(s) { return lang === 'ja' ? s.meaning_ja : lang === 'zh' ? s.meaning_zh : s.en; }

  /* ───────── static text (data-i18n) ───────── */
  function applyStaticI18n() {
    document.documentElement.lang = lang;
    document.title = t('docTitle');
    $$('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (typeof I18N[lang][k] === 'string') el.textContent = I18N[lang][k];
    });
    $$('[data-i18n-html]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-html');
      if (typeof I18N[lang][k] === 'string') el.innerHTML = I18N[lang][k];
    });
    var toggle = $('#phonToggle');
    if (toggle) toggle.setAttribute('aria-label', t('phonTitle'));
    $$('.lang-btn').forEach(function (b) {
      var on = b.getAttribute('data-lang') === lang;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  /* ───────── Dialects tab ───────── */
  function renderRegionPills() {
    var html = '<button class="pill' + (regionFilter === 'all' ? ' is-active' : '') + '" type="button" data-region="all">' + esc(t('all')) + '</button>';
    D.regions.forEach(function (r) {
      html += '<button class="pill reg r-' + r.id + (regionFilter === r.id ? ' is-active' : '') + '" type="button" data-region="' + r.id + '">' + r.flag + ' ' + esc(rPill(r)) + '</button>';
    });
    $('#regionPills').innerHTML = html;
  }

  function renderSitPills() {
    var html = '<button class="pill' + (sitFilter === 'all' ? ' is-active' : '') + '" type="button" data-sit="all">' + esc(t('all')) + '</button>';
    D.situations.forEach(function (s) {
      html += '<button class="pill' + (sitFilter === s.id ? ' is-active' : '') + '" type="button" data-sit="' + s.id + '">' + s.icon + ' ' + esc(sitShort(s)) + '</button>';
    });
    $('#sitPills').innerHTML = html;
  }

  function dialectCardHTML(it) {
    var r = regionById[it.region];
    var s = sitById[it.sit];
    return '<article class="card dialect-card r-' + it.region + '" data-id="' + it.id + '">' +
      '<div class="card-top">' +
        '<span class="chip region-chip r-' + it.region + '">' + r.flag + ' ' + esc(rPill(r)) + '</span>' +
        '<span class="chip sit-chip">' + s.icon + ' ' + esc(sitLabel(s)) + '</span>' +
      '</div>' +
      '<div class="ko-row">' +
        '<h3 class="hangul" translate="no">' + esc(it.ko) + '</h3>' +
        '<button class="speak-big" type="button" data-speak="' + esc(it.ko) + '" data-rate="1" aria-label="' + esc(t('listen')) + ': ' + esc(it.ko) + '">🔊</button>' +
      '</div>' +
      '<p class="phonetic" translate="no">' + esc(dPhon(it)) + '</p>' +
      '<p class="meaning">' + esc(dMeaning(it)) + '</p>' +
      '<div class="vibe"><i class="vibe-dot"></i>' + r.flag + ' ' + esc(rVibe(r)) + '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('tipTag')) + '</span><p>' + esc(dTip(it)) + '</p></div>' +
      '<div class="actions">' +
        '<button class="act act-primary" type="button" data-speak="' + esc(it.ko) + '" data-rate="1">' + esc(t('actListen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(it.ko) + '" data-rate="0.75">' + esc(t('actSlow')) + '</button>' +
        '<button class="act act-ink" type="button" data-repeat="d:' + it.id + '">' + esc(t('actRepeat')) + '</button>' +
      '</div>' +
    '</article>';
  }

  function dialectFiltered() {
    var list = [];
    D.regions.forEach(function (r) {
      if (regionFilter !== 'all' && r.id !== regionFilter) return;
      r.items.forEach(function (it) {
        if (sitFilter !== 'all' && it.sit !== sitFilter) return;
        list.push(it);
      });
    });
    return list;
  }

  function renderDialects() {
    var list = dialectFiltered();
    var listEl = $('#dialectList');
    listEl.innerHTML = list.map(dialectCardHTML).join('');
    $('#dialectCount').textContent = tFn('countExpr', list.length);
    $('#dialectEmpty').hidden = list.length > 0;
  }

  /* ───────── Survival tab ───────── */
  function renderCatPills() {
    var html = '';
    S.categories.forEach(function (c) {
      html += '<button class="pill' + (catFilter === c.id ? ' is-active' : '') + '" type="button" data-cat="' + c.id + '">' + c.icon + ' ' + esc(catName(c)) + '</button>';
    });
    $('#catPills').innerHTML = html;
  }

  function survCardHTML(it) {
    var c = catById[it.category];
    var lvl = it.polite_level === 'polite' ? t('politeLabel') : t('casualLabel');
    if (it.free) {
      return '<article class="card surv-card" data-id="' + it.id + '">' +
        '<div class="card-top">' +
          '<span class="chip level-' + it.polite_level + '">' + esc(lvl) + '</span>' +
          '<span class="chip sit-chip">' + c.icon + ' ' + esc(catName(c)) + '</span>' +
        '</div>' +
        '<div class="ko-row">' +
          '<h3 class="hangul" translate="no">' + esc(it.hangul) + '</h3>' +
          '<button class="speak-big" type="button" data-speak="' + esc(it.hangul) + '" data-rate="1" aria-label="' + esc(t('listen')) + ': ' + esc(it.hangul) + '">🔊</button>' +
        '</div>' +
        '<p class="phonetic" translate="no">' + esc(sPhon(it)) + '</p>' +
        '<p class="meaning">' + esc(sMeaning(it)) + '</p>' +
        '<div class="tip-box"><span class="tip-tag">' + esc(t('tipTag')) + '</span><p>' + esc(sTip(it)) + '</p></div>' +
        '<div class="actions">' +
          '<button class="act act-primary" type="button" data-speak="' + esc(it.hangul) + '" data-rate="1">' + esc(t('actListen')) + '</button>' +
          '<button class="act act-soft" type="button" data-speak="' + esc(it.hangul) + '" data-rate="0.75">' + esc(t('actSlow')) + '</button>' +
          '<button class="act act-ink" type="button" data-repeat="s:' + it.id + '">' + esc(t('actRepeat')) + '</button>' +
        '</div>' +
      '</article>';
    }
    return '<article class="card surv-card is-locked" data-id="' + it.id + '" data-pro-open="1">' +
      '<div class="card-top">' +
        '<span class="chip level-' + it.polite_level + '">' + esc(lvl) + '</span>' +
        '<span class="pro-badge">👑 PRO</span>' +
      '</div>' +
      '<div class="ko-row">' +
        '<h3 class="hangul" translate="no">' + esc(it.hangul) + '</h3>' +
        '<span class="lock-ico" aria-hidden="true">🔒</span>' +
      '</div>' +
      '<p class="phonetic locked-phon" aria-hidden="true" translate="no">' + esc(sPhon(it)) + '</p>' +
      '<p class="meaning">' + esc(sMeaning(it)) + '</p>' +
      '<button class="lock-row" type="button" data-pro-open="1"><span>' + esc(t('lockRow')) + '</span><span class="lock-arrow">›</span></button>' +
    '</article>';
  }

  function renderSurvival() {
    var c = catById[catFilter];
    $('#catBanner').innerHTML =
      '<div class="cat-ico tint-' + c.tint + '">' + c.icon + '</div>' +
      '<div class="cat-txt"><b>' + esc(catName(c)) + '</b><small>' + esc(catTagline(c)) + '</small></div>' +
      '<span class="cat-free">' + esc(t('catFree')) + '</span>';
    var items = S.items.filter(function (it) { return it.category === c.id; });
    $('#survivalList').innerHTML = items.map(survCardHTML).join('');
    $('#survivalCount').textContent = tFn('countExpr', items.length);
  }

  /* ───────── Compare tab ───────── */
  function compareCardHTML(s) {
    var sit = sitById[s.sit];
    var open = s.setId === openSet;
    var seoul = regionById.seoul;
    var rows = REGION_ORDER.map(function (rid) {
      var r = regionById[rid];
      var it = dialectById[s.variants[rid]];
      return '<div class="cmp-row r-' + rid + '">' +
        '<div class="cmp-region"><span class="flag">' + r.flag + '</span><span>' + esc(rShort(r)) + '</span></div>' +
        '<div class="cmp-phrase"><span class="cmp-ko" translate="no">' + esc(it.ko) + '</span><span class="phonetic" translate="no">' + esc(dPhon(it)) + '</span></div>' +
        '<button class="cmp-listen" type="button" data-speak="' + esc(it.ko) + '" data-rate="1" aria-label="' + esc(t('listen')) + ': ' + esc(it.ko) + '">🔊</button>' +
      '</div>';
    }).join('');
    return '<article class="cmp-card' + (open ? ' is-open' : '') + '" data-set="' + s.setId + '">' +
      '<button class="cmp-head" type="button" data-cmp-toggle="' + s.setId + '" aria-expanded="' + (open ? 'true' : 'false') + '">' +
        '<div class="cmp-head-main">' +
          '<div class="cmp-tags"><span class="cmp-num">#' + (s.setId < 10 ? '0' : '') + s.setId + '</span>' +
          '<span class="chip sit-chip">' + sit.icon + ' ' + esc(sitLabel(sit)) + '</span></div>' +
          '<div class="cmp-title">' + esc(setMeaning(s)) + '</div>' +
          '<div class="cmp-preview">' + esc(rShort(seoul)) + ' · ' + esc(s.standard) + '</div>' +
        '</div>' +
        '<span class="cmp-chev" aria-hidden="true">▾</span>' +
      '</button>' +
      '<div class="cmp-body"' + (open ? '' : ' hidden') + '>' + rows + '</div>' +
    '</article>';
  }

  function renderCompare() {
    var html = D.sets.map(compareCardHTML).join('');
    $('#compareList').innerHTML = html;
  }

  /* ───────── Slang (100) & Cinema (60) packs — ../catalog-data.js + bundled MP3s ───────── */
  var CAT_SLANG = (CAT && CAT.slang) || [];
  var CAT_CINEMA = (CAT && CAT.cinema) || [];
  var PACK_AUDIO_BASE = '../assets/audio/';
  var slangFilter = 'all';
  var cinemaFilter = 'all';
  var packAudio = null;
  var packBtn = null;
  var packCard = null;
  var packToken = 0;

  function packTag(it) { return (it.tag && (it.tag[lang] || it.tag.en)) || ''; }
  function packMeaning(it) { return (it.meaning && (it.meaning[lang] || it.meaning.en)) || ''; }
  function packPhon(it) { return lang === 'ja' ? it.kana : lang === 'zh' ? it.zhPhon : it.easy; }

  function packCardHTML(it, kind) {
    var isCinema = kind === 'cinema';
    var theme = it.theme || (isCinema ? 's-ink' : 's-coral');
    return '<article class="card pack-card' + (isCinema ? ' pack-cinema' : '') + ' ' + esc(theme) + '" data-pack="' + kind + '" data-id="' + esc(it.id) + '" data-clip="' + esc(it.clip) + '" data-cat="' + esc(it.cat) + '">' +
      '<div class="card-top">' +
        '<span class="chip pack-tag notranslate" translate="no"><span class="pack-emoji" aria-hidden="true">' + esc(it.emoji) + '</span>' + esc(packTag(it)) + '</span>' +
        '<span class="pack-wave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>' +
      '</div>' +
      '<div class="ko-row">' +
        '<h3 class="hangul notranslate" lang="ko" translate="no">' + esc(it.ko) + '</h3>' +
        '<button class="speak-big pack-play" type="button" data-rate="1" aria-label="' + esc(t('listen')) + ': ' + esc(it.ko) + '">🔊</button>' +
      '</div>' +
      '<p class="phonetic notranslate" translate="no">' + esc(packPhon(it)) + '</p>' +
      '<p class="meaning notranslate" translate="no">' + esc(packMeaning(it)) + '</p>' +
      '<div class="actions">' +
        '<button class="act act-primary pack-play" type="button" data-rate="1">' + esc(t('actListen')) + '</button>' +
        '<button class="act act-soft pack-play" type="button" data-rate="0.75">' + esc(t('actSlow')) + '</button>' +
      '</div>' +
    '</article>';
  }

  function packPillsHTML(kind) {
    var cur = kind === 'slang' ? slangFilter : cinemaFilter;
    var defs = kind === 'slang'
      ? [['all', t('slAll')], ['omg', t('slOmg')], ['food', t('slFood')], ['mood', t('slMood')], ['trend', t('slTrend')]]
      : [['all', t('cnAll')], ['romance', t('cnRomance')], ['drama', t('cnDrama')], ['comfort', t('cnComfort')]];
    return defs.map(function (d) {
      var on = cur === d[0];
      return '<button class="pill' + (on ? ' is-active' : '') + '" type="button" data-pack-cat="' + d[0] + '" aria-pressed="' + (on ? 'true' : 'false') + '">' + esc(d[1]) + '</button>';
    }).join('');
  }

  function renderSlang() {
    var items = CAT_SLANG.filter(function (it) { return slangFilter === 'all' || it.cat === slangFilter; });
    $('#slangPills').innerHTML = packPillsHTML('slang');
    $('#slangList').innerHTML = items.map(function (it) { return packCardHTML(it, 'slang'); }).join('');
    $('#slangCount').textContent = tFn('countExpr', items.length);
    $('#slangEmpty').hidden = items.length > 0;
  }

  function renderCinema() {
    var items = CAT_CINEMA.filter(function (it) { return cinemaFilter === 'all' || it.cat === cinemaFilter; });
    $('#cinemaPills').innerHTML = packPillsHTML('cinema');
    $('#cinemaList').innerHTML = items.map(function (it) { return packCardHTML(it, 'cinema'); }).join('');
    $('#cinemaCount').textContent = tFn('countExpr', items.length);
    $('#cinemaEmpty').hidden = items.length > 0;
  }

  /* Pack cards play the real bundled MP3s (../assets/audio/*.mp3) at 1.0x or 0.75x. */
  function clearPackUI() {
    if (packBtn) packBtn.classList.remove('is-playing');
    if (packCard) packCard.classList.remove('is-playing');
    packBtn = null;
    packCard = null;
  }

  function stopPackAudio() {
    packToken++;
    if (packAudio) {
      try { packAudio.pause(); } catch (e) { /* ignore */ }
    }
    clearPackUI();
  }

  function stopSpeech() {
    try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) { /* ignore */ }
    if (playingBtn) { playingBtn.classList.remove('is-playing'); playingBtn = null; }
    playToken++;
  }

  function getPackAudio() {
    if (packAudio) return packAudio;
    if (typeof window.Audio === 'undefined') return null;
    packAudio = new window.Audio();
    packAudio.preload = 'auto';
    packAudio.addEventListener('ended', function () { clearPackUI(); });
    packAudio.addEventListener('error', function () {
      if (packBtn) { clearPackUI(); showToast(t('toastPackFail')); }
    });
    return packAudio;
  }

  function playPack(btn) {
    var card = btn.closest('.pack-card');
    if (!card) return;
    var clip = card.getAttribute('data-clip');
    var rate = parseFloat(btn.getAttribute('data-rate') || '1') || 1;
    stopSpeech();
    stopPackAudio();
    var a = getPackAudio();
    if (!a) { showToast(t('toastPackFail')); return; }
    var token = ++packToken;
    try { a.pause(); } catch (e) { /* ignore */ }
    a.src = PACK_AUDIO_BASE + clip;
    a.defaultPlaybackRate = rate;
    a.playbackRate = rate;
    try {
      a.preservesPitch = true;
      a.mozPreservesPitch = true;
      a.webkitPreservesPitch = true;
    } catch (e) { /* ignore */ }
    try { a.currentTime = 0; } catch (e) { /* ignore */ }
    packBtn = btn;
    packCard = card;
    btn.classList.add('is-playing');
    card.classList.add('is-playing');
    var p = null;
    var threw = false;
    try { p = a.play(); } catch (e) { threw = true; }
    if (threw) { clearPackUI(); showToast(t('toastPackFail')); return; }
    if (p && typeof p.then === 'function') {
      p.catch(function (err) {
        if (token !== packToken) return;
        if (err && (err.name === 'AbortError' || err.name === 'NotAllowedError')) { clearPackUI(); return; }
        clearPackUI();
        showToast(t('toastPackFail'));
      });
    }
  }

  function toggleCompare(n) {
    openSet = (openSet === n) ? null : n;
    $$('#compareList .cmp-card').forEach(function (card) {
      var isOpen = Number(card.getAttribute('data-set')) === openSet;
      card.classList.toggle('is-open', isOpen);
      var body = card.querySelector('.cmp-body');
      if (body) body.hidden = !isOpen;
      var head = card.querySelector('.cmp-head');
      if (head) head.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }

  /* ───────── Tabs & language ───────── */
  var TABS = ['dialects', 'survival', 'compare', 'slang', 'cinema'];
  function setTab(tab) {
    if (TABS.indexOf(tab) === -1) return;
    activeTab = tab;
    stopPackAudio();
    stopSpeech();
    $$('.mode-tab').forEach(function (b) {
      var on = b.getAttribute('data-tab') === tab;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    TABS.forEach(function (id) {
      $('#panel-' + id).hidden = (id !== tab);
    });
    window.scrollTo(0, 0);
  }

  function setLang(next) {
    lang = (next === 'ja' || next === 'zh') ? next : 'en';
    store.set(LS_LANG, lang);
    stopPackAudio();
    stopSpeech();
    applyStaticI18n();
    renderRegionPills();
    renderSitPills();
    renderDialects();
    renderCatPills();
    renderSurvival();
    renderCompare();
    renderSlang();
    renderCinema();
    updateStreakBadge();
    if (!$('#repeatModal').hidden) renderRepeat();
  }

  /* ───────── Streak ───────── */
  function todayStr(d) {
    d = d || new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function getStreak() {
    var st = null;
    try { st = JSON.parse(store.get(LS_STREAK) || 'null'); } catch (e) { st = null; }
    var today = todayStr();
    if (!st || !st.last) {
      st = { last: today, count: 1 };
      store.set(LS_STREAK, JSON.stringify(st));
      return st;
    }
    if (st.last !== today) {
      var y = new Date(); y.setDate(y.getDate() - 1);
      st.count = (st.last === todayStr(y)) ? ((Number(st.count) || 1) + 1) : 1;
      st.last = today;
      store.set(LS_STREAK, JSON.stringify(st));
    }
    return st;
  }
  function updateStreakBadge() {
    var badge = $('#streakBadge');
    if (!badge) return;
    var st = getStreak();
    badge.textContent = st.count <= 1 ? t('streakOne') : tFn('streakMany', st.count);
  }

  /* ───────── Speech (Web Speech API ko-KR) ───────── */
  function hasSpeech() {
    return typeof window.speechSynthesis !== 'undefined' && typeof window.SpeechSynthesisUtterance !== 'undefined';
  }
  function getVoices() {
    if (!hasSpeech()) return [];
    try { return window.speechSynthesis.getVoices() || []; } catch (e) { return []; }
  }
  function canSpeak() { return hasSpeech() && getVoices().length > 0; }
  if (hasSpeech()) {
    try {
      window.speechSynthesis.onvoiceschanged = function () {
        var note = $('#repAudioNote');
        if (note && !$('#repeatModal').hidden) note.hidden = canSpeak();
      };
      window.speechSynthesis.getVoices();
    } catch (e) { /* ignore */ }
  }

  function speak(text, rate, onEnd) {
    rate = rate || 1;
    stopPackAudio();
    var done = false;
    function finish() {
      if (done) return;
      done = true;
      onEnd && onEnd();
    }
    var voices = getVoices();
    if (!hasSpeech() || voices.length === 0) {
      /* graceful fallback: no audio engine — just pace the step */
      window.setTimeout(finish, Math.max(450, Math.round(800 / rate)));
      return;
    }
    try {
      window.speechSynthesis.cancel();
      var u = new window.SpeechSynthesisUtterance(text);
      u.lang = 'ko-KR';
      u.rate = rate;
      u.pitch = 1;
      var ko = null;
      for (var i = 0; i < voices.length; i++) {
        if ((voices[i].lang || '').toLowerCase().indexOf('ko') === 0) { ko = voices[i]; break; }
      }
      if (ko) u.voice = ko;
      u.onend = finish;
      u.onerror = finish;
      window.speechSynthesis.speak(u);
      /* safety net: if the engine never fires onend */
      window.setTimeout(finish, Math.max(1800, Math.round(text.length * 190 / rate) + 2200));
    } catch (e) {
      window.setTimeout(finish, Math.max(450, Math.round(800 / rate)));
    }
  }

  var playingBtn = null;
  var playToken = 0;
  function playFromButton(btn) {
    var text = btn.getAttribute('data-speak');
    if (!text) return;
    var rate = parseFloat(btn.getAttribute('data-rate') || '1') || 1;
    if (playingBtn) playingBtn.classList.remove('is-playing');
    playingBtn = btn;
    btn.classList.add('is-playing');
    if (!canSpeak() && !noAudioHinted) { noAudioHinted = true; showToast(t('toastNoAudio')); }
    var token = ++playToken;
    speak(text, rate, function () {
      if (token === playToken && playingBtn === btn) {
        btn.classList.remove('is-playing');
        playingBtn = null;
      }
    });
  }

  /* ───────── Repeat modal ───────── */
  var rep = { phrase: null, step: 1, busy: false, complete: false, lastCount: 0 };

  function resolvePhrase(key) {
    var parts = String(key).split(':');
    var kind = parts.length > 1 ? parts[0] : 'd';
    var id = parts.length > 1 ? parts[1] : parts[0];
    if (kind === 's') {
      var it = survById[id];
      var cat = catById[it.category];
      return {
        kind: 's', id: id, ko: it.hangul, tint: '',
        phon: function () { return sPhon(it); },
        meaning: function () { return sMeaning(it); },
        chips: function () {
          return '<span class="chip sit-chip">' + cat.icon + ' ' + esc(catName(cat)) + '</span>' +
            '<span class="chip level-' + it.polite_level + '">' + esc(it.polite_level === 'polite' ? t('politeLabel') : t('casualLabel')) + '</span>';
        }
      };
    }
    var d = dialectById[id];
    var r = regionById[d.region];
    var sit = sitById[d.sit];
    return {
      kind: 'd', id: id, ko: d.ko, tint: ' r-' + d.region,
      phon: function () { return dPhon(d); },
      meaning: function () { return dMeaning(d); },
      chips: function () {
        return '<span class="chip region-chip r-' + d.region + '">' + r.flag + ' ' + esc(rPill(r)) + '</span>' +
          '<span class="chip sit-chip">' + sit.icon + ' ' + esc(sitLabel(sit)) + '</span>';
      }
    };
  }

  function readRepeatTotal() {
    var n = parseInt(store.get(LS_REPEAT) || '0', 10);
    return isNaN(n) ? 0 : n;
  }

  function openRepeat(key) {
    rep = { phrase: resolvePhrase(key), step: 1, busy: false, complete: false, lastCount: repeatTotal };
    stopMic();
    $('#repeatModal').hidden = false;
    document.body.classList.add('modal-open');
    renderRepeat();
    var c = $('#repeatModal .sheet-close');
    if (c) { try { c.focus({ preventScroll: true }); } catch (e) {} }
  }

  function renderRepeat() {
    var p = rep.phrase;
    if (!p) return;
    $('#repChips').innerHTML = p.chips();
    $('#repCard').className = 'rep-card' + (p.tint || '');
    $('#repHangul').textContent = p.ko;
    $('#repPhon').textContent = p.phon();
    $('#repMeaning').textContent = p.meaning();
    $$('#repSteps .rep-step').forEach(function (el) {
      var n = Number(el.getAttribute('data-step'));
      el.classList.toggle('is-active', !rep.complete && n === rep.step);
      el.classList.toggle('is-done', rep.complete || n < rep.step);
    });
    var stage = $('#repStage');
    if (rep.complete) {
      stage.innerHTML = '<div class="rep-done">' +
        '<div class="rep-done-emoji">🎉</div>' +
        '<h3>' + esc(t('repDoneTitle')) + '</h3>' +
        '<p>' + tFn('repDoneP', esc(p.ko), rep.lastCount) + '</p>' +
        '<div class="rep-done-actions">' +
          '<button class="btn-secondary" type="button" data-rep-again="1">' + esc(t('repAgain')) + '</button>' +
          '<button class="btn-primary" type="button" data-close="repeatModal">' + esc(t('repDoneBtn')) + '</button>' +
        '</div>' +
      '</div>';
    } else if (rep.step === 1) {
      stage.innerHTML = '<button class="btn-primary big" type="button" data-rep-play="1">' + esc(t('repPlay1')) + '</button>' +
        '<p class="rep-hint">' + esc(t('repHint1')) + '</p>' +
        '<button class="rep-skip" type="button" data-rep-skip="1">' + esc(t('repSkip')) + '</button>';
    } else if (rep.step === 2) {
      stage.innerHTML = '<button class="btn-primary big" type="button" data-rep-play="0.75">' + esc(t('repPlay2')) + '</button>' +
        '<p class="rep-hint">' + esc(t('repHint2')) + '</p>' +
        '<button class="rep-skip" type="button" data-rep-skip="1">' + esc(t('repSkip')) + '</button>';
    } else {
      stage.innerHTML = '<div class="rep-turn">' +
        '<div class="rep-turn-title">' + esc(t('repTurnTitle')) + '</div>' +
        '<div class="rep-mic-row">' +
          '<button class="btn-primary" type="button" data-rep-mic="1">' + esc(t('repMic')) + '</button>' +
          '<button class="btn-ink" type="button" data-rep-said="1">' + esc(t('repSaid')) + '</button>' +
        '</div>' +
        '<p class="rep-mic-note" id="repMicNote"></p>' +
      '</div>';
    }
    var note = $('#repAudioNote');
    if (note) note.hidden = canSpeak();
    updateRepCount();
  }

  function updateRepCount() {
    var el = $('#repCount');
    if (el) el.textContent = tFn('repCount', repeatTotal);
  }

  function repPlay(rate) {
    if (rep.busy || !rep.phrase || rep.complete) return;
    rep.busy = true;
    var btn = $('#repStage [data-rep-play]');
    if (btn) btn.classList.add('is-playing');
    speak(rep.phrase.ko, rate, function () {
      rep.busy = false;
      if ($('#repeatModal').hidden || rep.complete) return;
      if (rep.step === 1) { rep.step = 2; renderRepeat(); }
      else if (rep.step === 2) { rep.step = 3; renderRepeat(); }
    });
  }

  function repSkip() {
    if (rep.complete) return;
    if (rep.step < 3) { rep.step += 1; renderRepeat(); }
  }

  function completeRepeat() {
    if (rep.complete) return;
    rep.complete = true;
    rep.step = 3;
    repeatTotal = readRepeatTotal() + 1;
    rep.lastCount = repeatTotal;
    store.set(LS_REPEAT, String(repeatTotal));
    stopMic();
    renderRepeat();
    launchConfetti();
    showToast(tFn('toastRepeat', repeatTotal));
    var badge = $('#streakBadge');
    if (badge) {
      badge.classList.remove('is-bump');
      void badge.offsetWidth;
      badge.classList.add('is-bump');
    }
  }

  /* ───────── Mic (Web Speech Recognition, optional) ───────── */
  var micRec = null;
  var micActive = false;
  function setMicNote(text, kind) {
    var n = $('#repMicNote');
    if (!n) return;
    n.textContent = text;
    n.className = 'rep-mic-note' + (kind === 'warn' ? ' is-warn' : kind === 'good' ? ' is-good' : '');
  }
  function stopMic() {
    micActive = false;
    if (micRec) {
      try { micRec.onresult = null; micRec.onerror = null; micRec.onend = null; micRec.abort(); } catch (e) {}
      micRec = null;
    }
  }
  function startMic() {
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { setMicNote(t('repUnsupported'), 'warn'); return; }
    if (micActive) { stopMic(); setMicNote(t('repError'), 'warn'); return; }
    var rec;
    try { rec = new SR(); } catch (e) { setMicNote(t('repUnsupported'), 'warn'); return; }
    micRec = rec;
    micActive = true;
    try {
      rec.lang = 'ko-KR';
      rec.interimResults = false;
      rec.maxAlternatives = 1;
      rec.continuous = false;
      rec.onresult = function () {
        var wasActive = micActive;
        stopMic();
        if (!wasActive) return;
        setMicNote(t('repHeard'), 'good');
        window.setTimeout(function () {
          if (!$('#repeatModal').hidden && !rep.complete && rep.step === 3) completeRepeat();
        }, 500);
      };
      rec.onerror = function () {
        var wasActive = micActive;
        stopMic();
        if (wasActive) setMicNote(t('repError'), 'warn');
      };
      rec.onend = function () {
        if (micActive) {
          stopMic();
          var n = $('#repMicNote');
          if (n && !n.classList.contains('is-good')) setMicNote(t('repError'), 'warn');
        }
      };
      rec.start();
      setMicNote(t('repListening'), '');
      window.setTimeout(function () {
        if (micActive && micRec === rec) {
          stopMic();
          var n = $('#repMicNote');
          if (n && !n.classList.contains('is-good')) setMicNote(t('repError'), 'warn');
        }
      }, 6000);
    } catch (e) {
      stopMic();
      setMicNote(t('repUnsupported'), 'warn');
    }
  }

  /* ───────── Pro modal ───────── */
  function openPro() {
    $('#proModal').hidden = false;
    document.body.classList.add('modal-open');
    selectPlan(selectedPlan);
    var c = $('#proModal .sheet-close');
    if (c) { try { c.focus({ preventScroll: true }); } catch (e) {} }
  }
  function selectPlan(plan) {
    selectedPlan = (plan === 'monthly') ? 'monthly' : 'lifetime';
    $$('#proModal .price-card').forEach(function (c) {
      var on = c.getAttribute('data-plan') === selectedPlan;
      c.classList.toggle('is-selected', on);
      c.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }
  function closeModal(id) {
    var m = document.getElementById(id);
    if (!m || m.hidden) return;
    m.hidden = true;
    if (id === 'repeatModal') { stopMic(); rep.busy = false; }
    if ($('#repeatModal').hidden && $('#proModal').hidden) document.body.classList.remove('modal-open');
  }

  /* ───────── Toast ───────── */
  var toastTimer = null;
  function showToast(msg) {
    var el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { el.classList.remove('show'); }, 2500);
  }

  /* ───────── Confetti ───────── */
  var confettiRaf = null;
  function launchConfetti() {
    var cvs = $('#confetti');
    if (!cvs || !cvs.getContext) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var ctx = cvs.getContext('2d');
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = window.innerWidth, H = window.innerHeight;
    cvs.width = Math.round(W * dpr);
    cvs.height = Math.round(H * dpr);
    cvs.style.display = 'block';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var colors = ['#FF6B57', '#FFB199', '#4C8DD9', '#2EAF86', '#E5A13A', '#15243F'];
    var parts = [];
    for (var i = 0; i < 110; i++) {
      parts.push({
        x: W * (0.15 + Math.random() * 0.7),
        y: -20 - Math.random() * H * 0.35,
        vx: (Math.random() - 0.5) * 3.2,
        vy: 2.4 + Math.random() * 3.6,
        size: 5 + Math.random() * 5,
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.28,
        color: colors[i % colors.length],
        round: Math.random() < 0.4
      });
    }
    var start = null;
    if (confettiRaf) window.cancelAnimationFrame(confettiRaf);
    function frame(ts) {
      if (start === null) start = ts;
      var elapsed = ts - start;
      ctx.clearRect(0, 0, W, H);
      for (var j = 0; j < parts.length; j++) {
        var p = parts[j];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.045;
        p.vx *= 0.995;
        p.rot += p.vr;
        if (p.y > H + 24) continue;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        if (p.round) {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.55, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillRect(-p.size / 2, -p.size * 0.35, p.size, p.size * 0.7);
        }
        ctx.restore();
      }
      if (elapsed < 2400) {
        confettiRaf = window.requestAnimationFrame(frame);
      } else {
        ctx.clearRect(0, 0, W, H);
        cvs.style.display = 'none';
        confettiRaf = null;
      }
    }
    confettiRaf = window.requestAnimationFrame(frame);
  }

  /* ───────── Phonetic toggle ───────── */
  function onPhonChange() {
    var toggle = $('#phonToggle');
    phonOn = !!toggle.checked;
    store.set(LS_PHON, phonOn ? '1' : '0');
    document.body.classList.toggle('phon-off', !phonOn);
    showToast(phonOn ? t('toastPhonOn') : t('toastPhonOff'));
  }

  /* ───────── Global click handling ───────── */
  document.addEventListener('click', function (ev) {
    var tgt = ev.target instanceof Element ? ev.target : null;
    if (!tgt) return;

    var langBtn = tgt.closest('[data-lang]');
    if (langBtn) { setLang(langBtn.getAttribute('data-lang')); return; }

    var closeEl = tgt.closest('[data-close]');
    if (closeEl) { closeModal(closeEl.getAttribute('data-close')); return; }

    var tabBtn = tgt.closest('.mode-tab');
    if (tabBtn) { setTab(tabBtn.getAttribute('data-tab')); return; }

    var regPill = tgt.closest('#regionPills .pill');
    if (regPill) { regionFilter = regPill.getAttribute('data-region'); renderRegionPills(); renderDialects(); return; }

    var sitPill = tgt.closest('#sitPills .pill');
    if (sitPill) { sitFilter = sitPill.getAttribute('data-sit'); renderSitPills(); renderDialects(); return; }

    var catPill = tgt.closest('#catPills .pill');
    if (catPill) { catFilter = catPill.getAttribute('data-cat'); renderCatPills(); renderSurvival(); return; }

    var cmpToggle = tgt.closest('[data-cmp-toggle]');
    if (cmpToggle) { toggleCompare(Number(cmpToggle.getAttribute('data-cmp-toggle'))); return; }

    var packCatPill = tgt.closest('#slangPills .pill, #cinemaPills .pill');
    if (packCatPill) {
      var packCat = packCatPill.getAttribute('data-pack-cat') || 'all';
      stopPackAudio();
      if (tgt.closest('#slangPills')) { slangFilter = packCat; renderSlang(); }
      else { cinemaFilter = packCat; renderCinema(); }
      return;
    }

    var packPlayBtn = tgt.closest('.pack-play');
    if (packPlayBtn) { playPack(packPlayBtn); return; }

    var repAgain = tgt.closest('[data-rep-again]');
    if (repAgain) { rep.complete = false; rep.step = 1; renderRepeat(); return; }

    var repPlayBtn = tgt.closest('[data-rep-play]');
    if (repPlayBtn) { repPlay(parseFloat(repPlayBtn.getAttribute('data-rep-play'))); return; }

    var repSkipBtn = tgt.closest('[data-rep-skip]');
    if (repSkipBtn) { repSkip(); return; }

    var repMicBtn = tgt.closest('[data-rep-mic]');
    if (repMicBtn) { startMic(); return; }

    var repSaidBtn = tgt.closest('[data-rep-said]');
    if (repSaidBtn) { completeRepeat(); return; }

    var repBtn = tgt.closest('[data-repeat]');
    if (repBtn) { ev.preventDefault(); openRepeat(repBtn.getAttribute('data-repeat')); return; }

    if (tgt.closest('#proTopBtn')) { openPro(); return; }
    if (tgt.closest('[data-pro-open]')) { openPro(); return; }

    var priceCard = tgt.closest('.price-card');
    if (priceCard) { selectPlan(priceCard.getAttribute('data-plan')); return; }

    if (tgt.closest('#proCtaBtn')) { showToast(t('toastPro')); return; }

    var spk = tgt.closest('[data-speak]');
    if (spk) { playFromButton(spk); return; }
  });

  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape') {
      if (!$('#repeatModal').hidden) closeModal('repeatModal');
      else if (!$('#proModal').hidden) closeModal('proModal');
    }
  });

  /* ───────── init ───────── */
  function init() {
    var savedLang = store.get(LS_LANG);
    lang = (savedLang === 'ja' || savedLang === 'zh') ? savedLang : 'en';
    phonOn = store.get(LS_PHON) !== '0';
    var toggle = $('#phonToggle');
    toggle.checked = phonOn;
    document.body.classList.toggle('phon-off', !phonOn);
    toggle.addEventListener('change', onPhonChange);

    repeatTotal = readRepeatTotal();
    applyStaticI18n();
    renderRegionPills();
    renderSitPills();
    renderDialects();
    renderCatPills();
    renderSurvival();
    renderCompare();
    renderSlang();
    renderCinema();
    updateStreakBadge();
    updateRepCount();
  }

  /* ══════════════ AdMob banner (native app only) ══════════════ */
  // MalPop Korean (kr.onvia.malpopkorean) dedicated banner unit — created in AdMob 2026-12-25.
  // App ID ca-app-pub-9415453869852267~2531125995 goes into AndroidManifest via the build input admob_app_id.
  var ADMOB_BANNER_ID = 'ca-app-pub-9415453869852267/9986944187';
  var ADMOB_TESTING = false;
  function isNativeApp() {
    var C = window.Capacitor;
    return !!(C && typeof C.isNativePlatform === 'function' && C.isNativePlatform());
  }
  var admobTried = false;
  function initAdMob() {
    if (admobTried) return;
    var C = window.Capacitor;
    if (!isNativeApp() || !C.Plugins || !C.Plugins.AdMob) return;
    if (!/^ca-app-pub-\d{16}\/\d{10}$/.test(ADMOB_BANNER_ID)) return;
    admobTried = true;
    try {
      var AdMob = C.Plugins.AdMob;
      Promise.resolve(AdMob.initialize({})).then(function () {
        return AdMob.showBanner({
          adId: ADMOB_BANNER_ID,
          adSize: 'BANNER',
          position: 'BOTTOM_CENTER',
          margin: 0,
          isTesting: ADMOB_TESTING
        });
      }).then(function () {
        document.body.classList.add('admob-on');
      }).catch(function (err) { console.warn('[AdMob]', err); });
    } catch (e) { console.warn('[AdMob] init skipped', e); }
  }

  init();
  if (isNativeApp()) document.body.classList.add('native-app');
  window.__malpopKr = {
    getLang: function () { return lang; },
    setLang: setLang,
    setTab: setTab,
    openRepeat: openRepeat,
    openPro: openPro,
    closeModal: closeModal,
    getPack: function () {
      return {
        slang: CAT_SLANG.length,
        cinema: CAT_CINEMA.length,
        slangFilter: slangFilter,
        cinemaFilter: cinemaFilter,
        src: packAudio ? packAudio.src : '',
        rate: packAudio ? packAudio.playbackRate : null,
        paused: packAudio ? packAudio.paused : true,
        playing: !!packBtn
      };
    },
    ADMOB_BANNER_ID: ADMOB_BANNER_ID,
    initAdMob: initAdMob
  };
  initAdMob();
})();
