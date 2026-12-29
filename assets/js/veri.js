/* Izlek - ortak veri: bolumler, hekimler, randevu saatleri.
   Hem tarayici hem tools/build.mjs bu dosyayi okur; bilgi tek yerde durur.
   Klinik verisi ornektir. BUGUN, tasarimdaki senaryo gunudur (29 Aralik 2026). */
(function (kok) {
  var BUGUN = '2026-12-29';
  var SIMDI = '13.40';

  var BOLUMLER = [
    { id: 'kardiyoloji', plan: 'kard', ad: ['Kardiyoloji', 'Cardiology'], yer: ['Zemin kat, Oda 4-7', 'Ground floor, Rooms 4-7'], saat: '14.20', adres: 'kardiyoloji.html' },
    { id: 'dahiliye', plan: 'dah', ad: ['Dahiliye', 'Internal medicine'], yer: ['Zemin kat, Oda 1-3', 'Ground floor, Rooms 1-3'], saat: '13.50' },
    { id: 'goruntuleme', plan: 'gor', ad: ['Görüntüleme', 'Imaging'], yer: ['Zemin kat, Oda 8', 'Ground floor, Room 8'], saat: '15.30' },
    { id: 'laboratuvar', plan: 'lab', ad: ['Laboratuvar', 'Laboratory'], yer: ['Zemin kat, Oda 2', 'Ground floor, Room 2'], saat: null },
    { id: 'goz', plan: 'goz', ad: ['Göz', 'Eye clinic'], yer: ['Zemin kat, Oda 9-10', 'Ground floor, Rooms 9-10'], saat: '16.10' },
    { id: 'ortopedi', plan: 'kars', ad: ['Ortopedi', 'Orthopaedics'], yer: ['1. kat, Oda 12-14', 'First floor, Rooms 12-14'], saat: '16.00' }
  ];

  var HEKIMLER = [
    { id: 'selin-aksoy', ad: 'Dr. Selin Aksoy', bolum: 'kardiyoloji', oda: ['Zemin kat, Oda 4', 'Ground floor, Room 4'], ilk: ['2026-12-29', '14.20'], bugun: ['14.20', '15.00', '16.40'] },
    { id: 'mert-yalin', ad: 'Dr. Mert Yalın', bolum: 'dahiliye', oda: ['Zemin kat, Oda 1', 'Ground floor, Room 1'], ilk: ['2026-12-29', '13.50'], bugun: ['13.50', '14.30', '17.10'] },
    { id: 'zeynep-tunali', ad: 'Dr. Zeynep Tunalı', bolum: 'goruntuleme', oda: ['Zemin kat, Oda 8', 'Ground floor, Room 8'], ilk: ['2026-12-29', '15.30'], bugun: ['15.30', '16.10', '17.20'] },
    { id: 'haluk-erdem', ad: 'Dr. Haluk Erdem', bolum: 'ortopedi', oda: ['1. kat, Oda 12', 'First floor, Room 12'], ilk: ['2026-12-29', '16.00'], bugun: ['16.00', '16.40', '17.20'] },
    { id: 'kaan-oral', ad: 'Dr. Kaan Oral', bolum: 'kardiyoloji', oda: ['Zemin kat, Oda 5', 'Ground floor, Room 5'], ilk: ['2026-12-30', '09.30'], bugun: [] },
    { id: 'nil-baran', ad: 'Dr. Nil Baran', bolum: 'kardiyoloji', oda: ['Zemin kat, Oda 6', 'Ground floor, Room 6'], ilk: ['2026-12-30', '11.10'], bugun: [] },
    { id: 'ece-sarp', ad: 'Dr. Ece Sarp', bolum: 'goz', oda: ['Zemin kat, Oda 9', 'Ground floor, Room 9'], ilk: ['2026-12-29', '16.10'], bugun: ['16.10', '16.50', '17.30'] },
    { id: 'orhan-deniz', ad: 'Dr. Orhan Deniz', bolum: 'laboratuvar', oda: ['Zemin kat, Oda 2', 'Ground floor, Room 2'], ilk: ['2026-12-29', '14.00'], bugun: ['14.00', '14.20', '14.40'] }
  ];

  var HAVUZ = ['09.00', '09.40', '10.20', '11.00', '11.40', '13.40', '14.20', '15.00', '15.40', '16.20', '17.00'];

  function calisir(iso) {
    var g = new Date(iso + 'T12:00:00').getDay();
    return iso >= BUGUN && g !== 0 && g !== 6 && iso.slice(5) !== '01-01';
  }

  /* Bir hekimin o gunku saatleri: [{ s: '09.40', dolu: false }, ...] */
  function saatler(hekimId, iso) {
    if (!calisir(iso)) return [];
    var h = HEKIMLER.filter(function (x) { return x.id === hekimId; })[0];
    var liste;
    if (iso === BUGUN) {
      liste = HAVUZ.map(function (s) { return { s: s, dolu: true }; });
      h.bugun.forEach(function (s) { ekle(liste, s); });
    } else if (hekimId === 'selin-aksoy' && iso === '2027-01-06') {
      liste = HAVUZ.map(function (s) { return { s: s, dolu: ['09.00', '11.00', '14.20', '16.20'].indexOf(s) > -1 }; });
    } else {
      var t = 0; (hekimId + iso).split('').forEach(function (c) { t = (t * 31 + c.charCodeAt(0)) % 9973; });
      liste = HAVUZ.map(function (s, i) { return { s: s, dolu: (t * (i + 3) + i * i) % 7 < 3 }; });
      if (h.ilk[0] === iso) {
        liste.forEach(function (x) { if (x.s < h.ilk[1]) x.dolu = true; });
        ekle(liste, h.ilk[1]);
      }
      if (h.ilk[0] > iso) liste.forEach(function (x) { x.dolu = true; });
    }
    return liste;
  }
  function ekle(liste, s) {
    var v = liste.filter(function (x) { return x.s === s; })[0];
    if (v) { v.dolu = false; return; }
    liste.push({ s: s, dolu: false });
    liste.sort(function (a, b) { return a.s < b.s ? -1 : 1; });
  }

  kok.IzlekVeri = { BUGUN: BUGUN, SIMDI: SIMDI, BOLUMLER: BOLUMLER, HEKIMLER: HEKIMLER, saatler: saatler, calisir: calisir };
})(typeof window !== 'undefined' ? window : globalThis);
