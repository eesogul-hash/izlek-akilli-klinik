/* Izlek - sayfa icerikleri */
import { BOLUMLER, HEKIMLER, cift, ikon, buton, kirinti, plan, portre, hekimKarti, hekimSatiri, randevuLinki } from './bilesenler.mjs';
const selin = HEKIMLER[0];
const BUGUN = globalThis.IzlekVeri.BUGUN;

const adimlar = [
  ['[[Şikâyetinizi yazın||Describe your complaint]]', '[[Birkaç kelime yeter. Size uygun bölümü öneririz, son seçim sizindir.||A few words are enough. We suggest a department, you make the final choice.]]'],
  ['[[Saatinizi seçin||Pick your time]]', '[[Boş saatleri hekime göre görür, tek adımda randevunuzu alırsınız.||See free slots by doctor and book in a single step.]]'],
  ['[[Kapıda kodu okutun||Scan at the door]]', '[[Kayıt sırası yok. Telefonunuz odanıza giden yolu çizer.||No registration queue. Your phone draws the way to your room.]]'],
  ['[[Sonucu cebinizde görün||See results on your phone]]', '[[Tahliliniz çıkınca size haber verir, değerleri sade bir dille açıklarız.||We let you know when your test is ready and explain the values in plain words.]]']
];

const degerler = [
  { ad: '[[Hemoglobin||Haemoglobin]]', d: '[[13,8 g/dL||13.8 g/dL]]', aralik: '[[Beklenen aralık 12-16||Expected range 12-16]]', bas: 33.33, en: 33.33, isaret: 48.33, iyi: 1, acik: '[[Kanda oksijen taşıyan proteindir. Değeriniz beklenen aralığın ortasında.||The protein that carries oxygen in your blood. Your value sits in the middle of the expected range.]]' },
  { ad: '[[Açlık şekeri||Fasting glucose]]', d: '104 mg/dL', aralik: '[[Beklenen aralık 70-100||Expected range 70-100]]', bas: 20, en: 30, isaret: 54, iyi: 0, acik: '[[Beklenen aralığın biraz üzerinde. Tek ölçüm tanı koydurmaz, hekiminiz testi tekrarlamak isteyebilir.||Slightly above the expected range. A single reading is not a diagnosis, your doctor may want to repeat the test.]]' },
  { ad: '[[D vitamini||Vitamin D]]', d: '32 ng/mL', aralik: '[[Beklenen aralık 30-100||Expected range 30-100]]', bas: 25, en: 58.33, isaret: 26.67, iyi: 1, acik: '[[Beklenen aralığın alt sınırına yakın. Takviye kararını hekiminizle birlikte verin.||Close to the lower end of the expected range. Decide on supplements together with your doctor.]]' }
];

