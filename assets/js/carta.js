/* Vista imprimible de la carta de encargo aceptada (desde sessionStorage). */
window.PineaConfigLista.then(function () {
  'use strict';
  var P = window.Pinea, E = window.PineaEncargo, $ = P.$;
  var g = E.leer();

  // Logo del despacho en la carta (en /encargo/carta; la de Pinea trae su logo en el HTML)
  var lg = $('#carta-logo');
  if (lg) {
    var dc = P.config.despacho;
    lg.innerHTML = dc.logo ? '<img src="' + P.esc(dc.logo) + '" alt="' + P.esc(dc.nombre) + '" style="height:46px;width:auto">'
      : '<span class="logo-texto">' + P.monograma() + '<span>' + P.esc(dc.nombre) + '</span></span>';
  }

  /* Modo ejemplo (carta.html?ejemplo=1 o ?ejemplo=idServicio): carta sin cliente, para revisarla */
  var ej = P.param('ejemplo');
  if (ej) {
    var C = P.config;
    var sv = P.servicio(ej) || P.principal || C.servicios.filter(function (x) { return x.tipo === 'compra'; })[0] || C.servicios[0];
    if (!sv) { $('#sin-carta').classList.remove('oculto'); return; }
    var precio = P.precioDesde(sv) || 0;
    var rango = sv.rangos && sv.rangos.length ? sv.rangos[0].min + '–' + sv.rangos[0].max + ' ' + (sv.etiquetaUnidad || 'trabajadores') : '';
    var texto = E.generar({ servicio: sv, precio: precio, rango: rango,
      folio: ((C.spei && C.spei.prefijoFolio) || 'PIN') + '-EJEMPLO', cliente: {} });
    g = { texto: texto, constancia: null };
    $('#con-carta').classList.remove('oculto');
    var sec = $('.constancia');
    sec.innerHTML = '<h2>Carta de encargo de ejemplo</h2><p style="margin:0">Así la verá tu cliente antes de pagar <strong>' + P.esc(sv.nombre) +
      '</strong>. Su nombre, negocio y correo se llenan solos cuando contrata.</p>';
    $('#texto-carta').innerHTML = E.html(texto);
    document.title = 'Carta de encargo de ejemplo · ' + C.despacho.nombre;
    $('#btn-imprimir').addEventListener('click', function () { window.print(); });
    $('#btn-txt').classList.add('oculto');
    return;
  }

  if (!g || !g.constancia || !g.texto) { $('#sin-carta').classList.remove('oculto'); return; }
  var k = g.constancia;
  $('#con-carta').classList.remove('oculto');
  document.title = 'Carta de encargo ' + k.folio + ' · ' + P.config.despacho.nombre;

  var filas = [
    ['Folio', k.folio],
    ['Fecha y hora', k.fechaHora],
    ['Marca de tiempo', k.fechaISO + (k.zonaHorariaNavegador ? ' · navegador: ' + k.zonaHorariaNavegador : '')],
    ['Firma (nombre tecleado)', k.firma],
    ['Correo', k.correo],
    ['Servicio', k.servicio],
    ['Precio', k.precio],
    ['Versión de la carta', k.version + (k.revisada ? '' : ' · BORRADOR')],
    ['Huella ' + k.algoritmo, '<span class="huella">' + P.esc(k.huella) + '</span>']
  ];
  $('#datos-constancia').innerHTML = filas.map(function (f, i) {
    return '<dt>' + P.esc(f[0]) + '</dt><dd>' + (i === filas.length - 1 ? f[1] : P.esc(f[1])) + '</dd>';
  }).join('');
  $('#texto-carta').innerHTML = E.html(g.texto);

  $('#btn-imprimir').addEventListener('click', function () { window.print(); });
  $('#btn-txt').addEventListener('click', function () {
    var blob = new Blob([g.texto], { type: 'text/plain;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'carta-de-encargo-' + k.folio + '.txt';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  });
});
