/* Utilidades compartidas: marca, header, footer, WhatsApp, Formspree.
   No necesitas editar este archivo: todo sale de config.js o de la liga (#c=…). */
window.PineaConfigLista.then(function () {
  'use strict';
  var C = window.PINEA_CONFIG;
  if (!C) { console.error('Falta config.js'); return; }
  var CFG = window.PineaConfig;
  var esLiga = CFG.modo === 'liga';

  var P = window.Pinea = {};
  P.config = C;
  P.esLiga = esLiga;
  P.sitio = CFG.sitio || 'pinea';            // pinea · despacho · herramienta
  P.inicio = P.sitio === 'despacho' ? 'sitio.html' : 'index.html';
  document.body.classList.add('sitio-' + P.sitio);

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

  /* Busca un servicio por id; las ligas antiguas (config.alias) llevan al servicio nuevo. */
  P.servicio = function (id) {
    var buscar = function (x) { return C.servicios.filter(function (s) { return s.id === x; })[0] || null; };
    return buscar(id) || (C.alias && C.alias[id] ? buscar(C.alias[id]) : null);
  };
  P.maxUnidades = function (s) {
    if (s.escalonado) return s.escalonado[s.escalonado.length - 1].hasta;
    return s.rangos ? s.rangos[s.rangos.length - 1].max : null;
  };
  /* Precio escalonado: cada unidad paga el precio de su tramo (p. ej. $580 del 1 al 8 y $464 del 9 al 15). */
  P.precioEscalonado = function (s, n) {
    if (!s.escalonado || n < 1 || n > P.maxUnidades(s)) return null;
    var total = 0, desde = 0;
    s.escalonado.forEach(function (t) {
      var cuantos = Math.max(0, Math.min(n, t.hasta) - desde);
      total += cuantos * t.precio;
      desde = t.hasta;
    });
    return total;
  };
  P.unidad = function (s, n) {
    var plural = s.etiquetaUnidad || 'trabajadores';
    return n + ' ' + (n === 1 ? (s.unidadSingular || plural.replace(/es$|s$/, '')) : plural);
  };
  P.rangoPara = function (s, n) {
    if (!s.rangos) return null;
    return s.rangos.filter(function (r) { return n >= r.min && n <= r.max; })[0] || null;
  };
  P.precioDesde = function (s) {
    if (s.precio) return s.precio;
    if (s.escalonado && s.escalonado.length) return s.escalonado[0].precio;
    if (s.rangos && s.rangos.length) return s.rangos[0].precio;
    return s.precioDesde || null;
  };
  P.textoPrecio = function (s) {
    if (s.precioTexto) return s.precioTexto;
    if (s.tipo === 'compra' && s.precio) return P.dinero(s.precio);
    if (s.escalonado) return P.dinero(s.escalonado[0].precio) + ' por ' + (s.unidadSingular || 'unidad');
    var d = P.precioDesde(s);
    return d ? 'Desde ' + P.dinero(d) : 'Cotización sin costo';
  };
  P.urlServicio = function (s) {
    return (s.tipo === 'compra' ? 'contratar.html' : 'cotizar.html') + '?servicio=' + encodeURIComponent(s.id);
  };
  /* Servicio de entrada (botones «Agenda tu asesoría»): config.servicioPrincipal o el primero de precio fijo. */
  P.principal = (function () {
    var s = C.servicioPrincipal && P.servicio(C.servicioPrincipal);
    if (s && s.tipo === 'compra') return s;
    return C.servicios.filter(function (x) { return x.tipo === 'compra' && x.precio; })[0] ||
      C.servicios.filter(function (x) { return x.tipo === 'compra'; })[0] || null;
  })();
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
    return ((C.spei && C.spei.prefijoFolio) || 'PIN') + '-' + aamm + '-' + r;
  };
  P.iniciales = function (nombre) {
    var limpio = String(nombre || '').replace(/\b(lic|licda|licdo|abog|abogada|abogado|mtra|mtro|dra|dr)\.?\s+/gi, '');
    var p = limpio.trim().split(/\s+/).filter(Boolean);
    return ((p[0] || '?').charAt(0) + (p.length > 1 ? p[p.length - 1].charAt(0) : '')).toUpperCase();
  };
  /* Reprogramación como texto: «una sola vez, avisando con al menos 24 horas de anticipación». */
  P.reprogramacion = function () {
    var r = (C.encargo && C.encargo.reprogramacion) || { veces: 1, horas: 24 };
    var v = Number(r.veces), h = Number(r.horas) || 24;
    if (!v) return null;
    return (v === 1 ? 'una sola vez' : 'hasta ' + v + ' veces') + ', avisando con al menos ' + h + ' horas de anticipación';
  };

  /* ---------- Enlaces que conservan la configuración de la liga ---------- */
  function interno(href) {
    return href && !/^([a-z]+:|\/\/|#)/i.test(href) && /\.html(\?|#|$)/.test(href);
  }
  P.enlace = function (href) {
    if (!esLiga || !interno(href)) return href;
    var i = href.indexOf('#'), base = i > -1 ? href.slice(0, i) : href, ancla = i > -1 ? href.slice(i + 1) : '';
    return base + '#' + CFG.hash + (ancla ? '&ir=' + ancla : '');
  };
  P.ir = function (href) { location.href = P.enlace(href); };
  if (esLiga) {
    // Clics en enlaces internos y anclas: no perder la configuración del hash.
    document.addEventListener('click', function (e) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var a = e.target.closest('a[href]');
      if (!a) return;
      var href = a.getAttribute('href');
      if (href.charAt(0) === '#' && href.length > 1) {
        var destino = document.getElementById(href.slice(1));
        if (destino) { e.preventDefault(); destino.scrollIntoView({ behavior: 'smooth' }); }
        return;
      }
      if (!interno(href)) return;
      e.preventDefault();
      if (a.target === '_blank') window.open(P.enlace(href), '_blank', 'noopener');
      else P.ir(href);
    });
  }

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
      if (el.closest('[hidden], .oculto') || el.disabled || el.type === 'hidden') return;
      var err = el.id && document.getElementById(el.id + '-error');
      var ok = el.checkValidity();
      el.setAttribute('aria-invalid', ok ? 'false' : 'true');
      if (err) err.textContent = ok ? '' : (el.validity.customError ? el.validationMessage : (el.dataset.error || el.validationMessage));
      if (!ok && !primero) primero = el;
    });
    if (primero) primero.focus();
    return !primero;
  };

  /* ---------- Diseño elegido en crear.html (config.pagina) ---------- */
  // Ligas hechas antes de que existiera «pagina»: un inicio sencillo con lo que traen.
  if (P.sitio === 'despacho' && !C.pagina) {
    var sobreViejo = C.sobre && C.sobre.parrafos ? C.sobre.parrafos.join('\n\n') : '';
    C.pagina = {
      estilo: 'clasico',
      hero: { etiqueta: C.despacho.ciudad || '', titulo: C.despacho.nombre || 'Contratación en línea',
        texto: 'Eliges tu servicio, aceptas tu carta de encargo y pagas desde tu celular.' },
      secciones: [
        { id: 'servicios', activa: true, menu: 'Servicios', etiqueta: 'Servicios', titulo: '¿Qué necesitas resolver?' },
        { id: 'sobre', activa: !!sobreViejo, menu: 'Sobre mí', etiqueta: 'Quién te atiende', titulo: (C.sobre && C.sobre.titulo) || C.despacho.abogada || '' },
        { id: 'contacto', activa: true, menu: 'Contacto', etiqueta: 'Contacto', titulo: 'Hablemos.' }
      ],
      sobreTexto: sobreViejo
    };
  }
  var G = (P.sitio === 'despacho' && C.pagina) || null;
  P.pagina = G;
  var TIPOS = {
    clasica: ["'Playfair Display', Georgia, serif", "'Montserrat', system-ui, sans-serif", 'family=Montserrat:wght@400;500;600;700&family=Playfair+Display:wght@500;600'],
    elegante: ["'Cormorant Garamond', Georgia, serif", "'Lato', system-ui, sans-serif", 'family=Cormorant+Garamond:wght@500;600;700&family=Lato:wght@400;700'],
    moderna: ["'DM Serif Display', Georgia, serif", "'DM Sans', system-ui, sans-serif", 'family=DM+Serif+Display&family=DM+Sans:wght@400;500;700'],
    sobria: ["'Libre Baskerville', Georgia, serif", "'Source Sans 3', system-ui, sans-serif", 'family=Libre+Baskerville:wght@400;700&family=Source+Sans+3:wght@400;600;700'],
    contemporanea: ["'Sora', system-ui, sans-serif", "'Inter', system-ui, sans-serif", 'family=Sora:wght@500;600&family=Inter:wght@400;500;600'],
    cercana: ["'Lora', Georgia, serif", "'Nunito Sans', system-ui, sans-serif", 'family=Lora:wght@500;600&family=Nunito+Sans:wght@400;600;700']
  };
  P.TIPOS = TIPOS;
  if (G && TIPOS[G.tipografia]) {
    var tp = TIPOS[G.tipografia];
    C.tipografias = { titulos: tp[0], texto: tp[1], googleFonts: 'https://fonts.googleapis.com/css2?' + tp[2] + '&display=swap' };
  }
  if (G) {
    document.body.classList.add('pagina-propia', 'estilo-' + (G.estilo || 'clasico'), 'botones-' + (G.botones || 'redondos'));
    if (G.vistaServicios === 'lista') document.body.classList.add('servicios-lista');
  }

  /* ---------- Marca: colores, tipografías, favicon ---------- */
  var raiz = document.documentElement.style;
  function rgba(hex, a) {
    var h = String(hex || '').replace('#', '');
    if (!/^[0-9a-f]{6}$/i.test(h)) return null;
    return 'rgba(' + [0, 2, 4].map(function (i) { return parseInt(h.substr(i, 2), 16); }).join(', ') + ', ' + a + ')';
  }
  if (rgba(C.colores.oscuro, 1)) {
    raiz.setProperty('--texto-suave', rgba(C.colores.oscuro, 0.82));
    raiz.setProperty('--linea', rgba(C.colores.oscuro, 0.14));
  }
  if (rgba(C.colores.fondo, 1)) raiz.setProperty('--fondo-85', rgba(C.colores.fondo, 0.85));
  raiz.setProperty('--oscuro', C.colores.oscuro);
  raiz.setProperty('--acento', C.colores.acento);
  raiz.setProperty('--suave', C.colores.suave);
  raiz.setProperty('--fondo', C.colores.fondo);
  raiz.setProperty('--font-titulos', C.tipografias.titulos);
  raiz.setProperty('--font-texto', C.tipografias.texto);
  raiz.setProperty('--patron', C.despacho.patron ? 'url("' + new URL(C.despacho.patron, document.baseURI).href + '")' : 'none');
  if (C.tipografias.googleFonts) {
    var lf = document.createElement('link');
    lf.rel = 'stylesheet'; lf.href = C.tipografias.googleFonts;
    document.head.appendChild(lf);
  }
  var meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = C.colores.fondo;

  /* Monograma con iniciales (cuando no hay logo) */
  P.monograma = function (clase) {
    return '<span class="monograma ' + (clase || '') + '" aria-hidden="true">' + P.esc(P.iniciales(C.despacho.abogada || C.despacho.nombre)) + '</span>';
  };
  function logoHTML(src, clase) {
    if (src) return '<img src="' + P.esc(src) + '" alt="' + P.esc(C.despacho.nombre) + '" class="' + (clase || '') + '">';
    return '<span class="logo-texto">' + P.monograma() + '<span>' + P.esc(C.despacho.nombre) + '</span></span>';
  }

  if (P.sitio === 'despacho' && C.despacho.nombre) {
    // Título del despacho (las páginas traen el de Pinea escrito en el HTML)
    var t = document.title;
    document.title = /^Pinea Estudio Legal ·/.test(t) || !/·/.test(t)
      ? C.despacho.nombre + (C.despacho.ciudad ? ' · ' + C.despacho.ciudad : '')
      : t.replace(/·[^·]*$/, '· ' + C.despacho.nombre);
  }
  if (!C.despacho.isotipo) {
    {
      var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="32" fill="' + C.colores.oscuro +
        '"/><text x="32" y="41" font-family="Georgia,serif" font-size="26" text-anchor="middle" fill="' + C.colores.fondo + '">' +
        P.esc(P.iniciales(C.despacho.abogada || C.despacho.nombre)) + '</text></svg>';
      var ico = document.querySelector('link[rel="icon"]');
      if (ico) { ico.type = 'image/svg+xml'; ico.href = 'data:image/svg+xml,' + encodeURIComponent(svg); }
    }
  }

  P.seccionActiva = function (id) {
    if (!G || !G.secciones) return true;
    return G.secciones.some(function (x) { return x.id === id && x.activa; });
  };

  /* ---------- Rellenar datos simples desde la configuración ----------
     data-cfg="despacho.nombre"  → texto
     data-precio="principal"     → "$580" (o el id de un servicio)
     data-wa="Mensaje"           → href de WhatsApp
     data-principal              → enlace al servicio de entrada              */
  function ruta(obj, path) { return path.split('.').reduce(function (a, k) { return a ? a[k] : undefined; }, obj); }
  function rellenar(ctx) {
    P.$$('[data-cfg]', ctx).forEach(function (el) {
      var v = ruta(C, el.dataset.cfg);
      if (v == null || v === '') return;
      el.textContent = v;
      if (el.tagName === 'A' && el.dataset.cfg === 'contacto.correo') el.href = 'mailto:' + v;
    });
    P.$$('[data-precio]', ctx).forEach(function (el) {
      var s = el.dataset.precio === 'principal' ? P.principal : P.servicio(el.dataset.precio);
      if (s) el.textContent = P.textoPrecio(s);
    });
    P.$$('[data-principal]', ctx).forEach(function (el) {
      if (P.principal) el.setAttribute('href', P.urlServicio(P.principal));
      else if (el.dataset.principal === 'ocultar') el.classList.add('oculto');
      else { el.setAttribute('href', P.inicio + '#servicios'); el.textContent = 'Ver servicios'; }
    });
    P.$$('[data-wa]', ctx).forEach(function (el) {
      el.href = P.wa(el.dataset.wa); el.target = '_blank'; el.rel = 'noopener';
    });
    P.$$('[data-reprogramacion]', ctx).forEach(function (el) {
      var r = P.reprogramacion();
      el.textContent = r
        ? 'Sí, ' + r + ' por WhatsApp o correo. Así podemos ofrecer ese horario a alguien más.'
        : 'Por el momento no es posible reprogramar una vez agendada. Si tienes un imprevisto, escríbenos y buscamos una solución.';
    });
  }
  P.rellenar = rellenar;

  /* ---------- Iconos ---------- */
  P.iconoWA = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.62.71.23 1.36.2 1.87.12.57-.08 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.57.94.95-3.48-.22-.36a9.43 9.43 0 0 1-1.44-5.02c0-5.2 4.24-9.44 9.45-9.44 2.52 0 4.9.99 6.68 2.77a9.37 9.37 0 0 1 2.76 6.68c0 5.21-4.24 9.44-9.45 9.44m8.04-17.48A11.3 11.3 0 0 0 12.05.7C5.78.7.68 5.8.68 12.06c0 2 .52 3.96 1.52 5.68L.58 23.7l6.1-1.6a11.34 11.34 0 0 0 5.37 1.37h.01c6.26 0 11.37-5.1 11.37-11.37 0-3.03-1.18-5.89-3.33-8.04"/></svg>';

  /* ---------- Header y footer de la herramienta «Encargo» (marca neutra) ---------- */
  var MARCA_ENCARGO = '<span class="marca-encargo"><span class="marca-encargo-sello" aria-hidden="true">E</span>Encargo</span>';
  function headerHerramienta(h) {
    h.className = 'header';
    h.innerHTML = '<div class="contenedor">' +
      '<a class="header-logo" href="/encargo/" aria-label="Encargo, ir al inicio">' + MARCA_ENCARGO + '</a>' +
      '<nav class="nav nav-herramienta" aria-label="Principal" style="display:flex"><ul>' +
        '<li class="solo-escritorio"><a href="/encargo/verificar.html">Verificar una constancia</a></li>' +
        '<li><a class="btn btn-chico btn-primario" href="/encargo/crear.html">Crear mi página</a></li></ul></nav>' +
      '</div>';
  }
  function footerHerramienta(f) {
    f.className = 'footer';
    f.innerHTML = '<div class="contenedor">' +
      '<div class="footer-grid">' +
        '<div><a class="footer-logo" href="/encargo/">' + MARCA_ENCARGO + '</a><p>Contratación en línea para abogados independientes.</p></div>' +
        '<div><h2>Herramienta</h2><ul>' +
          '<li><a href="/encargo/crear.html">Crear mi página</a></li>' +
          '<li><a href="/encargo/verificar.html">Verificar una constancia</a></li>' +
          '<li><a href="/">Ver ejemplo: Pinea Estudio Legal</a></li>' +
        '</ul></div>' +
      '</div>' +
      '<div class="footer-legal"><span>Creado por <a href="/">Pinea Estudio Legal</a></span><span>Sin costo · Sin programar</span></div>' +
    '</div>';
  }

  /* ---------- Header ---------- */
  function header() {
    var h = P.$('#header');
    if (!h) return;
    if (P.sitio === 'herramienta') return headerHerramienta(h);
    var enlaces = G && G.secciones
      ? G.secciones.filter(function (x) { return x.activa && x.menu && x.id !== 'cierre'; }).map(function (x) {
          return '<li><a href="' + P.inicio + '#' + P.esc(x.id) + '">' + P.esc(x.menu) + '</a></li>';
        }).join('')
      : '<li><a href="index.html#servicios">Servicios</a></li>' +
        '<li><a href="index.html#como-funciona">Cómo funciona</a></li>' +
        '<li><a href="index.html#preguntas">Preguntas</a></li>' +
        (P.sitio === 'pinea' ? '<li><a href="index.html#ubicacion">Ubicación</a></li>' : '');
    var cta = P.principal
      ? '<a class="btn btn-chico btn-primario" href="' + P.urlServicio(P.principal) + '">Agenda tu asesoría</a>'
      : '<a class="btn btn-chico btn-primario" href="cotizar.html">Pide tu cotización</a>';
    h.className = 'header';
    h.innerHTML =
      '<div class="contenedor">' +
        '<a class="header-logo" href="' + P.inicio + '" aria-label="' + P.esc(C.despacho.nombre) + ', ir al inicio">' +
          logoHTML(C.despacho.logo) + '</a>' +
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
    if (P.sitio === 'herramienta') return footerHerramienta(f);
    var c = C.contacto, d = C.despacho;
    var tel = String(c.whatsapp || '').replace(/^52/, '');
    var telFmt = tel.replace(/(\d{3})(\d{3})(\d{4})/, '$1 $2 $3');
    var logo = d.logoClaro
      ? '<img src="' + P.esc(d.logoClaro) + '" alt="' + P.esc(d.nombre) + '" width="164" height="52" loading="lazy">'
      : '<span class="logo-texto logo-texto-claro">' + P.monograma() + '<span>' + P.esc(d.nombre) + '</span></span>';
    f.className = 'footer';
    f.innerHTML =
      '<div class="contenedor">' +
        '<div class="footer-grid">' +
          '<div><a class="footer-logo" href="' + P.inicio + '">' + logo + '</a>' +
            '<p>' + P.esc(d.firma) + (d.cedula ? '<br>Cédula profesional ' + P.esc(d.cedula) : '') + '</p></div>' +
          '<div><h2>Contacto</h2><ul>' +
            (c.whatsapp ? '<li><a href="' + P.wa('Hola, me gustaría información sobre sus servicios.') + '" target="_blank" rel="noopener">WhatsApp ' + P.esc(telFmt) + '</a></li>' : '') +
            (c.correo ? '<li><a href="mailto:' + P.esc(c.correo) + '">' + P.esc(c.correo) + '</a></li>' : '') +
            (c.instagram ? '<li><a href="https://instagram.com/' + P.esc(c.instagram) + '" target="_blank" rel="noopener">Instagram @' + P.esc(c.instagram) + '</a></li>' : '') +
            (d.domicilio || d.ciudad ? '<li>' + P.esc(d.domicilio || d.ciudad) + '</li>' : '') +
          '</ul></div>' +
          '<div><h2>Legal</h2><ul>' +
            '<li><a href="privacidad.html">Aviso de privacidad</a></li>' +
            '<li><a href="terminos.html">Términos de contratación</a></li>' +
            '<li><a href="' + (P.sitio === 'pinea' ? 'encargo/' : '') + 'verificar.html">Verificar una carta de encargo</a></li>' +
            (!G || P.seccionActiva('preguntas') ? '<li><a href="' + P.inicio + '#preguntas">Preguntas frecuentes</a></li>' : '') +
          '</ul></div>' +
        '</div>' +
        '<div class="footer-legal"><span>© ' + new Date().getFullYear() + ' ' + P.esc(d.nombre) + '</span><span>Precios en pesos mexicanos con IVA incluido.</span></div>' +
      '</div>';
  }

  /* ---------- WhatsApp flotante ---------- */
  function waFlotante() {
    if (!C.contacto.whatsapp || P.sitio === 'herramienta') return;
    var a = document.createElement('a');
    a.className = 'wa-flotante';
    a.href = P.wa('Hola, vengo del sitio de ' + C.despacho.nombre + ' y tengo una pregunta.');
    a.target = '_blank'; a.rel = 'noopener';
    a.setAttribute('aria-label', 'Escríbenos por WhatsApp');
    a.innerHTML = P.iconoWA;
    document.body.appendChild(a);
  }

  /* ---------- Contenido del inicio que depende del despacho ---------- */
  function inicioLiga() {
    if (P.sitio !== 'pinea') return; // la página del despacho la arma pagina.js
    var arco = !C.despacho.isotipo && P.$('.hero-arco');
    if (arco && !C.despacho.isotipo) arco.innerHTML = P.monograma('monograma-grande');
    else if (arco && C.despacho.isotipo) { var im = P.$('img', arco); if (im) im.src = C.despacho.isotipo; }
    var sobre = C.sobre;
    if (sobre && P.$('#sobre-texto')) {
      if (sobre.titulo) P.$('#t-sobre').textContent = sobre.titulo;
      P.$('#sobre-texto').innerHTML = (sobre.parrafos || []).map(function (p) { return '<p>' + P.esc(p) + '</p>'; }).join('');
    }
    var foto = P.$('#foto-abogada');
    if (foto) foto.alt = C.despacho.abogada || C.despacho.nombre;
  }

  /* ---------- Aviso de liga dañada ---------- */
  function avisoError() {
    if (!CFG.error) return;
    var d = document.createElement('p');
    d.className = 'aviso aviso-alerta aviso-liga';
    d.setAttribute('role', 'alert');
    d.textContent = CFG.error;
    var main = P.$('main');
    if (main) main.insertBefore(d, main.firstChild);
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
  inicioLiga();
  rellenar(document);
  avisoError();

  // Ancla pedida por la liga (#c=…&ir=servicios)
  var ir = CFG.partesHash(location.hash).ir;
  if (esLiga && ir) {
    var dest = document.getElementById(ir);
    if (dest) setTimeout(function () { dest.scrollIntoView(); }, 60);
  }
});
