/* Izlek - ana sayfa: rota sekmeleri, bolum onerisi, hekim listesi, sonuc aciklamalari */
(function () {
  'use strict';
  var V = window.IzlekVeri, I = window.Izlek;
  var plan = document.getElementById('hero-plani');
  var alan = document.getElementById('plan-alani');
  var sekmeler = Array.prototype.slice.call(document.querySelectorAll('.sekme'));

  var ROTALAR = {
    kard: { varis: ['Kardiyoloji', 'Cardiology'], yer: ['Zemin kat, Oda 4', 'Ground floor, Room 4'], oda: ['Oda 4', 'Room 4'], bekleme: ['6 dakika', '6 minutes'], href: 'randevu.html?bolum=kardiyoloji&hekim=selin-aksoy&gun=2026-12-29&saat=14.20' },
    lab: { varis: ['Laboratuvar', 'Laboratory'], yer: ['Zemin kat, Oda 2', 'Ground floor, Room 2'], oda: ['Oda 2', 'Room 2'], bekleme: ['Sıra yok', 'No queue'], href: 'randevu.html?bolum=laboratuvar' },
    gor: { varis: ['Görüntüleme', 'Imaging'], yer: ['Zemin kat, Oda 8', 'Ground floor, Room 8'], oda: ['Oda 8', 'Room 8'], bekleme: ['12 dakika', '12 minutes'], href: 'randevu.html?bolum=goruntuleme' },
    goz: { varis: ['Göz', 'Eye clinic'], yer: ['Zemin kat, Oda 9', 'Ground floor, Room 9'], oda: ['Oda 9', 'Room 9'], bekleme: ['10 dakika', '10 minutes'], href: 'randevu.html?bolum=goz' },
    dah: { varis: ['Dahiliye', 'Internal medicine'], yer: ['Zemin kat, Oda 1', 'Ground floor, Room 1'], oda: ['Oda 1', 'Room 1'], bekleme: ['8 dakika', '8 minutes'], href: 'randevu.html?bolum=dahiliye' },
    kars: { varis: ['Ortopedi', 'Orthopaedics'], yer: ['1. kat, Oda 12', 'First floor, Room 12'], oda: ['Oda 12', 'Room 12'], bekleme: ['15 dakika', '15 minutes'], href: 'randevu.html?bolum=ortopedi' }
  };

  function rotaGoster(k) {
    var r = ROTALAR[k];
    plan.dataset.hedef = k;
    I.yaz(document.getElementById('rota-varis'), r.varis);
    I.yaz(document.getElementById('rota-yer'), r.yer);
    I.yaz(document.getElementById('rota-oda'), r.oda);
    I.yaz(document.getElementById('rota-bekleme'), r.bekleme);
    document.getElementById('rota-randevu').href = r.href;
    sekmeler.forEach(function (s) {
      var sec = s.dataset.hedef === k;
      s.setAttribute('aria-selected', String(sec));
      s.tabIndex = sec ? 0 : -1;
      if (sec) alan.setAttribute('aria-labelledby', s.id);
    });
    if (!sekmeler.some(function (s) { return s.tabIndex === 0; })) sekmeler[0].tabIndex = 0;
  }
  sekmeler.forEach(function (s, i) {
    s.addEventListener('click', function () { rotaGoster(s.dataset.hedef); });
    s.addEventListener('keydown', function (e) {
      var y = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: sekmeler.length - 1 }[e.key];
      if (y === undefined) return;
      e.preventDefault();
      var h = sekmeler[(y + sekmeler.length) % sekmeler.length];
      h.focus(); rotaGoster(h.dataset.hedef);
    });
  });

  /* ---------- Bolum onerisi: basit anahtar kelime eslesmesi, tani koymaz ---------- */
  var ACIL = ['bayil', 'felc', 'nefes alam', 'konusam', 'siddetli gogus', 'kalp krizi', 'cok kan', 'faint', 'stroke', 'cannot breathe', "can't breathe", 'severe chest', 'heart attack', 'heavy bleeding'];
  var KELIMELER = {
    kardiyoloji: ['carpinti', 'kalp', 'gogus', 'tansiyon', 'nabiz', 'ritim', 'eforla', 'palpitation', 'heart', 'chest', 'blood pressure', 'pulse'],
    goz: ['goz', 'gorme', 'bulanik', 'gozluk', 'eye', 'vision', 'blurr', 'sight'],
    ortopedi: ['diz', 'bel ', 'bel agri', 'sirt', 'eklem', 'burkul', 'kirik', 'omuz', 'ayak', 'bilek', 'knee', 'back pain', 'joint', 'sprain', 'fracture', 'shoulder', 'ankle', 'wrist'],
    laboratuvar: ['tahlil', 'kan ver', 'idrar', 'kolesterol test', 'blood test', 'urine', 'lab'],
    goruntuleme: ['rontgen', 'ultrason', 'emar', 'mr ', 'tomografi', 'x-ray', 'xray', 'ultrasound', 'mri', 'ct scan'],
    dahiliye: ['ates', 'halsiz', 'yorgun', 'mide', 'karin', 'oksuruk', 'seker', 'bas agri', 'bulanti', 'fever', 'tired', 'fatigue', 'stomach', 'cough', 'sugar', 'headache', 'nausea']
  };
  function sade(m) {
    return ' ' + m.toLocaleLowerCase('tr').replace(/[çğıöşüâî]/g, function (c) { return { 'ç': 'c', 'ğ': 'g', 'ı': 'i', 'ö': 'o', 'ş': 's', 'ü': 'u', 'â': 'a', 'î': 'i' }[c]; }).replace(/̇/g, '') + ' ';
  }
  function bul(metin) {
    var m = sade(metin), sec = null;
    var var_ = function (k) { return m.indexOf(k) > -1; };
    var acil = ACIL.some(var_);
    Object.keys(KELIMELER).some(function (b) { if (KELIMELER[b].some(function (k) { return m.indexOf(' ' + k) > -1; })) { sec = b; return true; } return false; });
    return { bolum: sec, acil: acil };
  }

  var form = document.getElementById('sikayet');
  var girdi = document.getElementById('sikayet-alani');
  var kutu = document.getElementById('sikayet-sonuc');
  var son = null;

  function sonucYaz() {
    kutu.textContent = '';
    girdi.removeAttribute('aria-invalid');
    if (!son) return;
    var p = document.createElement('p');
    if (son.bos) {
      girdi.setAttribute('aria-invalid', 'true');
      p.className = 'hata-metni';
      p.textContent = I.T(['Şikâyetinizi birkaç kelimeyle yazın.', 'Describe your complaint in a few words.']);
      kutu.append(p); return;
    }
    if (son.acil) {
      p.className = 'mesaj mesaj-hata';
      p.textContent = I.T(['Bu belirti acil olabilir. Randevu beklemeyin, 112’yi arayın.', 'This may be an emergency. Do not wait for an appointment, call 112.']);
      kutu.append(p); return;
    }
    var b = V.BOLUMLER.filter(function (x) { return x.id === (son.bolum || 'dahiliye'); })[0];
    p.className = 'oneri';
    var renk = document.createElement('span'); renk.className = 'renk'; renk.style.setProperty('--r', 'var(--b-' + b.id + ')');
    var orta = document.createElement('span');
    var ad = document.createElement('b'); ad.className = 'kalin'; ad.textContent = I.T(b.ad);
    var yer = document.createElement('span'); yer.className = 'kucuk';
    yer.textContent = son.bolum ? I.T(b.yer) : I.T(['Emin olamadık. Dahiliye sizi doğru bölüme yönlendirir.', 'We are not sure. Internal medicine will point you the right way.']);
    orta.append(ad, yer);
    var a = document.createElement('a'); a.className = 'btn btn-ikincil btn-kucuk'; a.href = 'randevu.html?bolum=' + b.id;
    a.textContent = I.T(['Saatleri gör', 'See times']);
    p.append(renk, orta, a);
    kutu.append(p);
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (girdi.value.trim().length < 2) { son = { bos: true }; sonucYaz(); girdi.focus(); return; }
    son = bul(girdi.value);
    sonucYaz();
    if (!son.acil) rotaGoster(V.BOLUMLER.filter(function (x) { return x.id === (son.bolum || 'dahiliye'); })[0].plan);
  });
  girdi.addEventListener('input', function () { if (son && son.bos) { son = null; sonucYaz(); } });
  document.addEventListener('izlek:dil', sonucYaz);
  if (location.hash === '#sikayet') girdi.focus({ preventScroll: true });
  window.addEventListener('hashchange', function () { if (location.hash === '#sikayet') girdi.focus({ preventScroll: true }); });

  /* ---------- Tum hekimler ---------- */
  var tum = document.getElementById('tum-hekimler');
  tum.addEventListener('click', function () {
    var ac = tum.getAttribute('aria-expanded') !== 'true';
    document.querySelectorAll('.hekim[data-ek]').forEach(function (x) { x.hidden = !ac; });
    tum.setAttribute('aria-expanded', String(ac));
    I.yaz(tum, ac ? ['Daha az göster', 'Show fewer'] : ['Tüm hekimler', 'All doctors']);
  });

  /* ---------- Sonuc aciklamalari ---------- */
  var sonuc = document.getElementById('sonuc-ac');
  sonuc.addEventListener('click', function () {
    var ac = sonuc.getAttribute('aria-expanded') !== 'true';
    document.querySelectorAll('.aciklama').forEach(function (x) { x.hidden = !ac; });
    sonuc.setAttribute('aria-expanded', String(ac));
    I.yaz(sonuc, ac ? ['Açıklamaları gizle', 'Hide explanations'] : ['Sonuçlarıma bak', 'Explain my results']);
    if (ac && innerWidth < 1080) document.getElementById('sonuc-paneli').scrollIntoView({ block: 'start' });
  });
})();