export const anasayfa = `    <section class="hero sis" aria-labelledby="hero-baslik">
      <div class="kap hero-ic">
        <div class="hero-metin">
          <h1 class="h1" id="hero-baslik">[[Çizgiyi izleyin, hekiminize varın.||Follow the line to your doctor.]]</h1>
          <p class="giris"><span>[[Randevudan muayene odasına kadar her adım tek bir çizgide.||From booking to the exam room, every step on a single line.]]</span> <span class="genis">[[Kapıda kodunuzu okutun, yolu telefonunuzdan izleyin.||Scan your code at the door and follow the way on your phone.]]</span></p>
          <form class="sikayet" id="sikayet" novalidate>
            <label class="etiket" for="sikayet-alani">[[Şikâyetiniz nedir?||What is your complaint?]]</label>
            <div class="sikayet-satir">
              <div class="ikonlu">${ikon('ara')}<input class="girdi" id="sikayet-alani" name="sikayet" type="text" autocomplete="off" maxlength="120" placeholder="[[Örneğin: çarpıntı||For example: palpitations]]" aria-describedby="sikayet-notu sikayet-sonuc"></div>
              ${buton('[[Bölüm öner||Suggest one]]', { tip: 'submit' })}
            </div>
            <p class="kucuk" id="sikayet-notu">[[Bu öneri tanı değildir. Acil durumda 112’yi arayın.||This is not a diagnosis. In an emergency call 112.]]</p>
            <div class="sikayet-sonuc" id="sikayet-sonuc" aria-live="polite"></div>
          </form>
        </div>
        <div class="hero-plan">
          <div class="sekmeler" role="tablist" aria-label="[[Ziyaret türü||Type of visit]]">
            <button class="sekme" type="button" role="tab" id="sekme-kard" aria-controls="plan-alani" aria-selected="true" data-hedef="kard">[[İlk muayene||First visit]]</button>
            <button class="sekme" type="button" role="tab" id="sekme-lab" aria-controls="plan-alani" aria-selected="false" tabindex="-1" data-hedef="lab">[[Tahlil||Blood test]]</button>
            <button class="sekme" type="button" role="tab" id="sekme-gor" aria-controls="plan-alani" aria-selected="false" tabindex="-1" data-hedef="gor">[[Görüntüleme||Imaging]]</button>
          </div>
          <div id="plan-alani" role="tabpanel" aria-labelledby="sekme-kard">
            ${plan('kard', '[[Kat planı: çizgi giriş kapısından seçilen odaya gider||Floor plan: the line runs from the entrance to the selected room]]', { id: 'hero-plani' })}
            <div class="rota-bilgisi">
              <dl>
                <div><dt>[[Varış||Destination]]</dt><dd><span id="rota-varis">[[Kardiyoloji||Cardiology]]</span><span class="oda-kisa">, <span id="rota-oda">[[Oda 4||Room 4]]</span></span></dd></div>
                <div><dt>[[Yer||Location]]</dt><dd id="rota-yer">[[Zemin kat, Oda 4||Ground floor, Room 4]]</dd></div>
                <div><dt>[[Bekleme||Waiting]]</dt><dd id="rota-bekleme">[[6 dakika||6 minutes]]</dd></div>
              </dl>
              ${buton('[[Randevu al||Book a visit]]', { href: randevuLinki(selin, BUGUN, '14.20'), tur: 'btn-ters btn-kucuk dar', ek: 'id="rota-randevu"' })}
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="kap bolumler" id="bolumler" aria-labelledby="bolumler-baslik">
      <div class="pano">
        <div class="pano-ust"><h2 class="h2" id="bolumler-baslik">[[Hangi bölüme geldiniz?||Which department are you visiting?]]</h2><p>[[Saatler bugün, 13.40 itibarıyla||Times for today, as of 13:40]]</p></div>
        <ul>
          ${BOLUMLER.map((b) => `<li><a href="${b.adres || `randevu.html?bolum=${b.id}`}"><span class="renk" style="--r:var(--bk-${b.id})"></span><span class="pano-ad"><b class="h3">${cift(b.ad)}</b><span>${cift(b.yer)}</span></span><span class="pano-saat"><span class="kucuk">[[En yakın||Next slot]]</span><b class="h3">${b.saat ? `[[${b.saat}||${b.saat.replace('.', ':')}]]` : '[[Sıra yok||No queue]]'}</b></span></a></li>`).join('\n          ')}
        </ul>
      </div>
    </section>

    <section class="nasil" aria-labelledby="nasil-baslik">
      <div class="kap"><h2 class="h2" id="nasil-baslik">[[Ziyaretiniz nasıl ilerler?||How your visit works]]</h2></div>
      <div class="serit" data-gorununce>
        <ol class="kap">
          ${adimlar.map(([b, m], i) => `<li><span class="durak" aria-hidden="true">${i + 1}</span><div><h3 class="h3">${b}</h3><p class="metin">${m}</p></div></li>`).join('\n          ')}
        </ol>
      </div>
    </section>

    <section class="kap hekimler" id="hekimler" aria-labelledby="hekimler-baslik">
      <div class="baslik-satiri"><h2 class="h2" id="hekimler-baslik">[[Bugün çalışan hekimler||Doctors on duty today]]</h2>${buton('[[Tüm hekimler||All doctors]]', { tur: 'btn-ikincil btn-kucuk', ek: 'id="tum-hekimler" aria-expanded="false" aria-controls="hekim-listesi"' })}</div>
      <ul class="hekim-listesi" id="hekim-listesi">
          ${HEKIMLER.map((h, i) => hekimKarti(h, i > 3)).join('\n          ')}
      </ul>
    </section>

    <section class="sonuclar sis" id="sonuclar" aria-labelledby="sonuclar-baslik">
      <div class="kap sonuclar-ic">
        <div class="sonuc-metin">
          <h2 class="h2" id="sonuclar-baslik">[[Tahlil sonucunuzu anlayarak okuyun||Read your test results and understand them]]</h2>
          <p class="giris">[[Her değerin yanında beklenen aralığı ve ne anlama geldiğini görürsünüz. Yorumu her zaman hekiminiz yapar.||Next to each value you see the expected range and what it means. Your doctor always gives the interpretation.]]</p>
          ${buton('[[Sonuçlarıma bak||Explain my results]]', { tur: 'btn-ikincil', ek: 'id="sonuc-ac" aria-expanded="false" aria-controls="sonuc-paneli"' })}
        </div>
        <article class="sonuc-paneli" id="sonuc-paneli">
          <div class="baslik-satiri"><h3 class="h3">[[Kan tahlili||Blood test]]</h3><p class="kucuk">[[Örnek sonuç, 28 Aralık 2026||Sample result, 28 December 2026]]</p></div>
          ${degerler.map((x) => `<div class="deger">
            <div class="deger-ust"><b class="kalin">${x.ad}</b><b class="kalin">${x.d}</b></div>
            <div class="olcek" aria-hidden="true"><i style="left:${x.bas}%;width:${x.en}%"></i><u class="${x.iyi ? '' : 'yuksek'}" style="left:${x.isaret}%"></u></div>
            <div class="deger-alt kucuk"><span>${x.aralik}</span><b>${x.iyi ? '[[Aralıkta||In range]]' : '[[Biraz yüksek||Slightly high]]'}</b></div>
            <p class="aciklama" hidden>${x.acik}</p>
          </div>`).join('\n          ')}
          <p class="kucuk sonuc-notu">[[Dr. Mert Yalın sonucu kontrolde sizinle değerlendirecek.||Dr. Mert Yalın will go over the result with you at your check-up.]]</p>
        </article>
      </div>
    </section>

    <section class="cagri" aria-labelledby="cagri-baslik">
      <div class="kap">
        <div><h2 class="h1-ic" id="cagri-baslik">[[Bugün 14.20’de yer var.||There is a slot today at 14:20.]]</h2><p>[[Kardiyoloji, Dr. Selin Aksoy, Zemin kat Oda 4||Cardiology, Dr. Selin Aksoy, Ground floor Room 4]]</p></div>
        ${buton('[[Bu saati al||Take this slot]]', { href: randevuLinki(selin, BUGUN, '14.20') })}
      </div>
    </section>`;

