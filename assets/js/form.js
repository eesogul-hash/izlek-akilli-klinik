/* Izlek - form dogrulama yardimcilari (randevu ve iletisim ortak kullanir) */
(function () {
  'use strict';
  var I = window.Izlek;

  function telTemiz(v) { return v.replace(/\D/g, '').replace(/^90(?=5)/, '').replace(/^(?=5)/, '0'); }
  var KURALLAR = {
    ad: function (v) {
      if (!v.trim()) return ['Adınızı ve soyadınızı yazın.', 'Enter your full name.'];
      if (v.trim().split(/\s+/).length < 2 || v.trim().length < 5) return ['Ad ve soyadı birlikte yazın.', 'Enter both first and last name.'];
    },
    tel: function (v, el) {
      if (!v.trim()) return el.required ? ['Cep telefonu numaranızı yazın.', 'Enter your mobile number.'] : undefined;
      if (!/^05\d{9}$/.test(telTemiz(v))) return ['Numara 05 ile başlamalı ve 11 haneli olmalı.', 'The number must start with 05 and have 11 digits.'];
    },
    eposta: function (v) {
      if (!v.trim()) return ['E-posta adresinizi yazın.', 'Enter your email address.'];
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())) return ['Adres ad@alan.com biçiminde olmalı.', 'The address should look like name@domain.com.'];
    },
    konu: function (v) { if (!v) return ['Bir konu seçin.', 'Choose a subject.']; },
    mesaj: function (v) {
      if (!v.trim()) return ['Mesajınızı yazın.', 'Write your message.'];
      if (v.trim().length < 10) return ['Mesaj en az 10 karakter olmalı.', 'The message needs at least 10 characters.'];
    },
    kvkk: function (v, el) { if (!el.checked) return ['Devam etmek için aydınlatma metnini okuyup işaretleyin.', 'Read the privacy notice and tick the box to continue.']; }
  };

  function kur(form) {
    var alanlar = Object.keys(KURALLAR).map(function (k) { return form.elements[k]; }).filter(Boolean);
    var hatalar = {};
    function goster(el) {
      var p = document.getElementById(el.name + '-hata'), h = hatalar[el.name];
      p.textContent = h ? I.T(h) : '';
      if (h) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid');
    }
    function denetle(el) { hatalar[el.name] = KURALLAR[el.name](el.value, el); goster(el); return !hatalar[el.name]; }
    alanlar.forEach(function (el) {
      el.addEventListener('blur', function () { if (el.type !== 'checkbox' && (el.value || hatalar[el.name])) denetle(el); });
      el.addEventListener(el.type === 'checkbox' || el.tagName === 'SELECT' ? 'change' : 'input', function () { if (hatalar[el.name]) denetle(el); });
    });
    var tel = form.elements.tel;
    if (tel) tel.addEventListener('blur', function () {
      var t = telTemiz(tel.value);
      if (/^05\d{9}$/.test(t)) tel.value = t.replace(/(\d{4})(\d{3})(\d{2})(\d{2})/, '$1 $2 $3 $4');
    });
    document.addEventListener('izlek:dil', function () { alanlar.forEach(goster); });
    return {
      gecerli: function () {
        var kotu = alanlar.filter(function (el) { return !denetle(el); });
        if (kotu.length) kotu[0].focus();
        return !kotu.length;
      },
      temizle: function () { hatalar = {}; alanlar.forEach(goster); }
    };
  }

  /* Sunucu yok: gonderim taklit edilir. Baglanti yoksa gercek bir hata mesaji gosterilir. */
  function gonder(dugme, bekleme, tamam) {
    var hata = document.getElementById('form-hata'), eski = dugme._tr || dugme.textContent, en = dugme.getAttribute('data-en');
    hata.hidden = true;
    dugme.disabled = true; I.yaz(dugme, bekleme);
    setTimeout(function () {
      dugme.disabled = false; I.yaz(dugme, [eski, en]);
      if (navigator.onLine === false) {
        I.yaz(hata, ['Gönderilemedi. İnternet bağlantınızı denetleyip yeniden deneyin, yazdıklarınız duruyor.', 'Not sent. Check your internet connection and try again, your entries are still here.']);
        hata.hidden = false; return;
      }
      tamam();
    }, 700);
  }
  window.IzlekForm = { kur: kur, gonder: gonder };
})();
