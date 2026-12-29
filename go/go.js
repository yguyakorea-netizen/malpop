/* MalPop /go/ index — copy address buttons (no deps) */
(function () {
  var toast = document.getElementById('toast');
  var toastTimer = null;

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('is-on'); }, 2200);
  }

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '0';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  function copyText(text, done) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(
        function () { done(true); },
        function () { done(fallbackCopy(text)); }
      );
    } else {
      done(fallbackCopy(text));
    }
  }

  document.addEventListener('click', function (ev) {
    var el = ev.target && ev.target.closest ? ev.target.closest('[data-copy]') : null;
    if (!el) return;
    var text = el.getAttribute('data-copy') || '';
    var label = el.querySelector('.cp-label');
    var isAll = el.classList.contains('tool-btn');
    copyText(text, function (ok) {
      if (!ok) {
        showToast('복사에 실패했어요. 주소를 길게 눌러 복사해 주세요.');
        return;
      }
      if (label) {
        var prev = label.textContent;
        label.textContent = isAll ? '복사됨 ✓ 12개 주소' : '복사됨 ✓';
        el.classList.add('is-done');
        clearTimeout(el._cpTimer);
        el._cpTimer = setTimeout(function () {
          label.textContent = prev;
          el.classList.remove('is-done');
        }, 1600);
      }
      showToast(isAll ? '12개국 주소를 한 번에 복사했어요.' : '주소를 복사했어요 · ' + text.replace(/^https:\/\//, ''));
    });
  });
})();