const maddeler = ['[[Çarpıntı ya da düzensiz atım||Palpitations or an irregular beat]]', '[[Eforla gelen nefes darlığı||Breathlessness on exertion]]', '[[Merdivende göğüste baskı||Chest pressure on the stairs]]', '[[Yüksek ya da değişken tansiyon||High or fluctuating blood pressure]]', '[[Bacaklarda yeni başlayan şişlik||New swelling in the legs]]', '[[Ailede erken kalp hastalığı||Early heart disease in the family]]'];
const asamalar = [
  ['[[Karşılama ve ölçüm||Reception and measurements]]', 5, '[[Boy, kilo, tansiyon ve nabzınız ölçülür. Değerler hekiminizin ekranına düşer.||We measure your height, weight, blood pressure and pulse. The values go straight to your doctor.]]'],
  ['[[EKG||ECG]]', 10, '[[Göğsünüze yapıştırılan elektrotlarla kalp ritminiz kaydedilir. Ağrı vermez.||Electrodes on your chest record your heart rhythm. It does not hurt.]]'],
  ['[[Hekim görüşmesi||Seeing the doctor]]', 20, '[[Şikâyetinizi, geçmişinizi ve ölçümleri birlikte konuşursunuz.||You talk through your complaint, history and measurements together.]]'],
  ['[[Plan||Plan]]', 5, '[[Gerekirse ek tetkik istenir. Sonraki durağınız telefonunuzdaki çizgide görünür.||Further tests are requested if needed. Your next stop appears on the line on your phone.]]']
];
export const sorular = [
  ['Sevk almam gerekiyor mu?', 'Do I need a referral?', 'Hayır. Doğrudan randevu alabilirsiniz. Başka bir hekimin yönlendirmesi varsa raporunu yanınızda getirin.', 'No. You can book directly. If another doctor referred you, bring their report with you.'],
  ['Muayene ne kadar sürer?', 'How long does the visit take?', 'Karşılamadan plana kadar yaklaşık 40 dakika sürer. Bunun 20 dakikası hekim görüşmesidir.', 'About 40 minutes from reception to plan. The doctor sees you for 20 of those minutes.'],
  ['Yanımda biri gelebilir mi?', 'Can someone come with me?', 'Evet. Bir yakınınız görüşmeye katılabilir. EKG sırasında bekleme alanında oturması istenebilir.', 'Yes. One companion can join the consultation. They may be asked to wait outside during the ECG.'],
  ['Randevumu nasıl değiştiririm?', 'How do I change my appointment?', 'Randevudan 2 saat öncesine kadar ücretsiz değiştirebilirsiniz. 0212 555 01 00’ı arayın ya da iletişim formunu kullanın.', 'You can change it free of charge up to 2 hours before. Call 0212 555 01 00 or use the contact form.']
];
const bilgi = (i, ad, deger, sinif = '') => `<div class="${sinif}"><dt>${Array.isArray(i) ? ikon(i[0], 'genis') + ikon(i[1], 'dar') : ikon(i)}<span>${ad}</span></dt><dd>${deger}</dd></div>`;

