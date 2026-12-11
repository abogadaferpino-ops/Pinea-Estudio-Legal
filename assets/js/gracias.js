/* Confirmación de pago y liga para agendar. */
window.PineaConfigLista.then(function () {
  'use strict';
  var P = window.Pinea, C = P.config, $ = P.$;

  /* Carta de encargo aceptada (en esta pestaña, o guardada antes de ir a Stripe) */
  var g = window.PineaEncargo && window.PineaEncargo.leer();
  // Stripe regresa a /encargo/gracias sin ?servicio: se toma de la constancia guardada.
  var s = P.servicio(P.param('servicio') || (g && g.constancia && g.constancia.servicioId));
  if (s) $('#g-servicio').textContent = s.nombre;
  if (P.param('demo')) $('#aviso-demo').classList.remove('oculto');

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
