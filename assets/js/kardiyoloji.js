/* Izlek - Kardiyoloji sayfasi: gun ve saat secimi */
(function () {
  'use strict';
  var V = window.IzlekVeri, I = window.Izlek;
  var kart = document.getElementById('randevu-karti');
  var hekim = V.HEKIMLER.filter(function (h) { return h.id === kart.dataset.hekim; })[0];
  var GUNLER = ['2026-12-29', '2026-12-30', '2026-12-31', '2027-01-04'];
  var LISTE = ['09.00', '09.40', '10.20', '11.00', '13.40', '14.20', '15.00', '15.40', '16.40', '17.20'];
  var ACIK = { '2026-12-29': ['14.20', '15.00', '15.40', '16.40', '17.20'] };
  var gun = GUNLER[0], saat = '14.20';

  function acikSaatler(g) {
    if (ACIK[g]) return ACIK[g];
    var bos = V.saatler(hekim.id, g).filter(function (x) { return !x.dolu; }).map(function (x) { return x.s; });
    return LISTE.filter(function (s, i) { return bos.indexOf(s) > -1 || i > 7; });
  }
  function dugme(sinif, secili, tikla) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = sinif; b.setAttribute('aria-pressed', String(secili));
    b.addEventListener('click', tikla);
    return b;
  }
  function ciz(odak) {
    var g = kart.querySelector('.gunler'), s = kart.querySelector('.saatler'), acik = acikSaatler(gun);
    if (acik.indexOf(saat) < 0) saat = acik[0];
    g.textContent = ''; s.textContent = '';
    GUNLER.forEach(function (x) {
      var b = dugme('gun', x === gun, function () { gun = x; ciz('.gun[aria-pressed="true"]'); });
      var a = document.createElement('span'), n = document.createElement('b');
      a.textContent = new Intl.DateTimeFormat(I.yerel(), { weekday: 'short' }).format(I.tarih(x));
      n.textContent = String(I.tarih(x).getDate());
      b.setAttribute('aria-label', I.gunTam(x)); b.append(a, n); g.append(b);
    });
    LISTE.forEach(function (x) {
      var b = dugme('saat', x === saat, function () { saat = x; ciz('.saat[aria-pressed="true"]'); });
      b.textContent = I.saatYaz(x); b.disabled = acik.indexOf(x) < 0; s.append(b);
    });
    ['kart-al', 'alt-al'].forEach(function (id) {
      var a = document.getElementById(id);
      a.removeAttribute('data-en');
      a.textContent = I.alMetni(gun, saat);
      a.href = I.randevuAdresi(hekim, gun, saat);
    });
    if (odak) kart.querySelector(odak).focus();
  }
  document.addEventListener('izlek:dil', function () { ciz(); });
})();