export const kardiyoloji = `    <section class="bolum-hero sis" style="--rota:var(--b-kardiyoloji)" aria-labelledby="bolum-baslik">
      <div class="kap bolum-hero-ic">
        <div>
          <a class="geri dar" href="index.html#bolumler">${ikon('sol')}<span>[[Bölümler||Departments]]</span></a>
          <div class="genis">${kirinti([['[[Ana sayfa||Home]]', 'index.html'], ['[[Bölümler||Departments]]', 'index.html#bolumler'], ['[[Kardiyoloji||Cardiology]]']])}</div>
          <h1 class="h1 cizgili" id="bolum-baslik">[[Kardiyoloji||Cardiology]]</h1>
          <p class="giris dar">[[Ölçüm, EKG ve hekim görüşmesi tek katta, birbirine komşu odalarda. Toplam 40 dakika ayırın.||Measurements, ECG and the doctor on one floor, in neighbouring rooms. Allow 40 minutes in total.]]</p>
          <p class="giris genis">[[Kalp ve damar şikâyetlerinizi aynı gün içinde değerlendiririz. Ölçüm, EKG ve hekim görüşmesi tek katta, birbirine komşu odalarda.||We assess heart and vascular complaints within the same day. Measurements, ECG and the doctor are on one floor, in neighbouring rooms.]]</p>
          <div class="eylemler genis-esnek">${buton('[[Kardiyolojiden randevu al||Book a cardiology visit]]', { href: 'randevu.html?bolum=kardiyoloji' })}${buton('[[Hekimleri gör||See the doctors]]', { href: '#bolum-hekimleri', tur: 'btn-ikincil' })}</div>
        </div>
        <div class="bolum-plan">${plan('kard', '[[Kat planı: kırmızı çizgi giriş kapısından Kardiyoloji odasına gider||Floor plan: the red line runs from the entrance to Cardiology]]', { renk: 'var(--b-kardiyoloji)' })}</div>
      </div>
    </section>

    <section class="bilgi-seridi" aria-label="[[Bölüm bilgileri||Department facts]]">
      <dl class="kap">
        ${bilgi('konum', '[[Yer||Location]]', '<span class="genis">[[Zemin kat, Oda 4-7||Ground floor, Rooms 4-7]]</span><span class="dar">[[Oda 4-7||Rooms 4-7]]</span>')}
        ${bilgi('saat', '[[Açık olduğu saatler||Opening hours]]', '[[Hafta içi 08.00-19.00||Weekdays 08:00-19:00]]', 'genis-esnek')}
        ${bilgi(['takvim', 'saat'], '<span class="genis">[[Bugünkü bekleme||Waiting today]]</span><span class="dar">[[Bekleme||Waiting]]</span>', '<span class="genis">[[Ortalama 6 dakika||6 minutes on average]]</span><span class="dar">[[6 dakika||6 minutes]]</span>')}
        ${bilgi('kisi', '[[Hekim||Doctors]]', '[[3 hekim||3 doctors]]', 'genis-esnek')}
      </dl>
    </section>

    <div class="kap bolum-govde">
      <aside class="randevu-karti" id="randevu-karti" aria-labelledby="kart-baslik" data-hekim="selin-aksoy">
        <div class="kart-hekim">
          <span class="dar">${portre(selin, true)}</span>
          <div><h2 class="h3" id="kart-baslik"><span class="genis">[[Uygun saatler||Available times]]</span><span class="dar">${selin.ad}</span></h2><p class="metin"><span class="genis">[[Dr. Selin Aksoy, Oda 4||Dr. Selin Aksoy, Room 4]]</span><span class="dar kucuk">[[Kardiyoloji, Oda 4||Cardiology, Room 4]]</span></p></div>
        </div>
        <div class="gunler" role="group" aria-label="[[Gün seçin||Pick a day]]"></div>
        <div class="saatler" role="group" aria-label="[[Saat seçin||Pick a time]]"></div>
        <div class="kart-eylem">${buton('[[29 Aralık 14.20’yi al||Book 29 December, 14:20]]', { href: randevuLinki(selin, BUGUN, '14.20'), tur: 'btn-tam', ek: 'id="kart-al"' })}</div>
        <p class="kucuk">[[Randevudan 2 saat öncesine kadar ücretsiz iptal||Free cancellation up to 2 hours before]]</p>
      </aside>

      <div class="bolum-icerik">
        <section aria-labelledby="ne-zaman">
          <h2 class="h2" id="ne-zaman">[[Ne zaman gelmelisiniz?||When should you come?]]</h2>
          <ul class="maddeler">${maddeler.map((m) => `<li>${ikon('onay')}<span>${m}</span></li>`).join('')}</ul>
          <div class="uyari" role="note">${ikon('uyari')}<p>[[Aniden başlayan şiddetli göğüs ağrısı, bayılma ya da konuşma bozukluğunda randevu beklemeyin, 112’yi arayın.||For sudden severe chest pain, fainting or trouble speaking, do not wait for an appointment, call 112.]]</p></div>
        </section>
        <section class="asamalar" aria-labelledby="asamalar-baslik">
          <h2 class="h2" id="asamalar-baslik">[[Muayenede neler yapılır?||What happens at the visit?]]</h2>
          <p class="metin">[[Toplam 40 dakika ayırın.||Allow 40 minutes in total.]]</p>
          <ol data-gorununce>${asamalar.map(([b, dk, m]) => `
            <li><div><h3 class="h3">${b}</h3><b class="kalin">[[${dk} dk||${dk} min]]</b></div><p class="metin">${m}</p></li>`).join('')}
          </ol>
        </section>
        <section class="hazirlik" aria-labelledby="hazirlik-baslik">
          <h2 class="h3" id="hazirlik-baslik">[[Gelmeden önce||Before you come]]</h2>
          <p class="metin">[[Düzenli kullandığınız ilaçların listesini ve varsa eski EKG’lerinizi getirin. Önü açılabilen bir üst giyin. İlaçlarınızı hekiminize sormadan bırakmayın.||Bring a list of your regular medicines and any previous ECGs. Wear a top that opens at the front. Do not stop your medicines without asking your doctor.]]</p>
        </section>
      </div>
    </div>

    <section class="kap bolum-hekimleri" id="bolum-hekimleri" aria-labelledby="bh-baslik">
      <h2 class="h2" id="bh-baslik">[[Kardiyoloji hekimleri||Cardiology doctors]]</h2>
      <ul>
          ${HEKIMLER.filter((h) => h.bolum === 'kardiyoloji').map(hekimSatiri).join('\n          ')}
      </ul>
    </section>

    <section class="kap sorular" id="sorular" aria-labelledby="sorular-baslik">
      <h2 class="h2" id="sorular-baslik">[[Sık sorulanlar||Common questions]]</h2>
      <div>
        ${sorular.map(([q, qe, a, ae], i) => `<details ${i ? '' : 'open'}><summary><h3 class="h3">[[${q}||${qe}]]</h3>${ikon('asagi')}</summary><p class="metin">[[${a}||${ae}]]</p></details>`).join('\n        ')}
      </div>
    </section>
    <div class="alt-eylem dar">${buton('[[29 Aralık 14.20’yi al||Book 29 December, 14:20]]', { href: randevuLinki(selin, BUGUN, '14.20'), tur: 'btn-tam', ek: 'id="alt-al"' })}</div>`;

