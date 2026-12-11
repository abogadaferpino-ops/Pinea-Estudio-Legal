/* crear.html — «Crea tu despacho en línea»: formulario en 4 pasos, vista previa en vivo y liga final. */
window.PineaConfigLista.then(function () {
  'use strict';
  var P = window.Pinea, CFG = window.PineaConfig, $ = P.$, $$ = P.$$;
  var CLAVE = 'pinea_crear_v1';
  var ENTREGABLES = 'Además, después de la asesoría la Abogada envía al Cliente sus documentos y un resumen de lectura rápida.';
  var HONORIFICOS = /^(lic|licda|licdo|abog|mtra|mtro|dra|dr)\.?\s+/i;

  /* ---------- Utilidades ---------- */
  function limpio(s) { return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); }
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
    if (!colorValido(c)) c = '#6b855d';
    return { oscuro: mezcla(c, '#1c1d18', 0.58), acento: c.toLowerCase(), suave: mezcla(c, '#ffffff', 0.6), fondo: mezcla(c, '#ffffff', 0.95) };
  }

  /* ---------- Estado ---------- */
  function nuevoServicio(o) {
    var s = { uid: uid(), nombre: '', descripcion: '', recibe: '', tipoPrecio: 'fijo', precio: '', precioDesde: '', stripe: '',
      rangos: [{ min: '1', max: '5', precio: '', stripe: '' }] };
    Object.keys(o || {}).forEach(function (k) { s[k] = o[k]; });
    return s;
  }
  function inicial() {
    return {
      genero: 'f', nombre: '', despacho: '', cedula: '', ciudad: '', whatsapp: '', correo: '', instagram: '', logo: '', color: '#6b855d',
      servicios: [nuevoServicio({ nombre: 'Asesoría legal de 30 minutos',
        descripcion: 'Revisamos tu caso contigo en una videollamada de 30 minutos.',
        recibe: 'Orientación clara y un resumen por escrito con tus siguientes pasos.', precio: '600' })],
      formspree: '', agenda: '', banco: '', titular: '', clabe: '',
      reprogVeces: '1', reprogHoras: '24', entregables: ENTREGABLES, nombreLegal: '', domicilio: '', jurisdiccion: '', revisado: false
    };
  }
  var est = inicial(), paso = 1, logoFallo = false;

  function guardar() { try { localStorage.setItem(CLAVE, JSON.stringify(est)); } catch (e) {} }
  function desdeLocal() {
    try {
      var x = JSON.parse(localStorage.getItem(CLAVE));
      if (x && x.servicios) { var e = inicial(); Object.keys(x).forEach(function (k) { e[k] = x[k]; }); return e; }
    } catch (e) {}
    return inicial();
  }
  /* Configuración (de una liga) → estado del formulario, para editar */
  function deconstruir(cfg) {
    var e = inicial(), d = cfg.despacho || {}, c = cfg.contacto || {}, en = cfg.encargo || {}, i = cfg.integraciones || {}, sp = cfg.spei || {};
    e.genero = en.genero === 'm' ? 'm' : 'f';
    e.nombre = d.abogada || ''; e.despacho = d.nombre && d.nombre !== d.abogada ? d.nombre : '';
    e.cedula = d.cedula || ''; e.ciudad = d.ciudad || '';
    e.whatsapp = String(c.whatsapp || '').replace(/^52/, ''); e.correo = c.correo || ''; e.instagram = c.instagram || '';
    e.logo = d.logo || ''; e.color = (cfg.colores && cfg.colores.acento) || e.color;
    e.servicios = (cfg.servicios || []).map(function (s) {
      return nuevoServicio({ nombre: s.nombre || '', descripcion: s.hacemos || '', recibe: s.recibes || '',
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
    return e;
  }

  /* ---------- Estado → configuración ---------- */
  function sinHonorifico(n) { return limpio(n).replace(HONORIFICOS, ''); }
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
    var primer = sinHonorifico(nombre).split(' ')[0] || nombre;
    var ids = {};
    var servicios = est.servicios.map(function (s) {
      var base = slug(s.nombre), id = base, n = 2;
      while (ids[id]) id = base + '-' + (n++);
      ids[id] = true;
      var o = { id: id, tipo: s.tipoPrecio === 'cotizacion' ? 'cotizacion' : 'compra', categoria: 'servicios',
        nombre: limpio(s.nombre) || 'Servicio', hacemos: limpio(s.descripcion), recibes: limpio(s.recibe) };
      if (s.tipoPrecio === 'fijo') { o.precio = entero(s.precio) || 0; o.stripe = limpio(s.stripe) || 'PENDIENTE'; }
      if (s.tipoPrecio === 'rangos') {
        o.etiquetaUnidad = 'trabajadores';
        o.rangos = s.rangos.map(function (r) {
          return { min: entero(r.min, true) || 0, max: entero(r.max, true) || 0, precio: entero(r.precio) || 0, stripe: limpio(r.stripe) || 'PENDIENTE' };
        });
      }
      if (s.tipoPrecio === 'cotizacion' && entero(s.precioDesde)) o.precioDesde = entero(s.precioDesde);
      return o;
    });
    return {
      despacho: { nombre: desp, abogada: nombre, firma: nombre + ' · ' + (desp !== nombre ? desp : titulo),
        cedula: limpio(est.cedula), ciudad: ciudad, zonas: ciudad, sitioWeb: location.origin,
        logo: limpio(est.logo), logoClaro: '', isotipo: '', patron: '', foto: 'assets/img/foto-abogada.svg' },
      contacto: { whatsapp: w, correo: limpio(est.correo), instagram: limpio(est.instagram).replace(/^@/, ''), horario: '' },
      colores: paleta(est.color),
      integraciones: { formspree: limpio(est.formspree) || 'PENDIENTE', agenda: limpio(est.agenda) || 'PENDIENTE', stripeModoPrueba: true },
      spei: { activo: digitos(est.clabe).length === 18, banco: limpio(est.banco), titular: limpio(est.titular),
        clabe: digitos(est.clabe), prefijoFolio: prefijo(desp) },
      secciones: { testimonios: false, franjaCrear: false },
      sobre: { titulo: 'Hola, soy ' + primer + '.', parrafos: [
        'Acompaño a personas y negocios de ' + ciudad + ' con servicios legales claros y precios publicados.',
        'Contratas en línea, agendas tu asesoría y recibes tus documentos por escrito, sin vueltas.',
        'Te explico todo en palabras claras, para que tomes decisiones con información.'] },
      encargo: { revisado: !!est.revisado, version: '1.0', genero: est.genero,
        nombreLegal: limpio(est.nombreLegal) || sinHonorifico(nombre), domicilio: limpio(est.domicilio) || '[DOMICILIO]',
        jurisdiccion: limpio(est.jurisdiccion) || ciudad, zonaHoraria: 'America/Mexico_City',
        reprogramacion: { veces: parseInt(est.reprogVeces, 10) || 0, horas: entero(est.reprogHoras) || 24 },
        entregables: limpio(est.entregables) || ENTREGABLES },
      categorias: [{ id: 'servicios', nombre: 'Servicios', intro: '' }],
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
      if (est.logo && !/^https:\/\/\S+\.\S+$/.test(limpio(est.logo))) err('f-logo', 'La liga del logo debe empezar con https:// (o déjala vacía para usar tus iniciales).');
      else if (est.logo && logoFallo) err('f-logo', 'No pudimos abrir esa imagen. Revisa que la liga abra directo la imagen, o déjala vacía para usar tus iniciales.');
      if (!colorValido(est.color)) err('f-color', 'Escribe el color como #RRGGBB, por ejemplo #6b855d.');
      else if (contraste(est.color, '#ffffff') < 3) err('f-color', 'Este color es muy claro: el texto blanco de los botones no se leería. Elige uno más oscuro.');
    }
    if (n === 2) {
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
    if (n === 3) {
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
    if (n === 4) {
      var h = entero(est.reprogHoras);
      if (est.reprogVeces !== '0' && (h === null || h > 168)) err('f-reprog-horas', 'Escribe las horas de anticipación: un número entre 1 y 168.');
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
      if (el) el.setAttribute('aria-invalid', 'true');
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
    if (el) { el.focus(); el.scrollIntoView({ block: 'center' }); }
  });

  /* ---------- Paso 2: servicios ---------- */
  function campo(id, etiqueta, valor, datos, extra) {
    return '<div class="campo"><label for="' + id + '">' + etiqueta + '</label>' +
      '<input id="' + id + '" type="text" value="' + P.esc(valor) + '" ' + datos + ' ' + (extra || '') + ' aria-describedby="' + id + '-error">' +
      '<span class="error" id="' + id + '-error"></span></div>';
  }
  function area(id, etiqueta, valor, datos, ph) {
    return '<div class="campo"><label for="' + id + '">' + etiqueta + '</label>' +
      '<textarea id="' + id + '" rows="2" ' + datos + ' placeholder="' + P.esc(ph) + '" aria-describedby="' + id + '-error">' + P.esc(valor) + '</textarea>' +
      '<span class="error" id="' + id + '-error"></span></div>';
  }
  function htmlServicio(s, i) {
    var b = 's-' + s.uid, d = 'data-s="' + s.uid + '"';
    var tipos = [['fijo', 'Precio fijo'], ['rangos', 'Por rangos de trabajadores'], ['cotizacion', 'Por cotización']];
    var html = '<article class="servicio-editor" aria-labelledby="' + b + '-t"><header><h3 id="' + b + '-t">Servicio ' + (i + 1) + '</h3>' +
      (est.servicios.length > 1 ? '<button type="button" class="btn-texto" data-quitar="' + s.uid + '">Quitar<span class="sr-only"> servicio ' + (i + 1) + '</span></button>' : '') + '</header>' +
      campo(b + '-nombre', 'Nombre del servicio', s.nombre, d + ' data-k="nombre"', 'placeholder="Ej. Contrato de arrendamiento"') +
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
      html += '<div class="rangos"><span class="etiqueta">Rangos por número de trabajadores</span>' + s.rangos.map(function (r, j) {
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
        '<span class="ayuda">Si el cliente tiene más trabajadores que el último rango, se le ofrece pedir cotización.</span></div>';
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

  /* ---------- Paso 3: ligas de Stripe por servicio ---------- */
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

  /* ---------- Campos fijos (pasos 1, 3 y 4) ---------- */
  var form = $('#form-crear');
  function campoFijo(el) { return el.name && !el.closest('#lista-servicios, #ligas-stripe') && el.name in est; }
  form.addEventListener('input', function (ev) {
    var el = ev.target;
    if (el.id === 'f-color-hex') {
      var v = el.value.trim(); if (v && v.charAt(0) !== '#') v = '#' + v;
      if (colorValido(v)) { est.color = v.toLowerCase(); $('#f-color').value = est.color; muestras(); cambio(); }
      return;
    }
    if (!campoFijo(el)) return;
    est[el.name] = el.type === 'checkbox' ? el.checked : el.value;
    if (el.name === 'color') { $('#f-color-hex').value = el.value; muestras(); }
    if (el.name === 'logo') revisarLogo();
    cambio();
  });
  form.addEventListener('change', function (ev) {
    var el = ev.target;
    if (campoFijo(el) && (el.type === 'radio' || el.type === 'checkbox' || el.tagName === 'SELECT')) {
      est[el.name] = el.type === 'checkbox' ? el.checked : el.value;
      cambio();
    }
  });
  function llenar() {
    $$('input[name], select[name], textarea[name]', form).forEach(function (el) {
      if (!campoFijo(el)) return;
      if (el.type === 'radio') el.checked = String(est[el.name]) === el.value;
      else if (el.type === 'checkbox') el.checked = !!est[el.name];
      else el.value = est[el.name] == null ? '' : est[el.name];
    });
    $('#f-color-hex').value = est.color;
    muestras();
  }
  function muestras() {
    var p = paleta(est.color);
    $$('#muestras span').forEach(function (s, i) { s.style.background = [p.oscuro, p.acento, p.suave, p.fondo][i]; });
  }
  var tLogo;
  function revisarLogo() {
    logoFallo = false;
    clearTimeout(tLogo);
    var url = limpio(est.logo);
    if (!/^https:\/\/\S+\.\S+$/.test(url)) return;
    tLogo = setTimeout(function () {
      var img = new Image();
      img.onload = function () { logoFallo = false; $('#f-logo-error').textContent = ''; };
      img.onerror = function () { logoFallo = true; $('#f-logo-error').textContent = 'No pudimos abrir esa imagen. Revisa que la liga abra directo la imagen.'; };
      img.src = url;
    }, 500);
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
    if (n === 2) renderServicios();
    if (n === 3) renderLigas();
    $('#navegacion').classList.toggle('oculto', n === 5);
    $('#btn-atras').style.visibility = n === 1 ? 'hidden' : 'visible';
    $('#btn-siguiente').textContent = n === 4 ? 'Generar mi página' : 'Siguiente';
    if (!sinScroll) $('#pasos-crear').scrollIntoView({ block: 'start' });
  }
  function avanzarHasta(meta) {
    for (var k = paso; k < meta && k <= 4; k++) {
      var e = validar(k);
      if (e.length) { if (k !== paso) irA(k, true); mostrarErrores(e); return false; }
    }
    return true;
  }
  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var e = validar(paso);
    if (e.length) { mostrarErrores(e); return; }
    if (paso < 4) { irA(paso + 1); return; }
    // Paso 4 válido: revisa también los anteriores antes de generar
    for (var k = 1; k <= 4; k++) { var ek = validar(k); if (ek.length) { irA(k, true); mostrarErrores(ek); return; } }
    generar().then(function () { irA(5); $('[data-paso="5"]').focus(); });
  });
  $('#btn-atras').addEventListener('click', function () { if (paso > 1) irA(paso - 1); });
  document.addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-ir]');
    if (!b) return;
    var meta = +b.dataset.ir;
    if (meta <= paso || paso === 5 || avanzarHasta(meta)) irA(meta);
  });
  $('#btn-reiniciar').addEventListener('click', function () {
    if (!window.confirm('¿Borrar todo lo que llenaste y empezar de cero?')) return;
    try { localStorage.removeItem(CLAVE); } catch (e) {}
    est = inicial(); llenar(); irA(1); cambio();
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
  function actualizarVista() {
    var cfg = construir();
    return CFG.codificar(cfg).then(function (h) {
      $('#vista-iframe').src = rutaVista(cfg, h);
      $('#vista-estado').textContent = 'Vista previa actualizada.';
    });
  }
  $('#vista-pagina').addEventListener('change', actualizarVista);

  /* ---------- Resultado ---------- */
  var cfgFinal = null;
  function generar() {
    cfgFinal = construir();
    return CFG.codificar(cfgFinal).then(function (h) {
      var dir = location.origin + location.pathname.replace(/[^\/]*$/, '');
      var liga = dir + '#' + h;
      $('#liga-final').value = liga;
      $('#btn-abrir-liga').href = liga;
      $('#liga-largo').textContent = 'Tu liga mide ' + liga.length + ' caracteres; contiene toda tu configuración.' +
        (liga.length > 1800 ? ' Si te parece larga para compartir, acórtala con un acortador de ligas o descarga tu config.js y publica tu propio sitio.' : '');
      $('#doc-carta').href = dir + 'carta.html?ejemplo=1#' + h;
      $('#doc-terminos').href = dir + 'terminos.html#' + h;
      $('#doc-privacidad').href = dir + 'privacidad.html#' + h;
      $('#liga-editar').href = dir + 'crear.html#e' + h;
      $('#lista-redirecciones').innerHTML = cfgFinal.servicios.filter(function (s) { return s.tipo === 'compra'; }).map(function (s) {
        return '<li><strong>' + P.esc(s.nombre) + ':</strong> ' + P.esc(dir + 'gracias.html?servicio=' + s.id) + '</li>';
      }).join('') || '<li>No tienes servicios con pago en línea.</li>';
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
      '   Generado con crear.html el ' + new Date().toLocaleDateString('es-MX', { dateStyle: 'long' }) + '.\n' +
      '   Sustituye el config.js de la plantilla por este archivo.\n' +
      '   - Cambia despacho.sitioWeb por tu dominio.\n' +
      '   - Donde diga "PENDIENTE", pega tus ligas (Stripe, Formspree, agenda).\n' +
      '   - Revisa la carta de encargo y pon encargo.revisado en true.\n' +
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

  /* ---------- Arranque ---------- */
  var hp = CFG.partesHash(location.hash);
  var editar = hp.ec ? ['c', hp.ec] : (hp.ej ? ['j', hp.ej] : null);
  (editar
    ? CFG.decodificar(editar[0], editar[1]).then(deconstruir).catch(function () { return desdeLocal(); })
    : Promise.resolve(desdeLocal())
  ).then(function (e) {
    est = e;
    llenar();
    revisarLogo();
    irA(1, true);
    actualizarVista();
  });
});
