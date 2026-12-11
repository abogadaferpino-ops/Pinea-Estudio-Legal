/* Página de inicio: tarjetas de servicios por categoría y testimonios. */
window.PineaConfigLista.then(function () {
  'use strict';
  var P = window.Pinea, C = P.config;

  /* Foto de la abogada */
  var foto = P.$('#foto-abogada');
  if (foto && C.despacho.foto) foto.src = C.despacho.foto;

  /* ---------- Servicios en pestañas ---------- */
  var tabs = P.$('#tabs'), paneles = P.$('#paneles');

  function tarjeta(s) {
    var compra = s.tipo === 'compra';
    var nota = compra
      ? (s.rangos ? 'IVA incluido · según número de ' + (s.etiquetaUnidad || 'trabajadores') : 'IVA incluido')
      : (P.precioDesde(s) ? 'IVA incluido · precio final según tu caso' : 'Te respondemos en máximo 24 h hábiles');
    var precio = compra && s.rangos ? 'Desde ' + P.dinero(P.precioDesde(s)) : P.textoPrecio(s);
    var filas = [['Qué está pasando', s.pasando], ['Qué hacemos', s.hacemos], ['Qué recibes', s.recibes]]
      .filter(function (f) { return f[1]; });
    return '<article class="tarjeta">' +
      (s.necesidad ? '<p class="tarjeta-tipo">' + P.esc(s.nombre) + '</p><h3>' + P.esc(s.necesidad) + '</h3>' : '<h3>' + P.esc(s.nombre) + '</h3>') +
      '<dl>' + filas.map(function (f) { return '<div><dt>' + f[0] + '</dt><dd>' + P.esc(f[1]) + '</dd></div>'; }).join('') + '</dl>' +
      '<div class="tarjeta-pie">' +
        '<p class="precio">' + P.esc(precio) + '<small>' + P.esc(nota) + '</small></p>' +
        '<a class="btn ' + (compra ? 'btn-primario' : 'btn-borde') + ' btn-bloque" href="' + P.urlServicio(s) + '">' +
          (compra ? 'Contratar' : 'Pide tu cotización') +
          '<span class="sr-only">: ' + P.esc(s.nombre) + '</span></a>' +
      '</div>' +
    '</article>';
  }

  if (tabs && paneles) {
    var cats = C.categorias.filter(function (c) {
      return C.servicios.some(function (s) { return s.categoria === c.id; });
    });
    tabs.innerHTML = cats.map(function (c, i) {
      return '<button class="tab" role="tab" type="button" id="tab-' + c.id + '" aria-controls="panel-' + c.id + '" aria-selected="' + (i === 0) + '" tabindex="' + (i === 0 ? 0 : -1) + '">' + P.esc(c.nombre) + '</button>';
    }).join('');
    paneles.innerHTML = cats.map(function (c, i) {
      var lista = C.servicios.filter(function (s) { return s.categoria === c.id; });
      // primero los de compra directa
      lista.sort(function (a, b) { return (a.tipo === 'compra' ? 0 : 1) - (b.tipo === 'compra' ? 0 : 1); });
      return '<div role="tabpanel" id="panel-' + c.id + '" aria-labelledby="tab-' + c.id + '" tabindex="0"' + (i === 0 ? '' : ' hidden') + '>' +
        '<p class="panel-intro">' + P.esc(c.intro) + '</p>' +
        '<div class="tarjetas">' + lista.map(tarjeta).join('') + '</div></div>';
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
          : '<figure class="testimonio"><blockquote>“' + P.esc(t.texto) + '”</blockquote><figcaption><strong>' + P.esc(t.autor) + '</strong>' + (t.negocio ? ' · ' + P.esc(t.negocio) : '') + '</figcaption></figure>';
      }).join('');
    }
  }
});