export const randevu = `    <div class="kap randevu-baslik">
      ${kirinti([['[[Ana sayfa||Home]]', 'index.html'], ['[[Randevu al||Book a visit]]']])}
      <h1 class="h1-ic" id="randevu-h1">[[Randevunuzu tamamlayın||Complete your booking]]</h1>
      <ol class="adim-cubugu" aria-label="[[Randevu adımları||Booking steps]]">
        <li class="tamam"><span class="durak">${ikon('onay')}</span><a href="index.html#bolumler">[[Bölüm||Department]]</a></li>
        <li class="tamam"><span class="durak">${ikon('onay')}</span><a href="#hekim-secimi">[[Hekim ve saat||Doctor and time]]</a></li>
        <li aria-current="step"><span class="durak">3</span><b>[[Bilgileriniz ve onay||Your details]]</b></li>
      </ol>
    </div>
    <div class="sis randevu-zemin">
      <div class="kap randevu-ic">
        <form class="randevu-formu" id="randevu-formu" novalidate>
          <fieldset id="hekim-secimi"><legend class="h3">[[Hekim||Doctor]]</legend><div class="hekim-secenekleri"></div></fieldset>
          <div class="takvim-saat">
            <section class="takvim" aria-labelledby="ay-adi">
              <div class="takvim-ust"><h2 class="h3" id="ay-adi" aria-live="polite"></h2><div><button type="button" id="ay-geri" aria-label="[[Önceki ay||Previous month]]">${ikon('sol')}</button><button type="button" id="ay-ileri" aria-label="[[Sonraki ay||Next month]]">${ikon('sag')}</button></div></div>
              <div class="gun-adlari" aria-hidden="true"></div>
              <div class="gun-izgarasi" role="group" aria-labelledby="ay-adi"></div>
            </section>
            <section class="gun-saatleri" aria-labelledby="gun-adi"><h2 class="h3" id="gun-adi" aria-live="polite"></h2><div id="saat-alani"></div></section>
          </div>
          <section class="bilgiler" aria-labelledby="bilgi-baslik">
            <h2 class="h3" id="bilgi-baslik">[[Bilgileriniz||Your details]]</h2>
            <div class="iki-alan">
              <div class="alan"><label for="ad">[[Ad soyad||Full name]]</label><input class="girdi" id="ad" name="ad" type="text" autocomplete="name" required placeholder="Deniz Kaya" aria-describedby="ad-hata"><p class="hata-metni" id="ad-hata"></p></div>
              <div class="alan"><label for="tel">[[Cep telefonu||Mobile phone]]</label><input class="girdi" id="tel" name="tel" type="tel" inputmode="numeric" autocomplete="tel-national" required placeholder="05XX XXX XX XX" aria-describedby="tel-hata tel-ipucu"><p class="hata-metni" id="tel-hata"></p><p class="ipucu" id="tel-ipucu">[[Giriş kodunuzu bu numaraya göndeririz.||We send your entry code to this number.]]</p></div>
            </div>
            <div class="onay-satiri"><label class="secenek"><input type="checkbox" id="kvkk" name="kvkk" required aria-describedby="kvkk-hata"><span>[[Aydınlatma metnini okudum.||I have read the privacy notice.]]</span></label><button class="metin-btn" type="button" data-diyalog="aydinlatma">[[Metni oku||Read it]]</button></div>
            <p class="hata-metni" id="kvkk-hata"></p>
            <label class="secenek"><input type="checkbox" role="switch" name="sms" checked><span>[[Randevudan bir gün önce SMS ile hatırlat||Remind me by SMS one day before]]</span></label>
          </section>
          <p class="mesaj mesaj-hata" id="form-hata" role="alert" hidden></p>
          <div class="form-eylem">${buton('[[Geri dön||Go back]]', { href: 'kardiyoloji.html', tur: 'btn-ikincil', ek: 'id="geri-don"' })}${buton('[[Randevuyu onayla||Confirm booking]]', { tip: 'submit', ek: 'id="onayla"' })}</div>
        </form>
        <section class="randevu-formu basari" id="basari" tabindex="-1" aria-labelledby="basari-baslik" hidden>
          <span class="basari-ikon">${ikon('onay')}</span>
          <h2 class="h2" id="basari-baslik">[[Randevunuz alındı||Your visit is booked]]</h2>
          <p class="giris" id="basari-ozet"></p>
          <p class="kod"><span>[[Giriş kodunuz||Your entry code]]</span><b id="basari-kod"></b></p>
          <p class="metin">[[Kapıda bu kodu okutun, çizgiyi izleyin. Bu bir öğrenci projesidir, gerçek randevu ya da SMS oluşmaz.||Scan this code at the door and follow the line. This is a student project, no real booking or SMS is created.]]</p>
          <div class="eylemler">${buton('[[Ana sayfaya dön||Back to home]]', { href: 'index.html' })}${buton('[[Yeni randevu al||Book another visit]]', { href: 'randevu.html', tur: 'btn-ikincil' })}</div>
        </section>
        <aside class="bilet-alani" aria-labelledby="bilet-baslik">
          <div class="bilet">
            <div class="bilet-ust"><h2 class="h3" id="bilet-baslik">[[Randevunuz||Your visit]]</h2>
              <dl>${[['bolum', '[[Bölüm||Department]]'], ['hekim', '[[Hekim||Doctor]]'], ['gun', '[[Gün||Day]]'], ['saat', '[[Saat||Time]]'], ['yer', '[[Yer||Location]]']].map(([k, a]) => `<div><dt>${a}</dt><dd id="b-${k}"></dd></div>`).join('')}</dl>
            </div>
            <div class="bilet-alt"><h3 class="kalin" id="bilet-yol">[[Kapıdan odanıza||From the door to your room]]</h3>${plan('kard', '[[Kat planı: kapıdan randevu odanıza giden yol||Floor plan: the way from the door to your room]]', { sinif: 'mini', id: 'bilet-plani' })}<p class="kucuk" id="kat-notu" hidden>[[Oda 1. katta. Karşılamanın yanındaki asansörü kullanın.||The room is on the first floor. Take the lift next to reception.]]</p></div>
          </div>
          <p class="kucuk">[[Randevunuzu 2 saat öncesine kadar ücretsiz iptal edebilir ya da değiştirebilirsiniz.||You can cancel or change your visit free of charge up to 2 hours before.]]</p>
        </aside>
      </div>
    </div>
    ${aydinlatma()}`;

