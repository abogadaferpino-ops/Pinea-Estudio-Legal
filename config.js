/* =====================================================================
   CONFIGURACIÓN DEL SITIO — el único archivo que necesitas editar.
   ---------------------------------------------------------------------
   - Precios: números enteros en pesos, CON IVA incluido.
   - Donde diga "PENDIENTE", pega tu liga o dato real.
   - Mientras una liga diga "PENDIENTE", el sitio funciona en
     "modo demostración": no cobra y te avisa en pantalla.
   ===================================================================== */

window.PINEA_CONFIG = {

  /* ---------- 1. Despacho y marca ---------- */
  despacho: {
    nombre: "Pinea Estudio Legal",
    abogada: "Abogada Fernanda Pino",
    firma: "Abogada Fernanda Pino · Fundadora de Pinea Estudio Legal",
    cedula: "13052819",
    ciudad: "Zacatecas, Zac.",
    zonas: "Zacatecas, Guadalupe y Calera",
    sitioWeb: "https://pinea-estudio-legal.vercel.app", // cámbialo por tu dominio final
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
    instagram: "abogadaferpino",       // sin "@"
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
    version: "1.0 (diciembre 2026)",
    nombreLegal: "María Fernanda Pino Izaguirre",    // nombre completo como aparece en tu cédula
    domicilio: "Montes Apalaches #22, Paseo Colorines, Zacatecas, Zacatecas",
    jurisdiccion: "Zacatecas, Zacatecas",
    zonaHoraria: "America/Mexico_City",
    genero: "f",                     // "f" = «la Abogada» · "m" = «el Abogado» en la carta
    reprogramacion: { veces: 1, horas: 24 }, // veces: 0 = no se reprograma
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

  /* ---------- 8. Categorías ---------- */
  categorias: [
    { id: "preventivo", nombre: "Laboral preventivo",            intro: "Para ordenar la relación con tu equipo antes de que haya un conflicto." },
    { id: "problema",   nombre: "Cuando ya hay un problema laboral", intro: "Para actuar con calma y con los pasos correctos cuando algo ya pasó." },
    { id: "corporativo",nombre: "Corporativo y contratos",       intro: "Para que tu negocio y tus acuerdos queden por escrito y bien hechos." },
    { id: "marcas",     nombre: "Marcas y datos personales",     intro: "Para proteger tu nombre comercial y la información de tus clientes." }
  ],

  /* Servicio de los botones «Agenda tu asesoría» (id de un servicio de compra) */
  servicioPrincipal: "asesoria",

  /* ---------- 9. Servicios ----------
     tipo: "compra"     → se paga en línea (contratar.html)
           "cotizacion" → se pide cotización, sin pago (cotizar.html)
     precio: precio fijo (compra) | precioDesde: "desde $X" (cotización)
     rangos: si el precio depende del número de trabajadores.
     stripe: Payment Link de Stripe (uno por servicio o por rango).
  ------------------------------------------------------------------- */
  servicios: [
    {
      id: "asesoria",
      tipo: "compra",
      categoria: null, // aparece en el hero y en "Todavía no sé qué necesito"
      nombre: "Asesoría legal de 30 minutos",
      necesidad: "Tengo una duda legal y quiero saber qué hacer",
      pasando: "Tienes una situación concreta y no sabes si es grave ni por dónde empezar.",
      hacemos: "Revisamos tu caso contigo en una videollamada de 30 minutos por Google Meet.",
      recibes: "Orientación clara y un resumen de lectura rápida con tus siguientes pasos.",
      entrega: "El resumen llega a tu correo después de la asesoría.",
      noIncluye: ["Redacción o revisión de documentos.", "Representación ante autoridades o tribunales.", "Seguimiento posterior al envío del resumen."],
      precio: 580,
      stripe: "PENDIENTE"
    },
    {
      id: "auditoria-laboral",
      tipo: "compra",
      categoria: "preventivo",
      nombre: "Auditoría laboral",
      necesidad: "Quiero saber si mi negocio está en regla con mis trabajadores",
      pasando: "Tienes personal, pero no tienes claro si tus contratos, nóminas y prestaciones cumplen la ley.",
      hacemos: "Revisamos tus documentos laborales y señalamos los riesgos antes de que se conviertan en demandas o multas.",
      recibes: "Un dictamen en 5 días hábiles con prioridades claras y un resumen de lectura rápida.",
      entrega: "Dictamen en 5 días hábiles a partir de que recibimos tus documentos.",
      noIncluye: ["La corrección de documentos ni la regularización de los hallazgos.", "El cálculo o pago de cuotas, multas o diferencias.", "Representación ante autoridades o tribunales."],
      etiquetaUnidad: "trabajadores",
      rangos: [
        { min: 1,  max: 5,  precio: 1160, stripe: "PENDIENTE" },
        { min: 6,  max: 10, precio: 1740, stripe: "PENDIENTE" },
        { min: 11, max: 15, precio: 2320, stripe: "PENDIENTE" }
      ]
    },
    {
      id: "contratos-laborales",
      tipo: "compra",
      categoria: "preventivo",
      nombre: "Contratos laborales",
      necesidad: "Mis trabajadores no tienen contrato por escrito",
      pasando: "Trabajan contigo de palabra y, si hay un conflicto, no tienes cómo demostrar lo que acordaron.",
      hacemos: "Redactamos un contrato individual para cada trabajador y te acompañamos el día de la firma.",
      recibes: "Contratos listos para firmar, acompañamiento en la firma y un resumen de lectura rápida.",
      entrega: "Contratos listos en un plazo que acordamos en tu asesoría.",
      noIncluye: ["Altas ante el IMSS, cálculo de nóminas o cuotas.", "Reglamento Interior de Trabajo.", "Representación en conflictos con los trabajadores."],
      etiquetaUnidad: "trabajadores",
      rangos: [
        { min: 1, max: 3,  precio: 3480,  stripe: "PENDIENTE" },
        { min: 4, max: 8,  precio: 7540,  stripe: "PENDIENTE" },
        { min: 9, max: 15, precio: 11020, stripe: "PENDIENTE" }
      ]
    },
    {
      id: "reglamento-interior",
      tipo: "cotizacion",
      categoria: "preventivo",
      nombre: "Reglamento Interior de Trabajo",
      necesidad: "Necesito reglas claras para mi equipo",
      pasando: "Cada quien entiende distinto los horarios, permisos y faltas, y eso genera roces.",
      hacemos: "Redactamos tu reglamento conforme a la Ley Federal del Trabajo y te guiamos para registrarlo.",
      recibes: "Reglamento listo para depositar ante la autoridad laboral y un resumen de lectura rápida.",
      precioDesde: 4640
    },
    {
      id: "repse",
      tipo: "cotizacion",
      categoria: "preventivo",
      nombre: "Registro REPSE",
      necesidad: "Presto servicios especializados y me piden el REPSE",
      pasando: "Un cliente te pide tu registro REPSE para seguir contratándote.",
      hacemos: "Revisamos si te corresponde, preparamos la información y te acompañamos en el trámite.",
      recibes: "Expediente del trámite y un resumen de lectura rápida de tus obligaciones.",
    },
    {
      id: "compliance-laboral",
      tipo: "cotizacion",
      categoria: "preventivo",
      nombre: "Compliance y expedientes laborales",
      necesidad: "Quiero tener en orden el expediente de cada trabajador",
      pasando: "Los papeles de tu personal están incompletos o dispersos.",
      hacemos: "Armamos un sistema de expedientes y políticas internas que puedas mantener tú.",
      recibes: "Expedientes ordenados, formatos reutilizables y un resumen de lectura rápida."
    },
    {
      id: "inspecciones-stps",
      tipo: "cotizacion",
      categoria: "problema",
      nombre: "Inspecciones de la STPS",
      necesidad: "Me llegó una inspección del trabajo",
      pasando: "Recibiste un citatorio o una visita de la Secretaría del Trabajo.",
      hacemos: "Revisamos lo que te piden, preparamos la documentación y te acompañamos en el proceso.",
      recibes: "Documentación lista para la inspección y un resumen de lectura rápida."
    },
    {
      id: "calculo-prestaciones",
      tipo: "cotizacion",
      categoria: "problema",
      nombre: "Cálculo de prestaciones",
      necesidad: "Un trabajador se va y no sé cuánto le corresponde",
      pasando: "Necesitas pagar un finiquito o una liquidación y no quieres equivocarte.",
      hacemos: "Calculamos aguinaldo, vacaciones, prima vacacional y, si aplica, indemnización.",
      recibes: "Cálculo desglosado y explicado, y un resumen de lectura rápida.",
      precioDesde: 580
    },
    {
      id: "contencion",
      tipo: "compra",
      categoria: "problema",
      nombre: "Contención: resolver antes del juicio",
      necesidad: "Ya surgió un conflicto con un trabajador y no quiero llegar a juicio",
      pasando: "Hay un reclamo, una amenaza de demanda o un trabajador inconforme, y quieres resolverlo antes de que escale.",
      hacemos: "En una asesoría revisamos el conflicto y diseñamos contigo una estrategia para resolverlo, cuidando tu tranquilidad y tu bolsillo.",
      recibes: "Una estrategia clara con los pasos a seguir y un resumen de lectura rápida.",
      entrega: "El resumen llega a tu correo después de la asesoría.",
      noIncluye: ["La redacción de convenios, actas o avisos.", "Representación ante el Centro de Conciliación o el Tribunal Laboral.", "Pagos o cálculos de prestaciones."],
      precio: 580,
      stripe: "PENDIENTE"
    },
    {
      id: "rescision-laboral",
      tipo: "cotizacion",
      categoria: "problema",
      nombre: "Rescisión laboral",
      necesidad: "Necesito terminar una relación laboral de forma correcta",
      pasando: "Un trabajador incurrió en una falta grave y quieres actuar conforme a la ley.",
      hacemos: "Revisamos el caso, preparamos el aviso de rescisión y te decimos cómo entregarlo.",
      recibes: "Aviso de rescisión y un resumen de lectura rápida con los pasos a seguir."
    },
    {
      id: "aplicacion-sanciones",
      tipo: "cotizacion",
      categoria: "problema",
      nombre: "Aplicación de sanciones",
      necesidad: "Quiero sancionar una falta sin exponerme",
      pasando: "Hubo retardos, faltas o indisciplina y no sabes qué sanción es válida.",
      hacemos: "Revisamos tu reglamento y el caso, y preparamos las actas y la sanción procedente.",
      recibes: "Actas administrativas listas y un resumen de lectura rápida."
    },
    {
      id: "audiencias-conciliacion",
      tipo: "cotizacion",
      categoria: "problema",
      nombre: "Representación en audiencias de conciliación",
      necesidad: "Me citaron al Centro de Conciliación Laboral",
      pasando: "Un extrabajador inició una conciliación y tienes fecha de audiencia.",
      hacemos: "Preparamos tu postura y te representamos en la audiencia.",
      recibes: "Representación en la audiencia y un resumen de lectura rápida del resultado.",
      precioDesde: 1160
    },
    {
      id: "juicio-laboral",
      tipo: "cotizacion",
      categoria: "problema",
      nombre: "Defensa en juicio laboral",
      necesidad: "Me demandaron y necesito que me representen",
      pasando: "Un extrabajador presentó una demanda ante el Tribunal Laboral y no hubo acuerdo en la conciliación.",
      hacemos: "Te representamos y defendemos como patrón durante el juicio. El costo depende del caso en concreto.",
      recibes: "Representación en el juicio y resúmenes de lectura rápida de cada etapa."
    },
    {
      id: "sociedades-actas",
      tipo: "cotizacion",
      categoria: "corporativo",
      nombre: "Constitución de sociedades y actas de asamblea",
      necesidad: "Quiero formalizar mi empresa o actualizar sus actas",
      pasando: "Vas a asociarte, crecer o hacer cambios en tu sociedad.",
      hacemos: "Te ayudamos a elegir el tipo de sociedad y preparamos los documentos con el notario.",
      recibes: "Estatutos o actas listos y un resumen de lectura rápida."
    },
    {
      id: "acuerdos-socios",
      tipo: "cotizacion",
      categoria: "corporativo",
      nombre: "Acuerdos entre socios",
      necesidad: "Tengo socios y quiero dejar claras las reglas",
      pasando: "Emprendes con otras personas y no han puesto por escrito cómo deciden, cuánto aporta cada quien o qué pasa si alguien se va.",
      hacemos: "Redactamos un acuerdo entre socios con lo que realmente pactaron.",
      recibes: "Acuerdo listo para firmar y un resumen de lectura rápida."
    },
    {
      id: "contratos-civiles-mercantiles",
      tipo: "cotizacion",
      categoria: "corporativo",
      nombre: "Contratos civiles y mercantiles",
      necesidad: "Necesito un contrato con un cliente, proveedor o socio",
      pasando: "Vas a cerrar un acuerdo importante y quieres que quede por escrito.",
      hacemos: "Redactamos o revisamos el contrato para que refleje lo que acordaron.",
      recibes: "Contrato listo para firmar y un resumen de lectura rápida."
    },
    {
      id: "contratos-inmuebles",
      tipo: "cotizacion",
      categoria: "corporativo",
      nombre: "Arrendamiento, compraventa y comodato",
      necesidad: "Voy a rentar, prestar, comprar o vender un inmueble o un bien",
      pasando: "Vas a rentar un local, prestar o vender un bien, o apartar una compra, y quieres que quede bien hecho.",
      hacemos: "Redactamos tu contrato de arrendamiento, subarrendamiento, promesa de compraventa, compraventa o comodato.",
      recibes: "Contrato listo para firmar y un resumen de lectura rápida."
    },
    {
      id: "servicios-profesionales",
      tipo: "cotizacion",
      categoria: "corporativo",
      nombre: "Contrato de prestación de servicios profesionales",
      necesidad: "Contrato a un profesionista o presto mis servicios a una empresa",
      pasando: "Trabajas con freelancers, consultores o proveedores, o tú eres uno, y no hay nada por escrito.",
      hacemos: "Redactamos el contrato con el alcance, los pagos, los plazos y la confidencialidad que acordaron.",
      recibes: "Contrato listo para firmar y un resumen de lectura rápida."
    },
    {
      id: "obra-por-encargo",
      tipo: "cotizacion",
      categoria: "corporativo",
      nombre: "Contrato de obra por encargo",
      necesidad: "Encargué un libro, una canción, un software u otra obra",
      pasando: "Le pediste a alguien crear una obra para ti (o tú la creas para otro) y no está claro de quién son los derechos.",
      hacemos: "Redactamos el contrato de obra por encargo para libros, composiciones musicales, canciones, software, entre otros.",
      recibes: "Contrato listo para firmar y un resumen de lectura rápida."
    },
    {
      id: "confidencialidad",
      tipo: "cotizacion",
      categoria: "corporativo",
      nombre: "Acuerdo de confidencialidad",
      necesidad: "Voy a compartir información sensible de mi negocio",
      pasando: "Vas a mostrar tu proyecto, tus clientes o tus procesos a un socio, proveedor o trabajador.",
      hacemos: "Redactamos un acuerdo de confidencialidad a la medida de la información que vas a compartir.",
      recibes: "Acuerdo listo para firmar y un resumen de lectura rápida."
    },
    {
      id: "profeco",
      tipo: "cotizacion",
      categoria: "corporativo",
      nombre: "Cumplimiento ante PROFECO",
      necesidad: "Quiero vender sin problemas con PROFECO",
      pasando: "Vendes al público y no sabes si tus precios, garantías o contratos de adhesión cumplen.",
      hacemos: "Revisamos tus prácticas de venta y documentos frente a la Ley Federal de Protección al Consumidor.",
      recibes: "Recomendaciones y documentos ajustados, con un resumen de lectura rápida."
    },
    {
      id: "representacion-profeco",
      tipo: "cotizacion",
      categoria: "corporativo",
      nombre: "Representación ante PROFECO",
      necesidad: "Un cliente presentó una queja ante PROFECO",
      pasando: "Te llegó una queja o un citatorio de la Procuraduría Federal del Consumidor.",
      hacemos: "Revisamos la queja, preparamos tu respuesta y te representamos en el procedimiento.",
      recibes: "Representación ante PROFECO y un resumen de lectura rápida del resultado."
    },
    {
      id: "registro-marca",
      tipo: "cotizacion",
      categoria: "marcas",
      nombre: "Registro de marca y análisis de viabilidad",
      necesidad: "Quiero proteger el nombre de mi negocio",
      pasando: "Ya usas un nombre o logo y no sabes si alguien más lo tiene registrado.",
      hacemos: "Analizamos la viabilidad ante el IMPI y, si conviene, presentamos tu solicitud.",
      recibes: "Dictamen de viabilidad, solicitud presentada y un resumen de lectura rápida."
    },
    {
      id: "cotitularidad",
      tipo: "cotizacion",
      categoria: "marcas",
      nombre: "Convenio de cotitularidad de marca",
      necesidad: "Comparto una marca con otra persona",
      pasando: "La marca es de dos o más personas y no han acordado quién puede usarla, licenciarla o qué pasa si se separan.",
      hacemos: "Redactamos el convenio de cotitularidad con las reglas de uso y decisión sobre la marca.",
      recibes: "Convenio listo para firmar y un resumen de lectura rápida."
    },
    {
      id: "aviso-privacidad",
      tipo: "cotizacion",
      categoria: "marcas",
      nombre: "Aviso de privacidad",
      necesidad: "Recabo datos de mis clientes y no tengo aviso de privacidad",
      pasando: "Pides nombres, teléfonos o correos y la ley te obliga a informar para qué los usas.",
      hacemos: "Redactamos tu aviso de privacidad según los datos que realmente tratas.",
      recibes: "Aviso integral y simplificado listos para publicar, y un resumen de lectura rápida."
    },
    {
      id: "consentimiento-informado",
      tipo: "cotizacion",
      categoria: "marcas",
      nombre: "Consentimiento informado",
      necesidad: "Necesito que mis clientes o pacientes firmen su consentimiento",
      pasando: "Ofreces servicios (de salud, estética, bienestar u otros) en los que tu cliente debe conocer y aceptar los riesgos antes de empezar.",
      hacemos: "Redactamos tu formato de consentimiento informado de acuerdo con el servicio que prestas.",
      recibes: "Formato listo para usar y un resumen de lectura rápida."
    }
  ]
};
