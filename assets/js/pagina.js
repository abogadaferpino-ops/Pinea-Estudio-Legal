/* Inicio armado a la medida (config.pagina, lo genera crear.html).
   Si la configuración no trae «pagina» (como la de Pinea), no hace nada
   y se queda el inicio escrito en index.html. */
window.PineaConfigLista.then(function () {
  'use strict';
  var P = window.Pinea, C = P.config, G = C.pagina, esc = P.esc;
  var main = P.$('#contenido');
  if (!G || !main || document.body.dataset.pagina !== 'inicio') return;

  var d = C.despacho;
  var nombre = d.abogada || d.nombre;
  var primer = String(nombre).replace(/^(lic|licda|licdo|abog|mtra|mtro|dra|dr)\.?\s+/i, '').split(' ')[0];

  function parrafos(t) {
    return String(t || '').split(/\n\s*\n|\n/).map(function (x) { return x.trim(); }).filter(Boolean)
      .map(function (x) { return '<p>' + esc(x) + '</p>'; }).join('');
  }
  function cabeza(s, centrado) {
    return (s.etiqueta ? '<p class="eyebrow">' + esc(s.etiqueta) + '</p>' : '') +
      '<h2 id="t-' + s.id + '"' + (centrado ? ' class="centrado"' : '') + '>' + esc(s.titulo) + '</h2>' +
      (s.intro ? '<p class="intro' + (centrado ? ' centrado' : '') + '">' + esc(s.intro) + '</p>' : '');
  }
  function botonPrincipal(clase) {
    return P.principal
      ? '<a class="btn ' + clase + '" href="#" data-principal>' + esc(G.hero && G.hero.boton2 || 'Agenda tu asesoría') + ' · <span data-precio="principal"></span></a>'
      : '<a class="btn ' + clase + '" href="cotizar.html">Pide tu cotización</a>';
  }

  /* ---------- Portada ---------- */
  function hero() {
    var h = G.hero || {}, estilo = G.estilo || 'clasico';
    var notas = (h.notas || []).filter(Boolean);
    var texto =
      '<div class="hero-texto">' +
        (h.etiqueta ? '<p class="eyebrow">' + esc(h.etiqueta) + '</p>' : '') +
        '<h1>' + esc(h.titulo) + '</h1>' +
        (h.texto ? '<p class="intro">' + esc(h.texto) + '</p>' : '') +
        '<div class="botones">' +
          (P.seccionActiva('servicios') ? '<a class="btn btn-primario" href="#servicios">' + esc(h.boton || 'Elige tu servicio') + '</a>' : '') +
          botonPrincipal('btn-borde') +
        '</div>' +
        (notas.length ? '<p class="hero-nota">' + notas.map(function (n) { return '<span>' + esc(n) + '</span>'; }).join('') + '</p>' : '') +
      '</div>';
    var img = h.imagen;
    var visual = '';
    if (estilo === 'clasico') {
      visual = '<div class="hero-arco' + (img ? ' con-foto' : '') + '" aria-hidden="true">' +
        (img ? '<img src="' + esc(img) + '" alt="">' : (d.isotipo ? '<img src="' + esc(d.isotipo) + '" alt="">' : P.monograma('monograma-grande'))) + '</div>';
    } else if (estilo === 'dividido') {
      visual = '<div class="hero-imagen" aria-hidden="true">' +
        (img ? '<img src="' + esc(img) + '" alt="">' : '<div class="hero-imagen-vacia">' + P.monograma('monograma-grande') + '</div>') + '</div>';
    }
    var fondo = estilo === 'portada' && img ? ' style="--hero-img:url(&quot;' + esc(img) + '&quot;)"' : '';
    return '<section class="hero hero-' + estilo + (estilo === 'portada' && img ? ' con-foto' : '') + '"' + fondo + '>' +
      '<div class="contenedor hero-grid">' + texto + visual + '</div></section>';
  }

  /* ---------- Secciones ---------- */
  var S = {};
  S['como-funciona'] = function (s) {
    var pasos = (G.pasos || []).filter(function (p) { return p.titulo; });
    return cabeza(s) + '<ol class="pasos">' + pasos.map(function (p, i) {
      return '<li class="paso"><div class="paso-num" aria-hidden="true">' + (i + 1) + '</div><h3>' + esc(p.titulo) + '</h3>' +
        (p.texto ? '<p>' + esc(p.texto) + '</p>' : '') + '</li>';
    }).join('') + '</ol>';
  };
  S.servicios = function (s) {
    return cabeza(s) +
      '<div class="tabs" role="tablist" aria-label="Categorías de servicios" id="tabs"></div><div id="paneles"></div>' +
      (P.principal ? '<div class="tarjeta-duda textura" id="no-se"><div><h3>Todavía no sé qué necesito</h3>' +
        '<p>Está bien, es lo más común. En una asesoría revisamos tu situación y te decimos por dónde empezar.</p></div>' +
        '<div class="botones">' + botonPrincipal('btn-claro') +
        (C.contacto.whatsapp ? '<a class="btn btn-borde" data-wa="Hola, todavía no sé qué servicio necesito. ¿Me orientan?" href="#">Escríbenos por WhatsApp</a>' : '') +
        '</div></div>' : '');
  };
  S.sobre = function (s) {
    var foto = d.foto && !/foto-abogada\.svg$/.test(d.foto) ? d.foto : '';
    return '<div class="sobre-grid' + (foto ? '' : ' sin-foto') + '">' +
      (foto ? '<div class="sobre-foto"><img id="foto-abogada" src="' + esc(foto) + '" alt="' + esc(nombre) + '" loading="lazy"></div>'
            : '<div class="sobre-foto sobre-monograma" aria-hidden="true">' + P.monograma('monograma-grande') + '</div>') +
      '<div>' + cabeza(s) +
        '<div id="sobre-texto">' + parrafos(G.sobreTexto) + '</div>' +
        (d.firma ? '<p class="sobre-firma">' + esc(d.firma) + '</p>' : '') +
        (d.cedula ? '<p class="cedula">Cédula profesional ' + esc(d.cedula) + '</p>' : '') +
      '</div></div>';
  };
  S.galeria = function (s) {
    var imgs = (G.galeria || []).filter(function (g) { return g.src; });
    return cabeza(s) + '<div class="galeria">' + imgs.map(function (g) {
      return '<figure><img src="' + esc(g.src) + '" alt="' + esc(g.pie || '') + '" loading="lazy">' +
        (g.pie ? '<figcaption>' + esc(g.pie) + '</figcaption>' : '') + '</figure>';
    }).join('') + '</div>';
  };
  S.testimonios = function (s) {
    var ts = (G.testimonios || []).filter(function (t) { return t.texto && t.autor; });
    return cabeza(s) + '<div class="testimonios">' + ts.map(function (t) {
      return '<figure class="testimonio"><blockquote>“' + esc(t.texto) + '”</blockquote><figcaption><strong>' + esc(t.autor) + '</strong>' +
        (t.negocio ? ' · ' + esc(t.negocio) : '') + '</figcaption></figure>';
    }).join('') + '</div>';
  };
  S.preguntas = function (s) {
    var qs = (G.preguntas || []).filter(function (q) { return q.p; });
    return cabeza(s) + '<div class="faq">' + qs.map(function (q) {
      var auto = !q.r && /reprogram/i.test(q.p);
      return '<details><summary>' + esc(q.p) + '</summary>' +
        (auto ? '<p data-reprogramacion></p>' : parrafos(q.r)) + '</details>';
    }).join('') + '</div>';
  };
  S.contacto = function (s) {
    var c = C.contacto, tel = String(c.whatsapp || '').replace(/^52/, '').replace(/(\d{3})(\d{3})(\d{4})/, '$1 $2 $3');
    var items = [];
    if (c.whatsapp) items.push('<a class="contacto-item" data-wa="Hola, me gustaría información sobre sus servicios." href="#"><strong>WhatsApp</strong><span>' + esc(tel) + '</span></a>');
    if (c.correo) items.push('<a class="contacto-item" href="mailto:' + esc(c.correo) + '"><strong>Correo</strong><span>' + esc(c.correo) + '</span></a>');
    if (c.instagram) items.push('<a class="contacto-item" href="https://instagram.com/' + esc(c.instagram) + '" target="_blank" rel="noopener"><strong>Instagram</strong><span>@' + esc(c.instagram) + '</span></a>');
    if (d.ciudad) items.push('<div class="contacto-item"><strong>Ciudad</strong><span>' + esc(d.ciudad) + '</span></div>');
    if (c.horario) items.push('<div class="contacto-item"><strong>Horario</strong><span>' + esc(c.horario) + '</span></div>');
    return cabeza(s) + '<div class="contacto-grid">' + items.join('') + '</div>';
  };
  S.cierre = function (s) {
    return cabeza(s) + '<div class="botones">' + botonPrincipal('btn-claro') +
      (P.seccionActiva('servicios') ? '<a class="btn btn-borde" style="color:inherit;border-color:currentColor" href="#servicios">Ver servicios</a>' : '') + '</div>';
  };

  var activas = (G.secciones || []).filter(function (s) { return s.activa && S[s.id]; });
  var n = 0;
  main.innerHTML = hero() + activas.map(function (s) {
    var clase = s.id === 'cierre' ? 'fondo-oscuro textura cierre' : (n++ % 2 === 0 ? 'fondo-suave textura' : '');
    return '<section id="' + s.id + '" class="seccion ' + clase + '" aria-labelledby="t-' + s.id + '"><div class="contenedor">' +
      S[s.id](s) + '</div></section>';
  }).join('');
  P.rellenar(main);
});
