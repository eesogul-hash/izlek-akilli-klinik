/* Izlek - iletisim formu */
(function () {
  'use strict';
  var I = window.Izlek, form = document.getElementById('iletisim-formu'), basari = document.getElementById('basari');
  var denetim = window.IzlekForm.kur(form), sayac = document.getElementById('sayac'), kime = null;

  form.elements.mesaj.addEventListener('input', function () { sayac.textContent = this.value.length + ' / 600'; });
  function ozet() {
    if (kime) document.getElementById('basari-ozet').textContent = I.T(['Teşekkürler ' + kime.ad + '. Yanıtımızı ' + kime.eposta + ' adresine bir iş günü içinde göndeririz.', 'Thank you ' + kime.ad + '. We will reply to ' + kime.eposta + ' within one working day.']);
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!denetim.gecerli()) return;
    window.IzlekForm.gonder(document.getElementById('gonder'), ['Gönderiliyor…', 'Sending…'], function () {
      kime = { ad: form.elements.ad.value.trim().split(/\s+/)[0], eposta: form.elements.eposta.value.trim() };
      ozet(); form.hidden = true; basari.hidden = false; basari.focus(); basari.scrollIntoView({ block: 'center' });
    });
  });
  document.getElementById('yeni-mesaj').addEventListener('click', function () {
    form.reset(); denetim.temizle(); sayac.textContent = '0 / 600'; kime = null;
    basari.hidden = true; form.hidden = false; form.elements.ad.focus();
  });
  document.addEventListener('izlek:dil', ozet);
})();
