// Hasr guide: opens the 41-slide presentation in a page overlay.
// Slides are plain images under takeoff/guide/<lang>/p-NN.jpg, so there is no
// PDF on the site and nothing to download. Language follows the site, and the
// viewer can switch deck language without leaving the page.
(function () {
  var TOTAL = 41;
  var BASE = 'takeoff/guide/';
  var view = document.getElementById('gview');
  if (!view) return;
  var img = document.getElementById('gvimg');
  var stage = document.getElementById('gvstage');
  var count = document.getElementById('gvcount');
  var btnPrev = document.getElementById('gvprev');
  var btnNext = document.getElementById('gvnext');
  var btnClose = document.getElementById('gvclose');
  var langBtns = view.querySelectorAll('[data-gvlang]');
  var cards = document.querySelectorAll('[data-guide]');

  var LBL = {
    en: { prev: 'Previous slide', next: 'Next slide', close: 'Close guide', title: 'Hasr guide' },
    ar: { prev: 'الشريحة السابقة', next: 'الشريحة التالية', close: 'إغلاق الدليل', title: 'دليل حصر' }
  };

  var deck = 'en';
  var index = 0;
  var opener = null;

  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function src(i) { return BASE + deck + '/p-' + pad(i + 1) + '.jpg'; }
  function isRTL() { return document.documentElement.dir === 'rtl'; }

  function preload(i) {
    if (i < 0 || i >= TOTAL) return;
    var p = new Image();
    p.src = src(i);
  }

  function render() {
    img.src = src(index);
    count.textContent = (index + 1) + ' / ' + TOTAL;
    btnPrev.disabled = index === 0;
    btnNext.disabled = index === TOTAL - 1;
    for (var i = 0; i < langBtns.length; i++) {
      langBtns[i].setAttribute('aria-pressed', langBtns[i].getAttribute('data-gvlang') === deck ? 'true' : 'false');
    }
    preload(index + 1);
    preload(index - 1);
  }

  function labels() {
    var L = LBL[deck] || LBL.en;
    btnPrev.setAttribute('aria-label', L.prev);
    btnNext.setAttribute('aria-label', L.next);
    btnClose.setAttribute('aria-label', L.close);
    view.setAttribute('aria-label', L.title);
  }

  function go(step) {
    var n = index + step;
    if (n < 0 || n >= TOTAL) return;
    index = n;
    render();
  }

  function setDeck(lang) {
    if (lang !== 'ar' && lang !== 'en') return;
    deck = lang;
    labels();
    render();
  }

  function open(card) {
    opener = card;
    deck = document.documentElement.lang === 'ar' ? 'ar' : 'en';
    index = 0;
    labels();
    render();
    view.hidden = false;
    document.body.classList.add('gvopen');
    btnClose.focus();
  }

  function close() {
    view.hidden = true;
    document.body.classList.remove('gvopen');
    img.removeAttribute('src');
    if (opener && opener.focus) opener.focus();
  }

  for (var c = 0; c < cards.length; c++) {
    cards[c].addEventListener('click', function () { open(this); });
  }
  btnPrev.addEventListener('click', function () { go(-1); });
  btnNext.addEventListener('click', function () { go(1); });
  btnClose.addEventListener('click', close);
  for (var b = 0; b < langBtns.length; b++) {
    langBtns[b].addEventListener('click', function () { setDeck(this.getAttribute('data-gvlang')); });
  }

  document.addEventListener('keydown', function (e) {
    if (view.hidden) return;
    if (e.key === 'Escape') { close(); return; }
    if (e.key === 'ArrowRight') { go(isRTL() ? -1 : 1); return; }
    if (e.key === 'ArrowLeft') { go(isRTL() ? 1 : -1); return; }
  });

  var x0 = null, y0 = null;
  stage.addEventListener('touchstart', function (e) {
    if (!e.touches.length) return;
    x0 = e.touches[0].clientX; y0 = e.touches[0].clientY;
  }, { passive: true });
  stage.addEventListener('touchend', function (e) {
    if (x0 === null || !e.changedTouches.length) return;
    var dx = e.changedTouches[0].clientX - x0;
    var dy = e.changedTouches[0].clientY - y0;
    x0 = null; y0 = null;
    if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy)) return;
    var forward = isRTL() ? dx > 0 : dx < 0;
    go(forward ? 1 : -1);
  }, { passive: true });
})();
