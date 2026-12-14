(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  I18N.init();
  var t = I18N.t;

  /* ---------- real photos: swap in /assets/ai files by filename (see assets/sync_ai.py) ---------- */
  fetch('img/ai/manifest.json', { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : { files: [] }; }).catch(function () { return { files: [] }; }).then(function (m) {
    var have = (m.files || []);
    $$('[data-ai]').forEach(function (slot) {
      var name = slot.dataset.ai; if (have.indexOf(name) < 0) return;
      var img = $('img', slot), src = 'img/ai/' + name + '.webp', pre = new Image();
      pre.onload = function () {
        img.src = src; img.removeAttribute('width'); img.removeAttribute('height');
        slot.dataset.fit = 'cover'; slot.classList.remove('ph--amb'); slot.dataset.source = 'ai'; if (typeof rail !== 'undefined' && rail) { rail.scrollLeft = 0; } upd();
        if (slot.classList.contains('hero__media')) $('#hero').classList.add('is-full');
      };
      pre.src = src;
    });
  });

  /* ---------- header, menu ---------- */
  var hd = $('.hd'), menu = $('#menu'), menuBtn = $('#menuBtn');
  function onScroll() { hd.classList.toggle('is-solid', window.scrollY > 40); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  function setMenu(open) {
    menu.hidden = !open; document.body.classList.toggle('menu-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    $('span', menuBtn).textContent = open ? (I18N.lang === 'et' ? 'Sulge' : 'Close') : t('menu');
    if (open) $('a', menu).focus();
  }
  menuBtn.addEventListener('click', function () { setMenu(menu.hidden); });
  $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); menuBtn.focus(); } });
  I18N.on(function () { setMenu(!menu.hidden); });

  /* ---------- reveal ---------- */
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }) : null;
  $$('.rv').forEach(function (el) { io ? io.observe(el) : el.classList.add('in'); });

  /* ---------- count up ---------- */
  function fmt(el, v) { el.textContent = el.dataset.fmt === 'clock' ? (v < 10 ? '0' : '') + v + ':00' : String(v); }
  var co = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return; co.unobserve(e.target);
      var el = e.target, to = +el.dataset.count, t0 = null;
      if (reduce) return fmt(el, to);
      (function step(ts) { t0 = t0 || ts; var p = Math.min(1, (ts - t0) / 1400); fmt(el, Math.round(to * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(step); })(performance.now());
    });
  }, { threshold: 0.6 }) : null;
  $$('[data-count]').forEach(function (el) { co ? co.observe(el) : fmt(el, +el.dataset.count); });

  /* ---------- FAQ smooth accordion ---------- */
  $$('.acc details').forEach(function (d) {
    var sum = $('summary', d), p = $('p', d), anim;
    sum.addEventListener('click', function (e) {
      if (reduce) return;
      e.preventDefault();
      if (anim) anim.cancel();
      if (!d.open) {
        d.open = true; var h = p.scrollHeight;
        anim = p.animate([{ height: '0px', opacity: 0 }, { height: h + 'px', opacity: 1 }], { duration: 380, easing: 'cubic-bezier(.2,.7,.2,1)' });
      } else {
        anim = p.animate([{ height: p.offsetHeight + 'px', opacity: 1 }, { height: '0px', opacity: 0 }], { duration: 300, easing: 'ease' });
        anim.onfinish = function () { d.open = false; };
      }
    });
  });

  /* ---------- gallery rail ---------- */
  var rail = $('#rail'), prog = $('#prog');
  function upd() {
    var max = rail.scrollWidth - rail.clientWidth, p = max > 0 ? rail.scrollLeft / max : 0;
    var w = Math.max(.12, rail.clientWidth / rail.scrollWidth);
    prog.style.width = (w * 100) + '%'; prog.style.transform = 'translateX(' + (p * (1 / w - 1) * 100) + '%)';
  }
  rail.addEventListener('scroll', upd, { passive: true }); window.addEventListener('resize', upd); upd();
  function by(dir) { var c = $('.gcard', rail); rail.scrollBy({ left: dir * (c.offsetWidth + 14), behavior: reduce ? 'auto' : 'smooth' }); }
  $('#gPrev').addEventListener('click', function () { by(-1); });
  $('#gNext').addEventListener('click', function () { by(1); });
  var drag = null, moved = false;
  rail.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse') return; drag = { x: e.clientX, s: rail.scrollLeft }; moved = false; });
  window.addEventListener('pointermove', function (e) {
    if (!drag) return; var dx = e.clientX - drag.x;
    if (Math.abs(dx) > 5) { moved = true; rail.classList.add('drag'); }
    if (moved) rail.scrollLeft = drag.s - dx;
  });
  window.addEventListener('pointerup', function () { if (drag) { drag = null; setTimeout(function () { rail.classList.remove('drag'); moved = false; }, 0); } });

  /* ---------- lightbox ---------- */
  var lb = $('#lb'), lbImg = $('#lbImg'), lbCap = $('#lbCap'), cards = [], cur = 0, opener = null;
  function vis() { return $$('.gcard').filter(function (c) { return c.offsetParent !== null; }); }
  function show(i) {
    cur = (i + cards.length) % cards.length;
    var im = $('img', cards[cur]);
    lbImg.removeAttribute('style'); lbImg.src = im.currentSrc || im.src; lbImg.alt = im.alt;
    lbImg.onload = function () { lbImg.style.maxWidth = 'min(100%,' + Math.round(lbImg.naturalWidth * 1.4) + 'px)'; };
    lbCap.textContent = $('.cap', cards[cur]).textContent + '  ·  ' + (cur + 1) + ' / ' + cards.length;
  }
  function openLb(i) { cards = vis(); opener = document.activeElement; show(i); lb.hidden = false; document.body.style.overflow = 'hidden'; $('#lbX').focus(); }
  function closeLb() { lb.hidden = true; document.body.style.overflow = ''; if (opener) opener.focus(); }
  $$('.gcard').forEach(function (c) { c.addEventListener('click', function (e) { if (moved) { e.preventDefault(); return; } openLb(vis().indexOf(c)); }); });
  $('#lbX').addEventListener('click', closeLb); $('#lbP').addEventListener('click', function () { show(cur - 1); }); $('#lbN').addEventListener('click', function () { show(cur + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') closeLb(); else if (e.key === 'ArrowLeft') show(cur - 1); else if (e.key === 'ArrowRight') show(cur + 1);
    else if (e.key === 'Tab') { var f = $$('button', lb), a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
  });
  var tx = 0; lb.addEventListener('touchstart', function (e) { tx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) { var dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1)); });

  /* ---------- mobile bar ---------- */
  var mbar = $('#mbar'), book = $('#book'), heroEl = $('#hero');
  function mb() { var r = book.getBoundingClientRect(), vh = window.innerHeight, hb = heroEl.getBoundingClientRect().bottom; mbar.classList.toggle('is-off', hb > vh * .35 || (r.top < vh * .85 && r.bottom > vh * .15) || !menu.hidden); }
  window.addEventListener('scroll', mb, { passive: true }); window.addEventListener('resize', mb); mb();

  /* ---------- booking wizard ---------- */
  var form = $('#wiz'), step = 1;
  var RATE = { table: 0, vip1: 100, vip2: 70 }, CAP = { table: 30, vip1: 30, vip2: 8 };
  var today = new Date(); today.setHours(0, 0, 0, 0);
  var view = new Date(today.getFullYear(), today.getMonth(), 1), picked = null, time = null;
  var val = function (n) { var c = $('[name=' + n + ']:checked', form); return c ? c.value : ''; };
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function fmtDate(d) { return d ? d.getDate() + ' ' + I18N.months()[d.getMonth()] + ' ' + d.getFullYear() : '–'; }
  function roomName() { return t('r.' + val('room')); }

  function drawCal() {
    var ms = I18N.months();
    $('#calTitle').textContent = ms[view.getMonth()] + ' ' + view.getFullYear();
    $('#calWd').innerHTML = I18N.weekdays().map(function (w) { return '<span>' + w + '</span>'; }).join('');
    var first = new Date(view.getFullYear(), view.getMonth(), 1), off = (first.getDay() + 6) % 7, n = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate(), h = '';
    for (var i = 0; i < off; i++) h += '<i></i>';
    for (var d = 1; d <= n; d++) {
      var dt = new Date(view.getFullYear(), view.getMonth(), d), past = dt < today, sel = picked && +picked === +dt;
      h += '<button type="button" data-d="' + d + '"' + (past ? ' disabled' : '') + ' aria-pressed="' + !!sel + '"' + (+dt === +today ? ' class="is-today"' : '') + '>' + d + '</button>';
    }
    $('#calGrid').innerHTML = h;
    $('#calPrev').disabled = view <= new Date(today.getFullYear(), today.getMonth(), 1);
  }
  function drawTimes() {
    var hrs = [11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 0, 1, 2, 3, 4, 5], now = new Date(), h = '';
    hrs.forEach(function (x) {
      var s = pad(x) + ':00', off = false;
      if (picked && +picked === +today && x >= 11 && x <= 23 && x <= now.getHours()) off = true;
      h += '<button type="button" role="radio" aria-checked="' + (time === s) + '"' + (off ? ' disabled style="opacity:.35;cursor:default"' : '') + ' data-t="' + s + '">' + s + '</button>';
    });
    $('#times').innerHTML = h;
  }
  function side() {
    var r = val('room'), d = +val('dur'), cost = RATE[r] * d;
    $('#sRoom').textContent = roomName(); $('#sDate').textContent = fmtDate(picked); $('#sTime').textContent = time || '–';
    $('#sDur').textContent = d + ' ' + t('unit.h'); $('#sPrice').textContent = RATE[r] ? '€' + cost : (I18N.lang === 'et' ? 'Tasuta' : 'Free');
  }
  $('#calGrid').addEventListener('click', function (e) { var b = e.target.closest('button[data-d]'); if (!b) return; picked = new Date(view.getFullYear(), view.getMonth(), +b.dataset.d); drawCal(); drawTimes(); side(); });
  $('#calPrev').addEventListener('click', function () { view = new Date(view.getFullYear(), view.getMonth() - 1, 1); drawCal(); });
  $('#calNext').addEventListener('click', function () { view = new Date(view.getFullYear(), view.getMonth() + 1, 1); drawCal(); });
  $('#times').addEventListener('click', function (e) { var b = e.target.closest('button[data-t]'); if (!b || b.disabled) return; time = b.dataset.t; drawTimes(); side(); });
  form.addEventListener('change', side);

  function err(id, msg) { var el = $('#' + id); el.hidden = !msg; el.textContent = msg || ''; }
  function go(n) {
    step = n;
    $$('.pane', form).forEach(function (p) { p.classList.toggle('is-on', +p.dataset.p === n); });
    $$('.steps li', form).forEach(function (li) { var s = +li.dataset.s; li.classList.toggle('is-on', s === Math.min(n, 3)); li.classList.toggle('is-done', s < n); });
    $('.steps', form).style.display = n === 4 ? 'none' : '';
    if (n === 3) sum();
    var top = form.getBoundingClientRect().top + window.scrollY - 90; window.scrollTo({ top: top, behavior: reduce ? 'auto' : 'smooth' });
  }
  function ok1() { if (!picked) { err('e1', t('e.date')); return false; } if (!time) { err('e1', t('e.time')); return false; } err('e1'); return true; }
  function ok2() {
    var f = form.elements, bad = null, m = null;
    $$('[aria-invalid]', form).forEach(function (x) { x.removeAttribute('aria-invalid'); });
    function flag(el, msg) { if (!bad) { bad = el; m = msg; } el.setAttribute('aria-invalid', 'true'); }
    if (f.name.value.trim().length < 2) flag(f.name, t('e.name'));
    if (f.phone.value.replace(/\D/g, '').length < 6) flag(f.phone, t('e.phone'));
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.value.trim())) flag(f.email, t('e.email'));
    var g = +f.guests.value; if (!g || g < 1 || g > CAP[val('room')]) flag(f.guests, t('e.guests'));
    if (!f.age.checked) { if (!bad) { bad = f.age; m = t('e.age'); } }
    err('e2', m); if (bad) bad.focus(); return !bad;
  }
  function sum() {
    var f = form.elements, r = val('room'), d = +val('dur'), occ = f.occ.options[f.occ.selectedIndex].text;
    var rows = [[t('f.room'), roomName()], [t('s.date'), fmtDate(picked)], [t('f.time'), time + ' · ' + d + ' ' + t('unit.h')], [t('f.guests'), f.guests.value], [t('f.occ'), occ], [t('f.name'), f.name.value.trim()], [t('f.phone') + ' / ' + t('f.email'), f.phone.value.trim() + ' · ' + f.email.value.trim()], [t('s.total'), RATE[r] ? '€' + RATE[r] * d : $('#sPrice').textContent]];
    $('#sumFull').innerHTML = rows.map(function (x) { return '<div><dt></dt><dd></dd></div>'; }).join('');
    $$('#sumFull div').forEach(function (div, i) { $('dt', div).textContent = rows[i][0]; $('dd', div).textContent = rows[i][1]; });
  }
  $$('[data-next]', form).forEach(function (b) {
    b.addEventListener('click', function () {
      var n = +b.dataset.next;
      if (n > step && step === 1 && !ok1()) return;
      if (n > step && step === 2 && !ok2()) return;
      go(n);
    });
  });
  form.addEventListener('submit', function (e) { e.preventDefault(); if (step !== 3) return; $('#okName').textContent = form.elements.name.value.trim(); go(4); });
  $('#again').addEventListener('click', function () { form.reset(); picked = null; time = null; drawCal(); drawTimes(); side(); go(1); });
  I18N.on(function () { drawCal(); drawTimes(); side(); if (step === 3) sum(); });

  /* preselect room / occasion from the rest of the page */
  function pre(room, occ) {
    if (room) { var r = $('[name=room][value=' + room + ']', form); if (r) { r.checked = true; } }
    if (occ) { form.elements.occ.value = occ; }
    side();
  }
  $$('[data-room]').forEach(function (a) { a.addEventListener('click', function () { pre(a.dataset.room); }); });
  $$('[data-occ]').forEach(function (a) { a.addEventListener('click', function () { pre(a.dataset.occ === 'sauna' ? 'vip1' : null, a.dataset.occ); }); });

  drawCal(); drawTimes(); side();
})();
