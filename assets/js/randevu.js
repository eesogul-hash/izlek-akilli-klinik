/* Izlek - randevu sayfasi: hekim, takvim, saat, bilet ve onay */
(function () {
  'use strict';
  var V = window.IzlekVeri, I = window.Izlek;
  var form = document.getElementById('randevu-formu');
  var p = new URLSearchParams(location.search);
  var bul = function (l, id) { return l.filter(function (x) { return x.id === id; })[0]; };
  var $ = function (id) { return document.getElementById(id); };

  var hekim = bul(V.HEKIMLER, p.get('hekim'));
  var bolum = bul(V.BOLUMLER, hekim ? hekim.bolum : p.get('bolum')) || V.BOLUMLER[0];
  var hekimler = V.HEKIMLER.filter(function (h) { return h.bolum === bolum.id; });
  hekim = hekim || hekimler[0];
  var gun = p.get('gun'), saat = p.get('saat');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(gun || '') || !V.calisir(gun)) { gun = hekim.id === 'selin-aksoy' ? '2027-01-06' : hekim.ilk[0]; saat = hekim.id === 'selin-aksoy' ? '09.40' : hekim.ilk[1]; }
  if (!/^\d\d\.\d\d$/.test(saat || '')) saat = null;
  var ay = gun.slice(0, 7);
  var ILK_AY = V.BUGUN.slice(0, 7), SON_AY = '2027-03';

  function iki(n) { return (n < 10 ? '0' : '') + n; }
  function el(ad, sinif, metin) { var e = document.createElement(ad); if (sinif) e.className = sinif; if (metin !== undefined) e.textContent = metin; return e; }

  function gunSaatleri() {
    var l = V.saatler(hekim.id, gun);
    /* Baska sayfada gosterilen bos saat burada da bos gorunsun */
    if (p.get('saat') && gun === p.get('gun') && hekim.id === p.get('hekim') && /^\d\d\.\d\d$/.test(p.get('saat'))) {
      var v = l.filter(function (x) { return x.s === p.get('saat'); })[0];
      if (v) v.dolu = false; else { l.push({ s: p.get('saat'), dolu: false }); l.sort(function (a, b) { return a.s < b.s ? -1 : 1; }); }
    }
    return l;
  }
  function bos(l) { return l.filter(function (x) { return !x.dolu; }); }

  function hekimleriCiz() {
    var k = form.querySelector('.hekim-secenekleri'); k.textContent = '';
    hekimler.forEach(function (h) {
      var l = el('label', 'hekim-secenek'), r = el('input');
      r.type = 'radio'; r.name = 'hekim'; r.value = h.id; r.checked = h === hekim;
      r.addEventListener('change', function () { hekim = h; saatDuzelt(); saatleriCiz(); biletiCiz(); });
      var t = el('span'), bugun = h.ilk[0] === V.BUGUN;
      t.append(el('b', 'kalin', h.ad), el('span', 'kucuk', I.T(['En yakın', 'Next slot'])), el('span', 'kucuk koyu', I.T(bugun ? ['Bugün ', 'Today '] : ['Yarın ', 'Tomorrow ']) + I.saatYaz(h.ilk[1])));
      l.append(r, t); k.append(l);
    });
  }

  function takvimiCiz(odak) {
    var y = +ay.slice(0, 4), a = +ay.slice(5) - 1, ilk = new Date(y, a, 1), adet = new Date(y, a + 1, 0).getDate();
    var ad = new Intl.DateTimeFormat(I.yerel(), { month: 'long', year: 'numeric' }).format(ilk);
    $('ay-adi').textContent = ad;
    $('ay-geri').disabled = ay <= ILK_AY; $('ay-ileri').disabled = ay >= SON_AY;
    var g = form.querySelector('.gun-adlari'); g.textContent = '';
    for (var i = 0; i < 7; i++) g.append(el('span', '', new Intl.DateTimeFormat(I.yerel(), { weekday: 'short' }).format(new Date(2027, 0, 4 + i))));
    var z = form.querySelector('.gun-izgarasi'); z.textContent = '';
    for (var n = 1; n <= adet; n++) (function (n) {
      var iso = ay + '-' + iki(n), b = el('button', 'takvim-gun', String(n));
      b.type = 'button'; b.disabled = !V.calisir(iso); b.dataset.gun = iso;
      b.setAttribute('aria-label', I.gunTam(iso)); b.setAttribute('aria-pressed', String(iso === gun));
      if (n === 1) b.style.gridColumnStart = String((ilk.getDay() + 6) % 7 + 1);
      b.addEventListener('click', function () { gun = iso; saatDuzelt(); takvimiCiz(iso); saatleriCiz(); biletiCiz(); });
      z.append(b);
    })(n);
    if (odak) { var o = z.querySelector('[data-gun="' + odak + '"]'); if (o) o.focus(); }
  }

  function saatDuzelt() {
    var l = bos(gunSaatleri()).map(function (x) { return x.s; });
    if (l.indexOf(saat) < 0) saat = l[0] || null;
  }

  function saatleriCiz(odak) {
    $('gun-adi').textContent = I.gunTam(gun);
    var k = $('saat-alani'), l = gunSaatleri(); k.textContent = '';
    if (!bos(l).length) { k.append(el('p', 'metin', I.T(['Bu gün için boş saat kalmadı. Takvimden başka bir gün seçin.', 'No free times on this day. Pick another day in the calendar.']))); return; }
    [[['Sabah', 'Morning'], function (s) { return s < '12.30'; }], [['Öğleden sonra', 'Afternoon'], function (s) { return s >= '12.30'; }]].forEach(function (b) {
      var x = l.filter(function (o) { return b[1](o.s); }); if (!x.length) return;
      var ad = I.T(b[0]), d = el('div', 'saatler'); d.setAttribute('role', 'group'); d.setAttribute('aria-label', ad);
      x.forEach(function (o) {
        var t = el('button', 'saat', I.saatYaz(o.s)); t.type = 'button'; t.disabled = o.dolu; t.setAttribute('aria-pressed', String(o.s === saat));
        t.addEventListener('click', function () { saat = o.s; saatleriCiz(true); biletiCiz(); });
        d.append(t);
      });
      k.append(el('p', 'kucuk', ad), d);
    });
    if (odak) k.querySelector('[aria-pressed="true"]').focus();
  }

  function biletiCiz() {
    $('b-bolum').textContent = I.T(bolum.ad);
    $('b-hekim').textContent = hekim.ad;
    $('b-gun').textContent = I.gunTam(gun);
    $('b-saat').textContent = saat ? I.saatYaz(saat) : I.T(['Seçilmedi', 'Not chosen']);
    $('b-yer').textContent = I.T(hekim.oda);
    var pl = $('bilet-plani'); if (pl.dataset.hedef !== bolum.plan) pl.dataset.hedef = bolum.plan;
    $('kat-notu').hidden = bolum.plan !== 'kars';
    $('onayla').disabled = !saat;
  }

  function ayDegis(n) {
    var t = new Date(+ay.slice(0, 4), +ay.slice(5) - 1 + n, 1);
    ay = t.getFullYear() + '-' + iki(t.getMonth() + 1); takvimiCiz();
  }
  $('ay-geri').addEventListener('click', function () { ayDegis(-1); });
  $('ay-ileri').addEventListener('click', function () { ayDegis(1); });
  /* Takvimde ok tuslariyla gezinme */
  form.querySelector('.gun-izgarasi').addEventListener('keydown', function (e) {
    var n = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 7, ArrowUp: -7 }[e.key]; if (!n) return;
    var l = Array.prototype.slice.call(this.children), i = l.indexOf(document.activeElement); e.preventDefault();
    for (i += n; l[i]; i += n) if (!l[i].disabled) { l[i].focus(); return; }
  });
  $('geri-don').addEventListener('click', function (e) { if (history.length > 1 && document.referrer.indexOf(location.origin) === 0) { e.preventDefault(); history.back(); } });

  var denetim = window.IzlekForm.kur(form);
  var kod = null;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!saat || !denetim.gecerli()) return;
    window.IzlekForm.gonder($('onayla'), ['Onaylanıyor…', 'Confirming…'], function () {
      kod = 'IZ-' + (1000 + Math.floor(Math.random() * 9000));
      ozet(); form.hidden = true; $('basari').hidden = false; $('basari').focus(); scrollTo({ top: 0 });
      /* Son durak da tamamlandi */
      var d = document.querySelectorAll('.adim-cubugu .durak');
      d[2].replaceChildren(d[0].firstElementChild.cloneNode(true));
      I.yaz($('randevu-h1'), ['Randevunuz hazır', 'All set for your visit']);
    });
  });
  function ozet() {
    if (!kod) return;
    $('basari-kod').textContent = kod;
    $('basari-ozet').textContent = I.T(bolum.ad) + ', ' + hekim.ad + '. ' + I.gunTam(gun) + ', ' + I.saatYaz(saat) + '. ' + I.T(hekim.oda) + '.';
  }

  saatDuzelt();
  document.addEventListener('izlek:dil', function () { hekimleriCiz(); takvimiCiz(); saatleriCiz(); biletiCiz(); ozet(); });
})();
