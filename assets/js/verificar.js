/* Verificación: ¿el texto pegado coincide con la huella SHA-256? */
window.PineaConfigLista.then(function () {
  'use strict';
  var P = window.Pinea, E = window.PineaEncargo, $ = P.$;
  var form = $('#form-verificar'), res = $('#resultado');

  $('#archivo').addEventListener('change', function (e) {
    var f = e.target.files && e.target.files[0];
    if (!f) return;
    var r = new FileReader();
    r.onload = function () { $('#texto').value = String(r.result); };
    r.readAsText(f, 'utf-8');
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    res.classList.add('oculto');
    if (!P.validar(form)) return;
    var esperada = $('#huella').value.trim().toLowerCase();
    E.sha256($('#texto').value).then(function (calculada) {
      var ok = calculada === esperada;
      res.className = 'aviso ' + (ok ? 'resultado-ok' : 'resultado-mal');
      res.innerHTML = ok
        ? '<strong>✓ Coinciden.</strong> El texto es exactamente el que corresponde a esa huella; no ha sido modificado.'
        : '<strong>✗ No coinciden.</strong> El texto no corresponde a esa huella: pudo haberse modificado o copiado con cambios (espacios, saltos de línea, acentos).' +
          '<br><span class="ayuda">Huella del texto pegado:</span><br><span class="huella">' + P.esc(calculada) + '</span>';
      res.focus && res.focus();
    }).catch(function (err) {
      res.className = 'aviso resultado-mal';
      res.textContent = err.message;
    });
  });
});
