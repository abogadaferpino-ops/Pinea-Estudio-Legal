/* Página de inicio: tarjetas de servicios por categoría y testimonios. */
window.PineaConfigLista.then(function () {
  'use strict';
  var P = window.Pinea, C = P.config;
  var esc = P.esc;

  /* Foto de la abogada */
  var foto = P.$('#foto-abogada');
  if (foto && C.despacho.foto) foto.src = C.despacho.foto;

  /* ---------- Servicios en pestañas ---------- */
  var tabs = P.$('#tabs'), paneles = P.$('#paneles');

  /* Tarjeta clásica: la usan las páginas de despacho hechas con /encargo/crear */
  function tarjetaClasica(s) {
    var compra = s.tipo === 'compra';
    var nota = compra
      ? (s.rangos ? 'IVA incluido · según número de ' + (s.etiquetaUnidad || 'trabajadores') : 'IVA incluido')
      : (P.precioDesde(s) ? 'IVA incluido · precio final según tu caso' : 'Te respondemos en máximo 24 h hábiles');
    var precio = compra && s.rangos ? 'Desde ' + P.dinero(P.precioDesde(s)) : P.textoPrecio(s);
    var filas = [['Qué está pasando', s.pasando], ['Qué hacemos', s.hacemos], ['Qué recibes', s.recibes]]
      .filter(function (f) { return f[1]; });
    return '<article class="tarjeta">' +
      (s.necesidad ? '<p class="tarjeta-tipo">' + esc(s.nombre) + '</p><h3>' + esc(s.necesidad) + '</h3>' : '<h3>' + esc(s.nombre) + '</h3>') +
      '<dl>' + filas.map(function (f) { return '<div><dt>' + f[0] + '</dt><dd>' + esc(f[1]) + '</dd></div>'; }).join('') + '</dl>' +
      '<div class="tarjeta-pie">' +
        '<p class="precio">' + esc(precio) + '<small>' + esc(nota) + '</small></p>' +
        '<a class="btn ' + (compra ? 'btn-primario' : 'btn-borde') + ' btn-bloque" href="' + P.urlServicio(s) + '">' +
          (compra ? 'Contratar' : 'Pide tu cotización') +
          '<span class="sr-only">: ' + esc(s.nombre) + '</span></a>' +
      '</div>' +
    '</article>';
  }

  /* Tabla por número de trabajadores: 3 columnas + «Más de 15». */
  function tablaRangos(s) {
    var max = P.maxUnidades(s), u = s.etiquetaUnidad || 'trabajadores';
    return '<table class="tabla-rangos"><caption class="sr-only">Precio según número de ' + esc(u) + '</caption>' +
      '<thead><tr>' + s.rangos.map(function (r) { return '<th scope="col">' + r.min + '–' + r.max + '</th>'; }).join('') + '</tr></thead>' +
      '<tbody><tr>' + s.rangos.map(function (r) { return '<td>' + P.dinero(r.precio) + '</td>'; }).join('') + '</tr>' +
      '<tr><td colspan="' + s.rangos.length + '" class="tabla-mas">Más de ' + max + ': cotización personalizada</td></tr></tbody></table>';
  }

  /* Tarjeta compacta (sitio de Pinea): etiqueta, título, una línea, precio o tabla, botón y «Ver detalle». */
  function tarjeta(s) {
    var compra = s.tipo === 'compra';
    var etiqueta = s.insignia || (compra ? (s.rangos || s.escalonado ? 'Precio según tu equipo' : 'Precio fijo')
      : (s.aproximado ? 'Precio aproximado' : (P.precioDesde(s) || s.precioTexto ? 'Cotización' : 'Cotización personalizada')));
    var precio;
    if (s.rangos) {
      precio = '<p class="precio-nota">Precio por número de ' + esc(s.etiquetaUnidad || 'trabajadores') + ', IVA incluido' +
        (s.aproximado ? ' · aproximado' : '') + '</p>' + tablaRangos(s);
    } else if (s.desglose) {
      precio = '<p class="precio">' + esc(P.textoPrecio(s)) + '<small>' +
        s.desglose.map(function (d) { return esc(d[0]) + ' ' + P.dinero(d[1]); }).join(' + ') + ' · IVA incluido</small></p>';
    } else {
      var d = P.precioDesde(s);
      var nota = s.precioNota || (compra ? 'IVA incluido' : (d ? 'IVA incluido · precio final según tu caso' : 'Te respondemos en máximo 24 h hábiles'));
      precio = '<p class="precio">' + esc(s.precioTexto || (d ? P.textoPrecio(s) : 'Cotización personalizada')) + '<small>' + esc(nota) + '</small></p>';
    }
    var detalle = [];
    if (s.hacemos && s.hacemos !== s.descripcion) detalle.push('<p><strong>Qué hacemos:</strong> ' + esc(s.hacemos) + '</p>');
    if (s.incluye && s.incluye.length) detalle.push('<p><strong>Incluye:</strong></p><ul>' + s.incluye.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>');
    if (s.plazo) detalle.push('<p><strong>Plazo:</strong> ' + esc(s.plazo) + '</p>');
    if (s.fundamento) detalle.push('<p><strong>Fundamento:</strong> ' + esc(s.fundamento) + '</p>');
    if (s.opciones) detalle.push(s.opciones.map(function (o) { return '<p><strong>Opcional:</strong> ' + esc(o.texto) + ' (+' + P.dinero(o.precio) + ')</p>'; }).join(''));
    if (s.nota) detalle.push('<p class="detalle-nota">' + esc(s.nota) + '</p>');
    return '<article class="tarjeta tarjeta-compacta' + (s.insignia ? ' destacada' : '') + '">' +
      '<p class="tarjeta-tipo">' + (s.insignia ? '<span class="insignia">' + esc(etiqueta) + '</span>' : esc(etiqueta)) + '</p>' +
      '<h3>' + esc(s.nombre) + '</h3>' +
      '<p class="tarjeta-linea">' + esc(s.descripcion || s.necesidad || '') + '</p>' +
      (detalle.length ? '<details class="detalle"><summary>Ver detalle<span class="sr-only"> de ' + esc(s.nombre) + '</span></summary>' + detalle.join('') + '</details>' : '') +
      '<div class="tarjeta-pie">' + precio +
        '<a class="btn ' + (compra ? 'btn-primario' : 'btn-borde') + ' btn-bloque" href="' + P.urlServicio(s) + '">' +
          (compra ? 'Contratar' : 'Pide tu cotización') +
          '<span class="sr-only">: ' + esc(s.nombre) + '</span></a>' +
      '</div>' +
    '</article>';
  }

  /* Recuadro al inicio de la pestaña (Reforma 2027) */
  function aviso(a) {
    return '<aside class="aviso-reforma" aria-label="' + esc(a.titulo) + '">' +
      '<p class="tarjeta-tipo">' + esc(a.titulo) + '</p>' +
      '<p class="aviso-reforma-texto">' + esc(a.texto) + '</p>' +
      '<ol class="linea-tiempo">' + a.linea.map(function (x) {
        return '<li><span>' + esc(x[0]) + '</span><strong>' + esc(x[1]) + '</strong></li>';
      }).join('') + '</ol>' +
      (a.fundamento ? '<details class="detalle"><summary>Ver detalle</summary><p><strong>Fundamento:</strong> ' + esc(a.fundamento) + '</p></details>' : '') +
    '</aside>';
  }

  /* Iguala mensual: tabla comparativa de 2 columnas */
  function comparativa(c, lista) {
    var filas = Object.keys(lista[0].caracteristicas || {});
    var rangos = lista[0].rangos || [];
    var max = P.maxUnidades(lista[0]);
    var th = function (s) { return '<th scope="col">' + esc(s.columna || s.nombre) + '</th>'; };
    return '<div class="comparativa-caja"><table class="comparativa">' +
      '<caption class="sr-only">Comparativa de niveles de iguala mensual</caption>' +
      '<thead><tr><td></td>' + lista.map(th).join('') + '</tr></thead><tbody>' +
      filas.map(function (f) {
        return '<tr><th scope="row">' + esc(f) + '</th>' + lista.map(function (s) { return '<td>' + esc(s.caracteristicas[f]) + '</td>'; }).join('') + '</tr>';
      }).join('') +
      rangos.map(function (r, i) {
        return '<tr class="fila-precio"><th scope="row">' + r.min + '–' + r.max + ' trabajadores</th>' +
          lista.map(function (s) { return '<td>' + P.dinero(s.rangos[i].precio) + '<small> al mes</small></td>'; }).join('') + '</tr>';
      }).join('') +
      '<tr><th scope="row">Más de ' + max + '</th>' + lista.map(function () { return '<td>Cotización</td>'; }).join('') + '</tr>' +
      '<tr class="fila-botones"><td></td>' + lista.map(function (s) {
        return '<td><a class="btn btn-primario btn-chico" href="' + P.urlServicio(s) + '">Solicitar iguala<span class="sr-only">: ' + esc(s.nombre) + '</span></a></td>';
      }).join('') + '</tr>' +
      '</tbody></table></div>' +
      '<div class="comparativa-notas">' +
        (c.enAmbos ? '<div><h3>En ambos niveles</h3><ul>' + c.enAmbos.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>' : '') +
        (c.condiciones ? '<div><h3>Condiciones</h3><ul>' + c.condiciones.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>' : '') +
      '</div>' +
      '<p class="panel-nota">Precios mensuales con IVA incluido. La iguala se solicita sin cobro en línea: te enviamos la propuesta por escrito.</p>';
  }

  function panelPinea(c) {
    var lista = C.servicios.filter(function (s) { return s.categoria === c.id; });
    if (c.panel === 'comparativa') return comparativa(c, lista);
    var html = c.aviso ? aviso(c.aviso) : '';
    // Tarjetas en el orden de config.js, agrupadas por subgrupo
    var grupos = [];
    lista.forEach(function (s) {
      var g = s.subgrupo || '';
      if (!grupos.length || grupos[grupos.length - 1].nombre !== g) grupos.push({ nombre: g, items: [] });
      grupos[grupos.length - 1].items.push(s);
    });
    html += grupos.map(function (g) {
      return (g.nombre ? '<h3 class="subgrupo">' + esc(g.nombre) + '</h3>' : '') +
        '<div class="tarjetas">' + g.items.map(tarjeta).join('') + '</div>';
    }).join('');
    if (c.nota) html += '<p class="panel-nota">' + esc(c.nota) + '</p>';
    return html;
  }

  function panelClasico(c) {
    var lista = C.servicios.filter(function (s) { return s.categoria === c.id; });
    // primero los de compra directa
    lista.sort(function (a, b) { return (a.tipo === 'compra' ? 0 : 1) - (b.tipo === 'compra' ? 0 : 1); });
    return '<div class="tarjetas">' + lista.map(tarjetaClasica).join('') + '</div>';
  }

  if (tabs && paneles) {
    var pinea = P.sitio === 'pinea';
    var cats = C.categorias.filter(function (c) {
      return C.servicios.some(function (s) { return s.categoria === c.id; });
    });
    tabs.innerHTML = cats.map(function (c, i) {
      return '<button class="tab" role="tab" type="button" id="tab-' + c.id + '" aria-controls="panel-' + c.id + '" aria-selected="' + (i === 0) + '" tabindex="' + (i === 0 ? 0 : -1) + '">' + esc(c.nombre) + '</button>';
    }).join('');
    paneles.innerHTML = cats.map(function (c, i) {
      return '<div role="tabpanel" id="panel-' + c.id + '" aria-labelledby="tab-' + c.id + '" tabindex="0"' + (i === 0 ? '' : ' hidden') + '>' +
        '<p class="panel-intro">' + esc(c.intro) + '</p>' +
        (pinea ? panelPinea(c) : panelClasico(c)) + '</div>';
    }).join('');

    if (cats.length < 2) tabs.classList.add('oculto'); // una sola categoría: sin pestañas
    var botones = P.$$('.tab', tabs);
    function activar(btn, enfocar) {
      botones.forEach(function (b) {
        var sel = b === btn;
        b.setAttribute('aria-selected', String(sel));
        b.tabIndex = sel ? 0 : -1;
        P.$('#' + b.getAttribute('aria-controls')).hidden = !sel;
      });
      if (enfocar) btn.focus();
      btn.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
    }
    botones.forEach(function (b, i) {
      b.addEventListener('click', function () { activar(b); });
      b.addEventListener('keydown', function (e) {
        var j = null;
        if (e.key === 'ArrowRight') j = (i + 1) % botones.length;
        if (e.key === 'ArrowLeft') j = (i - 1 + botones.length) % botones.length;
        if (e.key === 'Home') j = 0;
        if (e.key === 'End') j = botones.length - 1;
        if (j !== null) { e.preventDefault(); activar(botones[j], true); }
      });
    });
  }

  /* ---------- Ubicación (Google Maps) ---------- */
  var mapa = C.encargo && C.encargo.mapa, secMapa = P.$('#ubicacion');
  if (secMapa) {
    if (!mapa || !mapa.liga) secMapa.remove();
    else {
      P.$('#mapa-liga').href = mapa.liga;
      var marco = P.$('#mapa-marco');
      if (marco && mapa.embed) marco.src = mapa.embed;
      else if (marco) marco.remove();
    }
  }

  /* ---------- Testimonios ---------- */
  var sec = P.$('#testimonios'), lista = P.$('#lista-testimonios');
  if (sec && !C.pagina) {
    if (!C.secciones.testimonios) {
      sec.remove();
    } else if (lista) {
      lista.innerHTML = C.testimonios.map(function (t) {
        var vacio = !t.autor || /pr[oó]ximamente/i.test(t.texto);
        return vacio
          ? '<figure class="testimonio vacio"><span>Próximamente</span></figure>'
          : '<figure class="testimonio"><blockquote>“' + esc(t.texto) + '”</blockquote><figcaption><strong>' + esc(t.autor) + '</strong>' + (t.negocio ? ' · ' + esc(t.negocio) : '') + '</figcaption></figure>';
      }).join('');
    }
  }
});
