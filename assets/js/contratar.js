/* Flujo de compra: resumen → datos → factura → aceptación → tarjeta (Stripe) o SPEI. */
(function () {
  'use strict';
  var P = window.Pinea, C = P.config, $ = P.$;

  var id = P.param('servicio') || 'asesoria';
  var s = P.servicio(id);

  if (!s) { $('#sin-servicio').classList.remove('oculto'); return; }
  if (s.tipo !== 'compra') { location.replace('cotizar.html?servicio=' + encodeURIComponent(s.id)); return; }

  document.title = 'Contratar ' + s.nombre + ' · ' + C.despacho.nombre;
  $('#flujo').classList.remove('oculto');

  var folio = P.folio();
  var form = $('#form-contratar');
  var btn = $('#btn-enviar');
  var estado = $('#estado');

  /* ---------- 1. Resumen ---------- */
  $('#titulo-servicio').textContent = s.nombre;
  $('#r-hacemos').textContent = s.hacemos;
  $('#r-recibes').textContent = s.recibes;
  $('#r-entrega').textContent = s.entrega || '';
  if (C.integraciones.stripeModoPrueba) $('#aviso-prueba').classList.remove('oculto');

  /* ---------- Trabajadores y precio ---------- */
  var inputN = $('#trabajadores');
  var max = P.maxUnidades(s);

  function actual() {
    if (!s.rangos) return { precio: s.precio, stripe: s.stripe, etiqueta: '' };
    var n = parseInt(inputN.value, 10) || 1;
    var r = P.rangoPara(s, n);
    if (!r) return null; // fuera de rango → cotización
    return { precio: r.precio, stripe: r.stripe, etiqueta: r.min + '–' + r.max + ' ' + (s.etiquetaUnidad || 'trabajadores') };
  }

  function metodo() { return form.querySelector('input[name="metodo_pago"]:checked').value; }

  function actualizar() {
    var a = actual();
    var aviso = $('#aviso-cotizar');
    if (!a) {
      $('#r-precio').textContent = 'A cotizar';
      $('#r-precio-nota').textContent = 'Más de ' + max + ' ' + (s.etiquetaUnidad || 'trabajadores');
      aviso.innerHTML = 'Con más de ' + max + ' ' + P.esc(s.etiquetaUnidad || 'trabajadores') + ' preparamos una propuesta a tu medida. ' +
        '<a href="cotizar.html?servicio=' + encodeURIComponent(s.id) + '&trabajadores=' + encodeURIComponent(inputN.value) + '"><strong>Pide tu cotización</strong></a>';
      aviso.classList.remove('oculto');
      btn.textContent = 'Pide tu cotización';
      return;
    }
    aviso.classList.add('oculto');
    $('#r-precio').textContent = P.dinero(a.precio);
    $('#r-precio-nota').textContent = 'IVA incluido' + (a.etiqueta ? ' · ' + a.etiqueta : '');
    btn.textContent = metodo() === 'Tarjeta'
      ? 'Pagar ' + P.dinero(a.precio) + ' con tarjeta'
      : 'Ver datos para transferencia';
  }

  if (s.rangos) {
    $('#campo-trabajadores').classList.remove('oculto');
    $('#lbl-trabajadores').textContent = 'Número de ' + (s.etiquetaUnidad || 'trabajadores');
    inputN.required = true;
    var pre = parseInt(P.param('trabajadores'), 10);
    if (pre > 0) inputN.value = pre;
    P.$$('[data-paso]').forEach(function (b) {
      b.addEventListener('click', function () {
        var n = (parseInt(inputN.value, 10) || 1) + parseInt(b.dataset.paso, 10);
        inputN.value = Math.max(1, n);
        actualizar();
      });
    });
    inputN.addEventListener('input', actualizar);
  } else {
    inputN.disabled = true;
  }
  P.$$('input[name="metodo_pago"]').forEach(function (r) { r.addEventListener('change', actualizar); });
  actualizar();

  /* ---------- Factura ---------- */
  var chkFactura = $('#requiere-factura'), bloqueFactura = $('#factura');
  function toggleFactura() {
    bloqueFactura.hidden = !chkFactura.checked;
    chkFactura.setAttribute('aria-expanded', String(chkFactura.checked));
    P.$$('input, select', bloqueFactura).forEach(function (el) { el.disabled = !chkFactura.checked; });
  }
  chkFactura.addEventListener('change', function () { toggleFactura(); if (chkFactura.checked) $('#rfc').focus(); });
  toggleFactura();
  $('#rfc').addEventListener('input', function (e) { e.target.value = e.target.value.toUpperCase().replace(/\s/g, ''); });

  /* ---------- Envío ---------- */
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var a = actual();
    if (!a) { location.href = 'cotizar.html?servicio=' + encodeURIComponent(s.id) + '&trabajadores=' + encodeURIComponent(inputN.value); return; }
    if (!P.validar(form)) { estado.textContent = 'Revisa los campos marcados.'; return; }

    var datos = P.datosForm(form);
    datos._subject = 'Nueva contratación ' + folio + ' · ' + s.nombre;
    datos._replyto = datos.correo;
    datos.tipo = 'Compra';
    datos.folio = folio;
    datos.servicio = s.nombre;
    datos.rango = a.etiqueta || 'N/A';
    datos.precio_iva_incluido = P.dinero(a.precio);
    if (!datos.requiere_factura) datos.requiere_factura = 'No';

    btn.disabled = true;
    var textoBtn = btn.textContent;
    btn.textContent = 'Enviando…';
    estado.textContent = '';

    P.enviar(datos).then(function () {
      if (datos.metodo_pago === 'Tarjeta') {
        if (P.pendiente(a.stripe)) {
          // Modo demostración: aún no hay liga de Stripe configurada
          location.href = 'gracias.html?servicio=' + encodeURIComponent(s.id) + '&demo=1';
          return;
        }
        var url = a.stripe + (a.stripe.indexOf('?') > -1 ? '&' : '?') +
          'prefilled_email=' + encodeURIComponent(datos.correo) +
          '&client_reference_id=' + encodeURIComponent(folio);
        location.href = url;
      } else {
        mostrarSpei(a, datos);
      }
    }).catch(function (err) {
      console.error(err);
      btn.disabled = false;
      btn.textContent = textoBtn;
      estado.innerHTML = 'No pudimos enviar tus datos. Intenta de nuevo o <a href="' +
        P.wa('Hola, quiero contratar ' + s.nombre + ' (folio ' + folio + ') y el formulario no se envió.') +
        '" target="_blank" rel="noopener">escríbenos por WhatsApp</a>.';
    });
  });

  /* ---------- Panel SPEI ---------- */
  function mostrarSpei(a, datos) {
    var sp = C.spei;
    var filas = [
      ['Banco', sp.banco, false],
      ['Titular', sp.titular, false],
      ['CLABE', sp.clabe, !P.pendiente(sp.clabe)],
      ['Monto', P.dinero(a.precio) + ' MXN', false],
      ['Concepto (tu folio)', folio, true]
    ];
    $('#datos-spei').innerHTML = filas.map(function (f) {
      return '<div><dt>' + P.esc(f[0]) + '</dt><dd><span' + (f[0].indexOf('folio') > -1 ? ' class="folio"' : '') + '>' + P.esc(f[1]) + '</span>' +
        (f[2] ? '<button type="button" class="copiar" data-copiar="' + P.esc(f[1]) + '">Copiar</button>' : '') + '</dd></div>';
    }).join('');
    var msg = 'Hola, envío mi comprobante de transferencia.\n' +
      'Folio: ' + folio + '\nServicio: ' + s.nombre + (a.etiqueta ? ' (' + a.etiqueta + ')' : '') +
      '\nMonto: ' + P.dinero(a.precio) + '\nNombre: ' + datos.nombre;
    $('#btn-comprobante').href = P.wa(msg);
    form.classList.add('oculto');
    var panel = $('#panel-spei');
    panel.classList.remove('oculto');
    panel.focus();
    panel.scrollIntoView({ block: 'start' });
  }
})();
