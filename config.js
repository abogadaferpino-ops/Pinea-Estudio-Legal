/* =====================================================================
   CONFIGURACIÓN DEL SITIO — el único archivo que necesitas editar.
   ---------------------------------------------------------------------
   - Precios: números enteros en pesos, CON IVA incluido.
   - Donde diga "PENDIENTE", pega tu liga o dato real.
   - Mientras una liga diga "PENDIENTE", el sitio funciona en
     "modo demostración": no cobra y te avisa en pantalla.
   ===================================================================== */

/* ---------- Constantes del catálogo ---------- */
var DERECHOS_IMPI = 3126;     // CONFIRMAR con Fer: 2814 si la solicitud se presenta en línea
var HONORARIOS_MARCA = 2320;
var DOMICILIO = "Av. Montes Apalaches núm. 22, Fracc. Colinas del Padre Tercera Sección, Zacatecas, Zac.";

window.PINEA_CONFIG = {

  /* ---------- 1. Despacho y marca ---------- */
  despacho: {
    nombre: "Pinea Estudio Legal",
    abogada: "Abogada Fernanda Pino",
    firma: "Mtra. María Fernanda Pino Izaguirre · Fundadora de Pinea Estudio Legal",
    domicilio: DOMICILIO,
    cedula: "13052819",
    ciudad: "Zacatecas, Zac.",
    zonas: "Zacatecas, Guadalupe y Calera",
    sitioWeb: "",   // vacío = la dirección donde esté publicada (Vercel, Cloudflare o tu dominio)
    logo: "assets/img/logo-verde-pino.png",          // logo para fondos claros
    logoClaro: "assets/img/logo-blanco-lino.png",    // logo para fondos oscuros
    isotipo: "assets/img/isotipo-verde-pino.png",
    patron: "assets/img/patron-pistache.jpg",
    foto: "assets/img/foto-abogada.svg"              // reemplázala por tu foto (formato vertical)
  },

  /* ---------- 2. Contacto ---------- */
  contacto: {
    whatsapp: "524921614526",          // con código de país, sin espacios ni "+"
    correo: "abogadaferpino@gmail.com",
    instagram: "pineaestudiolegal",    // sin "@"
    horario: "Lunes a viernes, 9:00 a 18:00 h"
  },

  /* ---------- 3. Colores y tipografías ---------- */
  colores: {
    oscuro: "#4a4c3f",   // verde pino: texto y fondos oscuros
    acento: "#6b855d",   // verde olivo: botones y acentos
    suave:  "#cddca5",   // pistache: fondos suaves
    fondo:  "#fbfdf0"    // blanco lino: fondo principal
  },
  tipografias: {
    titulos: "'Playfair Display', Georgia, serif",
    texto: "'Montserrat', system-ui, -apple-system, 'Segoe UI', sans-serif",
    googleFonts: "https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&family=Playfair+Display:wght@500;600&display=swap"
  },

  /* ---------- 4. Integraciones ---------- */
  integraciones: {
    // Formspree: https://formspree.io → New form → copia el endpoint (https://formspree.io/f/xxxxxxx)
    formspree: "PENDIENTE",
    // Google Calendar → Agendas de citas → Compartir → copia la liga pública de reserva
    agenda: "PENDIENTE",
    // true mientras uses ligas de Stripe en modo prueba (muestra un aviso en el pago)
    stripeModoPrueba: true
  },

  /* ---------- 5. Transferencia SPEI ---------- */
  spei: {
    banco: "[BANCO – PENDIENTE]",
    titular: "[TITULAR – PENDIENTE]",
    clabe: "[CLABE – PENDIENTE]",
    prefijoFolio: "PIN"   // folio: PIN-AAMM-XXXX (ej. PIN-2612-4K7Q)
  },

  /* ---------- 6. Carta de encargo ----------
     Se muestra antes de pagar y el cliente la acepta con su nombre.
     Cada vez que cambies el texto de encargo.js, sube la "version".   */
  encargo: {
    revisado: true,                  // false = la carta muestra "BORRADOR – revisar por la abogada"
    version: "1.2 (diciembre 2026)",
    nombreLegal: "María Fernanda Pino Izaguirre",    // nombre completo como aparece en tu cédula
    domicilio: DOMICILIO,
    jurisdiccion: "Zacatecas, Zacatecas",
    zonaHoraria: "America/Mexico_City",
    genero: "f",                     // "f" = «la Abogada» · "m" = «el Abogado» en la carta
    reprogramacion: { veces: 1, horas: 24 }, // veces: 0 = no se reprograma
    // Ubicación (sección «Dónde estamos» del inicio)
    mapa: {
      liga: "https://maps.app.goo.gl/Mc3HSwQ7emscfYzk7",
      embed: "https://maps.google.com/maps?q=22.7474964,-102.5962925&z=17&output=embed"
    },
    // Lo que NO incluye ningún servicio (cada servicio puede agregar los suyos en "noIncluye")
    noIncluyeGeneral: [
      "Gastos de terceros: derechos, aranceles, honorarios notariales o cuotas de registro.",
      "Servicios adicionales no descritos en esta carta, que se cotizan por separado."
    ]
  },

  /* ---------- 7. Secciones que puedes encender o apagar ---------- */
  secciones: {
    testimonios: true,  // false = oculta la sección de testimonios
    terminosAMano: true // true = términos.html usa el texto escrito a mano; false = se llenan con tus servicios
  },

  testimonios: [
    // Tomados de la encuesta de salida (respuestas anónimas, junio–septiembre 2026).
    // Solo se corrigió la ortografía; no se cambió el sentido.
    { texto: "Me ayudaste mucho, me explicaste todo muy bien y recibí más de lo que esperaba y planeaba. Por supuesto que te recomiendo.", autor: "Cliente del despacho", negocio: "Llegó por recomendación" },
    { texto: "La confianza que transmites de que todo va a salir bien. Vales 1000, Fer.", autor: "Cliente del despacho", negocio: "Ya conocía a Fer" },
    { texto: "La explicación de todo el tema para formular un contrato y cómo entendiste mi proyecto para hacerlo.", autor: "Cliente del despacho", negocio: "Llegó por recomendación" },
    { texto: "La atención fue súper buena: le diste seguimiento adecuado y siempre estuviste atenta a las dudas que tuvimos.", autor: "Cliente del despacho", negocio: "Llegó por redes sociales" },
    { texto: "La respuesta rápida, el acompañamiento y la aclaración de dudas.", autor: "Cliente del despacho", negocio: "Ya conocía a Fer" },
    { texto: "La confianza y el profesionalismo que generas. Sigue así de profesional y con sencillez siempre.", autor: "Cliente del despacho", negocio: "Llegó por recomendación" }
  ],

  /* ---------- 8. Pestañas de servicios (en este orden) ----------
     intro: frase bajo las pestañas · nota: texto al pie de la pestaña
     aviso: recuadro al inicio de la pestaña (Reforma 2027)
     panel: "comparativa" = tabla de 2 columnas (iguala)                  */
  categorias: [
    {
      id: "preventivo", nombre: "Laboral preventivo",
      intro: "Para ordenar la relación con tu equipo antes de que haya un conflicto.",
      aviso: {
        titulo: "Reforma 2027: jornada de 40 horas",
        texto: "La jornada máxima semanal baja a 46 horas el 1 de enero de 2027 y llegará a 40 horas en 2030. Te ayudamos a ajustarte con orden.",
        linea: [["2026", "48 h"], ["2027", "46 h"], ["2028", "44 h"], ["2029", "42 h"], ["2030", "40 h"]],
        fundamento: "LFT, arts. 59 y 132, fr. XXXIV, y Transitorio Segundo (DOF 01/05/2026)."
      }
    },
    {
      id: "conflictos", nombre: "Conflictos laborales",
      intro: "Para actuar con calma y con los pasos correctos cuando algo ya pasó.",
      nota: "IVA incluido. Si contratas el servicio, la asesoría se abona al total."
    },
    {
      id: "iguala", nombre: "Iguala mensual", panel: "comparativa",
      intro: "Acompañamiento legal constante por una cuota fija al mes.",
      enAmbos: [
        "Consultas breves ilimitadas",
        "Prioridad de agenda",
        "Firmas presenciales",
        "Calendario de obligaciones",
        "15 % de descuento en servicios fuera de la iguala"
      ],
      condiciones: [
        "Contratación mínima de 3 meses.",
        "Pago anticipado en los primeros 5 días de cada mes.",
        "Las horas no son acumulables.",
        "Puedes cambiar de nivel cada mes.",
        "Más de 15 trabajadores: cotización personalizada."
      ]
    },
    {
      id: "marca", nombre: "Marca y datos personales",
      intro: "Para proteger tu nombre comercial y la información de tus clientes."
    },
    {
      id: "corporativo", nombre: "Corporativo",
      intro: "Para que tu negocio y tus acuerdos queden por escrito y bien hechos.",
      nota: "Cotización personalizada. Asesoría inicial: $580 IVA incluido, se abona al total."
    },
    {
      id: "inmobiliario", nombre: "Inmobiliario",
      intro: "Contratos claros para inmobiliarias, propietarios y negocios.",
      nota: "Cotización personalizada. Asesoría inicial: $580 IVA incluido, se abona al total."
    }
  ],

  /* Servicio de los botones «Agenda tu asesoría» (id de un servicio de compra) */
  servicioPrincipal: "asesoria",

  /* Ligas antiguas: ?servicio=<viejo> abre el servicio nuevo */
  alias: {
    "audiencias-conciliacion": "representacion-patronal",
    "juicio-laboral": "representacion-patronal",
    "acuerdos-socios": "contratos-negocio",
    "contratos-civiles-mercantiles": "contratos-negocio",
    "servicios-profesionales": "contratos-negocio",
    "obra-por-encargo": "contratos-negocio",
    "consentimiento-informado": "confidencialidad",
    "representacion-profeco": "profeco",
    "contratos-inmuebles": "arrendamiento"
  },

  /* ---------- 9. Servicios ----------
     tipo: "compra"     → botón «Contratar» (contratar.html, pago en línea)
           "cotizacion" → botón «Pide tu cotización» (cotizar.html, sin pago)
     descripcion: la línea visible en la tarjeta
     incluye / plazo / fundamento / nota: van en «Ver detalle»
     precio: precio fijo · precioDesde: «Desde $X»
     rangos: tabla por número de trabajadores (aproximado: true = precio aproximado)
     escalonado: precio por unidad por tramos (expedientes, clases de marca)
     opciones: casillas que suman al total (rescisión)
     recibes / entrega / noIncluye / condiciones: se usan en la carta de encargo
     stripe: Payment Link de Stripe (uno por servicio, por rango u opción)
  ------------------------------------------------------------------- */
  servicios: [
    /* ----- Asesoría inicial (hero y «Todavía no sé qué necesito») ----- */
    {
      id: "asesoria",
      tipo: "compra",
      categoria: null,
      nombre: "Asesoría inicial de 30 minutos",
      descripcion: "Revisamos tu caso contigo y te decimos por dónde empezar.",
      necesidad: "Tengo una duda legal y quiero saber qué hacer",
      hacemos: "Revisamos tu caso contigo en una videollamada de 30 minutos por Google Meet.",
      recibes: "Orientación clara sobre tu caso y tus siguientes pasos.",
      incluye: [
        "Informe de asesoría al día siguiente, antes de las 18 h.",
        "Revisión de raíz a los seis meses, sin costo."
      ],
      entrega: "El informe de asesoría llega a tu correo al día siguiente, antes de las 18 h",
      condiciones: ["Si el Cliente contrata algún servicio de la Abogada, el costo de esta asesoría se abona al total de ese servicio."],
      avisoCliente: "Si contratas algún servicio, el costo de la asesoría se abona al total.",
      noIncluye: ["Redacción o revisión de documentos.", "Representación ante autoridades o tribunales.", "Seguimiento posterior al informe, salvo la revisión de raíz a los seis meses."],
      precio: 580,
      stripe: "PENDIENTE"
    },

    /* ----- 1. Laboral preventivo ----- */
    {
      id: "auditoria-laboral",
      tipo: "compra",
      categoria: "preventivo",
      insignia: "Servicio de entrada",
      nombre: "Auditoría laboral preventiva",
      descripcion: "Revisamos a fondo la relación con tu personal y te decimos qué ordenar primero. Así corriges a tiempo, antes de que un detalle crezca.",
      hacemos: "Revisamos a fondo la relación con tu personal y te decimos qué ordenar primero.",
      recibes: "Un dictamen con prioridades claras.",
      incluye: ["Revisión de 60 a 120 minutos.", "Dictamen en 5 días hábiles."],
      plazo: "Duración: 60 a 120 minutos. Dictamen en 5 días hábiles.",
      entrega: "Dictamen en 5 días hábiles a partir de que recibimos tus documentos",
      noIncluye: ["La corrección de documentos ni la regularización de los hallazgos.", "El cálculo o pago de cuotas, multas o diferencias.", "Representación ante autoridades o tribunales."],
      etiquetaUnidad: "trabajadores",
      rangos: [
        { min: 1,  max: 5,  precio: 1160, stripe: "PENDIENTE" },
        { min: 6,  max: 10, precio: 1740, stripe: "PENDIENTE" },
        { min: 11, max: 15, precio: 2320, stripe: "PENDIENTE" }
      ]
    },
    {
      id: "paquete-40h-completo",
      tipo: "cotizacion",
      categoria: "preventivo",
      nombre: "Paquete 40 horas: Completo",
      descripcion: "Para empresas que necesitan ordenar todo antes de la nueva jornada.",
      incluye: ["Auditoría laboral.", "Contratos individuales de trabajo.", "Reglamento Interior de Trabajo.", "Guía para el registro electrónico de jornada."],
      nota: "Ahorras de $1,160 a $2,900 frente a contratarlos por separado. Precio aproximado: se ajusta al número exacto de trabajadores.",
      aproximado: true,
      etiquetaUnidad: "trabajadores",
      rangos: [
        { min: 1, max: 3,  precio: 8120 },
        { min: 4, max: 8,  precio: 12760 },
        { min: 9, max: 15, precio: 17400 }
      ]
    },
    {
      id: "paquete-40h-actualizacion",
      tipo: "cotizacion",
      categoria: "preventivo",
      nombre: "Paquete 40 horas: Actualización",
      descripcion: "Para empresas que ya tienen contratos y reglamento, y solo necesitan ajustarlos.",
      incluye: ["Revisión de tus contratos actuales.", "Anexo de jornada para cada contrato.", "Reglamento Interior de Trabajo nuevo.", "Guía para el registro electrónico de jornada."],
      nota: "Ahorras de $580 a $1,740 frente a contratarlos por separado. Precio aproximado: se ajusta al número exacto de trabajadores.",
      aproximado: true,
      etiquetaUnidad: "trabajadores",
      rangos: [
        { min: 1, max: 3,  precio: 5220 },
        { min: 4, max: 8,  precio: 6960 },
        { min: 9, max: 15, precio: 8700 }
      ]
    },
    {
      id: "contratos-laborales",
      tipo: "cotizacion",
      categoria: "preventivo",
      nombre: "Contratos individuales de trabajo",
      descripcion: "Contratos hechos para tu empresa: las reglas quedan claras desde el primer día.",
      incluye: ["Contratos individuales de trabajo.", "Acompañamiento el día de la firma."],
      nota: "Precio aproximado: se ajusta al número exacto de trabajadores y a otros factores.",
      aproximado: true,
      etiquetaUnidad: "trabajadores",
      rangos: [
        { min: 1, max: 3,  precio: 3480 },
        { min: 4, max: 8,  precio: 7540 },
        { min: 9, max: 15, precio: 11020 }
      ]
    },
    {
      id: "reglamento-interior",
      tipo: "cotizacion",
      categoria: "preventivo",
      nombre: "Reglamento Interior de Trabajo",
      descripcion: "Un reglamento práctico que da orden a tu empresa y respaldo para aplicar medidas disciplinarias.",
      hacemos: "Integramos contigo la comisión mixta, redactamos el reglamento y lo depositamos ante el Centro Federal de Conciliación y Registro Laboral.",
      incluye: ["Horarios y descansos.", "Días y lugar de pago.", "Permisos y licencias.", "Medidas disciplinarias y su procedimiento."],
      fundamento: "LFT, art. 423.",
      nota: "Precio aproximado.",
      aproximado: true,
      etiquetaUnidad: "trabajadores",
      rangos: [
        { min: 1, max: 3,  precio: 4640 },
        { min: 4, max: 8,  precio: 5800 },
        { min: 9, max: 15, precio: 6960 }
      ]
    },
    {
      id: "compliance-laboral",
      tipo: "compra",
      categoria: "preventivo",
      subgrupo: "Cumplimiento laboral",
      nombre: "Expedientes laborales",
      descripcion: "Integramos y resguardamos los expedientes de tu personal conforme a la LFT.",
      hacemos: "Integramos y resguardamos los expedientes de tu personal conforme a la LFT.",
      recibes: "Los expedientes de tu personal integrados y resguardados.",
      nota: "Precio escalonado: $580 por cada trabajador del 1 al 8, y $464 por cada trabajador del 9 al 15. Más de 15: cotización personalizada.",
      etiquetaUnidad: "trabajadores",
      unidadSingular: "trabajador",
      escalonado: [
        { hasta: 8,  precio: 580 },
        { hasta: 15, precio: 464 }
      ],
      stripe: "PENDIENTE"
    },
    {
      id: "repse",
      tipo: "cotizacion",
      categoria: "preventivo",
      subgrupo: "Cumplimiento laboral",
      nombre: "REPSE",
      descripcion: "Cumplimiento de requisitos y contratos para servicios u obras especializadas."
    },
    {
      id: "calculo-prestaciones",
      tipo: "cotizacion",
      categoria: "preventivo",
      subgrupo: "Cumplimiento laboral",
      nombre: "Cálculo de prestaciones",
      descripcion: "Calculamos con exactitud lo que corresponde a cada persona trabajadora.",
      precioDesde: 580
    },
    {
      id: "inspecciones-stps",
      tipo: "cotizacion",
      categoria: "preventivo",
      subgrupo: "Cumplimiento laboral",
      nombre: "Inspecciones laborales",
      descripcion: "Preparamos contigo la documentación para recibir la inspección en orden y con calma."
    },

    /* ----- 2. Conflictos laborales ----- */
    {
      id: "contencion",
      tipo: "compra",
      categoria: "conflictos",
      nombre: "Contención",
      descripcion: "Diseñamos contigo una estrategia para resolver el conflicto antes de que llegue a juicio.",
      hacemos: "En una asesoría revisamos el conflicto y diseñamos contigo una estrategia para resolverlo antes de que llegue a juicio.",
      recibes: "Una estrategia clara con los pasos a seguir.",
      entrega: "La estrategia queda definida en la asesoría",
      noIncluye: ["La redacción de convenios, actas o avisos.", "Representación ante el Centro de Conciliación o el Tribunal Laboral.", "Pagos o cálculos de prestaciones."],
      precio: 580,
      stripe: "PENDIENTE"
    },
    {
      id: "rescision-laboral",
      tipo: "compra",
      categoria: "conflictos",
      nombre: "Rescisión laboral",
      descripcion: "Una salida correcta y humana, con el aviso de rescisión bien elaborado y notificado.",
      hacemos: "Elaboramos el aviso de rescisión y lo notificamos correctamente.",
      recibes: "El aviso de rescisión elaborado y notificado.",
      opciones: [
        { id: "notificacion-tribunal", texto: "Notificación por el Tribunal", precio: 1160, stripeCon: "PENDIENTE" }
      ],
      precio: 2900,
      stripe: "PENDIENTE"
    },
    {
      id: "aplicacion-sanciones",
      tipo: "compra",
      categoria: "conflictos",
      nombre: "Aplicación de sanciones",
      descripcion: "Medidas disciplinarias correctas y proporcionales, con respaldo ante reclamaciones.",
      hacemos: "Aplicamos contigo medidas disciplinarias correctas y proporcionales, con respaldo ante reclamaciones.",
      recibes: "La medida disciplinaria aplicada y documentada.",
      incluye: ["Acompañamiento presencial."],
      precio: 1160,
      stripe: "PENDIENTE"
    },
    {
      id: "representacion-patronal",
      tipo: "cotizacion",
      categoria: "conflictos",
      nombre: "Representación patronal",
      descripcion: "Te representamos en audiencias de conciliación y en juicio laboral.",
      precioTexto: "Conciliación desde $1,160",
      precioNota: "Juicio: según el caso",
      precioDesde: 1160
    },

    /* ----- 3. Iguala mensual (tabla comparativa) ----- */
    {
      id: "iguala-basica",
      tipo: "cotizacion",
      categoria: "iguala",
      nombre: "Iguala Básica",
      columna: "Básico",
      descripcion: "6 horas al mes, 1 conciliación, capacitación bimestral y respuesta en 48 h hábiles.",
      caracteristicas: { "Horas al mes": "6", "Conciliaciones": "1", "Capacitación": "Bimestral", "Inspecciones": "—", "Respuesta": "48 h hábiles" },
      periodo: "al mes",
      etiquetaUnidad: "trabajadores",
      rangos: [
        { min: 1, max: 3,  precio: 4640 },
        { min: 4, max: 8,  precio: 5800 },
        { min: 9, max: 15, precio: 6960 }
      ]
    },
    {
      id: "iguala-integral",
      tipo: "cotizacion",
      categoria: "iguala",
      nombre: "Iguala Integral",
      columna: "Integral",
      descripcion: "12 horas al mes, 2 conciliaciones, capacitación mensual, inspecciones y respuesta en 24 h.",
      caracteristicas: { "Horas al mes": "12", "Conciliaciones": "2", "Capacitación": "Mensual", "Inspecciones": "Incluidas", "Respuesta": "24 h" },
      periodo: "al mes",
      etiquetaUnidad: "trabajadores",
      rangos: [
        { min: 1, max: 3,  precio: 7540 },
        { min: 4, max: 8,  precio: 9280 },
        { min: 9, max: 15, precio: 11020 }
      ]
    },

    /* ----- 4. Marca y datos personales ----- */
    {
      id: "viabilidad-marca",
      tipo: "compra",
      categoria: "marca",
      nombre: "Análisis de viabilidad de marca",
      descripcion: "Analizamos si tu marca es viable ante el IMPI antes de solicitar su registro.",
      hacemos: "Analizamos la viabilidad de tu marca ante el IMPI.",
      recibes: "Un dictamen de viabilidad.",
      precio: 1160,
      stripe: "PENDIENTE"
    },
    {
      id: "registro-marca",
      tipo: "compra",
      categoria: "marca",
      nombre: "Registro de marca",
      descripcion: "Presentamos tu solicitud de registro de marca ante el IMPI.",
      hacemos: "Presentamos tu solicitud de registro de marca ante el IMPI.",
      recibes: "Tu solicitud de registro presentada ante el IMPI.",
      etiquetaUnidad: "clases",
      unidadSingular: "clase",
      escalonado: [{ hasta: 45, precio: DERECHOS_IMPI + HONORARIOS_MARCA }],
      desglose: [["Derechos IMPI", DERECHOS_IMPI], ["Honorarios", HONORARIOS_MARCA]],
      nota: "Precio por clase. Incluye los derechos del IMPI de la solicitud.",
      condiciones: [
        "Los honorarios incluyen los derechos que cobra el IMPI por la solicitud de registro de cada clase ($" + DERECHOS_IMPI.toLocaleString("es-MX") + " por clase). La tarifa del IMPI no se reembolsa si el registro se niega."
      ],
      avisoCliente: "El precio incluye los derechos del IMPI de la solicitud por cada clase. La tarifa del IMPI no se reembolsa si el registro se niega.",
      sinNoIncluyeGeneral: true,
      noIncluye: [
        "Gastos de terceros distintos de los derechos del IMPI por la solicitud de cada clase.",
        "Servicios adicionales no descritos en esta carta, que se cotizan por separado."
      ],
      stripe: "PENDIENTE"
    },
    {
      id: "cotitularidad",
      tipo: "cotizacion",
      categoria: "marca",
      nombre: "Convenio de cotitularidad",
      descripcion: "Redactamos el convenio de cotitularidad con las reglas de uso y decisión sobre la marca.",
      precioTexto: "Cotización aparte"
    },
    {
      id: "aviso-privacidad",
      tipo: "compra",
      categoria: "marca",
      nombre: "Aviso de privacidad",
      descripcion: "Redactamos tu aviso de privacidad según los datos que realmente tratas.",
      hacemos: "Redactamos tu aviso de privacidad según los datos que realmente tratas.",
      recibes: "Tu aviso de privacidad listo para publicar.",
      incluye: [
        "Aviso integral adaptado al giro de tu negocio.",
        "Aviso simplificado para letrero o formulario.",
        "Actualizado a la ley de datos personales de 2025.",
        "Archivo Word editable y PDF.",
        "Una ronda de ajustes."
      ],
      plazo: "Entrega en 5 días hábiles; incluye una ronda de ajustes.",
      entrega: "Entrega en 5 días hábiles; incluye una ronda de ajustes",
      precio: 2320,
      stripe: "PENDIENTE"
    },

    /* ----- 5. Corporativo (cotización personalizada) ----- */
    {
      id: "sociedades-actas",
      tipo: "cotizacion",
      categoria: "corporativo",
      nombre: "Sociedades y formalización",
      descripcion: "Constitución de sociedades mercantiles, estatutos, objeto social, gestoría y actas de asamblea."
    },
    {
      id: "contratos-negocio",
      tipo: "cotizacion",
      categoria: "corporativo",
      nombre: "Contratos para tu negocio",
      descripcion: "Contratos comerciales, acuerdos entre socios, servicios profesionales y obra por encargo (libros, música, software)."
    },
    {
      id: "confidencialidad",
      tipo: "cotizacion",
      categoria: "corporativo",
      nombre: "Confidencialidad",
      descripcion: "Acuerdos de confidencialidad y consentimientos informados."
    },
    {
      id: "profeco",
      tipo: "cotizacion",
      categoria: "corporativo",
      nombre: "Consumidor",
      descripcion: "Cumplimiento de la Ley Federal de Protección al Consumidor y representación ante PROFECO."
    },

    /* ----- 6. Inmobiliario (cotización personalizada) ----- */
    {
      id: "arrendamiento",
      tipo: "cotizacion",
      categoria: "inmobiliario",
      nombre: "Arrendamiento y subarrendamiento",
      descripcion: "Reglas claras sobre renta, plazos y entrega del inmueble."
    },
    {
      id: "promesa-compraventa",
      tipo: "cotizacion",
      categoria: "inmobiliario",
      nombre: "Promesa de compraventa",
      descripcion: "Deja por escrito las condiciones mientras se prepara la operación."
    },
    {
      id: "compraventa",
      tipo: "cotizacion",
      categoria: "inmobiliario",
      nombre: "Compraventa",
      descripcion: "Revisamos y acompañamos la operación para que las condiciones queden claras."
    },
    {
      id: "comodato",
      tipo: "cotizacion",
      categoria: "inmobiliario",
      nombre: "Comodato",
      descripcion: "Préstamo de uso gratuito con reglas claras de devolución."
    }
  ]
};
