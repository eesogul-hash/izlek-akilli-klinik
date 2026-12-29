# İzlek Akıllı Klinik

Hastayı şikâyetinden muayene odasına kadar tek bir çizgiyle yönlendiren akıllı klinik web sitesi. Türkçe ve İngilizce, mobile first, bağımlılıksız.

Grafik Animasyon dersi final projesidir. Klinik, hekimler, saatler ve tahlil değerleri kurgusaldır.

**Canlı site:** adres, yayından sonra bu satıra ve deponun *About* bölümüne eklenir.

## Sayfalar

| Sayfa | Dosya | İçerik |
|---|---|---|
| Ana sayfa | `index.html` | Bölüm önerisi, kat planı, bölümler, hekimler, örnek tahlil |
| Kardiyoloji | `kardiyoloji.html` | Muayene aşamaları, gün ve saat seçimi, sık sorulanlar |
| Randevu | `randevu.html` | Hekim, takvim, saat, bilgi formu, giriş kodu |
| İletişim | `iletisim.html` | Doğrulamalı form, telefon, plan |
| Bulunamadı | `404.html` | Marka stilinde 404 |

## Teknolojiler

- HTML5, CSS (değişkenler, Grid, Flexbox), Vanilla JavaScript
- Çalışma zamanında hiçbir kütüphane yok
- Node.js yalnızca sayfaları üretmek için (`tools/build.mjs`), paket kurulumu gerekmez
- Fira Sans, sitenin içinden WOFF2 olarak sunulur (SIL Open Font License)

## Çalıştırma

Hazır HTML dosyaları depodadır, siteyi görmek için derleme gerekmez.

```bash
# depoyu indirip klasöre girin, sonra:
npx serve .        # ya da VS Code Live Server
```

İçerik değiştirmek için `src/` klasörünü düzenleyin, sonra:

```bash
node tools/build.mjs
```

Canonical, Open Graph, sitemap ve llms.txt adresleri derleme sırasında yayın yerinden alınır. Kendi alan adınız varsa `site.config.json` içindeki `site` alanına yazın.

## Yayına alma

- **GitHub Pages:** Settings > Pages > Source: *GitHub Actions*. `.github/workflows/yayin.yml` her gönderimde siteyi derleyip yayınlar.
- **Netlify ya da Vercel:** Depoyu içe aktarın. Ayarlar `netlify.toml` ve `vercel.json` içindedir.

## Klasör yapısı

```
izlek-akilli-klinik/
├── index.html  kardiyoloji.html  randevu.html  iletisim.html  404.html
├── sitemap.xml  robots.txt  llms.txt  .nojekyll
├── site.config.json  netlify.toml  vercel.json
├── .github/workflows/yayin.yml
├── assets/
│   ├── css/
│   │   ├── tokens.css        renk, yazı, boşluk, köşe (tek kaynak)
│   │   ├── temel.css         font, sıfırlama, temel metin
│   │   ├── bilesenler.css    buton, form, header, footer, kat planı
│   │   └── sayfalar.css      sayfa yerleşimleri
│   ├── js/
│   │   ├── veri.js           bölümler, hekimler, saatler
│   │   ├── app.js            dil, menü, diyalog
│   │   ├── form.js           ortak form doğrulama
│   │   └── anasayfa.js  kardiyoloji.js  randevu.js  iletisim.js
│   ├── fonts/
│   └── img/
├── src/
│   ├── bilesenler.mjs        header, footer, buton, ikon, kart, kat planı
│   └── sayfalar.mjs          sayfa içerikleri, iki dilde
└── tools/build.mjs
```

## Nasıl çalışır?

- **Stil rehberi:** Bütün değerler `assets/css/tokens.css` içindedir. 1440 px'te 1200 px içerik, 12 kolon, 24 px aralık.
- **Bileşenler:** Header, footer, kart, buton ve kat planı `src/bilesenler.mjs` içinde bir kez yazılır.
- **İki dil:** Kaynakta `[[Türkçe||English]]` yazılır. Derleyici İngilizceyi `data-en` niteliğine koyar, `app.js` sayfadan ayrılmadan değiştirir. Seçim `localStorage`'da saklanır, `?lang=en` ile doğrudan İngilizce açılır.
- **Senaryo günü:** Randevu verisi 29 Aralık 2026'ya göredir (`assets/js/veri.js` içinde `BUGUN`).
- **Formlar:** Sunucu yoktur. Doğrulama gerçektir, gönderim taklit edilir, veri saklanmaz.

## Erişilebilirlik ve performans

- Klavyeyle tam gezinme, `Esc` ile kapanan menü ve diyalog, görünür odak halkası
- En az 44 px dokunma alanı, metinlerde en az 4,5:1 kontrast
- `prefers-reduced-motion` açıkken animasyonlar kapanır
- İlk yüklemede yaklaşık 220 KB; portreler WebP ve ekrana yaklaşınca yüklenir

## Kaynaklar

- Yazı tipi: [Fira Sans](https://fonts.google.com/specimen/Fira+Sans)
- Kat planı, portreler, ikonlar ve logo: yapay zekâ (Claude) ile vektör olarak üretildi
- Kod: yapay zekâ (Claude) desteğiyle yazıldı
