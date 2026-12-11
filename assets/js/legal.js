/* Términos de contratación: partes que dependen de los servicios y reglas del despacho. */
window.PineaConfigLista.then(function () {
  'use strict';
  var P = window.Pinea, C = P.config, $ = P.$, $$ = P.$$;

  // Pinea conserva su texto escrito a mano (secciones.terminosAMano en config.js).
  if (C.secciones && C.secciones.terminosAMano) return;

  // Nombre corto del despacho en el texto de los términos
  var alias = C.despacho.nombre;
  $$('#t-alias, .t-alias-mayus').forEach(function (el) { el.textContent = alias; });
  if (C.despacho.nombre === C.despacho.abogada && $('#t-paren')) $('#t-paren').textContent = '(en adelante, «nosotros»)';
  var art = $('#t-articulo');
  if (art) art.textContent = C.encargo && C.encargo.genero === 'm' ? 'del' : 'de la';
  if (C.spei && C.spei.activo === false) { var sp = $('#t-spei'); if (sp) sp.remove(); }

  var lista = $('#lista-entregables');
  if (lista) {
    var items = C.servicios.map(function (s) {
      var detalle = s.tipo === 'cotizacion'
        ? 'los entregables y plazos se precisan en la cotización aceptada.'
        : [s.recibes, s.entrega].filter(Boolean).join(' ') || 'se precisan en la carta de encargo.';
      return '<li><strong>' + P.esc(s.nombre) + ':</strong> ' + P.esc(detalle) + '</li>';
    });
    lista.innerHTML = items.join('');
  }
  var r = $('#t-reprogramacion');
  if (r) {
    var t = P.reprogramacion();
    r.innerHTML = t ? 'Puedes <strong>reprogramar ' + P.esc(t.split(',')[0]) + '</strong>,' + P.esc(t.slice(t.indexOf(',') + 1)) + ' por WhatsApp o correo.'
      : 'Una vez agendada, la asesoría <strong>no se puede reprogramar</strong>.';
  }
});
