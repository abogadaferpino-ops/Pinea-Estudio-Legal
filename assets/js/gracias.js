/* Confirmación de pago y liga para agendar. */
(function () {
  'use strict';
  var P = window.Pinea, C = P.config, $ = P.$;

  var s = P.servicio(P.param('servicio'));
  if (s) $('#g-servicio').textContent = s.nombre;
  if (P.param('demo')) $('#aviso-demo').classList.remove('oculto');

  var btn = $('#btn-agenda');
  var liga = C.integraciones.agenda;
  if (P.pendiente(liga)) {
    // Sin liga de Google Calendar todavía: se agenda por WhatsApp
    btn.href = P.wa('Hola, ya pagué ' + (s ? s.nombre : 'mi servicio') + ' y quiero agendar mi asesoría de 30 minutos.');
    $('#agenda-nota').textContent = 'Te ayudamos a agendar por WhatsApp mientras activamos el calendario en línea.';
  } else {
    btn.href = liga;
  }
})();
