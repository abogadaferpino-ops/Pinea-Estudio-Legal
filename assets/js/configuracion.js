/* =====================================================================
   Carga de la configuración
   ---------------------------------------------------------------------
   Cada página dice a qué sitio pertenece con <html data-sitio="…">:
   · "pinea"       (raíz)  → usa config.js. Si llega una liga vieja con
                             #c=…, la manda a /encargo/.
   · "despacho"    (/encargo/sitio, contratar, gracias…) → la configuración
                   del abogado viene del hash #c=… (deflate-raw, base64url)
                   o, sin hash (al volver de Stripe), de localStorage.
   · "herramienta" (/encargo/, crear, verificar) → marca neutra «Encargo».
   Expone window.PineaConfigLista: una promesa que se cumple cuando
   window.PINEA_CONFIG ya está lista. No necesitas editar este archivo.
   ===================================================================== */
(function () {
  'use strict';
  var SITIO = document.documentElement.getAttribute('data-sitio') || 'pinea';
  var BASE = window.PINEA_CONFIG;
  var CLAVE_CFG = 'encargo_cfg';   // última configuración de despacho abierta
  var CLAVE_PAGO = 'encargo_pago'; // configuración + constancia guardadas antes de ir a Stripe

  /* Marca neutra de la herramienta y valores por omisión de los despachos */
  var NEUTRO = {
    colores: { oscuro: '#1b2530', acento: '#2f5f8f', suave: '#e4eaf1', fondo: '#f7f8fa' },
    tipografias: {
      titulos: "'Source Serif 4', Georgia, serif",
      texto: "'Inter', system-ui, sans-serif",
      googleFonts: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Source+Serif+4:opsz,wght@8..60,500;8..60,600&display=swap'
    },
    noIncluyeGeneral: [
      'Gastos de terceros: derechos, aranceles, honorarios notariales o cuotas de registro.',
      'Servicios adicionales no descritos en esta carta, que se cotizan por separado.'
    ]
  };
  var enMarco = false;
  try { enMarco = window.self !== window.top; } catch (e) { enMarco = true; }

  /* ---------- Codificación ---------- */
  function aBase64url(bytes) {
    var bin = '';
    for (var i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function deBase64url(s) {
    s = s.replace(/-/g, '+').replace(/_/g, '/');
    while (s.length % 4) s += '=';
    var bin = atob(s), u = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
    return u;
  }
  function porStream(bytes, stream) {
    return new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer()
      .then(function (b) { return new Uint8Array(b); });
  }
  var hayCompresion = typeof CompressionStream === 'function' && typeof DecompressionStream === 'function';

  /* objeto → "c=…" (o "j=…") */
  function codificar(obj) {
    var bytes = new TextEncoder().encode(JSON.stringify(obj));
    if (!hayCompresion) return Promise.resolve('j=' + aBase64url(bytes));
    return porStream(bytes, new CompressionStream('deflate-raw')).then(function (z) { return 'c=' + aBase64url(z); });
  }
  /* "c=…" → objeto */
  function decodificar(tipo, datos) {
    var bytes = deBase64url(datos);
    var p = tipo === 'c'
      ? (hayCompresion ? porStream(bytes, new DecompressionStream('deflate-raw'))
                       : Promise.reject(new Error('Este navegador no puede abrir ligas comprimidas. Actualízalo o usa Chrome.')))
      : Promise.resolve(bytes);
    return p.then(function (b) { return JSON.parse(new TextDecoder().decode(b)); });
  }

  /* ---------- Hash ---------- */
  function partes(hash) {
    var r = {};
    String(hash || '').replace(/^#/, '').split('&').forEach(function (kv) {
      var i = kv.indexOf('=');
      if (i > 0) r[kv.slice(0, i)] = kv.slice(i + 1);
    });
    return r;
  }
  var h = partes(location.hash);
  var cfgHash = h.c ? 'c=' + h.c : (h.j ? 'j=' + h.j : '');
  var pagina = (location.pathname.split('/').pop() || 'index.html').toLowerCase().replace(/\.html$/, '');
  function leerLS(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }

  // Sitio de Pinea: una liga vieja (/#c=…, /contratar.html?…#c=…) se abre ahora en /encargo/.
  var redirigir = SITIO === 'pinea' && cfgHash && !enMarco;
  if (redirigir) {
    location.replace('/encargo/' + (pagina === 'index' ? 'sitio' : pagina) + '.html' + location.search + location.hash);
  }
  if (SITIO !== 'despacho') cfgHash = '';

  // Despacho sin hash (al volver de Stripe, carta, o liga sin #): la última configuración guardada.
  if (SITIO === 'despacho' && !cfgHash && !enMarco) {
    var pago = null;
    try { pago = JSON.parse(leerLS(CLAVE_PAGO)); } catch (e) {}
    cfgHash = (/^(gracias|carta)$/.test(pagina) && pago && pago.cfg) || leerLS(CLAVE_CFG) || (pago && pago.cfg) || '';
  }

  /* ---------- Completar una configuración de liga ----------
     La liga trae solo lo del despacho; aquí se rellenan los valores técnicos
     con valores neutros (nunca con la marca de Pinea).                     */
  function esObjeto(x) { return x && typeof x === 'object' && !Array.isArray(x); }
  function fusionar(base, extra) {
    var r = {};
    Object.keys(base).forEach(function (k) { r[k] = base[k]; });
    Object.keys(extra || {}).forEach(function (k) {
      r[k] = esObjeto(base[k]) && esObjeto(extra[k]) ? fusionar(base[k], extra[k]) : extra[k];
    });
    return r;
  }
  function neutros() {
    return {
      despacho: { nombre: '', abogada: '', firma: '', cedula: '', ciudad: '', zonas: '', sitioWeb: location.origin,
        logo: '', logoClaro: '', isotipo: '', patron: '', foto: '/assets/img/foto-abogada.svg' },
      contacto: { whatsapp: '', correo: '', instagram: '', horario: '' },
      colores: NEUTRO.colores,
      tipografias: NEUTRO.tipografias,
      integraciones: { formspree: 'PENDIENTE', agenda: 'PENDIENTE', stripeModoPrueba: true },
      spei: { activo: false, banco: '', titular: '', clabe: '', prefijoFolio: 'FOL' },
      secciones: { testimonios: false },
      testimonios: [],
      encargo: { revisado: false, version: '1.0', nombreLegal: '', domicilio: '[DOMICILIO]', jurisdiccion: '',
        zonaHoraria: 'America/Mexico_City', reprogramacion: { veces: 1, horas: 24 },
        noIncluyeGeneral: NEUTRO.noIncluyeGeneral },
      categorias: [{ id: 'servicios', nombre: 'Servicios', intro: '' }],
      servicios: []
    };
  }

  if (SITIO === 'herramienta') {
    BASE = fusionar(neutros(), { despacho: { nombre: 'Encargo', abogada: 'Encargo' } });
  } else if (SITIO === 'despacho') {
    BASE = fusionar(neutros(), {});
  }
  window.PINEA_CONFIG = BASE;

  window.PineaConfig = {
    sitio: SITIO,
    claves: { cfg: CLAVE_CFG, pago: CLAVE_PAGO },
    base: BASE,
    codificar: codificar,
    decodificar: decodificar,
    completar: function (obj) { return fusionar(neutros(), obj); },
    partesHash: partes,
    hash: '',       // "c=…" cuando la configuración viene de una liga
    modo: 'archivo' // "archivo" (config.js o marca neutra) o "liga" (configuración de un despacho)
  };

  window.PineaConfigLista = (function () {
    if (redirigir) return new Promise(function () {}); // la página se va a /encargo/
    if (!cfgHash) {
      if (SITIO === 'despacho') window.PineaConfig.error = 'Esta página se abre con la liga completa del despacho. Pide a tu abogado que te la envíe de nuevo.';
      return Promise.resolve(BASE);
    }
    var tipo = cfgHash.charAt(0), datos = cfgHash.slice(2);
    return decodificar(tipo, datos).then(function (obj) {
      var cfg = window.PineaConfig.completar(obj);
      window.PINEA_CONFIG = cfg;
      window.PineaConfig.hash = cfgHash;
      window.PineaConfig.modo = 'liga';
      if (!enMarco) { try { localStorage.setItem(CLAVE_CFG, cfgHash); } catch (e) {} }
      return cfg;
    }).catch(function (err) {
      console.error('Liga de configuración inválida:', err);
      window.PineaConfig.error = 'Esta liga está incompleta o dañada. Pide a quien te la envió que la copie de nuevo completa.';
      return BASE;
    });
  })();

  // Si cambia la configuración del hash (p. ej. en la vista previa), recarga.
  if (SITIO === 'despacho') window.addEventListener('hashchange', function () {
    var n = partes(location.hash), nuevo = n.c ? 'c=' + n.c : (n.j ? 'j=' + n.j : '');
    if (nuevo && nuevo !== window.PineaConfig.hash) location.reload();
  });
})();
