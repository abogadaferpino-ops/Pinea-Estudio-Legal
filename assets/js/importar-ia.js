/* /encargo/crear — «Crea tu página con IA».
   El abogado sube un PDF o pega texto (y, si quiere, su logo). El texto se lee en
   el navegador (pdf.js), se manda a /api/importar y con la respuesta se llenan los
   pasos del formulario. Cada campo llenado lleva «IA · revísalo» hasta que lo editan.
   Si algo falla, el formulario manual queda igual que siempre. */
window.PineaConfigLista.then(function () {
  'use strict';
  var P = window.Pinea, $ = P.$, $$ = P.$$;
  var caja = $('#importar-ia');
  if (!caja) return;

  var MAX = 15000;
  var LIMITE_MS = 60000;
  var PDFJS = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';
  var EJEMPLO = [
    'Lic. Daniela Ortiz Reyes',
    'Abogada laboral y corporativa en Querétaro, Qro. Ayudo a dueños de pequeños negocios a tener a su equipo, sus contratos y su marca en orden, con precios claros desde el principio.',
    'WhatsApp: 442 123 4567 · Correo: daniela@ejemplo.com',
    '',
    'SERVICIOS Y PRECIOS (todos con IVA incluido)',
    '',
    '1. Asesoría legal por videollamada (45 minutos) – $750',
    'Revisamos tu caso, resolvemos tus dudas y te mando un resumen por escrito con tus siguientes pasos. Se agenda en un máximo de 48 horas.',
    '',
    '2. Contratos individuales de trabajo',
    'De 1 a 5 trabajadores: $2,900',
    'De 6 a 15 trabajadores: $5,800',
    'De 16 a 30 trabajadores: $9,500',
    'Incluye contratos personalizados por puesto y una sesión para explicártelos. Entrega en 5 días hábiles. No incluye el alta ante el IMSS.',
    '',
    '3. Registro de marca ante el IMPI – a partir de $6,500 más los derechos que cobra el IMPI',
    'Incluye búsqueda de antecedentes, preparación y presentación de la solicitud, y seguimiento hasta la resolución.',
    '',
    '4. Defensa en juicio laboral – el precio depende del caso',
    'Te represento ante el Tribunal Laboral. Primero revisamos tu caso en una asesoría y te mando una propuesta por escrito.'
  ].join('\n');

  var E = null; // puente con crear.js (window.EncargoCrear)
  function est() { return E.estado(); }

  /* ---------- Lectura del PDF en el navegador (pdf.js desde cdnjs) ---------- */
  var cargaPdf = null;
  function pdfjs() {
    if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
    if (cargaPdf) return cargaPdf;
    cargaPdf = new Promise(function (ok, no) {
      var s = document.createElement('script');
      s.src = PDFJS + 'pdf.min.js';
      s.onload = function () {
        window.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS + 'pdf.worker.min.js';
        ok(window.pdfjsLib);
      };
      s.onerror = function () { cargaPdf = null; no(new Error('No pudimos cargar el lector de PDF. Revisa tu conexión o pega el texto.')); };
      document.head.appendChild(s);
    });
    return cargaPdf;
  }
  function textoDePdf(file) {
    return pdfjs().then(function (lib) {
      return file.arrayBuffer().then(function (buf) { return lib.getDocument({ data: buf }).promise; });
    }).then(function (doc) {
      var paginas = [], total = Math.min(doc.numPages, 40);
      var cadena = Promise.resolve();
      for (var i = 1; i <= total; i++) {
        (function (n) {
          cadena = cadena.then(function () { return doc.getPage(n); }).then(function (pg) { return pg.getTextContent(); }).then(function (c) {
            var linea = '', lineas = [];
            c.items.forEach(function (it) { linea += it.str; if (it.hasEOL) { lineas.push(linea); linea = ''; } else linea += ' '; });
            if (linea.trim()) lineas.push(linea);
            paginas.push(lineas.map(function (l) { return l.replace(/\s+/g, ' ').trim(); }).filter(Boolean).join('\n'));
          });
        })(i);
      }
      return cadena.then(function () { return paginas.join('\n\n'); });
    });
  }

  /* ---------- Colores dominantes del logo (canvas) ---------- */
  function coloresDeImagen(src) {
    return new Promise(function (ok) {
      var img = new Image();
      img.onload = function () {
        var c = document.createElement('canvas'), k = Math.min(1, 80 / Math.max(img.naturalWidth, img.naturalHeight));
        c.width = Math.max(1, Math.round(img.naturalWidth * k)); c.height = Math.max(1, Math.round(img.naturalHeight * k));
        var x = c.getContext('2d', { willReadFrequently: true });
        x.drawImage(img, 0, 0, c.width, c.height);
        var px = x.getImageData(0, 0, c.width, c.height).data, cubetas = {};
        for (var i = 0; i < px.length; i += 4) {
          if (px[i + 3] < 128) continue;                                   // transparente
          var r = px[i], g = px[i + 1], b = px[i + 2];
          if (r > 235 && g > 235 && b > 235) continue;                     // fondo blanco
          var clave = (r >> 4) + ',' + (g >> 4) + ',' + (b >> 4);
          var cu = cubetas[clave] || (cubetas[clave] = { n: 0, r: 0, g: 0, b: 0 });
          cu.n++; cu.r += r; cu.g += g; cu.b += b;
        }
        var lista = Object.keys(cubetas).map(function (k2) {
          var cu = cubetas[k2]; return { n: cu.n, rgb: [cu.r / cu.n, cu.g / cu.n, cu.b / cu.n] };
        }).sort(function (a, b) { return b.n - a.n; });
        var elegidos = [];
        lista.forEach(function (c2) {
          if (elegidos.length >= 3) return;
          var lejos = elegidos.every(function (e) {
            return Math.sqrt(e.rgb.reduce(function (s, v, j) { return s + Math.pow(v - c2.rgb[j], 2); }, 0)) > 60;
          });
          if (lejos) elegidos.push(c2);
        });
        ok(elegidos.map(function (e) { return '#' + e.rgb.map(function (v) { return ('0' + Math.round(v).toString(16)).slice(-2); }).join(''); }));
      };
      img.onerror = function () { ok([]); };
      img.src = src;
    });
  }
  function saturacion(h) {
    var c = [1, 3, 5].map(function (i) { return parseInt(h.substr(i, 2), 16) / 255; });
    var mx = Math.max.apply(null, c), mn = Math.min.apply(null, c);
    return mx === 0 ? 0 : (mx - mn) / mx;
  }
  /* Propone los 4 colores de la página a partir de los del logo, cuidando que se lean bien */
  function paletaDeLogo(cols) {
    var K = E.color;
    if (!cols.length) return null;
    var porSat = cols.slice().sort(function (a, b) { return saturacion(b) - saturacion(a); });
    var acento = porSat[0];
    var fondo = K.mezcla(acento, '#ffffff', 0.95), suave = K.mezcla(acento, '#ffffff', 0.6);
    for (var i = 0; i < 10 && K.contraste(acento, fondo) < 3.2; i++) acento = K.mezcla(acento, '#000000', 0.15);
    var oscuros = cols.filter(function (c) { return K.contraste(c, fondo) >= 4.5 && K.contraste(c, suave) >= 4.5; });
    var oscuro = oscuros.length ? oscuros.sort(function (a, b) { return K.contraste(b, fondo) - K.contraste(a, fondo); })[0] : K.mezcla(acento, '#1c1d18', 0.6);
    for (var j = 0; j < 10 && (K.contraste(oscuro, fondo) < 4.6 || K.contraste(oscuro, suave) < 4.6); j++) oscuro = K.mezcla(oscuro, '#000000', 0.2);
    return { acento: acento, oscuro: oscuro, suave: suave, fondo: fondo };
  }

  /* ---------- Etiquetas «IA · revísalo» ---------- */
  function marcas() { var e = est(); if (!e.ia) e.ia = {}; return e.ia; }
  function etiquetaDe(el) {
    return document.querySelector('label[for="' + el.id + '"]') || (el.closest('.campo') && el.closest('.campo').querySelector('.etiqueta'));
  }
  function pintarMarcas() {
    if (!E) return;
    var m = est().ia || {};
    $$('.con-ia').forEach(function (el) { if (!m[el.id]) quitarMarca(el); });
    Object.keys(m).forEach(function (id) {
      var el = document.getElementById(id);
      if (!el || el.classList.contains('con-ia')) return;
      el.classList.add('con-ia');
      var lb = etiquetaDe(el);
      if (lb && !lb.querySelector('.marca-ia')) lb.insertAdjacentHTML('beforeend', ' <span class="marca-ia" aria-label="Llenado con IA: revísalo">IA · revísalo</span>');
    });
  }
  function quitarMarca(el) {
    el.classList.remove('con-ia');
    var lb = etiquetaDe(el), b = lb && lb.querySelector('.marca-ia');
    if (b) b.remove();
  }
  document.addEventListener('input', function (ev) {
    var el = ev.target;
    if (!E || !el.id || !est().ia || !est().ia[el.id]) return;
    delete est().ia[el.id];
    quitarMarca(el);
    E.guardar();
    pendientes();
  });
  var tMarcas;
  new MutationObserver(function () { clearTimeout(tMarcas); tMarcas = setTimeout(pintarMarcas, 30); })
    .observe($('#form-crear') || document.body, { childList: true, subtree: true });

  /* ---------- Pendientes (datos_faltantes) ---------- */
  function pendientes() {
    var box = $('#ia-pendientes'), lista = (E && est().iaPendientes) || [];
    if (!box) return;
    box.hidden = !lista.length;
    if (!lista.length) return;
    var marcados = Object.keys(est().ia || {}).length;
    box.innerHTML = '<div class="ia-pendientes-cabeza"><h2>Pendientes para completar tu página</h2>' +
      '<button type="button" class="btn-texto" id="ia-pendientes-cerrar">Ocultar</button></div>' +
      '<p>Armamos tu página con lo que encontramos. Revisa cada campo marcado <span class="marca-ia">IA · revísalo</span>' +
      (marcados ? ' (quedan ' + marcados + ')' : '') + ' y completa lo que falta:</p>' +
      '<ul>' + lista.map(function (x) { return '<li>' + P.esc(x) + '</li>'; }).join('') + '</ul>';
  }
  document.addEventListener('click', function (ev) {
    if (ev.target.id === 'ia-pendientes-cerrar') { est().iaPendientes = []; E.guardar(); pendientes(); }
    if (ev.target.id === 'btn-reiniciar') setTimeout(function () { pendientes(); pintarMarcas(); }, 50);
  });

  /* ---------- Respuesta de la IA → formulario ---------- */
  function cadena(v) { return v == null ? '' : String(v); }
  function soloDigitos(s) { var d = String(s || '').replace(/\D/g, ''); return d.length === 12 && d.indexOf('52') === 0 ? d.slice(2) : d; }
  function aplicar(d) {
    var e = est(), m = e.ia = {}, faltan = (d.datos_faltantes || []).slice();
    function poner(id) { m[id] = true; }
    var pf = d.perfil || {};
    if (pf.nombre) { e.nombre = pf.nombre; poner('f-nombre'); }
    if (pf.despacho && pf.despacho !== pf.nombre) { e.despacho = pf.despacho; poner('f-despacho'); }
    if (pf.ciudad) { e.ciudad = pf.ciudad; poner('f-ciudad'); }
    var w = soloDigitos(pf.whatsapp);
    if (w.length === 10) { e.whatsapp = w; poner('f-whatsapp'); }
    if (/^\S+@\S+\.\S+$/.test(pf.correo || '')) { e.correo = pf.correo; poner('f-correo'); }
    if (pf.especialidad) {
      e.hero.etiqueta = pf.especialidad + (pf.ciudad && pf.especialidad.indexOf(pf.ciudad) < 0 ? ' en ' + pf.ciudad : '');
      poner('p-hero-etiqueta');
    }
    if (pf.frase_presentacion) { e.hero.texto = pf.frase_presentacion; poner('p-hero-texto'); }

    e.servicios = d.servicios.map(function (s) {
      var tipo = s.tipo_precio === 'por_rangos' ? 'rangos' : s.tipo_precio === 'fijo' ? 'fijo' : 'cotizacion';
      var recibe = [s.que_incluye, s.entregables ? 'Entregables: ' + s.entregables : '', s.plazo ? 'Plazo: ' + s.plazo : '',
        s.que_no_incluye ? 'No incluye: ' + s.que_no_incluye : ''].filter(Boolean).map(function (x) { x = x.trim(); return /[.!?…]$/.test(x) ? x : x + '.'; }).join(' ');
      var sv = E.nuevoServicio({
        nombre: s.nombre, categoria: d.categorias && d.categorias.length > 1 ? s.categoria : '',
        descripcion: s.descripcion, recibe: recibe, tipoPrecio: tipo,
        precio: tipo === 'fijo' ? cadena(s.precio) : '', precioDesde: tipo === 'cotizacion' ? cadena(s.precio_desde) : '',
        unidad: tipo === 'rangos' && s.unidad !== 'trabajadores' ? s.unidad : '',
        rangos: tipo === 'rangos' ? s.rangos.map(function (r) { return { min: cadena(r.min), max: cadena(r.max), precio: cadena(r.precio), stripe: '' }; })
          : [{ min: '1', max: '5', precio: '', stripe: '' }]
      });
      var b = 's-' + sv.uid;
      ['nombre', 'descripcion', 'recibe'].forEach(function (k) { if (sv[k]) poner(b + '-' + k); });
      if (sv.categoria) poner(b + '-categoria');
      if (tipo === 'fijo') poner(b + '-precio');
      if (tipo === 'cotizacion' && sv.precioDesde) poner(b + '-desde');
      if (tipo === 'rangos') {
        if (sv.unidad) poner(b + '-unidad');
        sv.rangos.forEach(function (r, j) { ['min', 'max', 'precio'].forEach(function (k) { poner('r-' + sv.uid + '-' + j + '-' + k); }); });
      }
      // Lo que la página no puede publicar tal cual: se avisa, no se inventa
      if (tipo === 'fijo' && !sv.precio) faltan.push('«' + s.nombre + '»: falta el precio.');
      if (tipo === 'rangos' && s.rangos.some(function (r) { return r.precio == null; })) faltan.push('«' + s.nombre + '»: falta el precio de algún rango.');
      if (/[.,]\d/.test(sv.precio + sv.rangos.map(function (r) { return r.precio; }).join(' '))) faltan.push('«' + s.nombre + '»: tu página usa precios en pesos cerrados; revisa los centavos.');
      if (s.incluye_iva === false && tipo !== 'cotizacion') faltan.push('«' + s.nombre + '»: tu documento dice que el precio es más IVA. En tu página los precios se muestran con IVA incluido: escribe el precio final.');
      if (s.incluye_iva == null && tipo !== 'cotizacion') faltan.push('«' + s.nombre + '»: confirma que el precio ya incluye IVA.');
      return sv;
    });

    if (d.preguntas_frecuentes && d.preguntas_frecuentes.length) {
      e.preguntas = d.preguntas_frecuentes.map(function (q) { return { p: q.pregunta, r: q.respuesta }; });
      e.preguntas.forEach(function (q, i) { poner('p-preguntas-' + i + '-p'); poner('p-preguntas-' + i + '-r'); });
      e.secciones.forEach(function (s) { if (s.id === 'preguntas') s.activa = true; });
    }
    if (!e.cedula && !faltan.some(function (x) { return /c[ée]dula/i.test(x); })) faltan.push('Tu cédula profesional (paso 1).');
    e.iaPendientes = faltan.filter(function (x, i) { return faltan.indexOf(x) === i; });
  }

  /* ---------- Interfaz ---------- */
  var inPdf = $('#imp-pdf'), inTexto = $('#imp-texto'), inLogo = $('#imp-logo');
  var btn = $('#btn-ia'), btnEj = $('#btn-ejemplo');
  var prog = $('#ia-progreso'), err = $('#ia-error'), info = $('#ia-colores'), nota = $('#imp-nota');
  var PASOS = ['Leyendo tu documento', 'Ordenando servicios', 'Redactando alcances', '¡Listo!'];
  var tPasos = [];
  function progreso(n) {
    prog.hidden = false;
    prog.innerHTML = '<p class="ia-armando"><span class="ia-giro" aria-hidden="true"></span> Armando tu página…</p><ol class="ia-pasos">' +
      PASOS.map(function (t, i) { return '<li class="' + (i < n ? 'hecho' : i === n ? 'actual' : '') + '">' + t + '</li>'; }).join('') + '</ol>';
  }
  function ocupado(si) {
    btn.disabled = btnEj.disabled = si;
    btn.textContent = si ? 'Armando tu página…' : 'Armar mi página con IA';
    caja.setAttribute('aria-busy', si ? 'true' : 'false');
  }
  function fallo(detalle) {
    tPasos.forEach(clearTimeout);
    prog.hidden = true;
    err.hidden = false;
    err.innerHTML = '<strong>No pudimos leer tu documento; puedes llenar tu página a mano.</strong>' +
      (detalle ? '<br><span class="ayuda">' + P.esc(detalle) + '</span>' : '');
    ocupado(false);
  }

  function reunirTexto() {
    var pegado = inTexto.value.trim(), f = inPdf.files && inPdf.files[0];
    if (!f) return Promise.resolve(pegado);
    if (f.type !== 'application/pdf' && !/\.pdf$/i.test(f.name)) return Promise.reject(new Error('El archivo no es un PDF. Si es Word, guárdalo como PDF o pega el texto.'));
    if (f.size > 30e6) return Promise.reject(new Error('El PDF pesa más de 30 MB.'));
    return textoDePdf(f).then(function (t) {
      if (t.replace(/\s/g, '').length < 20) throw new Error('Tu PDF parece una imagen escaneada y no trae texto. Pega el texto en el recuadro.');
      return (t + (pegado ? '\n\n' + pegado : '')).trim();
    });
  }

  function logoListo() {
    var f = inLogo.files && inLogo.files[0];
    if (!f) return Promise.resolve(null);
    if (!/^image\/(png|jpeg)$/.test(f.type)) return Promise.reject(new Error('El logo debe ser PNG o JPG.'));
    return E.comprimir(f, E.opLogo).then(function (src) {
      return coloresDeImagen(src).then(function (cols) { return { src: src, colores: cols }; });
    });
  }

  function armar() {
    err.hidden = true; info.hidden = true; nota.textContent = '';
    ocupado(true);
    progreso(0);
    var logo = null;
    logoListo().then(function (l) { logo = l; return reunirTexto(); }).then(function (texto) {
      if (texto.length < 20) throw new Error('Sube tu PDF o pega el texto de tus servicios.');
      if (texto.length > MAX) {
        nota.textContent = 'Tu documento es largo: usamos los primeros 15,000 caracteres.';
        texto = texto.slice(0, MAX);
      }
      tPasos = [setTimeout(function () { progreso(1); }, 2500), setTimeout(function () { progreso(2); }, 9000)];
      var ctrl = new AbortController(), t = setTimeout(function () { ctrl.abort(); }, LIMITE_MS);
      return fetch('/api/importar', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ texto: texto }), signal: ctrl.signal
      }).then(function (r) {
        clearTimeout(t);
        return r.json().catch(function () { return {}; }).then(function (j) {
          if (!r.ok || !j.ok || !j.datos) throw new Error(j.error || 'El servidor respondió ' + r.status + '.');
          return j.datos;
        });
      }, function (e) {
        clearTimeout(t);
        throw new Error(e.name === 'AbortError' ? 'La IA tardó más de 60 segundos.' : 'No hubo conexión con el servidor.');
      });
    }).then(function (datos) {
      tPasos.forEach(clearTimeout);
      aplicar(datos);
      var e = est();
      if (logo) {
        e.logo = logo.src;
        var pal = paletaDeLogo(logo.colores);
        if (pal) {
          e.colores = pal;
          info.hidden = false;
          info.innerHTML = '<p><strong>Colores de tu logo:</strong> ' + logo.colores.map(function (c) {
            return '<i class="ia-muestra" style="background:' + c + '" title="' + c + '"></i>';
          }).join('') + ' Los usamos en tu página. Puedes cambiarlos en el paso <button type="button" class="btn-texto" data-ir="2">2 · Marca</button>.</p>';
        }
      }
      progreso(4);
      E.refrescar(1);
      pendientes();
      setTimeout(function () { prog.hidden = true; ocupado(false); $('#ia-pendientes').scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 900);
    }).catch(function (e) {
      console.warn('[IA]', e);
      fallo(e && e.message);
    });
  }

  btn.addEventListener('click', armar);
  btnEj.addEventListener('click', function () {
    inTexto.value = EJEMPLO;
    inPdf.value = '';
    armar();
  });
  inPdf.addEventListener('change', function () {
    var f = inPdf.files && inPdf.files[0];
    $('#imp-pdf-nombre').textContent = f ? f.name : '';
  });

  // crear.js avisa cuando ya cargó el borrador (o la liga de edición)
  function iniciar() { E = window.EncargoCrear; pendientes(); pintarMarcas(); }
  E = window.EncargoCrear || null;
  document.addEventListener('encargo:listo', iniciar);
});
