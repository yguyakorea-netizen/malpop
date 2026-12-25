/* ═════════════════════════════════════════════════════════════
   말팝 MalPop — 🔥 해외 스몰톡·상황멘트 팩 (3,000개)
   3개 언어 × 10개 상황 = 3,000개 (영어 1,000 · 중국어 1,000 · 일본어 1,000)
   · 데이터: data-en.js / data-zh.js / data-ja.js (window.MALPOP_DATA) — 이 파일보다 먼저 로드
   · 10개 상황: 일상·인사 / 카페·식당 / 쇼핑 / 여행·공항 / 병원·긴급 / 비즈니스 / 스몰톡 / 웃긴 드립 / 설렘 멘트 / 다정·화해
   · 언어별 튜터 2명 전환 칩: 🇺🇸 에밀리·샘 / 🇨🇳 린·하오 / 🇯🇵 유키·렌
   · 언어별 앞 3개 무료 체험, 나머지는 Pro
   · 듣기 = speechSynthesis (en-US / zh-CN / ja-JP) · 0.75x 느리게 듣기 토글
   · 따라 말하기 = SpeechRecognition 같은 언어로 받아쓰고 일치율 표시
   ═════════════════════════════════════════════════════════════ */
'use strict';

/* 상황(필터 칩) 정의 — UI 칩 순서 = 데이터 그룹 순서 */
const PACK_SITUATIONS = [
  { name: '일상·인사', emoji: '👋', cls: 'm1' },
  { name: '카페·식당', emoji: '☕', cls: 'm2' },
  { name: '쇼핑', emoji: '🛍️', cls: 'm3' },
  { name: '여행·공항', emoji: '✈️', cls: 'm4' },
  { name: '병원·긴급', emoji: '🏥', cls: 'm1' },
  { name: '비즈니스', emoji: '💼', cls: 'm2' },
  { name: '스몰톡', emoji: '💬', cls: 'm3' },
  { name: '웃긴 드립', emoji: '😆', cls: 'm4' },
  { name: '설렘 멘트', emoji: '💗', cls: 'm1' },
  { name: '다정·화해', emoji: '🤗', cls: 'm2' }
];
const SITUATION_EMOJI = {};
const SITUATION_CLASS = {};
PACK_SITUATIONS.forEach(s => { SITUATION_EMOJI[s.name] = s.emoji; SITUATION_CLASS[s.name] = s.cls; });

/* data-en.js · data-zh.js · data-ja.js 에서 조립 (영어 → 중국어 → 일본어) */
const SMALLTALK = ['en', 'zh', 'ja']
  .map(k => (window.MALPOP_DATA || {})[k])
  .filter(Boolean);

let packIdx = 0;
let packSituation = '전체';
let packSlow = false;
let packSpeechGuard = null;
let packRec = null, packBtn = null;
const packTutorIdx = { en: 0, zh: 0, ja: 0 };
const packView = document.getElementById('viewPack');

function escHtml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function speakPack(text, lang, onDone, rate) {
  if (synth) { try { synth.cancel(); } catch (e) {} }
  clearTimeout(packSpeechGuard);
  const r = rate || 1.0;
  const base = Math.max(1200, Math.min(9000, text.length * 85));
  const ms = r < 1 ? Math.min(14000, Math.round(base / r)) : base;
  const done = () => { clearTimeout(packSpeechGuard); if (onDone) onDone(); };
  if (!synth) { packSpeechGuard = setTimeout(done, ms); return; }
  try {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang; u.rate = r; u.pitch = 1.03;
    const voices = synth.getVoices ? synth.getVoices() : [];
    let v = null;
    if (/^zh/i.test(lang)) v = voices.find(x => /zh[-_]CN/i.test(x.lang)) || voices.find(x => /^zh/i.test(x.lang));
    else if (/^ja/i.test(lang)) v = voices.find(x => /ja[-_]JP/i.test(x.lang)) || voices.find(x => /^ja/i.test(x.lang));
    else if (/^ko/i.test(lang)) v = voices.find(x => /ko[-_]KR/i.test(x.lang)) || voices.find(x => /^ko/i.test(x.lang));
    else if (/^en[-_]GB/i.test(lang)) v = voices.find(x => /en[-_]GB/i.test(x.lang)) || voices.find(x => /^en/i.test(x.lang));
    else v = voices.find(x => /en[-_]US/i.test(x.lang) && /female|Samantha|Jenny|Google US English|Zira|Aria/i.test(x.name)) || voices.find(x => /en[-_]US/i.test(x.lang)) || voices.find(x => /^en/i.test(x.lang));
    if (v) u.voice = v;
    u.onend = done; u.onerror = done;
    packSpeechGuard = setTimeout(done, ms + 2500);
    synth.speak(u);
  } catch (e) { done(); }
}

