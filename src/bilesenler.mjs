/* Izlek - HTML bilesenleri. Header, footer, buton, ikon, kart ve kat plani burada bir kez yazilir.
   Metin bicimi: [[Turkce||English]]. Derleyici Turkceyi sayfaya, Ingilizceyi data-en niteligine koyar. */
import '../assets/js/veri.js';
export const { BOLUMLER, HEKIMLER } = globalThis.IzlekVeri;
export const cift = ([tr, en]) => (tr === en ? tr : `[[${tr}||${en}]]`);

const YOLLAR = {
  ara: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/>',
  takvim: '<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 2.8V7M16 2.8V7"/>',
  saat: '<circle cx="12" cy="12" r="8.7"/><path d="M12 7v5.300l3.400 2"/>',
  konum: '<path d="M12 21.200s7-6.300 7-11.400a7 7 0 1 0-14 0c0 5.100 7 11.400 7 11.400z"/><circle cx="12" cy="9.800" r="2.500"/>',
  telefon: '<path d="M5 3.500h3.800l1.700 4.600-2.200 1.600a12.500 12.500 0 0 0 6 6l1.600-2.200 4.600 1.700V19a1.700 1.700 0 0 1-1.800 1.700C10.600 20.200 3.800 13.400 3.300 5.300A1.700 1.700 0 0 1 5 3.500z"/>',
  posta: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M4 7l8 6 8-6"/>',
  kisi: '<circle cx="12" cy="8" r="4"/><path d="M4.500 20.500c.5-4.200 3.600-6.500 7.500-6.500s7 2.300 7.500 6.500"/>',
  sonuc: '<path d="M6 2.800h8.500L19 7.300v13.900H6z"/><path d="M9 16.500l2.300-3 2 1.800L16 11.500"/>',
  onay: '<path d="M4.500 12.800 9.700 18 19.500 7"/>',
  kapat: '<path d="M5.500 5.500l13 13M18.500 5.500l-13 13"/>',
  menu: '<path d="M3.500 6.500h17M3.500 12h17M3.500 17.500h17"/>',
  asagi: '<path d="M6 9.500l6 6 6-6"/>',
  sag: '<path d="M9.500 6l6 6-6 6"/>',
  sol: '<path d="M14.500 6l-6 6 6 6"/>',
  uyari: '<path d="M12 3.500 21.500 20h-19z"/><path d="M12 10v4.500M12 17.300v.2"/>'
};
export const ikon = (ad, sinif = '') => `<svg class="ikon ${sinif}" viewBox="0 0 24 24" aria-hidden="true">${YOLLAR[ad]}</svg>`;

export const logo = (zemin = '#4B1E55') => `<a class="logo" href="index.html" aria-label="[[İzlek Akıllı Klinik, ana sayfa||İzlek Smart Clinic, home]]">
        <svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="8" fill="${zemin}"/><path d="M10 33V22a5 5 0 0 1 5-5h9a5 5 0 0 0 5-5" fill="none" stroke="#FF7A2F" stroke-width="6" stroke-linecap="round"/><circle cx="29" cy="10" r="5" fill="#fff"/></svg>
        <span><b>İzlek</b><small>[[Akıllı Klinik||Smart Clinic]]</small></span>
      </a>`;

export const buton = (metin, { href, tur = '', tip = 'button', ek = '' } = {}) =>
  href ? `<a class="btn ${tur}" href="${href}" ${ek}>${metin}</a>` : `<button class="btn ${tur}" type="${tip}" ${ek}>${metin}</button>`;

export const kirinti = (liste) => `<nav aria-label="[[Sayfa yolu||Breadcrumb]]"><ol class="kirinti">${liste.map(([ad, href]) =>
  href ? `<li><a href="${href}">${ad}</a></li>` : `<li><span aria-current="page">${ad}</span></li>`).join('')}</ol></nav>`;

const bolumAdresi = (b) => b.adres || `randevu.html?bolum=${b.id}`;

