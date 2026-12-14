/* Solicitud de cotización (sin pago). */
window.PineaConfigLista.then(function () {
  'use strict';
  var P = window.Pinea, C = P.config, $ = P.$;

  var form = $('#form-cotizar'), sel = $('#servicio'), btn = $('#btn-enviar'), estado = $('#estado');

  /* Lista de servicios agrupada por categoría */
  var html = '<option value="">Elige un servicio</option>';
  C.categorias.forEach(function (c) {
    var items = C.servicios.filter(function (s) { return s.categoria === c.id; });
    if (!items.length) return;
    html += '<optgroup label="' + P.esc(c.nombre) + '">' + items.map(function (s) {
      return '<option value="' + P.esc(s.id) + '">' + P.esc(s.nombre) + '</option>';
    }).join('') + '</optgroup>';
  });
  html += '<option value="otro">Otro / no estoy seguro</option>';
  sel.innerHTML = html;

  function pintar() {
    var s = P.servicio(sel.value);
    var box = $('#c-precio-box');
    if (s) {
      $('#t-cotizar').textContent = s.necesidad || s.nombre;
      $('#c-descripcion').textContent = s.descripcion || [s.hacemos, s.recibes].filter(Boolean).join(' ');
      var d = P.precioDesde(s);
      box.classList.toggle('oculto', !d && !s.precioTexto);
      if (s.precioTexto) $('#c-precio').textContent = s.precioTexto;
      else if (d) $('#c-precio').textContent = 'Desde ' + P.dinero(d) + (s.periodo ? ' ' + s.periodo : '');
      var nota = $('#c-precio-nota');
      if (nota) nota.textContent = s.precioNota || (s.aproximado ? 'IVA incluido · precio aproximado según tu número de trabajadores' : 'IVA incluido · precio final según tu caso');
    } else {
      $('#t-cotizar').textContent = 'Cuéntanos qué necesitas.';
      $('#c-descripcion').textContent = 'Cada caso es distinto, por eso preferimos cotizar con tu información real y no darte un precio a ciegas.';
      box.classList.add('oculto');
    }
  }
  var pre = P.param('servicio');
  var sPre = pre && P.servicio(pre);
  if (sPre) {
    sel.value = sPre.id;
    // Liga antigua (alias): se corrige la dirección al servicio nuevo
    if (sPre.id !== pre && window.history && history.replaceState) {
      var qs = new URLSearchParams(location.search); qs.set('servicio', sPre.id);
      history.replaceState(null, '', location.pathname + '?' + qs.toString() + location.hash);
    }
  }
  var t = parseInt(P.param('trabajadores'), 10);
  if (t >= 0) $('#trabajadores').value = t;
  sel.addEventListener('change', pintar);
  pintar();

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!P.validar(form)) { estado.textContent = 'Revisa los campos marcados.'; return; }
    var datos = P.datosForm(form);
    var s = P.servicio(datos.servicio);
    datos.servicio = s ? s.nombre : 'Otro / no estoy seguro';
    datos.tipo = 'Cotización';
    datos._subject = 'Solicitud de cotización · ' + datos.servicio + ' · ' + datos.negocio;
    datos._replyto = datos.correo;

    btn.disabled = true; btn.textContent = 'Enviando…'; estado.textContent = '';
    P.enviar(datos).then(function () {
      $('#btn-wa-cot').href = P.wa('Hola, soy ' + datos.nombre + ' de ' + datos.negocio + '. Acabo de pedir una cotización de ' + datos.servicio + '.');
      form.classList.add('oculto');
      var ok = $('#enviado');
      ok.classList.remove('oculto');
      ok.focus();
      ok.scrollIntoView({ block: 'start' });
    }).catch(function (err) {
      console.error(err);
      btn.disabled = false; btn.textContent = 'Enviar solicitud';
      estado.innerHTML = 'No pudimos enviar tu solicitud. Intenta de nuevo o <a href="' +
        P.wa('Hola, quiero una cotización de ' + datos.servicio + '.') + '" target="_blank" rel="noopener">escríbenos por WhatsApp</a>.';
    });
  });
});
