/* Confirmación de pago y liga para agendar. */
window.PineaConfigLista.then(function () {
  'use strict';
  var P = window.Pinea, C = P.config, $ = P.$;

  var s = P.servicio(P.param('servicio'));
  if (s) $('#g-servicio').textContent = s.nombre;
  if (P.param('demo')) $('#aviso-demo').classList.remove('oculto');

  /* Carta de encargo aceptada en esta pestaña */
  var g = window.PineaEncargo && window.PineaEncargo.leer();
  if (g && g.constancia && (!s || g.constancia.servicioId === s.id)) {
    $('#g-folio').textContent = g.constancia.folio;
    $('#bloque-carta').classList.remove('oculto');
  }

  var btn = $('#btn-agenda');
  var liga = C.integraciones.agenda;
  if (P.pendiente(liga)) {
    // Sin liga de Google Calendar todavía: se agenda por WhatsApp
    btn.href = P.wa('Hola, ya pagué ' + (s ? s.nombre : 'mi servicio') + ' y quiero agendar mi asesoría de 30 minutos.');
    $('#agenda-nota').textContent = 'Te ayudamos a agendar por WhatsApp mientras activamos el calendario en línea.';
  } else {
    btn.href = liga;
  }
});