function stopPackRec() {
  if (packRec) { try { packRec.abort(); } catch (e) {} packRec = null; }
  if (packBtn) { packBtn.classList.remove('on'); packBtn.textContent = '🎤 따라 말하기'; packBtn = null; }
}

function similarity(a, b) {
  const norm = (s) => s.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, ' ').replace(/\s+/g, ' ').trim();
  const A = norm(a), B = norm(b);
  if (!A || !B) return 0;
  if (/[\u4e00-\u9fff]/.test(B)) {
    const chars = [...B.replace(/\s/g, '')];
    const setA = new Set([...A.replace(/\s/g, '')]);
    return Math.round(100 * chars.filter(ch => setA.has(ch)).length / Math.max(1, chars.length));
  }
  const bw = B.split(' ').filter(Boolean), aw = new Set(A.split(' '));
  return Math.round(100 * bw.filter(w => aw.has(w)).length / Math.max(1, bw.length));
}

function scrollBottomPack() {
  const sc = document.getElementById('packScroll');
  if (sc) requestAnimationFrame(() => { sc.scrollTop = sc.scrollHeight; });
}

function startPackRepeat(c, line, btn, card) {
  if (!SR) { toast('이 브라우저는 음성 인식을 지원하지 않아요. 🔊 듣기로 따라 말해보세요!'); return; }
  stopPackRec();
  if (synth) { try { synth.cancel(); } catch (e) {} }
  packRec = new SR();
  packRec.lang = c.tts; packRec.interimResults = false; packRec.maxAlternatives = 1;
  packBtn = btn; btn.classList.add('on'); btn.textContent = '● 듣는 중…';
  toast('이제 따라 말해보세요!');
  packRec.onresult = (ev) => {
    const said = ev.results && ev.results[0] && ev.results[0][0] ? ev.results[0][0].transcript : '';
    stopPackRec();
    if (!said) return;
    const score = similarity(said, line.text);
    let res = card.querySelector('.lc-result');
    if (!res) { res = document.createElement('div'); res.className = 'lc-result'; card.appendChild(res); }
    res.classList.toggle('bad', score < 55);
    const q = ' · “' + escHtml(said) + '”';
    if (score >= 80) res.innerHTML = '🎉 <b>' + score + '% 일치!</b> 원어민처럼 자연스러워요' + q;
    else if (score >= 55) res.innerHTML = '👍 <b>' + score + '% 일치</b> — 거의 다 왔어요! 다시 듣고 한 번 더' + q;
    else res.innerHTML = '🔁 <b>' + score + '% 일치</b> — 🔊 듣기를 다시 듣고 천천히 따라 해봐요' + q;
    scrollBottomPack();
  };
  packRec.onerror = (ev) => {
    stopPackRec();
    if (ev && ev.error === 'not-allowed') toast('마이크 권한이 필요해요. 🔊 듣기로도 충분히 연습돼요.');
    else if (ev && ev.error !== 'aborted') toast('잘 안 들렸어요. 다시 한 번 말해봐요!');
  };
  packRec.onend = () => { if (packRec) stopPackRec(); };
  try { packRec.start(); } catch (e) { stopPackRec(); }
}

