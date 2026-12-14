/* Flujo de compra: resumen → datos → factura → carta de encargo → aceptación → tarjeta (Stripe) o SPEI. */
window.PineaConfigLista.then(function () {
  'use strict';
  var P = window.Pinea, C = P.config, $ = P.$;

  var id = P.param('servicio') || 'asesoria';
  var s = P.servicio(id);

  if (!s) { $('#sin-servicio').classList.remove('oculto'); return; }
  // Liga antigua (alias): se corrige la dirección al servicio nuevo
  if (s.id !== id && window.history && history.replaceState) {
    var qs = new URLSearchParams(location.search); qs.set('servicio', s.id);
    history.replaceState(null, '', location.pathname + '?' + qs.toString() + location.hash);
  }
  if (s.tipo !== 'compra') { location.replace(P.enlace('cotizar.html?servicio=' + encodeURIComponent(s.id))); return; }

  document.title = 'Contratar ' + s.nombre + ' · ' + C.despacho.nombre;
  $('#flujo').classList.remove('oculto');

  var folio = P.folio();
  var form = $('#form-contratar');
  var btn = $('#btn-enviar');
  var estado = $('#estado');
  var E = window.PineaEncargo;

  /* Estado de la carta de encargo */
  var caja = $('#carta-caja'), chkCarta = $('#acepto-carta'), inputFirma = $('#firma');
  var cartaLeida = false, ultimoRango = null, textoCarta = '';

  /* ---------- 1. Resumen ---------- */
  $('#titulo-servicio').textContent = s.nombre;
  $('#r-hacemos').textContent = s.hacemos;
  $('#r-recibes').textContent = s.recibes;
  $('#r-entrega').textContent = s.entrega ? s.entrega.replace(/[.\s]*$/, '.') : '';
  if (s.incluye && s.incluye.length && $('#r-incluye')) {
    $('#r-incluye-lista').innerHTML = s.incluye.map(function (x) { return '<li>' + P.esc(x) + '</li>'; }).join('');
    $('#r-incluye').classList.remove('oculto');
  }
  if (s.avisoCliente && $('#r-condiciones')) {
    $('#r-condiciones').textContent = s.avisoCliente;
    $('#r-condiciones').classList.remove('oculto');
  }
  /* Casillas opcionales que suman al total (p. ej. notificación por el Tribunal) */
  var cajaOpc = $('#r-opciones');
  if (s.opciones && cajaOpc) {
    cajaOpc.innerHTML = s.opciones.map(function (o, i) {
      return '<label class="check"><input type="checkbox" class="opcion" data-i="' + i + '" name="opcion_' + P.esc(o.id) + '" value="Sí"> ' +
        P.esc(o.texto) + ' <strong>(+' + P.dinero(o.precio) + ')</strong></label>';
    }).join('');
    cajaOpc.classList.remove('oculto');
  }
  function opcionesElegidas() {
    return P.$$('.opcion', cajaOpc || document).filter(function (c) { return c.checked; })
      .map(function (c) { return s.opciones[+c.dataset.i]; });
  }
  if (C.integraciones.stripeModoPrueba) $('#aviso-prueba').classList.remove('oculto');
  // Sin datos bancarios configurados (spei.activo: false) no se ofrece transferencia
  if (C.spei && C.spei.activo === false) $('#m-spei').closest('.metodo').classList.add('oculto');

  /* ---------- Trabajadores y precio ---------- */
  var inputN = $('#trabajadores');
  var max = P.maxUnidades(s);

  function actual() {
    var base;
    if (s.escalonado) {
      var ne = parseInt(inputN.value, 10) || 1;
      var total = P.precioEscalonado(s, ne);
      if (total == null) return null; // fuera de rango → cotización
      base = { precio: total, stripe: s.stripe, etiqueta: P.unidad(s, ne), n: ne };
    } else if (s.rangos) {
      var n = parseInt(inputN.value, 10) || 1;
      var r = P.rangoPara(s, n);
      if (!r) return null; // fuera de rango → cotización
      base = { precio: r.precio, stripe: r.stripe, etiqueta: r.min + '–' + r.max + ' ' + (s.etiquetaUnidad || 'trabajadores') };
    } else {
      base = { precio: s.precio, stripe: s.stripe, etiqueta: '' };
    }
    base.extras = [];
    opcionesElegidas().forEach(function (o) {
      base.precio += o.precio;
      base.extras.push(o.texto);
      if (o.stripeCon) base.stripe = o.stripeCon;
    });
    return base;
  }
  /* Rango o unidades + opciones, para la carta y la constancia */
  function detalle(a) { return [a.etiqueta].concat(a.extras || []).filter(Boolean).join(' + '); }

  function metodo() { return form.querySelector('input[name="metodo_pago"]:checked').value; }

  function actualizar() {
    var a = actual();
    var aviso = $('#aviso-cotizar');
    var pago = $('#bloque-pago');
    if (pago) pago.classList.toggle('oculto', !a);
    var desg = $('#r-desglose');
    if (desg) {
      desg.classList.toggle('oculto', !(a && s.desglose));
      if (a && s.desglose) desg.textContent = s.desglose.map(function (d) {
        return d[0] + ': ' + P.dinero(d[1]) + (a.n ? ' × ' + a.n + ' = ' + P.dinero(d[1] * a.n) : '');
      }).join(' · ');
    }
    if (!a) {
      $('#r-precio').textContent = 'A cotizar';
      $('#r-precio-nota').textContent = 'Más de ' + max + ' ' + (s.etiquetaUnidad || 'trabajadores');
      aviso.innerHTML = 'Con más de ' + max + ' ' + P.esc(s.etiquetaUnidad || 'trabajadores') + ' preparamos una propuesta a tu medida. ' +
        '<a href="cotizar.html?servicio=' + encodeURIComponent(s.id) + '&trabajadores=' + encodeURIComponent(inputN.value) + '"><strong>Pide tu cotización</strong></a>';
      aviso.classList.remove('oculto');
      btn.textContent = 'Pide tu cotización';
      $('#bloque-encargo').classList.add('oculto');
      estadoBoton();
      return;
    }
    $('#bloque-encargo').classList.remove('oculto');
    aviso.classList.add('oculto');
    $('#r-precio').textContent = P.dinero(a.precio);
    $('#r-precio-nota').textContent = 'IVA incluido' + (detalle(a) ? ' · ' + detalle(a) : '');
    btn.textContent = metodo() === 'Tarjeta'
      ? 'Pagar ' + P.dinero(a.precio) + ' con tarjeta'
      : 'Ver datos para transferencia';
    refrescarCarta();
    estadoBoton();
  }

  /* ---------- Carta de encargo ---------- */
  function cliente() {
    return { nombre: $('#nombre').value, negocio: $('#negocio').value, correo: $('#correo').value };
  }
  function refrescarCarta() {
    var a = actual();
    if (!a) return;
    // Si cambia el precio o el rango, la carta es otra: hay que volver a leerla y aceptarla.
    var clave = a.precio + '|' + detalle(a);
    if (ultimoRango !== null && ultimoRango !== clave) {
      cartaLeida = false;
      chkCarta.checked = false;
      chkCarta.disabled = true;
      caja.scrollTop = 0;
      $('#carta-progreso').textContent = 'El precio cambió: vuelve a leer la carta hasta el final.';
      $('#carta-progreso').classList.remove('ok');
    }
    ultimoRango = clave;
    textoCarta = E.generar({ servicio: s, precio: a.precio, rango: a.etiqueta, extras: a.extras, folio: folio, cliente: cliente() });
    var pos = caja.scrollTop;
    caja.innerHTML = E.html(textoCarta);
    caja.scrollTop = pos;
    revisarLectura();
  }
  function revisarLectura() {
    if (cartaLeida) return;
    if (caja.scrollTop + caja.clientHeight >= caja.scrollHeight - 12) {
      cartaLeida = true;
      chkCarta.disabled = false;
      var p = $('#carta-progreso');
      p.textContent = '✓ Llegaste al final de la carta. Ya puedes aceptarla.';
      p.classList.add('ok');
      estadoBoton();
    }
  }
  function revisarFirma() {
    var f = inputFirma.value.trim(), n = $('#nombre').value.trim();
    var msg = '';
    if (!f) msg = 'Escribe tu nombre completo como firma.';
    else if (!n) msg = 'Primero escribe tu nombre completo en «Tus datos».';
    else if (!E.mismoNombre(f, n)) msg = 'La firma debe coincidir con tu nombre: ' + n + '.';
    inputFirma.setCustomValidity(msg);
    return !msg;
  }
  function estadoBoton() {
    var a = actual();
    if (!a) { btn.disabled = false; $('#faltan').textContent = ''; return; }
    var faltan = [];
    if (!cartaLeida) faltan.push('leer la carta hasta el final');
    if (!chkCarta.checked) faltan.push('marcar «He leído y acepto la carta de encargo»');
    if (!revisarFirma()) faltan.push('escribir tu nombre completo como firma');
    btn.disabled = faltan.length > 0;
    $('#faltan').textContent = faltan.length ? 'Para continuar te falta: ' + faltan.join(' · ') + '.' : '';
  }
  var tCarta;
  caja.addEventListener('scroll', revisarLectura, { passive: true });
  chkCarta.addEventListener('change', estadoBoton);
  inputFirma.addEventListener('input', function () {
    estadoBoton();
    if (inputFirma.getAttribute('aria-invalid') === 'true' && inputFirma.checkValidity()) {
      inputFirma.setAttribute('aria-invalid', 'false');
      $('#firma-error').textContent = '';
    }
  });
  ['nombre', 'negocio', 'correo'].forEach(function (idCampo) {
    $('#' + idCampo).addEventListener('input', function () {
      clearTimeout(tCarta);
      tCarta = setTimeout(function () { refrescarCarta(); estadoBoton(); }, 250);
    });
  });

  if (cajaOpc) P.$$('.opcion', cajaOpc).forEach(function (c) { c.addEventListener('change', actualizar); });
  if (s.rangos || s.escalonado) {
    $('#campo-trabajadores').classList.remove('oculto');
    $('#lbl-trabajadores').textContent = 'Número de ' + (s.etiquetaUnidad || 'trabajadores');
    var ay = $('#trabajadores-ayuda');
    if (ay) ay.textContent = 'El precio se calcula solo según el número de ' + (s.etiquetaUnidad || 'trabajadores') + '.';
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
    if (!a) { P.ir('cotizar.html?servicio=' + encodeURIComponent(s.id) + '&trabajadores=' + encodeURIComponent(inputN.value)); return; }
    revisarFirma();
    if (!P.validar(form)) { estado.textContent = 'Revisa los campos marcados.'; return; }
    if (!cartaLeida || !chkCarta.checked) { estadoBoton(); return; }

    var datos = P.datosForm(form);
    datos._subject = 'Nueva contratación ' + folio + ' · ' + s.nombre;
    datos._replyto = datos.correo;
    datos.tipo = 'Compra';
    datos.folio = folio;
    datos.servicio = s.nombre;
    datos.rango = a.etiqueta || 'N/A';
    datos.opciones = (a.extras && a.extras.length) ? a.extras.join(', ') : 'Ninguna';
    datos.precio_iva_incluido = P.dinero(a.precio);
    if (!datos.requiere_factura) datos.requiere_factura = 'No';

    btn.disabled = true;
    var textoBtn = btn.textContent;
    btn.textContent = 'Enviando…';
    estado.textContent = '';

    // Texto exacto que se acepta (con los datos finales del formulario)
    refrescarCarta();
    var texto = textoCarta;

    E.crearConstancia({
      folio: folio, texto: texto, firma: datos.firma, correo: datos.correo,
      servicio: s, precio: a.precio, rango: detalle(a)
    }).then(function (k) {
      E.guardar(k, texto);
      datos.carta_folio = k.folio;
      datos.carta_fecha_hora = k.fechaHora;
      datos.carta_fecha_iso = k.fechaISO;
      datos.carta_zona_horaria_navegador = k.zonaHorariaNavegador;
      datos.carta_firma = k.firma;
      datos.carta_version = k.version + (k.revisada ? '' : ' (BORRADOR)');
      datos.carta_huella_sha256 = k.huella;
      datos.carta_texto = texto;
      return P.enviar(datos);
    }).then(function () {
      if (datos.metodo_pago === 'Tarjeta') {
        if (P.pendiente(a.stripe)) {
          // Modo demostración: aún no hay liga de Stripe configurada
          P.ir('gracias.html?servicio=' + encodeURIComponent(s.id) + '&demo=1');
          return;
        }
        // Antes de salir a Stripe: configuración del despacho + constancia en localStorage
        // (las lee /encargo/gracias, que Stripe abre sin la liga del despacho).
        if (P.sitio === 'despacho') E.guardarParaPago(E.leer().constancia, texto);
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
      'Folio: ' + folio + '\nServicio: ' + s.nombre + (detalle(a) ? ' (' + detalle(a) + ')' : '') +
      '\nMonto: ' + P.dinero(a.precio) + '\nNombre: ' + datos.nombre;
    $('#btn-comprobante').href = P.wa(msg);
    form.classList.add('oculto');
    var panel = $('#panel-spei');
    panel.classList.remove('oculto');
    panel.focus();
    panel.scrollIntoView({ block: 'start' });
  }
});
