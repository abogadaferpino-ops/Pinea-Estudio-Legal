/* /encargo/crear — generador de Encargo: 6 pasos, vista previa en vivo y liga final (/encargo/sitio#c=…). */
window.PineaConfigLista.then(function () {
  'use strict';
  var P = window.Pinea, CFG = window.PineaConfig, $ = P.$, $$ = P.$$;
  // Dirección a la que regresa Stripe después del pago (la misma para todos los servicios y abogados)
  var REDIRECCION = 'https://pinea-estudio-legal.vercel.app/encargo/gracias';
  $$('[data-redireccion]').forEach(function (el) { el.textContent = REDIRECCION; });
  var CLAVE = 'pinea_crear_v1';
  var ULTIMO = 6; // último paso con datos; el 7 es «¡Listo!»
  var ENTREGABLES = 'Además, después de la asesoría la Abogada envía al Cliente sus documentos y un resumen de lectura rápida.';
  var HONORIFICOS = /^(lic|licda|licdo|abog|mtra|mtro|dra|dr)\.?\s+/i;

  /* ---------- Catálogos ---------- */
  var ESTILOS = [
    ['clasico', 'Clásico', 'Texto a la izquierda e imagen en arco.'],
    ['portada', 'Portada', 'Tu imagen a todo lo ancho, con el texto encima.'],
    ['dividido', 'Dividido', 'Mitad texto, mitad foto grande, líneas firmes.'],
    ['minimal', 'Minimal', 'Solo texto, mucho espacio, sin fondos de color.']
  ];
  var TIPOS = [
    ['clasica', 'Clásica', 'Playfair + Montserrat'], ['elegante', 'Elegante', 'Cormorant + Lato'],
    ['moderna', 'Moderna', 'DM Serif + DM Sans'], ['sobria', 'Sobria', 'Baskerville + Source Sans'],
    ['contemporanea', 'Contemporánea', 'Sora + Inter'], ['cercana', 'Cercana', 'Lora + Nunito']
  ];
  var PALETAS = [
    ['Marino', { oscuro: '#1c2b3a', acento: '#2f6690', suave: '#d6e4ef', fondo: '#f7fafc' }],
    ['Vino', { oscuro: '#3b1f2b', acento: '#8c2f4b', suave: '#f0dde3', fondo: '#fcf8f9' }],
    ['Terracota', { oscuro: '#3d2b24', acento: '#a94f2a', suave: '#f2dccf', fondo: '#fdf8f4' }],
    ['Esmeralda', { oscuro: '#12332b', acento: '#1f7a5c', suave: '#d3ece2', fondo: '#f6fbf9' }],
    ['Grafito', { oscuro: '#1f1f1f', acento: '#4f5566', suave: '#e4e4e7', fondo: '#ffffff' }],
    ['Dorado', { oscuro: '#2b2620', acento: '#8a6d24', suave: '#efe5cc', fondo: '#fdfbf6' }],
    ['Lavanda', { oscuro: '#2e2a40', acento: '#6b5b95', suave: '#e3def0', fondo: '#faf9fd' }]
  ];
  var COLORES = [['acento', 'Principal', 'botones y detalles'], ['oscuro', 'Texto', 'y fondos oscuros'], ['suave', 'Secciones', 'fondos suaves'], ['fondo', 'Fondo', 'general']];
  var IMGS = {
    logo: { label: 'Logo', ayuda: 'Con fondo transparente (PNG) se ve mejor. Si no tienes, usamos tus iniciales.', max: 400, q: 0.85, alfa: true, contener: true },
    portada: { label: 'Imagen principal de la portada', ayuda: 'Una foto tuya, de tu despacho o de tu ciudad. La usan los estilos Clásico, Portada y Dividido.', max: 900, q: 0.5 },
    foto: { label: 'Tu foto (sección «Sobre ti»)', ayuda: 'Vertical y con buena luz.', max: 480, q: 0.6 }
  };
  var IMG_GALERIA = { label: 'Imagen', ayuda: 'Horizontal se ve mejor.', max: 640, q: 0.5 };
  var NOMBRES = { 'como-funciona': 'Cómo funciona', servicios: 'Servicios', sobre: 'Sobre ti', galeria: 'Galería de imágenes',
    testimonios: 'Testimonios', preguntas: 'Preguntas frecuentes', contacto: 'Contacto', cierre: 'Cierre (invitación final)' };
  function seccionesDef() {
    return [
      { id: 'como-funciona', activa: true, menu: 'Cómo funciona', etiqueta: 'Cómo funciona', titulo: 'Tres pasos, sin vueltas.', intro: 'Así sabes desde el principio cuánto pagas, cuándo hablamos y qué te llevas.' },
      { id: 'servicios', activa: true, menu: 'Servicios', etiqueta: 'Servicios', titulo: '¿Qué necesitas resolver?', intro: 'Si tiene precio, contratas en línea; si depende de tu caso, te cotizamos sin costo.' },
      { id: 'sobre', activa: true, menu: 'Sobre mí', etiqueta: 'Quién te atiende', titulo: '', intro: '' },
      { id: 'galeria', activa: false, menu: 'Despacho', etiqueta: 'Nuestro despacho', titulo: 'Un espacio para atenderte.', intro: '' },
      { id: 'testimonios', activa: false, menu: 'Testimonios', etiqueta: 'Testimonios', titulo: 'Lo que dicen mis clientes.', intro: '' },
      { id: 'preguntas', activa: true, menu: 'Preguntas', etiqueta: 'Preguntas frecuentes', titulo: 'Antes de contratar.', intro: '' },
      { id: 'contacto', activa: false, menu: 'Contacto', etiqueta: 'Contacto', titulo: 'Hablemos.', intro: 'Escríbeme y te respondo en horario de oficina.' },
      { id: 'cierre', activa: true, menu: '', etiqueta: 'Siguiente paso', titulo: 'Empieza con una asesoría.', intro: 'Sal con claridad sobre lo que necesitas y cuánto cuesta.' }
    ];
  }
  function preguntasDef() {
    return [
      { p: '¿Los precios incluyen IVA?', r: 'Sí. Todos los precios que ves ya incluyen IVA: lo que aparece en pantalla es lo que pagas.' },
      { p: '¿Puedo reprogramar mi asesoría?', r: '' },
      { p: '¿Qué pasa después de pagar?', r: 'Te mostramos la liga para agendar tu asesoría. Después de la asesoría te enviamos tus documentos por correo.' },
      { p: '¿Atienden a distancia?', r: 'Sí. Las asesorías son por videollamada y los documentos llegan a tu correo.' },
      { p: '¿La asesoría garantiza un resultado?', r: 'No. Te damos la mejor orientación posible con la información que compartes, pero ningún abogado puede prometer un resultado.' }
    ];
  }
  function pasosDef() {
    return [
      { titulo: 'Eliges y pagas', texto: 'Con tarjeta o transferencia. El precio ya incluye IVA, sin sorpresas.' },
      { titulo: 'Agendas tu asesoría', texto: 'Escoges el horario que te acomode y platicamos por videollamada.' },
      { titulo: 'Recibes tus documentos', texto: 'Por escrito y en palabras claras, para que sepas qué hacer.' }
    ];
  }

  /* ---------- Utilidades ---------- */
  function limpio(s) { return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); }
  function limpioLineas(s) { return String(s == null ? '' : s).replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim(); }
  function digitos(s) { return String(s || '').replace(/\D/g, ''); }
  function entero(v, ceroValido) {
    var t = String(v == null ? '' : v).replace(/[\s,$]/g, '');
    if (!/^\d{1,7}$/.test(t)) return null;
    var n = parseInt(t, 10);
    return n > 0 || (ceroValido && n === 0) ? n : null;
  }
  function pend(v) { return P.pendiente(v) ? '' : String(v); }
  function uid() { return Math.random().toString(36).slice(2, 8); }
  function slug(t) {
    return limpio(t).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
      .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40) || 'servicio';
  }
  function copia(x) { return JSON.parse(JSON.stringify(x)); }
  function idDe(path) { return 'p-' + path.replace(/\./g, '-'); }
  function getPath(o, path) { return path.split('.').reduce(function (a, k) { return a == null ? undefined : a[k]; }, o); }
  function setPath(o, path, v) {
    var ks = path.split('.'), last = ks.pop();
    var t = ks.reduce(function (a, k) { return a == null ? a : a[k]; }, o);
    if (t) t[last] = v;
  }
  function imagenValida(v) { return !v || /^https:\/\/\S+\.\S+$/.test(v) || /^data:image\/(webp|png|jpeg);base64,/.test(v); }
  function kb(dataUrl) { return Math.round(dataUrl.length * 0.75 / 1024); }

  /* ---------- Colores ---------- */
  function rgb(h) { h = h.replace('#', ''); return [0, 2, 4].map(function (i) { return parseInt(h.substr(i, 2), 16); }); }
  function hex(c) { return '#' + c.map(function (x) { return ('0' + Math.round(x).toString(16)).slice(-2); }).join(''); }
  function mezcla(a, b, t) { var A = rgb(a), B = rgb(b); return hex(A.map(function (x, i) { return x + (B[i] - x) * t; })); }
  function lum(h) {
    return rgb(h).map(function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); })
      .reduce(function (s, v, i) { return s + v * [0.2126, 0.7152, 0.0722][i]; }, 0);
  }
  function contraste(a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
  function colorValido(c) { return /^#[0-9a-f]{6}$/i.test(c); }
  function paleta(c) {
    if (!colorValido(c)) c = '#2f6690';
    return { oscuro: mezcla(c, '#1c1d18', 0.58), acento: c.toLowerCase(), suave: mezcla(c, '#ffffff', 0.6), fondo: mezcla(c, '#ffffff', 0.95) };
  }

  /* ---------- Imágenes: se achican en el navegador antes de guardarlas ---------- */
  function comprimir(file, op) {
    return new Promise(function (ok, no) {
      if (!file || !/^image\//.test(file.type)) return no(new Error('Ese archivo no es una imagen. Elige una foto JPG, PNG o WEBP.'));
      if (file.size > 25e6) return no(new Error('La imagen pesa más de 25 MB. Elige una más ligera.'));
      var url = URL.createObjectURL(file), img = new Image();
      img.onload = function () {
        var w = img.naturalWidth, h = img.naturalHeight, k = Math.min(1, op.max / Math.max(w, h));
        var c = document.createElement('canvas');
        c.width = Math.max(1, Math.round(w * k)); c.height = Math.max(1, Math.round(h * k));
        var x = c.getContext('2d');
        if (!op.alfa) { x.fillStyle = '#ffffff'; x.fillRect(0, 0, c.width, c.height); }
        x.drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        var d = c.toDataURL('image/webp', op.q);
        if (d.indexOf('data:image/webp') !== 0) d = op.alfa ? c.toDataURL('image/png') : c.toDataURL('image/jpeg', op.q);
        ok(d);
      };
      img.onerror = function () { URL.revokeObjectURL(url); no(new Error('No pudimos leer esa imagen. Prueba con otra (JPG o PNG).')); };
      img.src = url;
    });
  }

  /* ---------- Estado ---------- */
  function nuevoServicio(o) {
    var s = { uid: uid(), nombre: '', categoria: '', descripcion: '', recibe: '', tipoPrecio: 'fijo', precio: '', precioDesde: '', stripe: '', unidad: '',
      rangos: [{ min: '1', max: '5', precio: '', stripe: '' }] };
    Object.keys(o || {}).forEach(function (k) { s[k] = o[k]; });
    return s;
  }
  function inicial() {
    return {
      genero: 'f', nombre: '', despacho: '', cedula: '', ciudad: '', whatsapp: '', correo: '', instagram: '', horario: '',
      estilo: 'clasico', tipografia: 'clasica', botones: 'redondos', vistaServicios: 'tarjetas',
      colores: copia(PALETAS[0][1]), logo: '', portada: '', foto: '',
      hero: { etiqueta: '', titulo: '', texto: '', boton: 'Elige tu servicio', boton2: 'Agenda tu asesoría', notas: ['IVA incluido', 'Atención a distancia', 'Todo por escrito'] },
      secciones: seccionesDef(), pasos: pasosDef(), sobreTexto: '', galeria: [], testimonios: [], preguntas: preguntasDef(),
      servicios: [nuevoServicio({ nombre: 'Asesoría legal de 30 minutos',
        descripcion: 'Revisamos tu caso contigo en una videollamada de 30 minutos.',
        recibe: 'Orientación clara y un resumen por escrito con tus siguientes pasos.', precio: '600' })],
      formspree: '', agenda: '', banco: '', titular: '', clabe: '',
      reprogVeces: '1', reprogHoras: '24', entregables: ENTREGABLES, nombreLegal: '', domicilio: '', jurisdiccion: '', revisado: false
    };
  }
  /* Asegura que estén todas las secciones (borradores o ligas de una versión anterior) */
  function completarSecciones(lista) {
    var def = seccionesDef(), ids = (lista || []).map(function (s) { return s.id; });
    var r = (lista || []).filter(function (s) { return NOMBRES[s.id]; }).map(function (s) {
      var d = def.filter(function (x) { return x.id === s.id; })[0];
      Object.keys(d).forEach(function (k) { if (s[k] == null) s[k] = d[k]; });
      return s;
    });
    def.forEach(function (d) { if (ids.indexOf(d.id) < 0) { if (d.id !== 'servicios' && d.id !== 'cierre') d.activa = false; r.push(d); } });
    return r;
  }
  function migrar(e) {
    if (e.color) { if (!e.colores || !e._colores) e.colores = paleta(e.color); delete e.color; }
    e._colores = true;
    e.secciones = completarSecciones(e.secciones);
    e.hero = e.hero || inicial().hero;
    e.hero.notas = (e.hero.notas || []).concat(['', '', '']).slice(0, 3);
    e.pasos = e.pasos || [];
    while (e.pasos.length < 3) e.pasos.push({ titulo: '', texto: '' });
    ['galeria', 'testimonios'].forEach(function (k) { e[k] = e[k] || []; });
    e.preguntas = e.preguntas || preguntasDef();
    return e;
  }
  var est = inicial(), paso = 1, fallos = {};

  function guardar() {
    try { localStorage.setItem(CLAVE, JSON.stringify(est)); }
    catch (e) { $('#vista-estado').textContent = 'Tu navegador ya no tiene espacio para guardar el borrador (las imágenes pesan). Tus cambios siguen en esta pestaña.'; }
  }
  function desdeLocal() {
    try {
      var x = JSON.parse(localStorage.getItem(CLAVE));
      if (x && x.servicios) { var e = inicial(); Object.keys(x).forEach(function (k) { e[k] = x[k]; }); return migrar(e); }
    } catch (e) {}
    return migrar(inicial());
  }
  /* Configuración (de una liga) → estado del formulario, para editar */
  function deconstruir(cfg) {
    var e = inicial(), d = cfg.despacho || {}, c = cfg.contacto || {}, en = cfg.encargo || {}, i = cfg.integraciones || {}, sp = cfg.spei || {}, g = cfg.pagina;
    e.genero = en.genero === 'm' ? 'm' : 'f';
    e.nombre = d.abogada || ''; e.despacho = d.nombre && d.nombre !== d.abogada ? d.nombre : '';
    e.cedula = d.cedula || ''; e.ciudad = d.ciudad || '';
    e.whatsapp = String(c.whatsapp || '').replace(/^52/, ''); e.correo = c.correo || ''; e.instagram = c.instagram || ''; e.horario = c.horario || '';
    e.logo = d.logo || ''; e.foto = d.foto && !/foto-abogada\.svg$/.test(d.foto) ? d.foto : '';
    if (cfg.colores && colorValido(cfg.colores.acento || '')) {
      e.colores = { acento: cfg.colores.acento, oscuro: cfg.colores.oscuro, suave: cfg.colores.suave, fondo: cfg.colores.fondo };
    }
    if (g) {
      ['estilo', 'tipografia', 'botones', 'vistaServicios'].forEach(function (k) { if (g[k]) e[k] = g[k]; });
      if (g.hero) { Object.keys(e.hero).forEach(function (k) { if (g.hero[k] != null) e.hero[k] = copia(g.hero[k]); }); e.portada = g.hero.imagen || ''; }
      if (g.secciones) e.secciones = copia(g.secciones);
      if (g.pasos) e.pasos = copia(g.pasos);
      e.sobreTexto = g.sobreTexto || '';
      e.galeria = copia(g.galeria || []); e.testimonios = copia(g.testimonios || []); e.preguntas = copia(g.preguntas || []);
    } else if (cfg.sobre) {
      e.sobreTexto = (cfg.sobre.parrafos || []).join('\n\n');
    }
    e.servicios = (cfg.servicios || []).map(function (s) {
      var cat = (cfg.categorias || []).filter(function (c) { return c.id === s.categoria; })[0];
      return nuevoServicio({ nombre: s.nombre || '', descripcion: s.hacemos || '', recibe: s.recibes || '',
        categoria: cat && (cfg.categorias || []).length > 1 ? cat.nombre : '', unidad: s.etiquetaUnidad && s.etiquetaUnidad !== 'trabajadores' ? s.etiquetaUnidad : '',
        tipoPrecio: s.tipo === 'cotizacion' ? 'cotizacion' : (s.rangos ? 'rangos' : 'fijo'),
        precio: s.precio ? String(s.precio) : '', precioDesde: s.precioDesde ? String(s.precioDesde) : '', stripe: pend(s.stripe),
        rangos: s.rangos ? s.rangos.map(function (r) { return { min: String(r.min), max: String(r.max), precio: String(r.precio), stripe: pend(r.stripe) }; })
          : [{ min: '1', max: '5', precio: '', stripe: '' }] });
    });
    if (!e.servicios.length) e.servicios = [nuevoServicio()];
    e.formspree = pend(i.formspree); e.agenda = pend(i.agenda);
    e.banco = sp.banco || ''; e.titular = sp.titular || ''; e.clabe = sp.clabe || '';
    var rp = en.reprogramacion || {};
    e.reprogVeces = String(rp.veces == null ? 1 : rp.veces); e.reprogHoras = String(rp.horas || 24);
    e.entregables = en.entregables || ENTREGABLES; e.nombreLegal = en.nombreLegal || '';
    e.domicilio = en.domicilio && en.domicilio !== '[DOMICILIO]' ? en.domicilio : '';
    e.jurisdiccion = en.jurisdiccion || ''; e.revisado = !!en.revisado;
    return migrar(e);
  }

  /* ---------- Textos sugeridos (lo que se usa si dejan el campo vacío) ---------- */
  function sinHonorifico(n) { return limpio(n).replace(HONORIFICOS, ''); }
  function primerNombre() { return sinHonorifico(est.nombre).split(' ')[0] || 'Ana'; }
  function ciudadTxt() { return limpio(est.ciudad) || 'tu ciudad'; }
  function sugerido() {
    var abog = est.genero === 'm' ? 'Abogado' : 'Abogada';
    return {
      etiqueta: abog + ' en ' + ciudadTxt(),
      titulo: 'Asesoría legal clara, con precio desde el principio.',
      texto: 'Te ayudo a resolver tus asuntos legales en ' + ciudadTxt() + '. Contratas desde tu celular, sabes cuánto pagas y qué vas a recibir.',
      sobreTitulo: 'Hola, soy ' + primerNombre() + '.',
      sobreTexto: 'Acompaño a personas y negocios de ' + ciudadTxt() + ' con servicios legales claros y precios publicados.\n\n' +
        'Contratas en línea, agendas tu asesoría y recibes tus documentos por escrito, sin vueltas.\n\n' +
        'Te explico todo en palabras claras, para que tomes decisiones con información.'
    };
  }

  /* ---------- Estado → configuración ---------- */
  function prefijo(nombre) {
    var p = sinHonorifico(nombre).normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase()
      .split(/[^A-Z]+/).filter(function (w) { return w && !/^(DE|DEL|LA|LOS|LAS|Y)$/.test(w); });
    var r = p.map(function (w) { return w.charAt(0); }).join('').slice(0, 3);
    return r.length >= 2 ? r : 'FOL';
  }
  function construir() {
    var nombre = limpio(est.nombre) || 'Tu nombre';
    var desp = limpio(est.despacho) || nombre;
    var ciudad = limpio(est.ciudad) || 'Tu ciudad';
    var w = digitos(est.whatsapp); if (w.length === 10) w = '52' + w;
    var titulo = est.genero === 'm' ? 'Abogado' : 'Abogada';
    var sg = sugerido();
    var ids = {}, cats = [], catIds = {};
    function categoriaDe(nombreCat) {
      var n = limpio(nombreCat) || 'Servicios', id = slug(n);
      if (!catIds[id]) { catIds[id] = true; cats.push({ id: id, nombre: n, intro: '' }); }
      return id;
    }
    var servicios = est.servicios.map(function (s) {
      var base = slug(s.nombre), id = base, n = 2;
      while (ids[id]) id = base + '-' + (n++);
      ids[id] = true;
      var o = { id: id, tipo: s.tipoPrecio === 'cotizacion' ? 'cotizacion' : 'compra', categoria: categoriaDe(s.categoria),
        nombre: limpio(s.nombre) || 'Servicio', hacemos: limpio(s.descripcion), recibes: limpio(s.recibe) };
      if (s.tipoPrecio === 'fijo') { o.precio = entero(s.precio) || 0; o.stripe = limpio(s.stripe) || 'PENDIENTE'; }
      if (s.tipoPrecio === 'rangos') {
        o.etiquetaUnidad = limpio(s.unidad) || 'trabajadores';
        o.rangos = s.rangos.map(function (r) {
          return { min: entero(r.min, true) || 0, max: entero(r.max, true) || 0, precio: entero(r.precio) || 0, stripe: limpio(r.stripe) || 'PENDIENTE' };
        });
      }
      if (s.tipoPrecio === 'cotizacion' && entero(s.precioDesde)) o.precioDesde = entero(s.precioDesde);
      return o;
    });
    var col = est.colores, colOk = ['acento', 'oscuro', 'suave', 'fondo'].every(function (k) { return colorValido(col[k] || ''); });
    var h = est.hero;
    return {
      despacho: { nombre: desp, abogada: nombre, firma: nombre + ' · ' + (desp !== nombre ? desp : titulo),
        cedula: limpio(est.cedula), ciudad: ciudad, zonas: ciudad, sitioWeb: location.origin,
        logo: est.logo || '', logoClaro: '', isotipo: '', patron: '', foto: est.foto || 'assets/img/foto-abogada.svg' },
      contacto: { whatsapp: w, correo: limpio(est.correo), instagram: limpio(est.instagram).replace(/^@/, ''), horario: limpio(est.horario) },
      colores: colOk ? { oscuro: col.oscuro, acento: col.acento, suave: col.suave, fondo: col.fondo } : paleta(col.acento),
      integraciones: { formspree: limpio(est.formspree) || 'PENDIENTE', agenda: limpio(est.agenda) || 'PENDIENTE', stripeModoPrueba: true },
      spei: { activo: digitos(est.clabe).length === 18, banco: limpio(est.banco), titular: limpio(est.titular),
        clabe: digitos(est.clabe), prefijoFolio: prefijo(desp) },
      secciones: { testimonios: false, franjaCrear: false },
      pagina: {
        estilo: est.estilo, tipografia: est.tipografia, botones: est.botones, vistaServicios: est.vistaServicios,
        hero: { etiqueta: limpio(h.etiqueta) || sg.etiqueta, titulo: limpio(h.titulo) || sg.titulo, texto: limpio(h.texto) || sg.texto,
          boton: limpio(h.boton) || 'Elige tu servicio', boton2: limpio(h.boton2) || 'Agenda tu asesoría',
          notas: h.notas.map(limpio).filter(Boolean), imagen: est.portada || '' },
        secciones: est.secciones.map(function (s) {
          return { id: s.id, activa: !!s.activa, menu: limpio(s.menu), etiqueta: limpio(s.etiqueta),
            titulo: limpio(s.titulo) || (s.id === 'sobre' ? sg.sobreTitulo : NOMBRES[s.id]), intro: limpio(s.intro) };
        }),
        pasos: est.pasos.map(function (p) { return { titulo: limpio(p.titulo), texto: limpio(p.texto) }; }).filter(function (p) { return p.titulo; }),
        sobreTexto: limpioLineas(est.sobreTexto) || sg.sobreTexto,
        galeria: est.galeria.filter(function (g) { return g.src; }).map(function (g) { return { src: g.src, pie: limpio(g.pie) }; }),
        testimonios: est.testimonios.filter(function (t) { return limpio(t.texto) && limpio(t.autor); })
          .map(function (t) { return { texto: limpio(t.texto), autor: limpio(t.autor), negocio: limpio(t.negocio) }; }),
        preguntas: est.preguntas.filter(function (q) { return limpio(q.p); }).map(function (q) { return { p: limpio(q.p), r: limpioLineas(q.r) }; })
      },
      encargo: { revisado: !!est.revisado, version: '1.0', genero: est.genero,
        nombreLegal: limpio(est.nombreLegal) || sinHonorifico(nombre), domicilio: limpio(est.domicilio) || '[DOMICILIO]',
        jurisdiccion: limpio(est.jurisdiccion) || ciudad, zonaHoraria: 'America/Mexico_City',
        reprogramacion: { veces: parseInt(est.reprogVeces, 10) || 0, horas: entero(est.reprogHoras) || 24 },
        entregables: limpio(est.entregables) || ENTREGABLES },
      categorias: cats.length ? cats : [{ id: 'servicios', nombre: 'Servicios', intro: '' }],
      servicios: servicios
    };
  }

  /* ---------- Validación ---------- */
  function validar(n) {
    var e = [];
    function err(id, msg) { e.push({ id: id, msg: msg }); }
    if (n === 1) {
      if (limpio(est.nombre).length < 3) err('f-nombre', 'Escribe tu nombre (al menos 3 letras).');
      if (!/^\d{7,8}$/.test(limpio(est.cedula))) err('f-cedula', 'La cédula profesional tiene 7 u 8 dígitos, sin espacios ni guiones.');
      if (limpio(est.ciudad).length < 3) err('f-ciudad', 'Escribe tu ciudad.');
      var w = digitos(est.whatsapp);
      if (!(w.length === 10 || (w.length === 12 && w.indexOf('52') === 0))) err('f-whatsapp', 'Escribe tu WhatsApp a 10 dígitos, sin lada internacional.');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(limpio(est.correo))) err('f-correo', 'Revisa tu correo: debe verse como nombre@dominio.com.');
      if (est.instagram && !/^@?[A-Za-z0-9._]{1,30}$/.test(limpio(est.instagram))) err('f-instagram', 'Usuario de Instagram no válido: solo letras, números, punto y guion bajo.');
      if (limpio(est.horario).length > 80) err('f-horario', 'El horario es muy largo: déjalo en una línea (máximo 80 caracteres).');
    }
    if (n === 2) {
      var c = est.colores, malos = COLORES.filter(function (k) { return !colorValido(c[k[0]] || ''); });
      if (malos.length) err('c-' + malos[0][0] + '-hex', 'Escribe el color «' + malos[0][1] + '» como #RRGGBB, por ejemplo #2f6690.');
      else {
        if (contraste(c.acento, c.fondo) < 3) err('c-acento-hex', 'El color principal se parece mucho al fondo: el texto de los botones no se leería. Elige un principal más oscuro o un fondo más claro.');
        if (contraste(c.oscuro, c.fondo) < 4.5) err('c-oscuro-hex', 'El color de texto se lee poco sobre el fondo. Elige un texto más oscuro.');
        if (contraste(c.oscuro, c.suave) < 4.5) err('c-suave-hex', 'El texto se lee poco sobre el color de secciones. Elige un color de secciones más claro.');
      }
      Object.keys(IMGS).forEach(function (k) {
        if (!imagenValida(est[k])) err('img-' + k, IMGS[k].label + ': la liga debe empezar con https:// y abrir directo la imagen.');
        else if (fallos[k]) err('img-' + k, IMGS[k].label + ': no pudimos abrir esa imagen. Revisa la liga o súbela desde tu dispositivo.');
      });
    }
    if (n === 3) {
      var act = function (id) { return est.secciones.some(function (s) { return s.id === id && s.activa; }); };
      var idx = function (id) { return est.secciones.map(function (s) { return s.id; }).indexOf(id); };
      if (!act('servicios')) err(idDe('secciones.' + idx('servicios') + '.activa'), 'Deja visible la sección «Servicios»: ahí tus clientes eligen y contratan.');
      est.secciones.forEach(function (s, i) {
        if (s.activa && s.id !== 'cierre' && limpio(s.menu).length > 22) err(idDe('secciones.' + i + '.menu'), NOMBRES[s.id] + ': el nombre en el menú debe ser corto (máximo 22 caracteres).');
        if (s.activa && s.id !== 'sobre' && !limpio(s.titulo)) err(idDe('secciones.' + i + '.titulo'), NOMBRES[s.id] + ': escribe un título.');
      });
      if (act('como-funciona') && !est.pasos.some(function (p) { return limpio(p.titulo); })) err(idDe('pasos.0.titulo'), 'Cómo funciona: escribe al menos un paso, o desactiva la sección.');
      est.pasos.forEach(function (p, i) { if (act('como-funciona') && limpio(p.texto) && !limpio(p.titulo)) err(idDe('pasos.' + i + '.titulo'), 'Cómo funciona: el paso ' + (i + 1) + ' tiene texto pero no título.'); });
      if (act('testimonios')) {
        if (!est.testimonios.some(function (t) { return limpio(t.texto) && limpio(t.autor); }))
          err(est.testimonios.length ? idDe('testimonios.0.texto') : 'agregar-testimonios', 'Testimonios: agrega al menos uno con texto y nombre, o desactiva la sección.');
        est.testimonios.forEach(function (t, i) {
          if (limpio(t.texto) && !limpio(t.autor)) err(idDe('testimonios.' + i + '.autor'), 'Testimonio ' + (i + 1) + ': escribe quién lo dice.');
          if (!limpio(t.texto) && limpio(t.autor)) err(idDe('testimonios.' + i + '.texto'), 'Testimonio ' + (i + 1) + ': escribe lo que dijo tu cliente.');
        });
      }
      if (act('preguntas')) {
        if (!est.preguntas.some(function (q) { return limpio(q.p); }))
          err(est.preguntas.length ? idDe('preguntas.0.p') : 'agregar-preguntas', 'Preguntas frecuentes: agrega al menos una, o desactiva la sección.');
        est.preguntas.forEach(function (q, i) {
          if (!limpio(q.p) && limpio(q.r)) err(idDe('preguntas.' + i + '.p'), 'Pregunta ' + (i + 1) + ': tiene respuesta pero falta la pregunta.');
          if (limpio(q.p) && !limpio(q.r) && !/reprogram/i.test(q.p)) err(idDe('preguntas.' + i + '.r'), 'Pregunta ' + (i + 1) + ': escribe la respuesta.');
        });
      }
      if (act('galeria') && !est.galeria.some(function (g) { return g.src; }))
        err(est.galeria.length ? 'img-galeria-0' : 'agregar-galeria', 'Galería: agrega al menos una imagen, o desactiva la sección.');
      est.galeria.forEach(function (g, i) {
        if (!imagenValida(g.src)) err('img-galeria-' + i, 'Galería, imagen ' + (i + 1) + ': la liga debe empezar con https://');
        else if (fallos['galeria-' + i]) err('img-galeria-' + i, 'Galería, imagen ' + (i + 1) + ': no pudimos abrir esa imagen.');
      });
    }
    if (n === 4) {
      if (!est.servicios.length) err('btn-agregar', 'Agrega al menos un servicio.');
      est.servicios.forEach(function (s, i) {
        var b = 's-' + s.uid, nom = 'Servicio ' + (i + 1);
        if (limpio(s.nombre).length < 3) err(b + '-nombre', nom + ': escribe el nombre del servicio.');
        if (limpio(s.descripcion).length < 10) err(b + '-descripcion', nom + ': describe en una línea qué haces (al menos 10 caracteres).');
        if (limpio(s.recibe).length < 5) err(b + '-recibe', nom + ': escribe qué recibe tu cliente.');
        if (s.tipoPrecio === 'fijo' && !entero(s.precio)) err(b + '-precio', nom + ': escribe el precio con IVA, solo números (ej. 580).');
        if (s.tipoPrecio === 'cotizacion' && limpio(s.precioDesde) && !entero(s.precioDesde)) err(b + '-desde', nom + ': el precio «desde» debe ser un número, o déjalo vacío.');
        if (s.tipoPrecio === 'rangos') {
          if (!s.rangos.length) err(b + '-mas-rango', nom + ': agrega al menos un rango.');
          var prev = null;
          s.rangos.forEach(function (r, j) {
            var rb = 'r-' + s.uid + '-' + j, min = entero(r.min), max = entero(r.max), et = nom + ', rango ' + (j + 1);
            if (min === null) err(rb + '-min', et + ': «de» debe ser un número desde 1.');
            else if (prev !== null && min !== prev + 1) err(rb + '-min', et + ': debe empezar en ' + (prev + 1) + ', justo después del rango anterior.');
            if (max === null || (min !== null && max < min)) err(rb + '-max', et + ': «a» debe ser un número mayor o igual que «de».');
            if (!entero(r.precio)) err(rb + '-precio', et + ': escribe el precio con IVA, solo números.');
            if (max !== null) prev = max;
          });
        }
      });
    }
    if (n === 5) {
      if (est.formspree && !/^https:\/\/formspree\.io\/f\/[A-Za-z0-9]+\/?$/.test(limpio(est.formspree))) err('f-formspree', 'La liga de Formspree se ve así: https://formspree.io/f/abcd1234');
      if (est.agenda && !/^https:\/\/\S+\.\S+$/.test(limpio(est.agenda))) err('f-agenda', 'La liga de tu agenda debe empezar con https://');
      var reStripe = /^https:\/\/(buy|checkout)\.stripe\.com\/\S+$/;
      est.servicios.forEach(function (s) {
        if (s.tipoPrecio === 'fijo' && s.stripe && !reStripe.test(limpio(s.stripe))) err('l-' + s.uid, s.nombre + ': la liga de Stripe empieza con https://buy.stripe.com/');
        if (s.tipoPrecio === 'rangos') s.rangos.forEach(function (r, j) {
          if (r.stripe && !reStripe.test(limpio(r.stripe))) err('l-' + s.uid + '-' + j, s.nombre + ' (' + r.min + '–' + r.max + '): la liga de Stripe empieza con https://buy.stripe.com/');
        });
      });
      if (est.banco || est.titular || est.clabe) {
        if (digitos(est.clabe).length !== 18) err('f-clabe', 'La CLABE tiene exactamente 18 dígitos.');
        if (limpio(est.banco).length < 2) err('f-banco', 'Escribe el nombre del banco.');
        if (limpio(est.titular).length < 3) err('f-titular', 'Escribe el nombre del titular de la cuenta.');
      }
    }
    if (n === 6) {
      var hh = entero(est.reprogHoras);
      if (est.reprogVeces !== '0' && (hh === null || hh > 168)) err('f-reprog-horas', 'Escribe las horas de anticipación: un número entre 1 y 168.');
      if (limpio(est.entregables).length < 10) err('f-entregables', 'Describe qué entregas después de la asesoría (al menos una línea).');
      if (est.nombreLegal && limpio(est.nombreLegal).length < 5) err('f-nombre-legal', 'Escribe tu nombre legal completo, o déjalo vacío para usar el del paso 1.');
      if (limpio(est.domicilio).length < 10) err('f-domicilio', 'Escribe tu domicilio completo: calle, número, colonia y ciudad. Va en tu carta y tu aviso de privacidad.');
    }
    return e;
  }

  function limpiarErrores() {
    $$('.paso-crear .error').forEach(function (x) { x.textContent = ''; });
    $$('.paso-crear [aria-invalid="true"]').forEach(function (x) { x.setAttribute('aria-invalid', 'false'); });
    $('#errores').classList.add('oculto');
  }
  function mostrarErrores(e) {
    limpiarErrores();
    e.forEach(function (x) {
      var el = document.getElementById(x.id), sp = document.getElementById(x.id + '-error');
      if (el) { el.setAttribute('aria-invalid', 'true'); var dt = el.closest('details'); if (dt) dt.open = true; }
      if (sp) sp.textContent = x.msg;
    });
    var box = $('#errores');
    box.innerHTML = '<strong>' + (e.length === 1 ? 'Falta corregir 1 dato:' : 'Faltan corregir ' + e.length + ' datos:') + '</strong><ul>' +
      e.map(function (x) { return '<li><a href="#" data-foco="' + x.id + '">' + P.esc(x.msg) + '</a></li>'; }).join('') + '</ul>';
    box.classList.remove('oculto');
    box.focus();
    box.scrollIntoView({ block: 'center' });
  }
  $('#errores').addEventListener('click', function (ev) {
    var a = ev.target.closest('[data-foco]');
    if (!a) return;
    ev.preventDefault();
    var el = document.getElementById(a.dataset.foco);
    if (el) { var dt = el.closest('details'); if (dt) dt.open = true; el.focus(); el.scrollIntoView({ block: 'center' }); }
  });

  /* ---------- Piezas de formulario ---------- */
  function campo(id, etiqueta, valor, datos, extra) {
    return '<div class="campo"><label for="' + id + '">' + etiqueta + '</label>' +
      '<input id="' + id + '" type="text" value="' + P.esc(valor) + '" ' + datos + ' ' + (extra || '') + ' aria-describedby="' + id + '-error">' +
      '<span class="error" id="' + id + '-error"></span></div>';
  }
  function area(id, etiqueta, valor, datos, ph, filas) {
    return '<div class="campo"><label for="' + id + '">' + etiqueta + '</label>' +
      '<textarea id="' + id + '" rows="' + (filas || 2) + '" ' + datos + ' placeholder="' + P.esc(ph || '') + '" aria-describedby="' + id + '-error">' + P.esc(valor) + '</textarea>' +
      '<span class="error" id="' + id + '-error"></span></div>';
  }
  function txtPath(path, etiqueta, ph, max) {
    return campo(idDe(path), etiqueta, getPath(est, path) || '', 'data-path="' + path + '"', 'maxlength="' + (max || 120) + '" placeholder="' + P.esc(ph || '') + '"');
  }
  function areaPath(path, etiqueta, ph, filas) {
    return area(idDe(path), etiqueta, getPath(est, path) || '', 'data-path="' + path + '"', ph, filas);
  }

  /* ---------- Imágenes ---------- */
  function opImagen(key) { return key.indexOf('galeria-') === 0 ? IMG_GALERIA : IMGS[key]; }
  function leerImagen(key) { return key.indexOf('galeria-') === 0 ? (est.galeria[+key.slice(8)] || {}).src || '' : est[key] || ''; }
  function ponerImagen(key, v) { if (key.indexOf('galeria-') === 0) est.galeria[+key.slice(8)].src = v; else est[key] = v; }
  function campoImagen(key) {
    var op = opImagen(key), valor = leerImagen(key), id = 'img-' + key, subida = valor.indexOf('data:') === 0;
    return '<div class="imagen-campo" data-imagen="' + key + '">' +
      '<span class="etiqueta">' + P.esc(op.label) + '</span>' +
      '<div class="imagen-fila"><div class="imagen-vista' + (op.contener ? ' contener' : '') + '"' +
        (valor ? ' style="background-image:url(&quot;' + P.esc(valor) + '&quot;)"' : '') + '>' + (valor ? '' : 'Sin imagen') + '</div>' +
        '<div style="display:grid;gap:4px;flex:1 1 180px">' +
          '<label class="btn btn-borde btn-chico btn-subir" for="' + id + '-archivo">' + (valor ? 'Cambiar imagen' : 'Subir imagen') + '</label>' +
          '<input type="file" id="' + id + '-archivo" accept="image/*" data-subir="' + key + '">' +
          (valor ? '<button type="button" class="btn-texto" data-quitar-img="' + key + '" style="justify-self:start">Quitar imagen</button>' : '') +
        '</div></div>' +
      '<label class="ayuda" for="' + id + '" style="margin:0">O pega la liga de una imagen que ya esté en internet:</label>' +
      '<input id="' + id + '" type="url" inputmode="url" data-img-url="' + key + '" value="' + (subida ? '' : P.esc(valor)) + '" placeholder="https://…" aria-describedby="' + id + '-ayuda ' + id + '-error">' +
      '<span class="ayuda" id="' + id + '-ayuda">' + P.esc(op.ayuda) + (subida ? ' Imagen subida: ' + kb(valor) + ' KB.' : '') + '</span>' +
      '<span class="error" id="' + id + '-error"></span></div>';
  }
  function renderImagen(key) {
    if (key.indexOf('galeria-') === 0) { renderSecciones(); return; }
    var el = $('[data-imagen="' + key + '"]');
    if (el) el.outerHTML = campoImagen(key);
  }
  var tImg = {};
  function revisarUrl(key) {
    fallos[key] = false;
    clearTimeout(tImg[key]);
    var url = leerImagen(key);
    if (!/^https:\/\/\S+\.\S+$/.test(url)) return;
    tImg[key] = setTimeout(function () {
      var img = new Image(), sp = document.getElementById('img-' + key + '-error'), vista = $('[data-imagen="' + key + '"] .imagen-vista');
      img.onload = function () {
        fallos[key] = false; if (sp) sp.textContent = '';
        if (vista) { vista.style.backgroundImage = 'url("' + url + '")'; vista.textContent = ''; }
      };
      img.onerror = function () { fallos[key] = true; if (sp) sp.textContent = 'No pudimos abrir esa imagen. Revisa que la liga abra directo la imagen.'; };
      img.src = url;
    }, 500);
  }
  var form = $('#form-crear');
  form.addEventListener('change', function (ev) {
    var el = ev.target;
    if (!el.dataset.subir) return;
    var key = el.dataset.subir, f = el.files && el.files[0];
    if (!f) return;
    var sp = document.getElementById('img-' + key + '-error');
    if (sp) sp.textContent = 'Preparando imagen…';
    comprimir(f, opImagen(key)).then(function (d) {
      ponerImagen(key, d); fallos[key] = false; renderImagen(key); cambio();
      var b = $('[data-imagen="' + key + '"] .btn-subir'); if (b) b.focus();
    }).catch(function (e) { if (sp) sp.textContent = e.message; });
  });
  form.addEventListener('click', function (ev) {
    var q = ev.target.closest('[data-quitar-img]');
    if (!q) return;
    ponerImagen(q.dataset.quitarImg, ''); fallos[q.dataset.quitarImg] = false; renderImagen(q.dataset.quitarImg); cambio();
  });

  /* ---------- Paso 2: marca ---------- */
  function renderMarca() {
    $('#op-estilo').innerHTML = ESTILOS.map(function (s) {
      return '<label class="opcion-visual"><input type="radio" name="estilo" value="' + s[0] + '"' + (est.estilo === s[0] ? ' checked' : '') + '>' +
        '<span class="mini mini-' + s[0] + '" aria-hidden="true"><i></i><b></b><em></em></span><strong>' + s[1] + '</strong><small>' + s[2] + '</small></label>';
    }).join('');
    $('#op-tipografia').innerHTML = TIPOS.map(function (t) {
      var fam = (P.TIPOS[t[0]] || [])[0] || 'serif';
      return '<label class="opcion-visual"><input type="radio" name="tipografia" value="' + t[0] + '"' + (est.tipografia === t[0] ? ' checked' : '') + '>' +
        '<span class="muestra-fuente" style="font-family:' + P.esc(fam) + '" aria-hidden="true">Aa Asesoría</span><strong>' + t[1] + '</strong><small>' + t[2] + '</small></label>';
    }).join('');
    $('#paletas').innerHTML = PALETAS.map(function (p, i) {
      return '<button type="button" class="paleta" data-paleta="' + i + '"><span aria-hidden="true">' +
        ['oscuro', 'acento', 'suave', 'fondo'].map(function (k) { return '<i style="background:' + p[1][k] + '"></i>'; }).join('') +
        '</span>' + p[0] + '</button>';
    }).join('');
    $('#colores').innerHTML = COLORES.map(function (c) {
      var v = est.colores[c[0]] || '#000000';
      return '<div class="color-campo"><label for="c-' + c[0] + '-hex">' + c[1] + ' <span class="ayuda">' + c[2] + '</span></label>' +
        '<div class="color-fila"><input type="color" id="c-' + c[0] + '" data-color="' + c[0] + '" value="' + (colorValido(v) ? v : '#000000') + '" aria-label="Elegir color ' + c[1] + '">' +
        '<input type="text" id="c-' + c[0] + '-hex" data-color-hex="' + c[0] + '" value="' + P.esc(v) + '" maxlength="7" aria-describedby="c-' + c[0] + '-hex-error"></div>' +
        '<span class="error" id="c-' + c[0] + '-hex-error"></span></div>';
    }).join('');
    $('#imagenes-marca').innerHTML = Object.keys(IMGS).map(campoImagen).join('');
    pintarMinis();
  }
  function pintarMinis() {
    var cont = $('#op-estilo');
    COLORES.forEach(function (c) { if (colorValido(est.colores[c[0]] || '')) cont.style.setProperty('--m-' + c[0], est.colores[c[0]]); });
  }
  function ponerColores() {
    COLORES.forEach(function (c) {
      var v = est.colores[c[0]];
      $('#c-' + c[0]).value = colorValido(v) ? v : '#000000';
      $('#c-' + c[0] + '-hex').value = v;
    });
    pintarMinis();
  }
  $('#paletas').addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-paleta]');
    if (!b) return;
    est.colores = copia(PALETAS[+b.dataset.paleta][1]); ponerColores(); cambio();
  });
  $('#btn-derivar').addEventListener('click', function () {
    if (!colorValido(est.colores.acento)) return;
    est.colores = paleta(est.colores.acento); ponerColores(); cambio();
  });
  $('#colores').addEventListener('input', function (ev) {
    var el = ev.target, k = el.dataset.color || el.dataset.colorHex;
    if (!k) return;
    var v = el.value.trim(); if (v && v.charAt(0) !== '#') v = '#' + v;
    est.colores[k] = v.toLowerCase();
    if (el.dataset.color) $('#c-' + k + '-hex').value = est.colores[k];
    else if (colorValido(v)) $('#c-' + k).value = v;
    pintarMinis(); cambio();
  });

  /* ---------- Paso 3: tu página ---------- */
  function extraSeccion(id) {
    if (id === 'como-funciona') {
      return est.pasos.map(function (p, i) {
        return '<div class="sub-item">' + txtPath('pasos.' + i + '.titulo', 'Paso ' + (i + 1) + ': título', '', 60) +
          areaPath('pasos.' + i + '.texto', 'Paso ' + (i + 1) + ': texto', '', 2) + '</div>';
      }).join('');
    }
    if (id === 'sobre') {
      return areaPath('sobreTexto', 'Tu presentación <span class="ayuda">(separa los párrafos con un renglón vacío)</span>', sugerido().sobreTexto, 7) +
        '<p class="ayuda" style="margin:0">Tu foto la subes en el paso 2 · Marca.</p>';
    }
    if (id === 'servicios') return '<p class="ayuda" style="margin:0">Tus servicios y precios los agregas en el paso 4.</p>';
    if (id === 'contacto') return '<p class="ayuda" style="margin:0">Muestra tu WhatsApp, correo, Instagram, ciudad y horario del paso 1.</p>';
    if (id === 'galeria') {
      return est.galeria.map(function (g, i) {
        return '<div class="sub-item">' + campoImagen('galeria-' + i) + txtPath('galeria.' + i + '.pie', 'Pie de foto <span class="ayuda">(opcional)</span>', '', 80) +
          '<button type="button" class="btn-texto" data-quitar-item="galeria" data-i="' + i + '" style="justify-self:start">Quitar imagen ' + (i + 1) + '</button></div>';
      }).join('') + (est.galeria.length < 6 ? '<button type="button" class="btn btn-borde btn-chico" id="agregar-galeria" data-agregar="galeria" style="justify-self:start">+ Agregar imagen</button>' : '') +
        '<span class="error" id="agregar-galeria-error"></span>';
    }
    if (id === 'testimonios') {
      return '<p class="ayuda" style="margin:0">Usa solo testimonios reales y con permiso de tu cliente.</p>' + est.testimonios.map(function (t, i) {
        return '<div class="sub-item">' + areaPath('testimonios.' + i + '.texto', 'Testimonio ' + (i + 1), '', 3) +
          '<div class="dos-col">' + txtPath('testimonios.' + i + '.autor', 'Nombre', '', 60) + txtPath('testimonios.' + i + '.negocio', 'Negocio o ciudad <span class="ayuda">(opcional)</span>', '', 60) + '</div>' +
          '<button type="button" class="btn-texto" data-quitar-item="testimonios" data-i="' + i + '" style="justify-self:start">Quitar testimonio ' + (i + 1) + '</button></div>';
      }).join('') + (est.testimonios.length < 6 ? '<button type="button" class="btn btn-borde btn-chico" id="agregar-testimonios" data-agregar="testimonios" style="justify-self:start">+ Agregar testimonio</button>' : '') +
        '<span class="error" id="agregar-testimonios-error"></span>';
    }
    if (id === 'preguntas') {
      return est.preguntas.map(function (q, i) {
        var rep = /reprogram/i.test(q.p);
        return '<div class="sub-item">' + txtPath('preguntas.' + i + '.p', 'Pregunta ' + (i + 1), '', 120) +
          areaPath('preguntas.' + i + '.r', 'Respuesta' + (rep ? ' <span class="ayuda">(si la dejas vacía, se llena con tus reglas del paso 6)</span>' : ''), '', 3) +
          '<button type="button" class="btn-texto" data-quitar-item="preguntas" data-i="' + i + '" style="justify-self:start">Quitar pregunta ' + (i + 1) + '</button></div>';
      }).join('') + (est.preguntas.length < 12 ? '<button type="button" class="btn btn-borde btn-chico" id="agregar-preguntas" data-agregar="preguntas" style="justify-self:start">+ Agregar pregunta</button>' : '') +
        '<span class="error" id="agregar-preguntas-error"></span>';
    }
    return '';
  }
  function renderSecciones(enfocar) {
    var abiertos = $$('#lista-secciones details[open]').map(function (d) { return d.dataset.sec; });
    var total = est.secciones.length;
    $('#lista-secciones').innerHTML = est.secciones.map(function (s, i) {
      var b = 'secciones.' + i, nom = NOMBRES[s.id];
      var campos = (s.id !== 'cierre' ? txtPath(b + '.menu', 'Nombre en el menú <span class="ayuda">(vacío = no sale en el menú)</span>', '', 22) : '') +
        txtPath(b + '.etiqueta', 'Frase pequeña de arriba', '', 40) +
        txtPath(b + '.titulo', 'Título', s.id === 'sobre' ? sugerido().sobreTitulo : '', 120) +
        areaPath(b + '.intro', 'Texto de introducción <span class="ayuda">(opcional)</span>', '', 2) + extraSeccion(s.id);
      return '<article class="seccion-editor' + (s.activa ? '' : ' apagada') + '" data-sec="' + s.id + '">' +
        '<div class="sec-cabeza"><label class="check"><input type="checkbox" id="' + idDe(b + '.activa') + '" data-path="' + b + '.activa"' + (s.activa ? ' checked' : '') + '>' +
          ' <span class="sec-nombre"><strong>' + nom + '</strong></span></label>' +
          '<div class="orden"><button type="button" data-mover="' + i + '" data-dir="-1" aria-label="Subir ' + nom + '"' + (i === 0 ? ' disabled' : '') + '>↑</button>' +
          '<button type="button" data-mover="' + i + '" data-dir="1" aria-label="Bajar ' + nom + '"' + (i === total - 1 ? ' disabled' : '') + '>↓</button></div></div>' +
        '<span class="error" id="' + idDe(b + '.activa') + '-error"></span>' +
        '<details data-sec="' + s.id + '"' + (abiertos.indexOf(s.id) > -1 ? ' open' : '') + '><summary>Editar textos de «' + nom + '»</summary>' +
          '<div class="form">' + campos + '</div></details></article>';
    }).join('');
    if (enfocar) { var el = document.getElementById(enfocar); if (el) el.focus(); }
  }
  $('#lista-secciones').addEventListener('click', function (ev) {
    var m = ev.target.closest('[data-mover]'), ag = ev.target.closest('[data-agregar]'), qi = ev.target.closest('[data-quitar-item]');
    if (m) {
      var i = +m.dataset.mover, dir = +m.dataset.dir, j = i + dir;
      if (j < 0 || j >= est.secciones.length) return;
      var x = est.secciones.splice(i, 1)[0];
      est.secciones.splice(j, 0, x);
      renderSecciones();
      var btn = $('[data-mover="' + j + '"][data-dir="' + dir + '"]');
      if (!btn || btn.disabled) btn = $('[data-mover="' + j + '"][data-dir="' + (-dir) + '"]');
      if (btn) btn.focus();
      cambio();
    }
    if (ag) {
      var lista = ag.dataset.agregar;
      if (lista === 'galeria') est.galeria.push({ src: '', pie: '' });
      if (lista === 'testimonios') est.testimonios.push({ texto: '', autor: '', negocio: '' });
      if (lista === 'preguntas') est.preguntas.push({ p: '', r: '' });
      var n = est[lista].length - 1;
      renderSecciones(lista === 'galeria' ? 'img-galeria-' + n : idDe(lista + '.' + n + (lista === 'preguntas' ? '.p' : '.texto')));
      cambio();
    }
    if (qi) {
      est[qi.dataset.quitarItem].splice(+qi.dataset.i, 1);
      renderSecciones(); cambio();
      var a = $('[data-agregar="' + qi.dataset.quitarItem + '"]'); if (a) a.focus();
    }
  });
  function ponerPlaceholders() {
    var sg = sugerido();
    $('#p-hero-etiqueta').placeholder = sg.etiqueta;
    $('#p-hero-titulo').placeholder = sg.titulo;
    $('#p-hero-texto').placeholder = sg.texto;
  }

  /* ---------- Paso 4: servicios ---------- */
  function htmlServicio(s, i) {
    var b = 's-' + s.uid, d = 'data-s="' + s.uid + '"';
    var tipos = [['fijo', 'Precio fijo'], ['rangos', 'Por rangos (trabajadores, empleados…)'], ['cotizacion', 'Por cotización']];
    var unidad = limpio(s.unidad) || 'trabajadores';
    var html = '<article class="servicio-editor" aria-labelledby="' + b + '-t"><header><h3 id="' + b + '-t">Servicio ' + (i + 1) + '</h3>' +
      (est.servicios.length > 1 ? '<button type="button" class="btn-texto" data-quitar="' + s.uid + '">Quitar<span class="sr-only"> servicio ' + (i + 1) + '</span></button>' : '') + '</header>' +
      campo(b + '-nombre', 'Nombre del servicio', s.nombre, d + ' data-k="nombre"', 'placeholder="Ej. Contrato de arrendamiento"') +
      campo(b + '-categoria', 'Categoría <span class="ayuda">(opcional: agrupa tus servicios en pestañas)</span>', s.categoria || '', d + ' data-k="categoria"', 'maxlength="40" placeholder="Ej. Laboral"') +
      area(b + '-descripcion', 'Qué haces (descripción)', s.descripcion, d + ' data-k="descripcion"', 'Ej. Redactamos tu contrato y lo revisamos contigo.') +
      area(b + '-recibe', 'Qué recibe tu cliente', s.recibe, d + ' data-k="recibe"', 'Ej. Contrato listo para firmar y un resumen por escrito.') +
      '<div class="campo"><span class="etiqueta" id="' + b + '-tipo-l">Precio (con IVA incluido)</span><div class="opciones" role="radiogroup" aria-labelledby="' + b + '-tipo-l">' +
      tipos.map(function (t) {
        return '<label><input type="radio" name="' + b + '-tipo" id="' + b + '-tipo-' + t[0] + '" value="' + t[0] + '" ' + d + ' data-k="tipoPrecio"' + (s.tipoPrecio === t[0] ? ' checked' : '') + '> ' + t[1] + '</label>';
      }).join('') + '</div></div>';
    if (s.tipoPrecio === 'fijo') {
      html += campo(b + '-precio', 'Precio en pesos', s.precio, d + ' data-k="precio"', 'inputmode="numeric" placeholder="Ej. 580"');
    } else if (s.tipoPrecio === 'cotizacion') {
      html += campo(b + '-desde', 'Desde (opcional)', s.precioDesde, d + ' data-k="precioDesde"', 'inputmode="numeric" placeholder="Ej. 1500"');
    } else {
      html += '<div class="rangos">' + campo(b + '-unidad', '¿Qué se cuenta en los rangos?', s.unidad || '', d + ' data-k="unidad"', 'maxlength="30" placeholder="trabajadores"') +
        '<span class="etiqueta">Rangos por número de ' + P.esc(unidad) + '</span>' + s.rangos.map(function (r, j) {
        var rb = 'r-' + s.uid + '-' + j, dr = d + ' data-r="' + j + '"';
        return '<div class="rango-fila">' +
          '<div class="campo"><label class="etiqueta" for="' + rb + '-min">De</label><input id="' + rb + '-min" type="text" inputmode="numeric" value="' + P.esc(r.min) + '" ' + dr + ' data-k="min" aria-describedby="' + rb + '-min-error"></div>' +
          '<div class="campo"><label class="etiqueta" for="' + rb + '-max">A</label><input id="' + rb + '-max" type="text" inputmode="numeric" value="' + P.esc(r.max) + '" ' + dr + ' data-k="max" aria-describedby="' + rb + '-max-error"></div>' +
          '<div class="campo"><label class="etiqueta" for="' + rb + '-precio">Precio $</label><input id="' + rb + '-precio" type="text" inputmode="numeric" value="' + P.esc(r.precio) + '" ' + dr + ' data-k="precio" aria-describedby="' + rb + '-precio-error"></div>' +
          (s.rangos.length > 1 ? '<button type="button" class="btn-texto" data-quitar-rango="' + s.uid + '" data-i="' + j + '" aria-label="Quitar rango ' + (j + 1) + '">✕</button>' : '<span></span>') +
          '<span class="error" id="' + rb + '-min-error" style="grid-column:1/-1"></span><span class="error" id="' + rb + '-max-error" style="grid-column:1/-1"></span><span class="error" id="' + rb + '-precio-error" style="grid-column:1/-1"></span>' +
          '</div>';
      }).join('') +
        '<button type="button" class="btn-texto neutro" id="' + b + '-mas-rango" data-mas-rango="' + s.uid + '" style="justify-self:start">+ Agregar rango</button>' +
        '<span class="error" id="' + b + '-mas-rango-error"></span>' +
        '<span class="ayuda">Si el cliente tiene más ' + P.esc(unidad) + ' que el último rango, se le ofrece pedir cotización.</span></div>';
    }
    return html + '</article>';
  }
  function renderServicios(enfocar) {
    $('#lista-servicios').innerHTML = est.servicios.map(htmlServicio).join('');
    if (enfocar) { var el = document.getElementById(enfocar); if (el) el.focus(); }
  }
  function servicioDe(el) { return est.servicios.filter(function (s) { return s.uid === el.dataset.s; })[0]; }
  $('#lista-servicios').addEventListener('input', function (ev) {
    var el = ev.target, s = el.dataset.s && servicioDe(el);
    if (!s || !el.dataset.k) return;
    if (el.dataset.r != null) s.rangos[+el.dataset.r][el.dataset.k] = el.value;
    else if (el.type !== 'radio') s[el.dataset.k] = el.value;
    cambio();
  });
  $('#lista-servicios').addEventListener('change', function (ev) {
    var el = ev.target, s = el.dataset.s && servicioDe(el);
    if (!s || el.type !== 'radio') return;
    s.tipoPrecio = el.value;
    renderServicios(el.id);
    cambio();
  });
  $('#lista-servicios').addEventListener('click', function (ev) {
    var q = ev.target.closest('[data-quitar]'), qr = ev.target.closest('[data-quitar-rango]'), mr = ev.target.closest('[data-mas-rango]');
    if (q) {
      var s = est.servicios.filter(function (x) { return x.uid === q.dataset.quitar; })[0];
      if (s && (!limpio(s.nombre) || window.confirm('¿Quitar «' + s.nombre + '»?'))) {
        est.servicios = est.servicios.filter(function (x) { return x !== s; });
        renderServicios(); cambio(); $('#btn-agregar').focus();
      }
    }
    if (qr) {
      var s2 = est.servicios.filter(function (x) { return x.uid === qr.dataset.quitarRango; })[0];
      s2.rangos.splice(+qr.dataset.i, 1); renderServicios('s-' + s2.uid + '-mas-rango'); cambio();
    }
    if (mr) {
      var s3 = est.servicios.filter(function (x) { return x.uid === mr.dataset.masRango; })[0];
      var ult = s3.rangos[s3.rangos.length - 1], desde = ult ? (entero(ult.max) || 0) + 1 : 1;
      s3.rangos.push({ min: String(desde), max: String(desde + 4), precio: '', stripe: '' });
      renderServicios('r-' + s3.uid + '-' + (s3.rangos.length - 1) + '-precio'); cambio();
    }
  });
  $('#btn-agregar').addEventListener('click', function () {
    var s = nuevoServicio();
    est.servicios.push(s);
    renderServicios('s-' + s.uid + '-nombre');
    cambio();
  });

  /* ---------- Paso 5: ligas de Stripe por servicio ---------- */
  function renderLigas() {
    var cont = $('#ligas-stripe');
    var conPago = est.servicios.filter(function (s) { return s.tipoPrecio !== 'cotizacion'; });
    if (!conPago.length) { cont.innerHTML = ''; return; }
    cont.innerHTML = '<p class="etiqueta" style="margin:8px 0 0;font-weight:600">Ligas de pago de Stripe (Payment Links)</p>' +
      '<p class="ayuda" style="margin:0">Una por servicio de precio fijo y una por cada rango. Empiezan con https://buy.stripe.com/</p>' +
      conPago.map(function (s) {
        var html = '<div class="liga-servicio"><h3>' + P.esc(limpio(s.nombre) || 'Servicio sin nombre') + '</h3>';
        if (s.tipoPrecio === 'fijo') {
          html += campo('l-' + s.uid, 'Liga para ' + (entero(s.precio) ? P.dinero(entero(s.precio)) : 'este servicio'), s.stripe,
            'data-s="' + s.uid + '" data-liga="1"', 'type="url" inputmode="url" placeholder="https://buy.stripe.com/…"');
        } else {
          html += s.rangos.map(function (r, j) {
            return campo('l-' + s.uid + '-' + j, r.min + '–' + r.max + ' trabajadores' + (entero(r.precio) ? ' · ' + P.dinero(entero(r.precio)) : ''), r.stripe,
              'data-s="' + s.uid + '" data-r="' + j + '" data-liga="1"', 'inputmode="url" placeholder="https://buy.stripe.com/…"');
          }).join('');
        }
        return html + '</div>';
      }).join('');
  }
  $('#ligas-stripe').addEventListener('input', function (ev) {
    var el = ev.target, s = el.dataset.s && servicioDe(el);
    if (!s) return;
    if (el.dataset.r != null) s.rangos[+el.dataset.r].stripe = el.value; else s.stripe = el.value;
    cambio();
  });

  /* ---------- Campos con nombre (pasos 1, 2, 4, 5, 6) y con data-path (paso 3) ---------- */
  function campoFijo(el) { return el.name && !el.closest('#lista-servicios, #ligas-stripe') && el.name in est; }
  form.addEventListener('input', function (ev) {
    var el = ev.target;
    if (el.dataset.imgUrl) { ponerImagen(el.dataset.imgUrl, el.value.trim()); revisarUrl(el.dataset.imgUrl); cambio(); return; }
    if (el.dataset.path && el.type !== 'checkbox') { setPath(est, el.dataset.path, el.value); cambio(); return; }
    if (!campoFijo(el) || el.type === 'radio' || el.type === 'checkbox') return;
    est[el.name] = el.value;
    cambio();
  });
  form.addEventListener('change', function (ev) {
    var el = ev.target;
    if (el.dataset.path && el.type === 'checkbox') {
      setPath(est, el.dataset.path, el.checked);
      el.closest('.seccion-editor').classList.toggle('apagada', !el.checked);
      cambio(); return;
    }
    if (campoFijo(el) && (el.type === 'radio' || el.type === 'checkbox' || el.tagName === 'SELECT')) {
      est[el.name] = el.type === 'checkbox' ? el.checked : el.value;
      cambio();
    }
  });
  function llenar() {
    renderMarca();
    $$('input[name], select[name], textarea[name]', form).forEach(function (el) {
      if (!campoFijo(el)) return;
      if (el.type === 'radio') el.checked = String(est[el.name]) === el.value;
      else if (el.type === 'checkbox') el.checked = !!est[el.name];
      else el.value = est[el.name] == null ? '' : est[el.name];
    });
    $$('[data-paso="3"] > .seccion-editor [data-path]', form).forEach(function (el) { el.value = getPath(est, el.dataset.path) || ''; });
  }

  /* ---------- Navegación entre pasos ---------- */
  function irA(n, sinScroll) {
    paso = n;
    limpiarErrores();
    $$('.paso-crear').forEach(function (f) { f.hidden = +f.dataset.paso !== n; });
    $$('#pasos-crear button').forEach(function (b) {
      var k = +b.dataset.ir;
      if (k === n) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
      b.classList.toggle('hecho', k < n);
    });
    if (n === 3) { ponerPlaceholders(); renderSecciones(); }
    if (n === 4) renderServicios();
    if (n === 5) renderLigas();
    $('#navegacion').classList.toggle('oculto', n === ULTIMO + 1);
    $('#btn-atras').style.visibility = n === 1 ? 'hidden' : 'visible';
    $('#btn-siguiente').textContent = n === ULTIMO ? 'Generar mi página' : 'Siguiente';
    if (!sinScroll) $('#pasos-crear').scrollIntoView({ block: 'start' });
  }
  function avanzarHasta(meta) {
    for (var k = paso; k < meta && k <= ULTIMO; k++) {
      var e = validar(k);
      if (e.length) { if (k !== paso) irA(k, true); mostrarErrores(e); return false; }
    }
    return true;
  }
  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var e = validar(paso);
    if (e.length) { mostrarErrores(e); return; }
    if (paso < ULTIMO) { irA(paso + 1); return; }
    for (var k = 1; k <= ULTIMO; k++) { var ek = validar(k); if (ek.length) { irA(k, true); mostrarErrores(ek); return; } }
    generar().then(function () { irA(ULTIMO + 1); $('[data-paso="7"]').focus(); });
  });
  $('#btn-atras').addEventListener('click', function () { if (paso > 1) irA(paso - 1); });
  document.addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-ir]');
    if (!b) return;
    var meta = +b.dataset.ir;
    if (meta <= paso || paso === ULTIMO + 1 || avanzarHasta(meta)) irA(meta);
  });
  $('#btn-reiniciar').addEventListener('click', function () {
    if (!window.confirm('¿Borrar todo lo que llenaste y empezar de cero?')) return;
    try { localStorage.removeItem(CLAVE); } catch (e) {}
    est = migrar(inicial()); fallos = {}; llenar(); irA(1); cambio();
  });

  /* ---------- Vista previa en vivo ---------- */
  var tVista;
  function cambio() { guardar(); clearTimeout(tVista); tVista = setTimeout(actualizarVista, 450); $('#vista-estado').textContent = 'Actualizando…'; }
  function rutaVista(cfg, hash) {
    var v = $('#vista-pagina').value;
    if (v === 'contratar') {
      var s = cfg.servicios.filter(function (x) { return x.tipo === 'compra'; })[0];
      return s ? 'contratar.html?servicio=' + s.id + '#' + hash : 'cotizar.html#' + hash;
    }
    if (v === 'carta') return 'carta.html?ejemplo=1#' + hash;
    return v + '#' + hash;
  }
  function largoTxt(n) { return n.toLocaleString('es-MX'); }
  function actualizarVista() {
    var cfg = construir();
    return CFG.codificar(cfg).then(function (h) {
      $('#vista-iframe').src = rutaVista(cfg, h);
      var largo = location.origin.length + 2 + h.length;
      $('#vista-estado').textContent = 'Vista previa actualizada. Tu liga mide ' + largoTxt(largo) + ' caracteres' +
        (largo > 8000 ? ' (larga por las imágenes subidas).' : '.');
    });
  }
  $('#vista-pagina').addEventListener('change', actualizarVista);

  /* ---------- Resultado ---------- */
  var cfgFinal = null;
  function generar() {
    cfgFinal = construir();
    return CFG.codificar(cfgFinal).then(function (h) {
      var dir = location.origin + location.pathname.replace(/[^\/]*$/, '');
      // En Vercel (cleanUrls) la página se llama /encargo/sitio; en local, sitio.html
      var liga = dir + (/\.html$/.test(location.pathname) ? 'sitio.html' : 'sitio') + '#' + h;
      $('#liga-final').value = liga;
      $('#btn-abrir-liga').href = liga;
      $('#liga-largo').textContent = 'Tu liga mide ' + largoTxt(liga.length) + ' caracteres; contiene toda tu configuración.';
      var aviso = $('#aviso-largo');
      aviso.classList.toggle('oculto', liga.length <= 8000);
      aviso.textContent = 'Tu liga es larga porque lleva dentro las imágenes que subiste. Se abre bien desde el navegador, pero algunas apps de mensajes pueden cortarla. ' +
        'Para compartirla, prueba con un acortador de ligas; si no la acepta, cambia las imágenes subidas por ligas de imágenes que ya estén en internet.';
      $('#doc-carta').href = dir + 'carta.html?ejemplo=1#' + h;
      $('#doc-terminos').href = dir + 'terminos.html#' + h;
      $('#doc-privacidad').href = dir + 'privacidad.html#' + h;
      $('#liga-editar').href = dir + 'crear.html#e' + h;
      $('#lista-redirecciones').innerHTML = cfgFinal.servicios.some(function (s) { return s.tipo === 'compra'; })
        ? '<li><strong>' + P.esc(REDIRECCION) + '</strong> <button type="button" class="btn-texto" data-copiar="' + P.esc(REDIRECCION) + '">Copiar</button></li>'
        : '<li>No tienes servicios con pago en línea.</li>';
    });
  }
  $('#btn-copiar-liga').addEventListener('click', function () {
    var b = this, v = $('#liga-final').value;
    (navigator.clipboard ? navigator.clipboard.writeText(v) : Promise.reject()).then(function () {
      b.textContent = '¡Copiada!'; setTimeout(function () { b.textContent = 'Copiar'; }, 1800);
    }).catch(function () { $('#liga-final').select(); });
  });
  $('#btn-descargar').addEventListener('click', function () {
    var cfg = CFG.completar(cfgFinal || construir());
    var txt = '/* =====================================================================\n' +
      '   config.js de ' + cfg.despacho.nombre + '\n' +
      '   Generado con Encargo (/encargo/crear) el ' + new Date().toLocaleDateString('es-MX', { dateStyle: 'long' }) + '.\n' +
      '   Sustituye el config.js de la plantilla por este archivo.\n' +
      '   - Cambia despacho.sitioWeb por tu dominio.\n' +
      '   - Donde diga "PENDIENTE", pega tus ligas (Stripe, Formspree, agenda).\n' +
      '   - Revisa la carta de encargo y pon encargo.revisado en true.\n' +
      '   - El diseño de tu inicio está en «pagina» (estilo, textos, secciones).\n' +
      '   ===================================================================== */\n\n' +
      'window.PINEA_CONFIG = ' + JSON.stringify(cfg, null, 2) + ';\n';
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([txt], { type: 'text/javascript;charset=utf-8' }));
    a.download = 'config.js';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  });

  // Si pegan una liga de edición en esta misma pestaña, recarga para abrirla
  window.addEventListener('hashchange', function () {
    var n = CFG.partesHash(location.hash);
    if (n.ec || n.ej) location.reload();
  });

  /* ---------- Llenar con un ejemplo (abogada ficticia, sin IA) ---------- */
  function ejemplo() {
    var e = inicial();
    e.genero = 'f';
    e.nombre = 'Lic. Daniela Ortiz';
    e.despacho = 'Ortiz Abogados';
    e.cedula = '12345678';
    e.ciudad = 'Querétaro';
    e.whatsapp = '4421234567';
    e.correo = 'daniela.ortiz@example.com';
    e.horario = 'Lunes a viernes, 9:00 a 18:00';
    e.estilo = 'clasico'; e.tipografia = 'clasica'; e.botones = 'redondos'; e.vistaServicios = 'tarjetas';
    e.colores = copia((PALETAS[1] || PALETAS[0])[1]);
    e.hero.etiqueta = 'Abogada laboral y corporativa en Querétaro';
    e.hero.titulo = 'Tu negocio en regla, con precios claros.';
    e.hero.texto = 'Contratos, asesorías y defensa laboral para pequeños negocios. Eliges tu servicio, pagas en línea y recibes todo por escrito.';
    e.sobreTexto = 'Soy abogada con más de 10 años de experiencia ayudando a dueños de pequeños negocios en Querétaro. Te explico tu situación en palabras sencillas y te digo desde el principio cuánto cuesta.';
    e.servicios = [
      nuevoServicio({
        nombre: 'Asesoría legal por videollamada',
        descripcion: 'Revisamos tu caso en 45 minutos y resolvemos tus dudas.',
        recibe: 'Un resumen por escrito con tus opciones y siguientes pasos.',
        tipoPrecio: 'fijo', precio: '750'
      }),
      nuevoServicio({
        nombre: 'Contratos individuales de trabajo',
        descripcion: 'Redacto los contratos de tu equipo, personalizados por puesto.',
        recibe: 'Contratos listos para firmar y una sesión para explicártelos. Entrega en 5 días hábiles.',
        tipoPrecio: 'rangos',
        rangos: [
          { min: '1', max: '5', precio: '2900', stripe: '' },
          { min: '6', max: '15', precio: '5800', stripe: '' },
          { min: '16', max: '30', precio: '9500', stripe: '' }
        ]
      }),
      nuevoServicio({
        nombre: 'Defensa en juicio laboral',
        descripcion: 'Te represento ante el Tribunal Laboral. Primero revisamos tu caso y te mando una propuesta por escrito.',
        recibe: 'Propuesta por escrito con alcance, plazos y honorarios antes de empezar.',
        tipoPrecio: 'cotizacion', precioDesde: ''
      })
    ];
    e.preguntas = [
      { p: '¿Los precios incluyen IVA?', r: 'Sí. Todos los precios que ves ya incluyen IVA.' },
      { p: '¿Me atiendes a distancia?', r: 'Sí. Las asesorías son por videollamada y los documentos se firman en línea o en mi oficina, como prefieras.' },
      { p: '¿Qué pasa después de pagar?', r: 'Recibes tu carta de encargo y te escribo por WhatsApp para agendar.' }
    ];
    e.domicilio = 'Av. Constituyentes 100, Col. Centro, Querétaro, Qro., C.P. 76000';
    e.jurisdiccion = 'Querétaro, Querétaro';
    return migrar(e);
  }
  $('#btn-ejemplo').addEventListener('click', function () {
    // Solo pregunta si ya escribieron sus propios datos (el formulario nuevo trae un servicio de muestra)
    var lleno = est && (limpio(est.nombre) || limpio(est.cedula) || limpio(est.whatsapp) || limpio(est.correo) || limpio(est.domicilio) || est.servicios.length > 1);
    if (lleno && !window.confirm('¿Reemplazar lo que ya llenaste con el ejemplo?')) return;
    est = ejemplo(); fallos = {};
    llenar(); Object.keys(IMGS).forEach(renderImagen);
    irA(1); cambio();
  });

  /* ---------- Arranque ---------- */
  var hp = CFG.partesHash(location.hash);
  var editar = hp.ec ? ['c', hp.ec] : (hp.ej ? ['j', hp.ej] : null);
  (editar
    ? CFG.decodificar(editar[0], editar[1]).then(deconstruir).catch(function () { return desdeLocal(); })
    : Promise.resolve(desdeLocal())
  ).then(function (e) {
    est = e;
    llenar();
    Object.keys(IMGS).forEach(revisarUrl);
    irA(1, true);
    actualizarVista();
  });
});
