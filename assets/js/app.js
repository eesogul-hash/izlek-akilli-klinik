/* Izlek - her sayfada calisan ortak davranislar: dil, menu, diyalog, kaydirma */
(function () {
  'use strict';
  var kok = document.documentElement;
  var NITELIKLER = ['placeholder', 'aria-label', 'alt', 'content'];
  var dil = 'tr';

  /* ---------- Dil ---------- */
  function T(cift) { return cift[dil === 'en' ? 1 : 0]; }
  function saatYaz(s) { return dil === 'en' ? s.replace('.', ':') : s; }
  function yerel() { return dil === 'en' ? 'en-GB' : 'tr-TR'; }

  /* JS ile yazilan metinler de dil degisince cevrilsin */
  function yaz(el, cift) {
    if (!el) return;
    el._tr = cift[0];
    el.setAttribute('data-en', cift[1]);
    el.textContent = T(cift);
  }

  function dilUygula(yeni) {
    dil = yeni === 'en' ? 'en' : 'tr';
    kok.lang = dil;
    document.querySelectorAll('[data-en]').forEach(function (el) {
      if (el._tr === undefined) el._tr = el.textContent;
      el.textContent = dil === 'en' ? el.getAttribute('data-en') : el._tr;
    });
    NITELIKLER.forEach(function (n) {
      document.querySelectorAll('[data-en-' + n + ']').forEach(function (el) {
        var a = 'data-tr-' + n;
        if (!el.hasAttribute(a)) el.setAttribute(a, el.getAttribute(n));
        el.setAttribute(n, el.getAttribute(dil === 'en' ? 'data-en-' + n : a));
      });
    });
    document.querySelectorAll('[data-dil]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.dil === dil));
    });
    document.dispatchEvent(new CustomEvent('izlek:dil', { detail: dil }));
  }

  function baslangicDili() {
    var p = new URLSearchParams(location.search).get('lang');
    if (p === 'en' || p === 'tr') return p;
    try { return localStorage.getItem('izlek-dil') || 'tr'; } catch (e) { return 'tr'; }
  }

  document.querySelectorAll('[data-dil]').forEach(function (b) {
    b.addEventListener('click', function () {
      try { localStorage.setItem('izlek-dil', b.dataset.dil); } catch (e) {}
      /* ?lang= ile gelindiyse adres, secimle celismesin */
      var u = new URL(location.href);
      if (u.searchParams.has('lang')) { u.searchParams.delete('lang'); history.replaceState(null, '', u); }
      dilUygula(b.dataset.dil);
    });
  });

  /* ---------- Menu ---------- */
  var ac = document.querySelector('.menu-ac');
  var nav = document.getElementById('menu');
  var bolumAc = document.querySelector('.bolum-ac');
  var panel = document.getElementById('bolum-paneli');
  var genis = matchMedia('(min-width: 1080px)');

  function panelDurumu(acik) {
    bolumAc.setAttribute('aria-expanded', String(acik));
    panel.hidden = !acik;
  }
  function menuDurumu(acik) {
    kok.classList.toggle('menu-acik', acik);
    ac.setAttribute('aria-expanded', String(acik));
    ['main', '.footer'].forEach(function (s) { document.querySelector(s).inert = acik; });
    if (acik) panelDurumu(true);
  }
  function menuKapat(odak) {
    if (ac.getAttribute('aria-expanded') === 'true') { menuDurumu(false); if (odak) ac.focus(); return true; }
    if (genis.matches && !panel.hidden) { panelDurumu(false); if (odak) bolumAc.focus(); return true; }
    return false;
  }
  ac.addEventListener('click', function () { menuDurumu(ac.getAttribute('aria-expanded') !== 'true'); });
  bolumAc.addEventListener('click', function () { panelDurumu(panel.hidden); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') menuKapat(true); });
  document.addEventListener('click', function (e) {
    if (genis.matches && !panel.hidden && !nav.contains(e.target)) panelDurumu(false);
  });
  nav.addEventListener('focusout', function (e) {
    if (genis.matches && e.relatedTarget && !panel.parentNode.contains(e.relatedTarget)) panelDurumu(false);
  });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) menuKapat(false); });
  genis.addEventListener('change', function () { menuDurumu(false); panelDurumu(false); });

  /* ---------- Icerige gec baglantisi (404 sayfasindaki <base> ile de calisir) ---------- */
  document.querySelector('.atla').addEventListener('click', function (e) {
    e.preventDefault();
    var m = document.getElementById('icerik');
    m.focus(); m.scrollIntoView();
  });

  /* ---------- Diyalog ---------- */
  document.querySelectorAll('[data-diyalog]').forEach(function (b) {
    var d = document.getElementById(b.dataset.diyalog);
    b.addEventListener('click', function () { d.showModal(); });
    d.querySelector('[data-kapat]').addEventListener('click', function () { d.close(); });
    d.addEventListener('click', function (e) { if (e.target === d) d.close(); });
  });

  /* ---------- Cizgi, gorunur olunca cizilsin ---------- */
  var hareketAz = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('IntersectionObserver' in window && !hareketAz) {
    var goz = new IntersectionObserver(function (g) {
      g.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('cizildi'); goz.unobserve(x.target); } });
    }, { threshold: .25 });
    document.querySelectorAll('[data-gorununce]').forEach(function (el) { el.classList.add('cizilecek'); goz.observe(el); });
  }

  /* ---------- Tarih yardimcilari ---------- */
  function tarih(iso) { return new Date(iso + 'T12:00:00'); }
  function gunAy(iso) { return new Intl.DateTimeFormat(yerel(), { day: 'numeric', month: 'long' }).format(tarih(iso)); }
  function gunTam(iso) { return new Intl.DateTimeFormat(yerel(), { day: 'numeric', month: 'long', weekday: 'long' }).format(tarih(iso)); }
  /* 14.20 -> 14.20’yi, 15.40 -> 15.40’ı */
  function belirtme(s) {
    var p = s.split('.'), d = { '10': 'u', '20': 'yi', '30': 'u', '40': 'ı', '50': 'yi' }, h = { '09': 'u', '10': 'u', '11': 'i', '12': 'yi', '13': 'ü', '14': 'ü', '15': 'i', '16': 'yı', '17': 'yi', '18': 'i' };
    return s + '’' + (p[1] === '00' ? h[p[0]] : d[p[1]]);
  }
  function alMetni(iso, s) { return dil === 'en' ? 'Book ' + gunAy(iso) + ', ' + saatYaz(s) : gunAy(iso) + ' ' + belirtme(s) + ' al'; }
  function randevuAdresi(h, iso, s) { return 'randevu.html?bolum=' + h.bolum + '&hekim=' + h.id + '&gun=' + iso + '&saat=' + s; }

  window.Izlek = { T: T, yaz: yaz, dil: function () { return dil; }, yerel: yerel, saatYaz: saatYaz, tarih: tarih, gunAy: gunAy, gunTam: gunTam, alMetni: alMetni, randevuAdresi: randevuAdresi };

  /* Sayfa betikleri de yuklendikten sonra dili uygula */
  document.addEventListener('DOMContentLoaded', function () {
    dilUygula(baslangicDili());
    kok.classList.remove('dil-bekle');
  });
})();
