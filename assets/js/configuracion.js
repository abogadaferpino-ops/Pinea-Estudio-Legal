/* =====================================================================
   Carga de la configuración
   ---------------------------------------------------------------------
   1. Si la URL trae  #c=…  (JSON comprimido, base64url) usa esa
      configuración: así funciona la liga que genera crear.html.
      (#j=… es la misma idea sin comprimir, para navegadores viejos.)
   2. Si no, usa config.js (Pinea queda como ejemplo).
   Expone window.PineaConfigLista: una promesa que se cumple cuando
   window.PINEA_CONFIG ya está lista. No necesitas editar este archivo.
   ===================================================================== */
(function () {
  'use strict';
  var BASE = window.PINEA_CONFIG;
  var CLAVE = 'pinea_cfg_hash';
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
  var pagina = (location.pathname.split('/').pop() || 'index.html').toLowerCase();

  // Al volver de Stripe (gracias.html) o al abrir carta.html, la liga ya no trae el hash: se recupera de esta pestaña.
  if (!cfgHash && !enMarco && /^(gracias|carta)\.html$/.test(pagina)) {
    try { cfgHash = sessionStorage.getItem(CLAVE) || ''; } catch (e) {}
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
        logo: '', logoClaro: '', isotipo: '', patron: '', foto: 'assets/img/foto-abogada.svg' },
      contacto: { whatsapp: '', correo: '', instagram: '', horario: '' },
      colores: BASE.colores,
      tipografias: BASE.tipografias,
      integraciones: { formspree: 'PENDIENTE', agenda: 'PENDIENTE', stripeModoPrueba: true },
      spei: { activo: false, banco: '', titular: '', clabe: '', prefijoFolio: 'FOL' },
      secciones: { testimonios: false },
      testimonios: [],
      encargo: { revisado: false, version: '1.0', nombreLegal: '', domicilio: '[DOMICILIO]', jurisdiccion: '',
        zonaHoraria: 'America/Mexico_City', reprogramacion: { veces: 1, horas: 24 },
        noIncluyeGeneral: BASE.encargo ? BASE.encargo.noIncluyeGeneral : [] },
      categorias: [{ id: 'servicios', nombre: 'Servicios', intro: '' }],
      servicios: []
    };
  }

  window.PineaConfig = {
    base: BASE,
    codificar: codificar,
    decodificar: decodificar,
    completar: function (obj) { return fusionar(neutros(), obj); },
    partesHash: partes,
    hash: '',       // "c=…" cuando la configuración viene de una liga
    modo: 'archivo' // "archivo" (config.js) o "liga" (hash)
  };

  window.PineaConfigLista = (function () {
    if (!cfgHash) return Promise.resolve(BASE);
    var tipo = cfgHash.charAt(0), datos = cfgHash.slice(2);
    return decodificar(tipo, datos).then(function (obj) {
      var cfg = window.PineaConfig.completar(obj);
      window.PINEA_CONFIG = cfg;
      window.PineaConfig.hash = cfgHash;
      window.PineaConfig.modo = 'liga';
      if (!enMarco) { try { sessionStorage.setItem(CLAVE, cfgHash); } catch (e) {} }
      return cfg;
    }).catch(function (err) {
      console.error('Liga de configuración inválida:', err);
      window.PineaConfig.error = 'Esta liga está incompleta o dañada, así que mostramos la página de ejemplo. Pide a quien te la envió que la copie de nuevo completa.';
      return BASE;
    });
  })();

  // Si cambia la configuración del hash (p. ej. en la vista previa), recarga.
  window.addEventListener('hashchange', function () {
    var n = partes(location.hash), nuevo = n.c ? 'c=' + n.c : (n.j ? 'j=' + n.j : '');
    if (nuevo && nuevo !== window.PineaConfig.hash) location.reload();
  });
})();