function packTotals() {
  const situations = {};
  let lines = 0, free = 0;
  SMALLTALK.forEach(c => c.lines.forEach(l => {
    lines++;
    if (l.free) free++;
    situations[l.tag] = (situations[l.tag] || 0) + 1;
  }));
  return { langs: SMALLTALK.length, lines, free, situations };
}

function fmtCount(n) { return Number(n).toLocaleString('ko-KR'); }

function refreshPackLabels() {
  const t = packTotals();
  const set = (id, text) => { const n = document.getElementById(id); if (n) n.textContent = text; };
  set('smalltalkCount', fmtCount(t.lines) + '개 멘트');
  set('packSubtitle', 'MalPop · 영·중·일 센스 한마디 ' + fmtCount(t.lines) + '개');
  set('packFreeChip', '무료 ' + t.free + '개');
  set('packFeatTitle', '해외 스몰톡·상황멘트 ' + fmtCount(t.lines) + '개');
  set('packFeatSub', '영어 · 중국어 · 일본어 10가지 상황 센스 멘트 전부 + 병음·히라가나·팁·따라 말하기');
}

function openPack() {
  stopTimer(); stopSpeech(); stopListening(); stopPackRec();
  el.viewHome.hidden = true; el.viewChat.hidden = true;
  packView.hidden = false;
  packIdx = 0;
  packSituation = '전체';
  renderPack();
}

function currentTutor(c) {
  const list = (c.tutors && c.tutors.length) ? c.tutors : [{ id: 't', name: c.name, img: '', tag: '', greet: '' }];
  const i = Math.max(0, Math.min(list.length - 1, packTutorIdx[c.id] || 0));
  return list[i];
}