function aydinlatma() {
  return `<dialog class="diyalog" id="aydinlatma" aria-labelledby="aydinlatma-baslik">
      <h2 class="h3" id="aydinlatma-baslik">[[Aydınlatma metni||Privacy notice]]</h2>
      <p>[[Bu site bir öğrenci projesidir. Forma yazdıklarınız hiçbir sunucuya gönderilmez ve kaydedilmez, sayfayı kapattığınızda silinir.||This site is a student project. What you type is not sent to or stored on any server, and it is gone when you close the page.]]</p>
      <p>[[Tarayıcınızda yalnızca dil seçiminiz saklanır.||Only your language choice is stored in your browser.]]</p>
      ${buton('[[Kapat||Close]]', { ek: 'data-kapat' })}
    </dialog>`;
}

export const iletisim = `    <section class="iletisim-hero sis" aria-labelledby="iletisim-baslik">
      <div class="kap">
        ${kirinti([['[[Ana sayfa||Home]]', 'index.html'], ['[[İletişim||Contact]]']])}
        <h1 class="h1-ic" id="iletisim-baslik">[[Bize yazın ya da arayın||Write to us or call]]</h1>
        <p class="giris">[[Randevu, sonuç ve yol tarifi soruları için buradayız. Formu yazarsanız bir iş günü içinde yanıtlarız.||We are here for questions about bookings, results and directions. We answer messages within one working day.]]</p>
      </div>
    </section>
    <div class="kap iletisim-ic">
      <div>
        <form class="iletisim-formu" id="iletisim-formu" novalidate>
          <h2 class="h2">[[Mesaj gönderin||Send a message]]</h2>
          <p class="mesaj mesaj-hata" id="form-hata" role="alert" hidden></p>
          <div class="iki-alan">
            <div class="alan"><label for="ad">[[Ad soyad||Full name]]</label><input class="girdi" id="ad" name="ad" type="text" autocomplete="name" required aria-describedby="ad-hata"><p class="hata-metni" id="ad-hata"></p></div>
            <div class="alan"><label for="eposta">[[E-posta||Email]]</label><input class="girdi" id="eposta" name="eposta" type="email" autocomplete="email" required aria-describedby="eposta-hata"><p class="hata-metni" id="eposta-hata"></p></div>
            <div class="alan"><label for="tel">[[Cep telefonu (isteğe bağlı)||Mobile phone (optional)]]</label><input class="girdi" id="tel" name="tel" type="tel" inputmode="numeric" autocomplete="tel-national" placeholder="05XX XXX XX XX" aria-describedby="tel-hata"><p class="hata-metni" id="tel-hata"></p></div>
            <div class="alan"><label for="konu">[[Konu||Subject]]</label><select class="girdi" id="konu" name="konu" required aria-describedby="konu-hata"><option value="">[[Seçin||Choose one]]</option><option value="randevu">[[Randevu||Booking]]</option><option value="sonuc">[[Tahlil sonucu||Test result]]</option><option value="yol">[[Yol tarifi||Directions]]</option><option value="diger">[[Diğer||Something else]]</option></select><p class="hata-metni" id="konu-hata"></p></div>
          </div>
          <div class="alan"><label for="mesaj">[[Mesajınız||Your message]]</label><textarea class="girdi" id="mesaj" name="mesaj" rows="5" maxlength="600" required aria-describedby="mesaj-hata mesaj-ipucu"></textarea><p class="hata-metni" id="mesaj-hata"></p><p class="ipucu" id="mesaj-ipucu"><span>[[Sağlık bilgilerinizi buraya yazmayın.||Please do not include health details here.]]</span> <span id="sayac">0 / 600</span></p></div>
          <div class="onay-satiri"><label class="secenek"><input type="checkbox" id="kvkk" name="kvkk" required aria-describedby="kvkk-hata"><span>[[Aydınlatma metnini okudum.||I have read the privacy notice.]]</span></label><button class="metin-btn" type="button" data-diyalog="aydinlatma">[[Metni oku||Read it]]</button></div>
          <p class="hata-metni" id="kvkk-hata"></p>
          ${buton('[[Mesajı gönder||Send message]]', { tip: 'submit', ek: 'id="gonder"' })}
        </form>
        <section class="iletisim-formu basari" id="basari" tabindex="-1" aria-labelledby="basari-baslik" hidden>
          <span class="basari-ikon">${ikon('onay')}</span>
          <h2 class="h2" id="basari-baslik">[[Mesajınız gönderildi||Your message was sent]]</h2>
          <p class="giris" id="basari-ozet"></p>
          <p class="metin">[[Bu bir öğrenci projesidir, mesajınız gerçekte bir sunucuya iletilmez.||This is a student project, your message is not actually sent to a server.]]</p>
          ${buton('[[Yeni mesaj yaz||Write another message]]', { tur: 'btn-ikincil', ek: 'id="yeni-mesaj"' })}
        </section>
      </div>
      <aside class="iletisim-yan" aria-labelledby="ulas-baslik">
        <div class="bilet">
          <div class="bilet-ust"><h2 class="h3" id="ulas-baslik">[[Doğrudan ulaşın||Reach us directly]]</h2>
            <ul>
              <li><a href="tel:+902125550100">${ikon('telefon')}<span>0212 555 01 00</span></a></li>
              <li><a href="mailto:iletisim@izlekklinik.com">${ikon('posta')}<span>iletisim@izlekklinik.com</span></a></li>
              <li><span>${ikon('saat')}<span>[[Hafta içi 08.00-19.00||Weekdays 08:00-19:00]]</span></span></li>
              <li><span>${ikon('konum')}<span>[[Karşılama, girişte sağda||Reception, on the right as you enter]]</span></span></li>
            </ul>
          </div>
          <div class="bilet-alt"><h3 class="kalin">[[Kapıdan karşılamaya||From the door to reception]]</h3>${plan('kars', '[[Kat planı: çizgi giriş kapısından karşılamaya gider||Floor plan: the line runs from the entrance to reception]]', { sinif: 'mini' })}</div>
        </div>
        <div class="uyari" role="note">${ikon('uyari')}<p>[[Acil durumda form doldurmayın, 112’yi arayın.||In an emergency do not use this form, call 112.]]</p></div>
      </aside>
    </div>
    ${aydinlatma()}`;

