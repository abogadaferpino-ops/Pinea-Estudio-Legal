/* Vista imprimible de la carta de encargo aceptada (desde sessionStorage). */
(function () {
  'use strict';
  var P = window.Pinea, E = window.PineaEncargo, $ = P.$;
  var g = E.leer();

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
})();
