/* Izlek - derleme betigi. Bagimlilik yok: node tools/build.mjs
   src/ icindeki bilesen ve sayfalardan kokteki HTML dosyalarini, sitemap.xml, robots.txt ve llms.txt dosyalarini uretir. */
import { writeFileSync, readFileSync } from 'node:fs';
import { sayfa } from '../src/bilesenler.mjs';
import * as s from '../src/sayfalar.mjs';

const kok = new URL('../', import.meta.url);
const ayar = JSON.parse(readFileSync(new URL('site.config.json', kok)));
const e = process.env;
/* Yayin adresi: once elle verilen, sonra GitHub Actions, Netlify ya da Vercel'in bildirdigi adres */
const site = (e.SITE_URL || ayar.site || (e.NETLIFY && e.URL) || (e.VERCEL_PROJECT_PRODUCTION_URL && `https://${e.VERCEL_PROJECT_PRODUCTION_URL}`) || '').replace(/\/$/, '');
console.log('site adresi:', site || '(yok: adresler goreli yazilir)');
const kacir = (t) => t.replace(/&(?!amp;)/g, '&amp;').replace(/"/g, '&quot;');

/* [[tr||en]] -> Turkce metin + data-en niteligi */
function ikiDil(html, ad) {
  let c = html
    .replace(/ ([\w:-]+)="\[\[([^\]]*?)\|\|([^\]]*?)\]\]"/g, (_, n, tr, en) => ` ${n}="${kacir(tr)}" data-en-${n}="${kacir(en)}"`)
    .replace(/(<[a-z][^<>]*)>\[\[([^\]]*?)\|\|([^\]]*?)\]\](?=<\/)/g, (_, ac, tr, en) => `${ac} data-en="${kacir(en)}">${tr}`);
  if (c.includes('[[')) throw new Error(`${ad}: cevrilmemis metin -> ${c.slice(c.indexOf('[['), c.indexOf('[[') + 90)}`);
  return c.replace(/ +>/g, '>').replace(/class="([^"]*?) +"/g, 'class="$1"').replace(/^[ \t]+$/gm, '').replace(/\n{2,}/g, '\n\n');
}

const kirintiVerisi = (ad, dosya) => ({ '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Ana sayfa', item: `${site}/` }, { '@type': 'ListItem', position: 2, name: ad, item: `${site}/${dosya}` }] });
const klinik = {
  '@type': 'MedicalClinic', '@id': `${site}/#klinik`, name: 'İzlek Akıllı Klinik', alternateName: 'İzlek Smart Clinic',
  description: 'Hastayı kapıdan muayene odasına tek bir çizgiyle yönlendiren akıllı klinik. Kurgusal bir öğrenci projesidir.',
  url: `${site}/`, logo: `${site}/assets/img/apple-touch-icon.png`, image: `${site}/assets/img/og-izlek.jpg`,
  telephone: '+90 212 555 01 00', email: 'iletisim@izlekklinik.com',
  openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '19:00' },
  medicalSpecialty: ['Cardiovascular', 'PrimaryCare', 'Radiography', 'Optometric', 'Musculoskeletal'],
  department: globalThis.IzlekVeri.BOLUMLER.map((b) => ({ '@type': 'MedicalClinic', name: b.ad[0], alternateName: b.ad[1], url: `${site}/${b.adres || `randevu.html?bolum=${b.id}`}` }))
};
const graf = (...x) => ({ '@context': 'https://schema.org', '@graph': x });