export const header = (sayfa) => `<header class="header">
    <div class="kap header-ic">
      ${logo()}
      <nav class="nav" id="menu" aria-label="[[Ana menü||Main menu]]">
        <div>
          <button class="bolum-ac" type="button" aria-expanded="false" aria-controls="bolum-paneli" ${sayfa === 'kardiyoloji' ? 'data-aktif' : ''}><span>[[Bölümler||Departments]]</span>${ikon('asagi')}</button>
          <div class="panel" id="bolum-paneli" hidden>
            <div class="kap">
              <ul>
                ${BOLUMLER.map((b) => `<li><a href="${bolumAdresi(b)}" ${sayfa === b.id ? 'aria-current="page"' : ''}><span class="renk" style="--r:var(--b-${b.id})"></span><span><b>${cift(b.ad)}</b><span class="kucuk">${cift(b.yer)}</span></span>${ikon('sag')}</a></li>`).join('\n                ')}
              </ul>
              <div class="yardim-kutusu">
                <p class="h3" style="margin:0">[[Hangi bölüm, emin değil misiniz?||Not sure which department?]]</p>
                <p>[[Şikâyetinizi yazın, size uygun bölümü önerelim.||Describe your complaint and we will suggest one.]]</p>
                ${buton('[[Bölüm öner||Suggest one]]', { href: 'index.html#sikayet' })}
              </div>
            </div>
          </div>
        </div>
        <div class="nav-linkler">
          <a class="nav-link" href="index.html#hekimler">${ikon('kisi')}<span>[[Hekimler||Doctors]]</span></a>
          <a class="nav-link" href="index.html#sonuclar">${ikon('sonuc')}<span>[[Sonuçlarım||My results]]</span></a>
          <a class="nav-link" href="iletisim.html" ${sayfa === 'iletisim' ? 'aria-current="page"' : ''}>${ikon('telefon')}<span>[[İletişim||Contact]]</span></a>
          ${buton('[[Randevu al||Book a visit]]', { href: 'randevu.html' })}
        </div>
      </nav>
      <div class="dil" role="group" aria-label="[[Dil seçimi||Language]]">
        <button type="button" data-dil="tr" aria-pressed="true" lang="tr" aria-label="Türkçe">TR</button>
        <button type="button" data-dil="en" aria-pressed="false" lang="en" aria-label="English">EN</button>
      </div>
      ${buton('[[Randevu al||Book a visit]]', { href: 'randevu.html', tur: 'btn-kucuk', ek: sayfa === 'randevu' ? 'aria-current="page"' : '' })}
      <button class="menu-ac" type="button" aria-expanded="false" aria-controls="menu" aria-label="[[Menü||Menu]]">${ikon('menu', 'ac')}${ikon('kapat', 'kapat')}</button>
    </div>
  </header>`;

export const footer = () => `<footer class="footer">
    <div class="kap">
      <div class="footer-ic">
        <div>
          ${logo('#6E4A78')}
          <p class="slogan">[[Kapıdan muayene odasına kadar yolunu gösteren klinik.||The clinic that shows you the way from the door to the exam room.]]</p>
        </div>
        <div>
          <h2>[[Klinik||Clinic]]</h2>
          <ul>
            <li><a href="index.html#bolumler">[[Bölümler||Departments]]</a></li>
            <li><a href="index.html#hekimler">[[Hekimler||Doctors]]</a></li>
            <li><a href="iletisim.html">[[İletişim||Contact]]</a></li>
          </ul>
        </div>
        <div>
          <h2>[[Hasta||Patients]]</h2>
          <ul>
            <li><a href="randevu.html">[[Randevu al||Book a visit]]</a></li>
            <li><a href="index.html#sonuclar">[[Sonuçlarım||My results]]</a></li>
            <li><a href="kardiyoloji.html#sorular">[[Sık sorulanlar||Common questions]]</a></li>
          </ul>
        </div>
        <div>
          <h2>[[Bize ulaşın||Get in touch]]</h2>
          <ul>
            <li><a href="tel:+902125550100">0212 555 01 00</a></li>
            <li><a href="mailto:iletisim@izlekklinik.com">iletisim@izlekklinik.com</a></li>
            <li><span>[[Hafta içi 08.00-19.00||Weekdays 08:00-19:00]]</span></li>
          </ul>
        </div>
      </div>
      <p class="not">[[© 2026 İzlek Akıllı Klinik. Öğrenci projesidir, gerçek bir sağlık kuruluşu değildir.||© 2026 İzlek Smart Clinic. A student project, not a real healthcare provider.]]</p>
    </div>
  </footer>`;

