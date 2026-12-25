/* ═════════════════════════════════════════════════════════════
   말팝 MalPop — 🔊 음성 합성 브리지 (v1.2)
   · Android WebView(Capacitor 네이티브): @capacitor-community/text-to-speech
       Capacitor.Plugins.TextToSpeech.speak({ text, lang, rate, pitch, volume, queueStrategy })
     → Android WebView에는 window.speechSynthesis가 없어서 네이티브 TTS가 필수.
       rate 로 1.0x / 0.75x 느리게 듣기를 그대로 지원한다.
   · 지원 언어 코드: en-US · zh-CN · ja-JP · es-ES · vi-VN · th-TH · fr-FR
   · 데스크톱/브라우저 미리보기: Web Speech API(speechSynthesis) 폴백.
   · 둘 다 없거나 실패하면 가짜 대기(무음 애니메이션) 없이 즉시 결과를 돌려주고,
     호출부가 toast 로 안내한다.
   · MalPopTTS.speak(opts) → Promise<{ ok, engine:'native'|'web'|'none', reason?, interrupted? }>
   · MalPopTTS.stop() / MalPopTTS.notifyFailure(res) / MalPopTTS.messageFor(res)
   ═════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  let seq = 0;
  let active = null; // 현재 재생 중인 요청 { seq, engine, settled, guard, resolve }
  let lastFail = { at: 0, msg: '' };
  const LANG_KO = { en: '영어', zh: '중국어', ja: '일본어', ko: '한국어', es: '스페인어', vi: '베트남어', th: '태국어', fr: '프랑스어' };

  function nativeTTS() {
    const C = window.Capacitor;
    if (!C) return null;
    if (typeof C.isNativePlatform === 'function' && !C.isNativePlatform()) return null;
    if (C.Plugins && C.Plugins.TextToSpeech && typeof C.Plugins.TextToSpeech.speak === 'function') return C.Plugins.TextToSpeech;
    return null;
  }
  function webSynth() {
    return (typeof window.speechSynthesis !== 'undefined' && typeof window.SpeechSynthesisUtterance !== 'undefined')
      ? window.speechSynthesis : null;
  }
  function pickVoice(synth, lang) {
    let voices = [];
    try { voices = synth.getVoices ? synth.getVoices() : []; } catch (e) { voices = []; }
    if (!voices || !voices.length) return null;
    const tag = String(lang || 'en-US').replace('_', '-');
    const base = tag.split('-')[0].toLowerCase();
    if (base === 'zh') return voices.find(v => /zh[-_]CN/i.test(v.lang)) || voices.find(v => /^zh/i.test(v.lang)) || null;
    if (base === 'ja') return voices.find(v => /ja[-_]JP/i.test(v.lang)) || voices.find(v => /^ja/i.test(v.lang)) || null;
    if (base === 'ko') return voices.find(v => /ko[-_]KR/i.test(v.lang)) || voices.find(v => /^ko/i.test(v.lang)) || null;
    if (base === 'es') return voices.find(v => /es[-_]ES/i.test(v.lang)) || voices.find(v => /es[-_]MX/i.test(v.lang)) || voices.find(v => /^es/i.test(v.lang)) || null;
    if (base === 'vi') return voices.find(v => /vi[-_]VN/i.test(v.lang)) || voices.find(v => /^vi/i.test(v.lang)) || null;
    if (base === 'th') return voices.find(v => /th[-_]TH/i.test(v.lang)) || voices.find(v => /^th/i.test(v.lang)) || null;
    if (base === 'fr') return voices.find(v => /fr[-_]FR/i.test(v.lang)) || voices.find(v => /^fr/i.test(v.lang)) || null;
    if (base === 'en' && /GB/i.test(tag)) return voices.find(v => /en[-_]GB/i.test(v.lang)) || voices.find(v => /^en/i.test(v.lang)) || null;
    if (base === 'en') {
      const us = voices.filter(v => /en[-_]US/i.test(v.lang));
      return us.find(v => /female|Samantha|Jenny|Google US English|Zira|Aria/i.test(v.name)) || us[0] || voices.find(v => /^en/i.test(v.lang)) || null;
    }
    return voices.find(v => v.lang && v.lang.toLowerCase().indexOf(base) === 0) || null;
  }

  function settle(entry, res) {
    if (entry.settled) return;
    entry.settled = true;
    clearTimeout(entry.guard);
    if (active === entry) active = null;
    entry.resolve(res);
  }

  /* 지금 재생 중인 소리를 즉시 멈춘다. 재생 중이던 요청의 Promise는 interrupted로 정리된다. */
  function stop() {
    if (active) {
      const a = active;
      settle(a, { ok: false, interrupted: true, reason: 'stop', engine: a.engine });
    }
    const tts = nativeTTS();
    if (tts && typeof tts.stop === 'function') { try { Promise.resolve(tts.stop()).catch(function () {}); } catch (e) {} }
    const s = webSynth();
    if (s) { try { s.cancel(); } catch (e) {} }
  }

  function speak(opts) {
    opts = opts || {};
    const text = String(opts.text || '')
      .replace(/[\u{1F000}-\u{1FAFF}\u{2190}-\u{27BF}\u{FE0F}]/gu, ' ')
      .replace(/\s+/g, ' ').trim();
    const lang = opts.lang || 'en-US';
    const rate = (typeof opts.rate === 'number' && opts.rate > 0.1) ? opts.rate : 1.0;
    const pitch = (typeof opts.pitch === 'number' && opts.pitch > 0) ? opts.pitch : 1.0;

    stop(); // 이전 재생 취소(이전 요청은 interrupted로 정리)

    return new Promise(function (resolve) {
      const entry = { seq: ++seq, engine: 'none', settled: false, guard: null, resolve: resolve };
      if (!text) { entry.settled = true; resolve({ ok: false, reason: 'empty', engine: 'none' }); return; }
      active = entry;

      /* 1) 네이티브 TTS (Android) */
      const tts = nativeTTS();
      if (tts) {
        entry.engine = 'native';
        let tries = 0;
        const tryNative = function () {
          if (entry.settled) return;
          let p;
          try {
            p = Promise.resolve(tts.speak({ text: text, lang: lang, rate: rate, pitch: pitch, volume: 1.0, queueStrategy: 0 }));
          } catch (e) { p = Promise.reject(e); }
          p.then(function () {
            settle(entry, { ok: true, engine: 'native' });
          }).catch(function (err) {
            if (entry.settled) return;
            const msg = String((err && (err.message || err.errorMessage || err.error)) || err || '');
            // Android TTS 엔진은 앱 시작 직후 비동기 초기화 → "not yet initialized"면 잠시 뒤 재시도
            if (/not yet initialized|not available/i.test(msg) && tries < 5) {
              tries++;
              setTimeout(tryNative, 350);
              return;
            }
            let reason = 'error';
            if (/not supported/i.test(msg)) reason = 'lang-unsupported';
            else if (/not yet initialized|not available/i.test(msg)) reason = 'no-engine';
            settle(entry, { ok: false, engine: 'native', reason: reason, lang: lang, error: msg });
          });
        };
        // Android TTS가 onDone을 끝내 보내지 못하는 경우를 위한 안전 가드(정상 재생은 더 일찍 끝남)
        entry.guard = setTimeout(function () {
          settle(entry, { ok: true, engine: 'native', timedOut: true });
        }, Math.max(8000, Math.round(text.length * 250 / rate) + 5000));
        tryNative();
        return;
      }

      /* 2) 웹 미리보기: speechSynthesis 폴백 */
      const synth = webSynth();
      if (synth) {
        entry.engine = 'web';
        try {
          const u = new window.SpeechSynthesisUtterance(text);
          u.lang = lang;
          u.rate = Math.max(0.1, Math.min(10, rate));
          u.pitch = Math.max(0, Math.min(2, pitch));
          const v = pickVoice(synth, lang);
          if (v) u.voice = v;
          u.onend = function () { settle(entry, { ok: true, engine: 'web' }); };
          u.onerror = function (ev) {
            settle(entry, { ok: false, engine: 'web', reason: 'error', lang: lang, error: (ev && ev.error) || 'speech-error' });
          };
          entry.guard = setTimeout(function () {
            settle(entry, { ok: false, engine: 'web', reason: 'timeout', lang: lang });
          }, Math.max(3000, Math.round(text.length * 120 / rate) + 2500));
          synth.speak(u);
        } catch (e) {
          settle(entry, { ok: false, engine: 'web', reason: 'error', lang: lang, error: String(e) });
        }
        return;
      }

      /* 3) 음성 엔진이 아예 없는 환경 → 가짜 대기 없이 즉시 안내 */
      entry.settled = true;
      if (active === entry) active = null;
      resolve({ ok: false, engine: 'none', reason: 'no-engine', lang: lang });
    });
  }

  function langKo(lang) {
    const base = String(lang || 'en').split(/[-_]/)[0].toLowerCase();
    return LANG_KO[base] || lang || '이 언어';
  }
  function messageFor(res) {
    if (!res) return '';
    if (res.reason === 'lang-unsupported') return '이 기기의 음성 합성(TTS)에 ' + langKo(res.lang) + ' 음성이 없어요. 설정 → 텍스트 읽어주기에서 음성 데이터를 설치해 주세요';
    if (res.reason === 'no-engine') return '이 기기에서는 소리를 재생할 수 없어요. 문장을 직접 소리 내어 읽어보세요';
    if (res.reason === 'timeout') return '소리를 끝까지 재생하지 못했어요. 다시 눌러보거나 직접 읽어보세요';
    return '소리를 재생하지 못했어요. 다시 눌러보거나 직접 읽어보세요';
  }
  /* 실패 안내 토스트 — 같은 문구는 4초에 한 번만 */
  function notifyFailure(res, toastFn) {
    if (!res || res.ok || res.interrupted) return;
    if (res.reason === 'empty' || res.reason === 'stop') return;
    const msg = messageFor(res);
    const now = Date.now();
    if (lastFail.msg === msg && now - lastFail.at < 4000) return;
    lastFail = { at: now, msg: msg };
    const fn = (typeof toastFn === 'function') ? toastFn : (typeof window.toast === 'function' ? window.toast : null);
    if (fn) fn(msg);
  }

  window.MalPopTTS = {
    speak: speak,
    stop: stop,
    notifyFailure: notifyFailure,
    messageFor: messageFor,
    engine: function () { return nativeTTS() ? 'native' : (webSynth() ? 'web' : 'none'); },
    isNative: function () { return !!nativeTTS(); },
    hasWeb: function () { return !!webSynth(); }
  };
})();
