/* Pinea — utilidades compartidas: marca, header, footer, WhatsApp, Formspree.
   No necesitas editar este archivo: todo sale de config.js. */
(function () {
  'use strict';
  var C = window.PINEA_CONFIG;
  if (!C) { console.error('Falta config.js'); return; }

  var P = window.Pinea = {};
  P.config = C;

  /* ---------- Utilidades ---------- */
  P.$ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  P.$$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };
  P.esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  P.pendiente = function (v) { return !v || /PENDIENTE/i.test(String(v)); };
  P.dinero = function (n) {
    return '$' + Number(n).toLocaleString('es-MX', { maximumFractionDigits: 0 });
  };
  P.param = function (k) { return new URLSearchParams(location.search).get(k); };

  P.servicio = function (id) {
    return C.servicios.filter(function (s) { return s.id === id; })[0] || null;
  };
  P.maxUnidades = function (s) { return s.rangos ? s.rangos[s.rangos.length - 1].max : null; };
  P.rangoPara = function (s, n) {
    if (!s.rangos) return null;
    return s.rangos.filter(function (r) { return n >= r.min && n <= r.max; })[0] || null;
  };
  P.precioDesde = function (s) {
    if (s.precio) return s.precio;
    if (s.rangos) return s.rangos[0].precio;
    return s.precioDesde || null;
  };
  P.textoPrecio = function (s) {
    if (s.tipo === 'compra' && s.precio) return P.dinero(s.precio);
    var d = P.precioDesde(s);
    return d ? 'Desde ' + P.dinero(d) : 'Cotización sin costo';
  };
  P.urlServicio = function (s) {
    return (s.tipo === 'compra' ? 'contratar.html' : 'cotizar.html') + '?servicio=' + encodeURIComponent(s.id);
  };
  P.wa = function (mensaje) {
    return 'https://wa.me/' + C.contacto.whatsapp + (mensaje ? '?text=' + encodeURIComponent(mensaje) : '');
  };
  P.folio = function () {
    var d = new Date();
    var aamm = String(d.getFullYear()).slice(2) + String(d.getMonth() + 1).padStart(2, '0');
    var abc = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', r = '';
    var buf = new Uint32Array(4);
    (window.crypto || window.msCrypto).getRandomValues(buf);
    for (var i = 0; i < 4; i++) r += abc[buf[i] % abc.length];
    return (C.spei.prefijoFolio || 'PIN') + '-' + aamm + '-' + r;
  };

  /* Envía datos a Formspree. Si el endpoint está PENDIENTE, simula el envío (modo demo). */
  P.enviar = function (datos) {
    var url = C.integraciones.formspree;
    if (P.pendiente(url)) {
      console.info('[Modo demostración] Formspree PENDIENTE. Datos que se enviarían:', datos);
      return Promise.resolve({ demo: true });
    }
    return fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(datos)
    }).then(function (r) {
      if (!r.ok) throw new Error('Formspree respondió ' + r.status);
      return { demo: false };
    });
  };

  /* Convierte un <form> en objeto plano (solo campos visibles/habilitados). */
  P.datosForm = function (form) {
    var o = {};
    new FormData(form).forEach(function (v, k) { if (k !== '_gotcha' || v) o[k] = v; });
    return o;
  };

  /* Validación accesible: marca campos y enfoca el primero con error. */
  P.validar = function (form) {
    var primero = null;
    P.$$('input, select, textarea', form).forEach(function (el) {
      if (el.closest('[hidden]') || el.disabled || el.type === 'hidden') return;
      var err = el.id && document.getElementById(el.id + '-error');
      var ok = el.checkValidity();
      el.setAttribute('aria-invalid', ok ? 'false' : 'true');
      if (err) err.textContent = ok ? '' : (el.dataset.error || el.validationMessage);
      if (!ok && !primero) primero = el;
    });
    if (primero) primero.focus();
    return !primero;
  };

  /* ---------- Marca: colores, tipografías, favicon ---------- */
  var raiz = document.documentElement.style;
  raiz.setProperty('--oscuro', C.colores.oscuro);
  raiz.setProperty('--acento', C.colores.acento);
  raiz.setProperty('--suave', C.colores.suave);
  raiz.setProperty('--fondo', C.colores.fondo);
  raiz.setProperty('--font-titulos', C.tipografias.titulos);
  raiz.setProperty('--font-texto', C.tipografias.texto);
  raiz.setProperty('--patron', 'url("' + new URL(C.despacho.patron, document.baseURI).href + '")');
  if (C.tipografias.googleFonts) {
    var lf = document.createElement('link');
    lf.rel = 'stylesheet'; lf.href = C.tipografias.googleFonts;
    document.head.appendChild(lf);
  }
  var meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = C.colores.fondo;

  /* ---------- Rellenar datos simples desde config ----------
     data-cfg="despacho.nombre"  → texto
     data-precio="asesoria"      → "$580"
     data-wa="Mensaje"           → href de WhatsApp                       */
  function ruta(obj, path) { return path.split('.').reduce(function (a, k) { return a ? a[k] : undefined; }, obj); }
  function rellenar(ctx) {
    P.$$('[data-cfg]', ctx).forEach(function (el) {
      var v = ruta(C, el.dataset.cfg);
      if (v == null) return;
      el.textContent = v;
      if (el.tagName === 'A' && el.dataset.cfg === 'contacto.correo') el.href = 'mailto:' + v;
    });
    P.$$('[data-precio]', ctx).forEach(function (el) { var s = P.servicio(el.dataset.precio); if (s) el.textContent = P.textoPrecio(s); });
    P.$$('[data-wa]', ctx).forEach(function (el) {
      el.href = P.wa(el.dataset.wa); el.target = '_blank'; el.rel = 'noopener';
    });
  }
  P.rellenar = rellenar;

  /* ---------- Iconos ---------- */
  P.iconoWA = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.62.71.23 1.36.2 1.87.12.57-.08 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.57.94.95-3.48-.22-.36a9.43 9.43 0 0 1-1.44-5.02c0-5.2 4.24-9.44 9.45-9.44 2.52 0 4.9.99 6.68 2.77a9.37 9.37 0 0 1 2.76 6.68c0 5.21-4.24 9.44-9.45 9.44m8.04-17.48A11.3 11.3 0 0 0 12.05.7C5.78.7.68 5.8.68 12.06c0 2 .52 3.96 1.52 5.68L.58 23.7l6.1-1.6a11.34 11.34 0 0 0 5.37 1.37h.01c6.26 0 11.37-5.1 11.37-11.37 0-3.03-1.18-5.89-3.33-8.04"/></svg>';

  /* ---------- Header ---------- */
  function header() {
    var h = P.$('#header');
    if (!h) return;
    var enlaces =
      '<li><a href="index.html#servicios">Servicios</a></li>' +
      '<li><a href="index.html#como-funciona">Cómo funciona</a></li>' +
      '<li><a href="index.html#preguntas">Preguntas</a></li>';
    var cta = '<a class="btn btn-chico btn-primario" href="contratar.html?servicio=asesoria">Agenda tu asesoría</a>';
    h.className = 'header';
    h.innerHTML =
      '<div class="contenedor">' +
        '<a class="header-logo" href="index.html" aria-label="' + P.esc(C.despacho.nombre) + ', ir al inicio">' +
          '<img src="' + P.esc(C.despacho.logo) + '" alt="' + P.esc(C.despacho.nombre) + '" width="142" height="45"></a>' +
        '<nav class="nav" aria-label="Principal"><ul>' + enlaces + '<li>' + cta + '</li></ul></nav>' +
        '<button class="menu-btn" type="button" aria-expanded="false" aria-controls="nav-movil" aria-label="Abrir menú">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>' +
      '</div>' +
      '<nav class="nav-movil" id="nav-movil" aria-label="Principal (móvil)"><ul>' + enlaces + '</ul>' +
        cta.replace('btn-chico btn-primario', 'btn-primario btn-bloque') + '</nav>';
    var btn = P.$('.menu-btn', h), menu = P.$('#nav-movil');
    function cerrar() { menu.classList.remove('abierto'); btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-label', 'Abrir menú'); }
    btn.addEventListener('click', function () {
      var abierto = menu.classList.toggle('abierto');
      btn.setAttribute('aria-expanded', String(abierto));
      btn.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
    });
    P.$$('a', menu).forEach(function (a) { a.addEventListener('click', cerrar); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') cerrar(); });
  }

  /* ---------- Footer ---------- */
  function footer() {
    var f = P.$('#footer');
    if (!f) return;
    var c = C.contacto, d = C.despacho;
    var tel = c.whatsapp.replace(/^52/, '');
    var telFmt = tel.replace(/(\d{3})(\d{3})(\d{4})/, '$1 $2 $3');
    f.className = 'footer';
    f.innerHTML =
      '<div class="contenedor">' +
        '<div class="footer-grid">' +
          '<div><a class="footer-logo" href="index.html"><img src="' + P.esc(d.logoClaro) + '" alt="' + P.esc(d.nombre) + '" width="164" height="52" loading="lazy"></a>' +
            '<p>' + P.esc(d.firma) + '<br>Cédula profesional ' + P.esc(d.cedula) + '</p></div>' +
          '<div><h2>Contacto</h2><ul>' +
            '<li><a href="' + P.wa('Hola, me gustaría información sobre sus servicios.') + '" target="_blank" rel="noopener">WhatsApp ' + P.esc(telFmt) + '</a></li>' +
            '<li><a href="mailto:' + P.esc(c.correo) + '">' + P.esc(c.correo) + '</a></li>' +
            '<li><a href="https://instagram.com/' + P.esc(c.instagram) + '" target="_blank" rel="noopener">Instagram @' + P.esc(c.instagram) + '</a></li>' +
            '<li>' + P.esc(d.ciudad) + '</li>' +
          '</ul></div>' +
          '<div><h2>Legal</h2><ul>' +
            '<li><a href="privacidad.html">Aviso de privacidad</a></li>' +
            '<li><a href="terminos.html">Términos de contratación</a></li>' +
            '<li><a href="verificar.html">Verificar una carta de encargo</a></li>' +
            '<li><a href="index.html#preguntas">Preguntas frecuentes</a></li>' +
          '</ul></div>' +
        '</div>' +
        '<div class="footer-legal"><span>© ' + new Date().getFullYear() + ' ' + P.esc(d.nombre) + '</span><span>Precios en pesos mexicanos con IVA incluido.</span></div>' +
      '</div>';
  }

  /* ---------- WhatsApp flotante ---------- */
  function waFlotante() {
    var a = document.createElement('a');
    a.className = 'wa-flotante';
    a.href = P.wa('Hola, vengo del sitio de ' + C.despacho.nombre + ' y tengo una pregunta.');
    a.target = '_blank'; a.rel = 'noopener';
    a.setAttribute('aria-label', 'Escríbenos por WhatsApp');
    a.innerHTML = P.iconoWA;
    document.body.appendChild(a);
  }

  /* ---------- Copiar al portapapeles ---------- */
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-copiar]');
    if (!b) return;
    var txt = b.dataset.copiar;
    (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(function () {
      var o = b.textContent; b.textContent = 'Copiado'; setTimeout(function () { b.textContent = o; }, 1600);
    }).catch(function () { window.prompt('Copia este dato:', txt); });
  });

  header();
  footer();
  waFlotante();
  rellenar(document);
})();