function renderPack() {
  const tabs = document.getElementById('ctabs');
  tabs.innerHTML = '';
  SMALLTALK.forEach((c, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'ctab' + (i === packIdx ? ' on' : '');
    b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', i === packIdx ? 'true' : 'false');
    b.dataset.lang = c.id;
    b.innerHTML = escHtml(c.flag + ' ' + c.name) + '<span class="ctab-n">' + fmtCount(c.lines.length) + '</span>';
    b.addEventListener('click', () => { stopPackRec(); packIdx = i; packSituation = '전체'; renderPack(); });
    tabs.appendChild(b);
  });
  const onTab = tabs.querySelector('.on');
  if (onTab && onTab.scrollIntoView) { try { onTab.scrollIntoView({ inline: 'center', block: 'nearest' }); } catch (e) {} }

  const c = SMALLTALK[packIdx];
  const tutor = currentTutor(c);

  /* ── 튜터 전환 칩 (언어별 2명: 🇺🇸 에밀리/샘 · 🇨🇳 린/하오 · 🇯🇵 유키/렌) ── */
  const tutorTabs = document.getElementById('tutorTabs');
  if (tutorTabs) {
    tutorTabs.innerHTML = '';
    (c.tutors || []).forEach((t, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'ttab' + ((packTutorIdx[c.id] || 0) === i ? ' on' : '');
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-selected', (packTutorIdx[c.id] || 0) === i ? 'true' : 'false');
      b.dataset.tutor = t.id;
      b.innerHTML = '<img class="ttab-img" src="' + escHtml(t.img) + '" alt=""><span class="ttab-txt"><b>' + escHtml(t.name) + '</b><small>' + escHtml(t.tag || '') + '</small></span>';
      b.addEventListener('click', () => {
        stopPackRec();
        packTutorIdx[c.id] = i;
        renderPack();
      });
      tutorTabs.appendChild(b);
    });
  }

  /* ── 상황 필터 칩 (전체 + 10개 상황) ── */
  const counts = {};
  c.lines.forEach(l => { counts[l.tag] = (counts[l.tag] || 0) + 1; });
  const moodTabs = document.getElementById('moodTabs');
  if (moodTabs) {
    moodTabs.innerHTML = '';
    const entries = [['전체', c.lines.length]].concat(PACK_SITUATIONS.filter(s => counts[s.name]).map(s => [s.name, counts[s.name]]));
    entries.forEach(([m, n]) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'mtab' + (packSituation === m ? ' on' : '');
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-selected', packSituation === m ? 'true' : 'false');
      b.dataset.mood = m;
      b.innerHTML = (m === '전체' ? '전체' : SITUATION_EMOJI[m] + ' ' + escHtml(m)) + ' <span class="mt-n">' + n + '</span>';
      b.addEventListener('click', () => { stopPackRec(); packSituation = m; renderPack(); });
      moodTabs.appendChild(b);
    });
    const onMood = moodTabs.querySelector('.on');
    if (onMood && onMood.scrollIntoView) { try { onMood.scrollIntoView({ inline: 'center', block: 'nearest' }); } catch (e) {} }
  }

  const sc = document.getElementById('packScroll');
  sc.innerHTML = '';
  sc.scrollTop = 0;

  const freeCount = c.lines.filter(l => l.free).length;
  const shown = c.lines.filter(l => packSituation === '전체' || l.tag === packSituation);
  const intro = document.createElement('div');
  intro.className = 'pack-intro';
  intro.innerHTML =
    '<div class="pack-intro-top">' +
      '<img class="tutor-face" src="' + escHtml(tutor.img) + '" alt="' + escHtml(tutor.name) + ' 튜터">' +
      '<div class="pack-intro-txt">' +
        '<b>' + escHtml(tutor.name) + ' · ' + c.flag + ' ' + escHtml(c.name) + '</b>' +
        '<span class="tutor-tag">' + escHtml(tutor.tag || '') + '</span>' +
        '<p class="tutor-greet" lang="' + c.tts + '">' + escHtml(tutor.greet || '') + '</p>' +
      '</div>' +
      '<span class="pack-intro-cnt">' + (packSituation === '전체'
        ? fmtCount(c.lines.length) + '개 중 ' + freeCount + '개 무료'
        : SITUATION_EMOJI[packSituation] + ' ' + escHtml(packSituation) + ' ' + shown.length + '개') + '</span>' +
    '</div>' +
    '<p class="pack-intro-desc">' + c.flag + ' ' + escHtml(c.name) + ' · ' + escHtml(c.intro) + '</p>';
  sc.appendChild(intro);

  c.lines.forEach((line, i) => {
    if (packSituation !== '전체' && line.tag !== packSituation) return;
    const locked = !line.free;
    const card = document.createElement('article');
    card.className = 'line-card' + (locked ? ' locked' : '');
    card.dataset.i = String(i);
    card.dataset.mood = line.tag;

    const head = document.createElement('div');
    head.className = 'lc-top';
    head.innerHTML = '<span class="lc-num">' + String(i + 1).padStart(2, '0') + '</span>' +
      '<span class="lc-tag">' + c.flag + ' ' + escHtml(c.name) + '</span>' +
      '<span class="lc-mood ' + (SITUATION_CLASS[line.tag] || 'm1') + '">' + (SITUATION_EMOJI[line.tag] || '') + ' ' + escHtml(line.tag) + '</span>' +
      (locked ? '<span class="lc-pro">🔒 Pro</span>' : '<span class="lc-free">무료 체험</span>');
    card.appendChild(head);

    if (line.pinyin) {
      const zh = document.createElement('p'); zh.className = 'lc-zh'; zh.lang = 'zh-CN'; zh.textContent = line.text; card.appendChild(zh);
      const pin = document.createElement('p'); pin.className = 'lc-pin'; pin.textContent = line.pinyin; card.appendChild(pin);
    } else if (line.reading) {
      const jp = document.createElement('p'); jp.className = 'lc-jp'; jp.lang = 'ja-JP'; jp.textContent = line.text; card.appendChild(jp);
      const rd = document.createElement('p'); rd.className = 'lc-reading'; rd.textContent = line.reading; card.appendChild(rd);
      const rm = document.createElement('p'); rm.className = 'lc-romaji'; rm.textContent = line.romaji || ''; card.appendChild(rm);
    } else {
      const en = document.createElement('p'); en.className = 'lc-en'; en.lang = 'en'; en.textContent = line.text; card.appendChild(en);
    }
    const ko = document.createElement('p'); ko.className = 'lc-ko'; ko.textContent = '“' + line.ko + '”'; card.appendChild(ko);
    const tip = document.createElement('p'); tip.className = 'lc-tip';
    tip.innerHTML = '<b>💡 센스 팁</b> · ' + escHtml(line.tip);
    card.appendChild(tip);

    if (locked) {
      const veil = document.createElement('div');
      veil.className = 'lock-veil';
      veil.innerHTML = '<p>🔒 이 멘트는 Pro에서 열려요</p><button type="button" class="unlock-btn">Pro 보기</button>';
      card.appendChild(veil);
      card.addEventListener('click', () => openPaywall('pack'));
    } else {
      const acts = document.createElement('div');
      acts.className = 'lc-actions';
      const bListen = document.createElement('button');
      bListen.type = 'button'; bListen.className = 'act listen'; bListen.textContent = '🔊 듣기';
      bListen.addEventListener('click', (e) => {
        e.stopPropagation();
        bListen.classList.add('playing'); bListen.textContent = '🔊 재생 중…';
        speakPack(line.text, c.tts, () => { bListen.classList.remove('playing'); bListen.textContent = '🔊 듣기'; }, packSlow ? 0.75 : 1.0);
      });
      const bSlow = document.createElement('button');
      bSlow.type = 'button'; bSlow.className = 'act slow' + (packSlow ? ' on' : '');
      bSlow.setAttribute('aria-pressed', packSlow ? 'true' : 'false');
      bSlow.setAttribute('aria-label', '0.75배속 느리게 듣기');
      bSlow.textContent = '🐢 0.75x';
      bSlow.addEventListener('click', (e) => {
        e.stopPropagation();
        packSlow = !packSlow;
        document.querySelectorAll('#packScroll .act.slow').forEach((btn) => {
          btn.classList.toggle('on', packSlow);
          btn.setAttribute('aria-pressed', packSlow ? 'true' : 'false');
        });
        toast(packSlow ? '🐢 느리게 듣기 0.75x 켜짐' : '🔊 보통 속도로 듣기');
      });
      const bRep = document.createElement('button');
      bRep.type = 'button'; bRep.className = 'act repeat'; bRep.textContent = '🎤 따라 말하기';
      bRep.addEventListener('click', (e) => { e.stopPropagation(); startPackRepeat(c, line, bRep, card); });
      acts.appendChild(bListen); acts.appendChild(bSlow); acts.appendChild(bRep);
      card.appendChild(acts);
    }
    sc.appendChild(card);
  });

  const t = packTotals();
  const cta = document.createElement('div');
  cta.className = 'pack-cta';
  cta.innerHTML =
    '<img class="cta-mascot" src="assets/malpop-mascot.png" alt="말팝 마스코트">' +
    '<h3>' + t.langs + '개 언어 ' + fmtCount(t.lines) + '개 멘트, 전부 열어볼까요?</h3>' +
    '<p>10가지 상황 × 3개 언어 · 무료 체험은 언어별 3개씩 ' + t.free + '개<br>Pro는 상황 50종과 함께 전체 공개</p>' +
    '<button type="button" id="packCtaBtn">Pro 월 ₩9,900으로 열기</button>';
  sc.appendChild(cta);
  cta.querySelector('#packCtaBtn').addEventListener('click', () => openPaywall('pack'));
}

document.getElementById('packBackBtn').addEventListener('click', () => {
  stopPackRec();
  if (synth) { try { synth.cancel(); } catch (e) {} }
  showHome();
});

refreshPackLabels();
window.__malpop = Object.assign({}, window.__malpop || {}, {
  state, SMALLTALK, PACK_SITUATIONS, packTutorIdx, openPack, renderPack, openPaywall, closePaywall, showHome,
  speakPack, similarity, packTotals, refreshPackLabels
});
