/* =====================================================================
   CARTA DE ENCARGO DE SERVICIOS PROFESIONALES
   ---------------------------------------------------------------------
   Plantilla que se llena con config.js y con los datos del cliente.
   El texto que genera esta función es EXACTAMENTE el que el cliente
   acepta y del que se calcula la huella SHA-256.

   Si cambias cualquier palabra de la plantilla, sube también
   config.encargo.version, para saber qué versión aceptó cada cliente.
   ===================================================================== */
window.PineaConfigLista.then(function () {
  'use strict';
  var C = window.PINEA_CONFIG;
  var E = window.PineaEncargo = {};

  var TITULO = 'CARTA DE ENCARGO DE SERVICIOS PROFESIONALES';
  var BORRADOR = 'BORRADOR – revisar por la abogada';
  var CLAVE = 'pinea_constancia';

  /* ---------- Utilidades ---------- */
  function limpio(s) { return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); }
  function sinPunto(s) { return limpio(s).replace(/[.\s]+$/, ''); }
  function dinero(n) {
    return '$' + Number(n).toLocaleString('es-MX', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  /* Número a letra (hasta 999,999), para los honorarios. */
  var U = ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez',
    'once', 'doce', 'trece', 'catorce', 'quince', 'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve', 'veinte',
    'veintiuno', 'veintidós', 'veintitrés', 'veinticuatro', 'veinticinco', 'veintiséis', 'veintisiete', 'veintiocho', 'veintinueve'];
  var D = ['', '', '', 'treinta', 'cuarenta', 'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa'];
  var CE = ['', 'ciento', 'doscientos', 'trescientos', 'cuatrocientos', 'quinientos', 'seiscientos', 'setecientos', 'ochocientos', 'novecientos'];
  function dec(n) { return n < 30 ? U[n] : D[Math.floor(n / 10)] + (n % 10 ? ' y ' + U[n % 10] : ''); }
  function cen(n) {
    if (n === 100) return 'cien';
    var c = CE[Math.floor(n / 100)], r = n % 100;
    return [c, r ? dec(r) : ''].filter(Boolean).join(' ');
  }
  function apocope(t) { return t.replace(/veintiuno$/, 'veintiún').replace(/uno$/, 'un'); }
  E.letras = function (n) {
    n = Math.floor(Math.abs(n));
    if (n === 0) return 'cero';
    var m = Math.floor(n / 1000), r = n % 1000, t;
    if (m === 0) t = cen(r);
    else t = (m === 1 ? 'mil' : apocope(cen(m)) + ' mil') + (r ? ' ' + cen(r) : '');
    return apocope(t);
  };
  function pesosConLetra(n) {
    var t = E.letras(n);
    return dinero(n) + ' M.N. (' + t.charAt(0).toUpperCase() + t.slice(1) + ' pesos 00/100 M.N.)';
  }

  /* ---------- Plantilla ----------
     opciones: {
       servicio: objeto de config.servicios,
       precio: número (con IVA),
       rango: texto, p. ej. "6–10 trabajadores" (opcional),
       extras: textos de opciones elegidas, p. ej. ["Notificación por el Tribunal"] (opcional),
       folio: "PIN-2612-XXXX",
       cliente: { nombre, negocio, correo }
     }                                                                  */
  E.generar = function (o) {
    var s = o.servicio, d = C.despacho, en = C.encargo || {};
    var cli = o.cliente || {};
    var sitio = String(d.sitioWeb || location.origin).replace(/\/+$/, '');
    var esLiga = window.PineaConfig && window.PineaConfig.modo === 'liga';
    // En una liga (#c=…) las páginas legales viven en la misma liga: se citan por su nombre.
    var urlPrivacidad = esLiga ? 'la sección «Aviso de privacidad» de la página de contratación de ' + d.nombre : sitio + '/privacidad.html';
    var urlTerminos = esLiga ? 'la sección «Términos de contratación» de la página de contratación de ' + d.nombre : sitio + '/terminos.html';
    var rp = en.reprogramacion || { veces: 1, horas: 24 };
    var veces = rp.veces == null ? 1 : Number(rp.veces), horas = Number(rp.horas) || 24;
    var textoReprog = veces === 0
      ? 'Una vez agendada, la asesoría no admite reprogramación. '
      : 'El Cliente puede reprogramar la asesoría ' + (veces === 1 ? 'una sola vez' : 'hasta ' + veces + ' veces') +
        ', avisando con al menos ' + horas + ' horas de anticipación por WhatsApp o correo electrónico. ';
    var entregables = sinPunto(en.entregables || 'Además, después de la asesoría la Abogada envía al Cliente sus documentos y un resumen de lectura rápida');
    var nombreCli = limpio(cli.nombre) || '[NOMBRE DEL CLIENTE]';
    var negocioCli = limpio(cli.negocio) || '[NEGOCIO]';
    var correoCli = limpio(cli.correo) || '[CORREO]';

    // Si el servicio trae su lista «incluye», la carta usa esa lista (sin inventar alcances).
    var incluye = (s.incluye && s.incluye.length ? [s.hacemos || s.descripcion].concat(s.incluye) : [s.hacemos, s.recibes])
      .concat(o.extras || []).filter(Boolean).map(function (x) { return sinPunto(x) + '.'; });
    if (s.id !== 'asesoria') incluye.push('Una asesoría digital de 30 minutos por Google Meet.');
    var noIncluye = (s.noIncluye || []).concat(s.sinNoIncluyeGeneral ? [] : (en.noIncluyeGeneral || []));
    var condiciones = (s.condiciones || []).map(function (x) { return sinPunto(x) + '. '; }).join('');

    var b = []; // bloques separados por una línea en blanco
    if (!en.revisado) b.push(BORRADOR);
    b.push(TITULO + '\nFolio: ' + o.folio + '\nVersión de la carta: ' + (en.version || '1.0'));

    b.push('PRIMERA. Partes.\n' +
      'Por una parte, ' + limpio(en.nombreLegal || d.abogada) + ', abogada con cédula profesional ' + d.cedula +
      (d.nombre && d.nombre !== d.abogada ? ', quien presta sus servicios bajo el nombre comercial ' + d.nombre : '') + ', con domicilio en ' + limpio(en.domicilio) +
      ' (en adelante, «la Abogada»).\n' +
      'Por otra parte, ' + nombreCli + ', en relación con el negocio ' + negocioCli +
      ', con correo electrónico ' + correoCli + ' (en adelante, «el Cliente»).');

    b.push('SEGUNDA. Servicio y alcance.\n' +
      'El Cliente encarga a la Abogada el servicio de ' + s.nombre + (o.rango ? ', para ' + o.rango : '') + '.\n' +
      'Incluye:\n' + incluye.map(function (x) { return '- ' + x; }).join('\n') + '\n' +
      'No incluye:\n' + noIncluye.map(function (x) { return '- ' + sinPunto(x) + '.'; }).join('\n'));

    b.push('TERCERA. Honorarios y forma de pago.\n' +
      'Los honorarios son de ' + pesosConLetra(o.precio) + ', con el Impuesto al Valor Agregado incluido. ' +
      'Se cubren en una sola exhibición y por adelantado, con tarjeta de crédito o débito (procesada por Stripe)' +
      (C.spei && C.spei.activo === false ? '. ' : ' o por transferencia SPEI usando el folio de esta carta como concepto de pago. ') +
      'Si el Cliente solicita factura, se emite con los datos fiscales que proporcione.' +
      (condiciones ? ' ' + condiciones.trim() : ''));

    b.push('CUARTA. Entregables y plazo.\n' +
      sinPunto(s.entrega || 'El plazo de entrega se acuerda en la asesoría') + '. ' +
      entregables + '. ' +
      'Los plazos corren a partir de que la Abogada recibe el pago y la información y documentos completos; ' +
      'si estos se entregan con retraso, el plazo se recorre en la misma medida.');

    b.push('QUINTA. Asesoría de 30 minutos.\n' +
      'Al confirmarse el pago, el Cliente recibe una liga para agendar una asesoría digital de 30 minutos por Google Meet. ' +
      'Si el Cliente no se conecta dentro de los primeros 10 minutos sin aviso previo, la asesoría se tiene por prestada.');

    b.push('SEXTA. Reprogramación y reembolsos.\n' +
      textoReprog +
      'Los pagos no son reembolsables, ya que desde la contratación la Abogada reserva tiempo y comienza a preparar el asunto. ' +
      'Si por causa atribuible a la Abogada no fuera posible prestar el servicio, se ofrecerá al Cliente una nueva fecha o la devolución de lo pagado.');

    b.push('SÉPTIMA. Confidencialidad y secreto profesional.\n' +
      'La Abogada guardará secreto profesional sobre toda la información que el Cliente le comparta y la utilizará exclusivamente ' +
      'para prestar el servicio encargado, salvo obligación legal o autorización expresa del Cliente.');

    b.push('OCTAVA. Datos personales.\n' +
      'Los datos personales del Cliente se tratan conforme al Aviso de privacidad publicado en ' + urlPrivacidad + ', ' +
      'que el Cliente declara conocer.');

    b.push('NOVENA. Sin promesa de resultado.\n' +
      'Los servicios constituyen una obligación de medios y no de resultados. La Abogada actuará con diligencia profesional ' +
      'con base en la información que proporcione el Cliente, pero no promete ni garantiza un resultado determinado ante autoridades, ' +
      'tribunales, trabajadores o terceros. El Cliente es responsable de la veracidad y completitud de la información que entregue.');

    b.push('DÉCIMA. Terminación.\n' +
      'Cualquiera de las partes puede dar por terminado este encargo mediante aviso por escrito, incluido el correo electrónico. ' +
      'Si lo termina el Cliente, no habrá reembolso de lo pagado. Si lo termina la Abogada sin causa atribuible al Cliente, ' +
      'devolverá la parte proporcional de los honorarios que corresponda a los servicios no prestados.');

    b.push('DÉCIMA PRIMERA. Términos aplicables y jurisdicción.\n' +
      'En lo no previsto en esta carta se aplican los Términos de contratación publicados en ' + urlTerminos + '. ' +
      'Para la interpretación y cumplimiento de esta carta, las partes se someten a las leyes aplicables y a los tribunales competentes de ' +
      limpio(en.jurisdiccion || d.ciudad) + ', sin perjuicio de los derechos que la Ley Federal de Protección al Consumidor otorga al Cliente.');

    b.push('DÉCIMA SEGUNDA. Aceptación electrónica.\n' +
      'El Cliente acepta esta carta en forma electrónica al marcar la casilla de aceptación y escribir su nombre completo como firma. ' +
      'La constancia de aceptación registra el folio, la fecha y hora, el nombre tecleado, el correo, el servicio, el precio, ' +
      'la versión de la carta y la huella digital SHA-256 de este texto.');

    var texto = b.join('\n\n');
    if (en.genero === 'm') {
      // Carta en masculino: «el Abogado»
      texto = texto.replace(/\ba la Abogada\b/g, 'al Abogado').replace(/\bde la Abogada\b/g, 'del Abogado')
        .replace(/\bla Abogada\b/g, 'el Abogado').replace(/\bLa Abogada\b/g, 'El Abogado')
        .replace(/abogada con cédula/g, 'abogado con cédula');
    }
    return E.normalizar(texto);
  };

  /* Normalización usada para calcular y verificar la huella:
     saltos de línea \n y sin espacios al inicio ni al final.           */
  E.normalizar = function (t) { return String(t == null ? '' : t).replace(/\r\n?/g, '\n').trim(); };

  E.sha256 = function (texto) {
    if (!(window.crypto && window.crypto.subtle)) {
      return Promise.reject(new Error('Este navegador no permite calcular la huella (se requiere https).'));
    }
    var bytes = new TextEncoder().encode(E.normalizar(texto));
    return window.crypto.subtle.digest('SHA-256', bytes).then(function (buf) {
      return Array.prototype.map.call(new Uint8Array(buf), function (x) { return ('0' + x.toString(16)).slice(-2); }).join('');
    });
  };

  /* ---------- Texto → HTML para mostrarlo ---------- */
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  }
  var CLAUSULA = /^((?:DÉCIMA )?(?:PRIMERA|SEGUNDA|TERCERA|CUARTA|QUINTA|SEXTA|SÉPTIMA|OCTAVA|NOVENA|DÉCIMA))\. (.*)$/;
  E.html = function (texto) {
    return E.normalizar(texto).split(/\n{2,}/).map(function (bloque) {
      var out = '', lista = false;
      bloque.split('\n').forEach(function (l) {
        if (/^- /.test(l)) {
          if (!lista) { out += '<ul>'; lista = true; }
          out += '<li>' + esc(l.slice(2)) + '</li>';
          return;
        }
        if (lista) { out += '</ul>'; lista = false; }
        var m = l.match(CLAUSULA);
        if (l === BORRADOR) out += '<p class="carta-borrador">' + esc(l) + '</p>';
        else if (l === TITULO) out += '<h2>' + esc(l) + '</h2>';
        else if (m) out += '<h3>' + esc(m[1]) + '. ' + esc(m[2]) + '</h3>';
        else if (/^(Incluye|No incluye):$/.test(l)) out += '<p class="carta-sub">' + esc(l) + '</p>';
        else out += '<p>' + esc(l) + '</p>';
      });
      if (lista) out += '</ul>';
      return '<section>' + out + '</section>';
    }).join('');
  };

  /* ---------- Constancia ---------- */
  function pad(n) { return ('0' + n).slice(-2); }
  function isoLocal(d) {
    var off = -d.getTimezoneOffset(), sg = off >= 0 ? '+' : '-';
    off = Math.abs(off);
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + 'T' +
      pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds()) +
      sg + pad(Math.floor(off / 60)) + ':' + pad(off % 60);
  }
  /* datos: { folio, texto, firma, correo, servicio (objeto), precio, rango } → Promise<constancia> */
  E.crearConstancia = function (datos) {
    var ahora = new Date();
    var zona = (C.encargo && C.encargo.zonaHoraria) || 'America/Mexico_City';
    var zonaNav = '';
    try { zonaNav = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
    var legible;
    try {
      legible = ahora.toLocaleString('es-MX', { timeZone: zona, dateStyle: 'long', timeStyle: 'long' }) + ' (' + zona + ')';
    } catch (e) { legible = ahora.toString(); }
    return E.sha256(datos.texto).then(function (huella) {
      return {
        folio: datos.folio,
        fechaHora: legible,
        fechaISO: isoLocal(ahora),
        zonaHorariaNavegador: zonaNav,
        firma: limpio(datos.firma),
        correo: limpio(datos.correo),
        servicioId: datos.servicio.id,
        servicio: datos.servicio.nombre + (datos.rango ? ' (' + datos.rango + ')' : ''),
        precio: dinero(datos.precio) + ' MXN, IVA incluido',
        version: (C.encargo && C.encargo.version) || '1.0',
        revisada: !!(C.encargo && C.encargo.revisado),
        algoritmo: 'SHA-256',
        huella: huella
      };
    });
  };

  /* Guarda la constancia aceptada. En las páginas de un despacho (/encargo/) también
     va a localStorage junto con su configuración: al volver de Stripe a
     /encargo/gracias la liga ya no trae el hash, y de ahí se recuperan ambas. */
  var CFG = window.PineaConfig || {};
  var despacho = CFG.sitio === 'despacho';
  var SIETE_DIAS = 7 * 24 * 3600 * 1000;
  E.guardar = function (constancia, texto) {
    var g = { constancia: constancia, texto: texto };
    try { sessionStorage.setItem(CLAVE, JSON.stringify(g)); } catch (e) {}
    if (despacho) E.guardarParaPago(constancia, texto);
  };
  E.guardarParaPago = function (constancia, texto) {
    try {
      localStorage.setItem(CFG.claves.pago, JSON.stringify({ cfg: CFG.hash, constancia: constancia, texto: texto, t: Date.now() }));
      if (CFG.hash) localStorage.setItem(CFG.claves.cfg, CFG.hash);
    } catch (e) {}
  };
  E.leer = function () {
    var g = null;
    try { g = JSON.parse(sessionStorage.getItem(CLAVE)); } catch (e) {}
    if (g || !despacho) return g;
    try {
      var p = JSON.parse(localStorage.getItem(CFG.claves.pago));
      if (p && p.constancia && Date.now() - (p.t || 0) < SIETE_DIAS) return { constancia: p.constancia, texto: p.texto };
    } catch (e) {}
    return null;
  };

  /* Comparar la firma con el nombre: sin acentos, mayúsculas ni espacios dobles. */
  E.mismoNombre = function (a, b) {
    function n(s) { return limpio(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
    return n(a).length > 0 && n(a) === n(b);
  };
});