export const bulunamadi = `    <section class="yok sis" aria-labelledby="yok-baslik">
      <div class="kap yok-ic">
        <div>
          <p class="kapi" aria-hidden="true">404</p>
          <h1 class="h1" id="yok-baslik">[[Bu koridor bir yere çıkmıyor.||This corridor leads nowhere.]]</h1>
          <p class="giris">[[Aradığınız sayfa taşınmış ya da hiç açılmamış olabilir. Sizi kapıya geri götürelim.||The page may have moved or never existed. Let us take you back to the entrance.]]</p>
          <div class="eylemler">${buton('[[Ana sayfaya dön||Back to home]]', { href: 'index.html' })}${buton('[[Randevu al||Book a visit]]', { href: 'randevu.html', tur: 'btn-ikincil' })}</div>
        </div>
        <svg class="yok-cizim" viewBox="0 0 588 443" width="588" height="443" role="img" aria-label="[[Duvarda biten mandalina rengi çizgi||An orange line that stops at a wall]]">
          <rect x="3" y="3" width="582" height="437" rx="12" fill="#fff" stroke="#2A1431" stroke-width="5"/>
          <path d="M3 150H330M3 300H210M330 3V150M210 300V440" fill="none" stroke="#2A1431" stroke-width="5" stroke-linecap="round"/>
          <path d="M470 440V251a26 26 0 0 0-26-26H292" pathLength="1000" class="yol" fill="none" stroke="#FF7A2F" stroke-width="16" stroke-linecap="round"/>
          <path d="M262 168V282" stroke="#2A1431" stroke-width="12" stroke-linecap="round"/>
          <g class="varis"><circle cx="292" cy="225" r="24" fill="#2A1431"/><path d="M283 216l18 18M301 216l-18 18" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g>
          <g fill="#E9E1ED"><rect x="30" y="34" width="110" height="24" rx="4"/><rect x="30" y="340" width="60" height="70" rx="8"/><rect x="400" y="40" width="140" height="26" rx="4"/><circle cx="110" cy="225" r="26"/></g>
        </svg>
      </div>
    </section>`;