const SAYFALAR = [
  { ad: 'anasayfa', dosya: 'index.html', govde: s.anasayfa, js: ['anasayfa.js'], veri: graf(klinik, { '@type': 'WebSite', url: `${site}/`, name: 'İzlek Akıllı Klinik', inLanguage: ['tr', 'en'] }),
    baslik: '[[İzlek Akıllı Klinik: çizgiyi izleyin, hekiminize varın||İzlek Smart Clinic: follow the line to your doctor]]',
    aciklama: '[[Şikâyetinizi yazın, uygun bölümü bulun, randevunuzu alın. İzlek sizi kapıdan muayene odasına tek bir çizgiyle götürür.||Describe your complaint, find the right department and book. İzlek takes you from the door to the exam room on a single line.]]' },
  { ad: 'kardiyoloji', dosya: 'kardiyoloji.html', govde: s.kardiyoloji, js: ['kardiyoloji.js'], veri: graf(kirintiVerisi('Kardiyoloji', 'kardiyoloji.html'), { '@type': 'FAQPage', mainEntity: s.sorular.map(([q, , a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }),
    baslik: '[[Kardiyoloji randevusu ve muayene aşamaları | İzlek||Cardiology visits and what to expect | İzlek]]',
    aciklama: '[[Ölçüm, EKG ve hekim görüşmesi tek katta, toplam 40 dakika. Uygun saatleri görün, kardiyoloji randevunuzu alın.||Measurements, ECG and the doctor on one floor in 40 minutes. See free times and book your cardiology visit.]]' },
  { ad: 'randevu', dosya: 'randevu.html', govde: s.randevu, js: ['form.js', 'randevu.js'], veri: graf(kirintiVerisi('Randevu al', 'randevu.html')),
    baslik: '[[Online randevu al | İzlek Akıllı Klinik||Book a visit online | İzlek Smart Clinic]]',
    aciklama: '[[Hekiminizi, gününüzü ve saatinizi seçin, giriş kodunuzu alın. 2 saat öncesine kadar ücretsiz iptal.||Choose your doctor, day and time and get your entry code. Free cancellation up to 2 hours before.]]' },
  { ad: 'iletisim', dosya: 'iletisim.html', govde: s.iletisim, js: ['form.js', 'iletisim.js'], veri: graf(kirintiVerisi('İletişim', 'iletisim.html'), { '@type': 'ContactPage', url: `${site}/iletisim.html`, about: { '@id': `${site}/#klinik` } }),
    baslik: '[[İletişim ve yol tarifi | İzlek Akıllı Klinik||Contact and directions | İzlek Smart Clinic]]',
    aciklama: '[[Randevu, tahlil sonucu ve yol tarifi soruları için İzlek’e yazın ya da 0212 555 01 00’ı arayın. Hafta içi 08.00-19.00.||Write to İzlek or call 0212 555 01 00 about bookings, results and directions. Weekdays 08:00-19:00.]]' },
  { ad: '404', dosya: '404.html', govde: s.bulunamadi, koksuz: true,
    baslik: '[[Sayfa bulunamadı | İzlek Akıllı Klinik||Page not found | İzlek Smart Clinic]]',
    aciklama: '[[Aradığınız sayfa bulunamadı. Ana sayfaya dönebilir ya da randevu alabilirsiniz.||We could not find that page. Go back to the home page or book a visit.]]' }
];
for (const x of SAYFALAR) {
  writeFileSync(new URL(x.dosya, kok), ikiDil(sayfa({ ...x, site }), x.dosya));
  console.log('yazildi', x.dosya);
}

const adresler = SAYFALAR.filter((x) => !x.koksuz).map((x) => `${site}/${x.dosya === 'index.html' ? '' : x.dosya}`);
writeFileSync(new URL('sitemap.xml', kok), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${adresler.map((a) => `  <url><loc>${a}</loc><lastmod>2026-12-29</lastmod></url>`).join('\n')}
</urlset>
`);
writeFileSync(new URL('robots.txt', kok), `User-agent: *\nAllow: /\n${site ? `\nSitemap: ${site}/sitemap.xml\n` : ''}`);
writeFileSync(new URL('llms.txt', kok), `# İzlek Akıllı Klinik

> Hastayı şikâyetinden muayene odasına kadar tek bir çizgiyle yönlendiren akıllı klinik sitesi. Türkçe ve İngilizce. Kurgusal bir öğrenci projesidir, gerçek bir sağlık kuruluşu değildir; saatler, hekimler ve tahlil değerleri örnektir.

## Sayfalar
- [Ana sayfa](${site}/): şikâyetten bölüm önerisi, kat planı, bölümler, hekimler, örnek tahlil sonucu
- [Kardiyoloji](${site}/kardiyoloji.html): ne zaman gelinir, 40 dakikalık muayenenin aşamaları, hazırlık, sık sorulanlar
- [Randevu al](${site}/randevu.html): hekim, gün ve saat seçimi
- [İletişim](${site}/iletisim.html): form, telefon, çalışma saatleri

## Temel bilgiler
- Bölümler: ${globalThis.IzlekVeri.BOLUMLER.map((b) => `${b.ad[0]} (${b.yer[0]})`).join('; ')}
- Çalışma saatleri: hafta içi 08.00-19.00
- İptal: randevudan 2 saat öncesine kadar ücretsiz
- Bölüm önerisi tanı değildir. Acil durumda 112 aranmalıdır.

## English
İzlek is a fictional smart clinic made as a student project. Every page has an English version: add ?lang=en to the address.
`);
console.log('yazildi sitemap.xml robots.txt llms.txt');