/* Kat plani: hedef = kard | lab | gor | goz | dah | kars */
const VARIS = (x, y) => `<g class="varis"><circle cx="${x}" cy="${y}" r="22" fill="#2A1431"/><path d="M${x - 9} ${y}l6 7 12-13" fill="none" stroke="#fff" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const ROTALAR = {
  kard: ['M340 516V286a26 26 0 0 0-26-26H306a26 26 0 0 1-26-26V142', 280, 134],
  lab: ['M340 516V286a26 26 0 0 0-26-26H121a26 26 0 0 1-26-26V142', 95, 134],
  gor: ['M340 516V286a26 26 0 0 1 26-26H434a26 26 0 0 0 26-26V142', 460, 134],
  goz: ['M340 516V286a26 26 0 0 1 26-26H584a26 26 0 0 0 26-26V142', 610, 134],
  dah: ['M340 516V286a26 26 0 0 1 26-26H581a26 26 0 0 1 26 26V320', 607, 328],
  kars: ['M340 516V426a26 26 0 0 1 26-26H428', 436, 400]
};
export const plan = (hedef, aciklama, { sinif = '', renk = '', id = '' } = {}) => `<svg class="plan ${sinif}" ${id && `id="${id}"`} data-hedef="${hedef}" viewBox="0 0 690 520" width="690" height="520" role="img" aria-label="${aciklama}" ${renk && `style="--rota:${renk}"`}>
          <rect x="10" y="10" width="670" height="500" rx="10" fill="#fff"/>
          <g><path class="oda o-lab" d="M180 10H20a10 10 0 0 0-10 10v200h170z"/><path class="oda o-kard" d="M180 10h200v210H180z"/><path class="oda o-gor" d="M380 10h160v210H380z"/><path class="oda o-goz" d="M540 10h130a10 10 0 0 1 10 10v200H540z"/><path class="oda o-dah" d="M530 300h150v200a10 10 0 0 1-10 10H530z"/><path class="oda o-kars" d="M380 300h150v210H380z"/></g>
          <g class="esya"><rect x="30" y="34" width="90" height="22" rx="4"/><rect x="30" y="70" width="22" height="70" rx="4"/><rect x="340" y="104" width="26" height="86" rx="6"/><rect x="200" y="34" width="60" height="22" rx="4"/><circle cx="496" cy="66" r="32"/><rect x="484" y="66" width="24" height="78" rx="6"/><rect x="560" y="34" width="26" height="70" rx="4"/><rect x="632" y="60" width="30" height="30" rx="15"/>${[0, 1, 2, 3, 4].map((i) => `<rect x="${34 + i * 46}" y="462" width="34" height="30" rx="6"/>${i < 4 ? `<rect x="${34 + i * 46}" y="392" width="34" height="30" rx="6"/>` : ''}`).join('')}<path d="M404 352h84a22 22 0 0 1 22 22v44h-26v-34a8 8 0 0 0-8-8h-72z"/><rect x="560" y="420" width="46" height="74" rx="8"/><rect x="636" y="376" width="26" height="62" rx="4"/></g>
          <path class="duvar" d="M300 510H20a10 10 0 0 1-10-10V20a10 10 0 0 1 10-10h650a10 10 0 0 1 10 10v480a10 10 0 0 1-10 10H380M180 10v210M380 10v210M540 10v210M10 220h58M122 220h131M307 220h126M487 220h96M637 220h43M530 300v210M380 510V430M380 370v-70h90M530 300h50M634 300h46M10 300h140M260 300h40v60M300 440v70"/>
          <text class="etiket-lab" x="114" y="88">[[Laboratuvar||Laboratory]]</text><text x="280" y="88">[[Kardiyoloji||Cardiology]]</text><text class="etiket-gor" x="460" y="176">[[Görüntüleme||Imaging]]</text><text class="etiket-goz" x="610" y="176">[[Göz||Eye]]</text><text x="125" y="348">[[Bekleme||Waiting]]</text><text x="455" y="470">[[Karşılama||Reception]]</text><text class="etiket-dah" x="600" y="352">[[Dahiliye||Internal]]</text>
          ${Object.entries(ROTALAR).map(([k, [d, x, y]]) => `<g class="rota r-${k}"><path class="yol" d="${d}"/>${VARIS(x, y)}</g>`).join('\n          ')}
        </svg>`;

export const portre = (h, kucuk = false) => `<img src="assets/img/dr-${h.id}${kucuk ? '-kucuk' : ''}.webp" width="${kucuk ? 104 : 282}" height="${kucuk ? 112 : 270}" alt="${`[[${h.ad}, çizim portre||${h.ad}, illustrated portrait]]`}" loading="lazy" decoding="async">`;

export const randevuLinki = (h, gun, saat) => `randevu.html?bolum=${h.bolum}&amp;hekim=${h.id}&amp;gun=${gun}&amp;saat=${saat}`;
const bolumAdi = (id) => BOLUMLER.find((b) => b.id === id).ad;

/* Ana sayfadaki hekim karti */
export const hekimKarti = (h, gizli) => `<li class="hekim" ${gizli ? 'data-ek hidden' : ''}><article>
            ${portre(h)}
            <h3 class="h3">${h.ad}</h3>
            <p class="metin">${cift(bolumAdi(h.bolum))}</p>
            <p class="kucuk">${h.bugun.length ? '[[Bugün uygun saatler||Available today]]' : '[[Yarın uygun saat||Available tomorrow]]'}</p>
            <div class="saat-sirasi">${(h.bugun.length ? h.bugun : [h.ilk[1]]).map((s) => `<a class="saat" href="${randevuLinki(h, h.ilk[0], s)}" aria-label="[[${h.ad}, saat ${s}||${h.ad}, ${s.replace('.', ':')}]]"><span>[[${s}||${s.replace('.', ':')}]]</span></a>`).join('')}</div>
          </article></li>`;

/* Bolum sayfasindaki yatay hekim karti */
export const hekimSatiri = (h) => {
  const g = h.ilk[0] === globalThis.IzlekVeri.BUGUN;
  return `<li><a class="hekim-satiri" href="${randevuLinki(h, h.ilk[0], h.ilk[1])}">
            ${portre(h, true)}
            <span><b class="h3">${h.ad}</b><span class="metin">${cift(bolumAdi(h.bolum))}</span><span class="ne-zaman">[[${g ? 'Bugün' : 'Yarın'} ${h.ilk[1]}||${g ? 'Today' : 'Tomorrow'} ${h.ilk[1].replace('.', ':')}]]</span></span>
          </a></li>`;
};

/* Sayfa iskeleti */
export const sayfa = ({ ad, dosya, baslik, aciklama, govde, veri, js = [], site, koksuz = false }) => `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  ${koksuz ? `<script>
    /* 404 her adresten acilabilir: dosya yollarini sitenin kokune bagla */
    (function () {
      var ilk = location.pathname.split('/')[1];
      var kok = /github\\.io$/.test(location.hostname) && ilk ? '/' + ilk + '/' : location.protocol === 'file:' ? './' : '/';
      document.write('<base href="' + kok + '">');
    })();
  </script>` : ''}
  <title>${baslik}</title>
  <meta name="description" content="${aciklama}">
  ${koksuz ? '<meta name="robots" content="noindex">' : (site ? `<link rel="canonical" href="${site}/${dosya === 'index.html' ? '' : dosya}">` : '')}
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="İzlek Akıllı Klinik">
  <meta property="og:locale" content="tr_TR">
  <meta property="og:locale:alternate" content="en_GB">
  <meta property="og:title" content="${baslik}">
  <meta property="og:description" content="${aciklama}">
  ${site ? `<meta property="og:url" content="${site}/${dosya === 'index.html' ? '' : dosya}">` : ''}
  <meta property="og:image" content="${site ? `${site}/` : ''}assets/img/og-izlek.jpg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="[[Klinik kat planında kapıdan Kardiyoloji odasına giden mandalina rengi çizgi||Clinic floor plan with an orange line from the door to Cardiology]]">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="theme-color" content="#4B1E55">
  <link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="assets/img/apple-touch-icon.png">
  <link rel="preload" href="assets/fonts/fira-sans-extrabold.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="assets/fonts/fira-sans-regular.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="assets/css/tokens.css">
  <link rel="stylesheet" href="assets/css/temel.css">
  <link rel="stylesheet" href="assets/css/bilesenler.css">
  <link rel="stylesheet" href="assets/css/sayfalar.css">
  <script>
    /* Secili dil Ingilizceyse metinler cevrilene kadar sayfayi gosterme */
    try {
      var d = new URLSearchParams(location.search).get('lang') || localStorage.getItem('izlek-dil');
      if (d === 'en') { document.documentElement.classList.add('dil-bekle'); setTimeout(function () { document.documentElement.classList.remove('dil-bekle'); }, 1500); }
    } catch (e) {}
  </script>
  <script src="assets/js/veri.js" defer></script>
  <script src="assets/js/app.js" defer></script>
  ${js.map((j) => `<script src="assets/js/${j}" defer></script>`).join('\n  ')}
  ${veri ? `<script type="application/ld+json">${JSON.stringify(veri, null, 2).replace(/</g, '\\u003c')}</script>` : ''}
</head>
<body data-sayfa="${ad}">
  <a class="atla" href="#icerik">[[İçeriğe geç||Skip to content]]</a>
  ${header(ad)}
  <main id="icerik" tabindex="-1">
${govde}
  </main>
  ${footer()}
</body>
</html>
`;
