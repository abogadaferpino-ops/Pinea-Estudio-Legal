# Pinea Estudio Legal — plantilla de sitio para abogados independientes

Sitio web estático (HTML, CSS y JavaScript, sin frameworks ni backend) para que un cliente **contrate un servicio legal desde el celular en 3 pasos**:

1. **Elige y paga** (tarjeta con Stripe o transferencia SPEI).
2. **Agenda** su asesoría digital de 30 minutos (Google Calendar + Google Meet).
3. **Recibe** sus documentos y un *resumen de lectura rápida*.

> ⚠️ **Los pagos están en modo prueba.** Mientras uses ligas de Stripe de prueba no se cobra nada real. Cambia a ligas de modo real solo cuando hayas revisado todo el flujo.

---

## El problema que resuelve

El abogado independiente pierde clientes en el hueco que hay entre el **«¿cuánto cobras?»** y la **cita**: mensajes de ida y vuelta por WhatsApp, cotizaciones que se enfrían, citas que no se concretan.

Este sitio cierra ese hueco: el cliente ve el precio (con IVA incluido), paga, agenda y sabe qué va a recibir, sin esperar a que le contesten. Lo que no tiene precio fijo se convierte en una solicitud de cotización ordenada que llega a tu correo.

Además, antes de pagar el cliente **lee y acepta una carta de encargo** con tus reglas (alcance, entregables, reprogramación, jurisdicción). Queda una constancia con folio, fecha y huella digital, así que el «yo no sabía que no incluía eso» deja de ser tu problema.

**Cualquier abogado puede tener su propia página sin programar** con **Encargo** ([`/encargo/`](#encargo-la-herramienta-para-abogados-encargo)): llena 6 pasos y obtiene una liga que ya funciona. Pinea Estudio Legal (la raíz del sitio) queda como ejemplo.

---

## Estructura

El proyecto tiene **dos sitios separados** que comparten la misma lógica:

- **Sitio de Pinea** (raíz `/`): la página de clientes de Pinea Estudio Legal. Usa `config.js`.
- **Encargo** (`/encargo/`): la herramienta para abogados y las páginas que genera para cada uno. **No usa `config.js`**: la configuración de cada abogado viaja en su liga (`#c=…`) o, al volver de Stripe, se lee de `localStorage`.

```
├── config.js                ← configuración de Pinea (solo el sitio de la raíz)
├── index.html               Inicio de Pinea
├── contratar.html           Flujo de compra (?servicio=id)
├── gracias.html             Confirmación + liga para agendar (?servicio=id)
├── cotizar.html             Solicitud de cotización (?servicio=id)
├── carta.html               Vista imprimible / PDF de la carta aceptada
├── terminos.html            Términos de contratación
├── privacidad.html          Aviso de privacidad integral
├── encargo/
│   ├── index.html           Portada de Encargo (herramienta)
│   ├── crear.html           Generador: 6 pasos + vista previa
│   ├── verificar.html       Verificador de constancias (huella SHA-256)
│   ├── sitio.html           Página pública de cada abogado (lee #c=… de la liga)
│   ├── contratar.html       Flujo de compra del abogado
│   ├── gracias.html         Regreso de Stripe del abogado (lee localStorage)
│   ├── cotizar.html · carta.html · terminos.html · privacidad.html
├── vercel.json              Rutas sin «.html», redirecciones, caché y seguridad
└── assets/
    ├── css/styles.css
    ├── js/configuracion.js  Decide qué sitio es (<html data-sitio>) y carga su configuración
    ├── js/app.js            Marca, header, footer, precios por rangos, envío a Formspree
    ├── js/encargo.js        Carta de encargo y constancia SHA-256 (compartida por ambos sitios)
    ├── js/ (inicio.js, pagina.js, contratar.js, gracias.js, cotizar.js, carta.js, legal.js, verificar.js, crear.js)
    └── img/ (logos, isotipo, patrón de marca, foto)
```

Cada página dice a qué sitio pertenece con `<html data-sitio="…">`:

| `data-sitio` | Páginas | Configuración | Marca |
|---|---|---|---|
| *(sin atributo)* → `pinea` | raíz | `config.js` | Pinea |
| `herramienta` | `/encargo/`, `/encargo/crear`, `/encargo/verificar` | neutra | «Encargo» (pie: «Creado por Pinea Estudio Legal») |
| `despacho` | `/encargo/sitio`, `contratar`, `gracias`, `cotizar`, `carta`, `terminos`, `privacidad` | liga `#c=…` o `localStorage` | **solo la del abogado** |

### Rutas

| URL | Qué es |
|---|---|
| `/` | Inicio de Pinea (en el pie: «¿Eres abogado? Conoce Encargo →») |
| `/contratar?servicio=asesoria` · `/gracias` · `/cotizar` · `/carta` · `/terminos` · `/privacidad` | Flujo de Pinea |
| `/encargo` | Portada de Encargo |
| `/encargo/crear` | Generador |
| `/encargo/verificar` | Verificar una constancia |
| `/encargo/sitio#c=…` | Página de un abogado |
| `/encargo/contratar?servicio=id#c=…` | Contratar con ese abogado |
| `/encargo/gracias` | Regreso de Stripe de **todos** los abogados |

`vercel.json` activa `cleanUrls` (las páginas funcionan sin «.html») y redirige las rutas viejas: `/crear.html` → `/encargo/crear` y `/verificar.html` → `/encargo/verificar` (las ligas de edición `#ec=…` siguen funcionando). Si alguien abre una liga vieja de abogado en la raíz (`/#c=…`), la página la manda sola a `/encargo/sitio#c=…`.

---

## Cómo personalizar `config.js`

Abre `config.js`: cada bloque está comentado. Lo más común:

| Quiero cambiar… | Edita en `config.js` |
|---|---|
| Nombre, firma, cédula, ciudad | `despacho` |
| WhatsApp, correo, Instagram | `contacto` (WhatsApp con código de país, sin `+`: `52492…`) |
| Colores de marca | `colores` (oscuro, acento, suave, fondo) |
| Tipografías | `tipografias` (cualquier fuente de Google Fonts) |
| Logos, patrón, foto | `despacho.logo`, `logoClaro`, `isotipo`, `patron`, `foto` (sube el archivo a `assets/img/`) |
| Formulario (Formspree) | `integraciones.formspree` |
| Liga para agendar | `integraciones.agenda` |
| Aviso de «modo prueba» | `integraciones.stripeModoPrueba` (`false` cuando cobres en real) |
| Datos para transferencia | `spei` |
| Mostrar u ocultar testimonios | `secciones.testimonios` (`true` / `false`) y la lista `testimonios` |
| Servicios, precios y ligas de pago | `servicios` y `categorias` |
| Carta de encargo (borrador, versión, domicilio, jurisdicción) | `encargo` y, por servicio, `noIncluye` |

### Agregar o editar un servicio

```js
{
  id: "mi-servicio",            // va en la URL: contratar.html?servicio=mi-servicio
  tipo: "compra",               // "compra" (se paga en línea) o "cotizacion" (sin pago)
  categoria: "preventivo",      // id de una categoría de `categorias`
  nombre: "Nombre del servicio",
  necesidad: "Frase desde la necesidad del cliente",
  pasando: "Qué está pasando…",
  hacemos: "Qué hacemos…",
  recibes: "Qué recibes…",
  precio: 580,                  // precio fijo CON IVA  (o)
  rangos: [                     // precio según número de trabajadores
    { min: 1, max: 5, precio: 1160, stripe: "https://buy.stripe.com/…" }
  ],
  precioDesde: 4640,            // solo para cotización: muestra «Desde $4,640»
  stripe: "https://buy.stripe.com/…"  // liga de pago si el precio es fijo
}
```

Si el cliente indica más trabajadores que el último rango, el sitio le ofrece **«Pide tu cotización»** automáticamente.

### Modo demostración

Todo lo que diga `"PENDIENTE"` activa un modo seguro:
- **Formspree pendiente:** el formulario no se envía (los datos se muestran en la consola del navegador).
- **Stripe pendiente:** el botón de pago lleva directo a `gracias.html` con un aviso de «Modo demostración».
- **Agenda pendiente:** el botón «Agenda tu asesoría» abre WhatsApp en lugar del calendario.

---

## Carta de encargo y constancia de aceptación

Antes de pagar, el cliente ve la **carta de encargo completa** en un recuadro con scroll. El botón de pago se activa solo cuando:

1. llegó al final de la carta,
2. marcó «He leído y acepto la carta de encargo» y
3. escribió su nombre completo como firma (debe coincidir con el nombre del formulario; no importan mayúsculas ni acentos).

Si cambia el precio (por ejemplo, el número de trabajadores), la carta se vuelve a generar y hay que leerla y aceptarla de nuevo.

**Constancia.** Al aceptar se genera: folio (`PIN-AAMM-XXXX`), fecha y hora con zona horaria, nombre tecleado, correo, servicio, precio, versión de la carta y la **huella SHA-256** del texto exacto aceptado. Todo llega a tu correo por Formspree (campos `carta_*`, incluido `carta_texto`) y se guarda en el navegador del cliente (sessionStorage) para que pueda descargar su carta en PDF desde `contratar.html` (transferencia) o `gracias.html` (tarjeta).

**Verificar.** En `/encargo/verificar` pegas el texto de la carta (`carta_texto` del correo o el `.txt` que descarga el cliente) y su huella, y te dice si coinciden. Si alguien cambia una sola letra, la huella ya no coincide.

**Editar la carta.**
- Datos (domicilio, nombre legal, jurisdicción, zona horaria, versión): `config.js` → `encargo`.
- Lo que no incluye cada servicio: `noIncluye` en cada servicio y `encargo.noIncluyeGeneral`.
- Redacción de las cláusulas: `assets/js/encargo.js`. **Cada vez que cambies el texto, sube `encargo.version`.**
- Mientras `encargo.revisado` sea `false`, la carta muestra «BORRADOR – revisar por la abogada».

> La constancia es un registro de aceptación electrónica; su valor probatorio debe valorarlo la abogada. Conserva los correos de Formspree: son tu copia del texto y de la huella.

---

## Encargo: la herramienta para abogados (`/encargo/`)

Para abogados que no programan: cada despacho arma una página con su propio estilo, colores, tipografía, imágenes, textos y secciones. La portada está en `tu-sitio.vercel.app/encargo` y el generador en `/encargo/crear` (en el pie de la página de Pinea está la liga **«¿Eres abogado? Conoce Encargo →»**).

1. **Datos:** nombre, cédula profesional, ciudad, WhatsApp, correo, Instagram y horario.
2. **Marca:**
   - **Forma de presentación:** *Clásico* (imagen en arco), *Portada* (tu imagen a todo lo ancho con el texto encima), *Dividido* (mitad texto, mitad foto grande) o *Minimal* (solo texto, sin fondos de color).
   - **Colores:** 4 colores de marca (principal, texto, secciones y fondo). Puedes empezar con una paleta sugerida, escribir los de tu logo o calcularlos a partir del principal. Revisa que el texto se lea bien en cada combinación.
   - **Tipografía:** 6 combinaciones (Clásica, Elegante, Moderna, Sobria, Contemporánea, Cercana).
   - **Forma de botones:** redondos, suaves o rectos.
   - **Imágenes:** logo, imagen de portada y tu foto. Se suben desde el celular o la computadora (el navegador las achica) o se pega la liga de una imagen que ya esté en internet.
3. **Tu página:** escribes tu presentación (frase de arriba, título, texto, botones y frases cortas) y eliges las **secciones**: Cómo funciona, Servicios, Sobre ti, Galería de imágenes, Testimonios, Preguntas frecuentes, Contacto y Cierre. Cada una se puede mostrar u ocultar, subir o bajar, y tiene sus propios textos. El «nombre en el menú» es la pestaña que aparece arriba.
4. **Servicios:** agrega o quita servicios con nombre, descripción, qué recibe el cliente y precio **fijo**, **por rangos** de trabajadores (seguidos, p. ej. 1–5, 6–10) o **por cotización**. Se muestran en tarjetas o en lista.
5. **Ligas:** una Stripe Payment Link por servicio de precio fijo y una por cada rango, Formspree, agenda y, si quieres, SPEI. Todas son opcionales: lo que falte funciona en modo demostración.
6. **Reglas:** reprogramación, entregables, nombre legal, domicilio y jurisdicción para la carta de encargo, los términos y el aviso de privacidad.

Cada paso revisa los datos y, si algo falta, muestra la lista de errores con una liga a cada campo. La **vista previa** se actualiza mientras escribes (al lado en computadora, debajo en celular) y puedes ver el inicio, la página de contratar, la carta de ejemplo, los términos y el aviso de privacidad.

Al terminar obtienes:

- **Tu liga**, que ya funciona: `tu-sitio.vercel.app/encargo/sitio#c=…`. Toda tu configuración va dentro de la liga (JSON comprimido en base64), así que no hay servidor ni base de datos. Tu página muestra solo tu marca.
- **«Descargar mi config.js»**, por si quieres publicar tu propio sitio: sustituye el `config.js` de esta plantilla por el tuyo y sigue la sección [Desplegar en Vercel](#desplegar-en-vercel).
- **Tus documentos** ya llenados: carta de encargo (ejemplo), términos de contratación y aviso de privacidad.
- La **dirección de redirección** que debes pegar en cada Payment Link de Stripe: `https://pinea-estudio-legal.vercel.app/encargo/gracias` (la misma para todos los servicios).
- Una liga para **editar tu página** después. Tu avance también queda guardado en ese navegador.

### Límites (léelos antes de compartir tu liga)

- **Pagos en modo prueba.** Mientras uses Payment Links de prueba no se cobra nada. Cámbialas por las de modo real solo cuando hayas probado todo el flujo.
- **La liga de agenda es pública.** Cualquiera que la tenga puede reservar, aunque no haya pagado. Revisa en tu calendario que cada cita tenga su folio o pago.
- **La liga es larga** porque lleva toda tu configuración: unos 2,000–4,000 caracteres sin imágenes subidas, y mucho más con ellas (cada foto subida suma entre 10,000 y 60,000). Para compartirla por mensaje, usa un acortador o pega ligas de imágenes en lugar de subirlas. Puedes acortarla con un acortador de ligas. Quien la tenga puede leer lo que pusiste en ella (es información que de todos modos es pública en tu página).
- **Cambiar algo = nueva liga.** Si editas tu página, comparte la liga nueva; la anterior sigue mostrando los datos viejos.
- **El regreso de Stripe.** Antes de mandar al cliente a Stripe, tu página guarda en su navegador (`localStorage`, claves `encargo_cfg` y `encargo_pago`) tu configuración y la constancia de su carta. `/encargo/gracias` las lee de ahí, por eso la dirección de regreso es la misma para todos. Si el cliente termina de pagar en otro navegador o dispositivo, verá un aviso en lugar de tus datos; siempre puede escribirte por WhatsApp con su folio. La constancia guardada dura 7 días.
- **No es asesoría legal sobre tus documentos.** La carta, los términos y el aviso son borradores: revísalos antes de usarlos con clientes y marca la casilla «Ya revisé» para quitar el letrero BORRADOR.
- Los navegadores muy viejos que no pueden comprimir generan una liga sin comprimir (`#j=…`), más larga pero igual de funcional.

---

## Cómo usa IA Encargo

En `/encargo/crear`, el recuadro **«Crea tu página con IA»** arma un borrador de la página a partir de lo que el abogado ya tiene.

1. **El abogado sube un PDF o pega texto** (su lista de precios, su presentación, un mensaje de WhatsApp). Si quiere, también sube su logo (PNG o JPG).
2. **El PDF se lee en su navegador** con pdf.js (cargado desde cdnjs). El archivo no se sube a ningún lado: solo se envía el **texto**, máximo 15,000 caracteres. Los PDF escaneados (fotos) no traen texto; en ese caso se pide pegarlo.
3. **`/api/importar`** (función de Vercel, `api/importar.js`) manda ese texto a la API de Anthropic con el modelo `claude-sonnet-5-5` (`max_tokens` 3000, esfuerzo bajo, tiempo máximo 60 s en `vercel.json`). Le pide **solo JSON** con un esquema fijo: perfil, servicios (descripción, qué incluye y qué no, entregables, plazo, tipo de precio fijo / por rangos / cotización, unidad de los rangos, IVA), categorías, 5 preguntas frecuentes y los datos que faltan. Reglas del modelo: derecho mexicano, precios copiados exactamente, «a partir de» o «depende del caso» = cotización, sin citar artículos ni tesis, sin prometer resultados. La función revisa y limpia el JSON antes de devolverlo; si viene mal, responde un error claro. Si el modelo principal declina, la API usa su modelo de respaldo (`fallbacks: "default"`).
4. **El formulario se llena solo** y cada campo generado lleva la etiqueta **«IA · revísalo»**, que desaparece cuando el abogado lo edita. Arriba aparece la lista de **pendientes** (cédula, precios que faltan, precios «más IVA» que hay que convertir a precio final, etc.).
5. **Colores del logo**: se sacan en el navegador (canvas) los 2–3 colores principales y se proponen como colores de la página; se cambian en el paso 2.
6. **Si algo falla** (sin conexión, error de la API o más de 60 segundos), aparece «No pudimos leer tu documento; puedes llenar tu página a mano» y el formulario queda igual.

El botón **«Probar con un ejemplo»** carga un texto con 4 servicios (precio fijo, rangos por trabajadores, «a partir de» y «depende del caso»).

**La llave de la API** va en Vercel → tu proyecto → **Settings → Environment Variables** con el nombre `ANTHROPIC_API_KEY`, y luego **Redeploy**. Nunca la escribas en el código ni en el repositorio. Sin la llave, la función responde «La función de IA todavía no está configurada» y el formulario manual sigue funcionando.

**Costo y abuso.** Cada uso gasta crédito de tu cuenta de Anthropic (unos centavos de dólar por documento). La función solo acepta peticiones desde tu propio sitio y limita los intentos seguidos por persona. Pon un límite mensual de gasto en la consola de Anthropic.

---

## Crear las Stripe Payment Links (con redirección a `gracias`)

> Esta sección es para el **sitio de Pinea** (`config.js`). En **Encargo** la redirección de cada Payment Link es siempre `https://pinea-estudio-legal.vercel.app/encargo/gracias`.

Necesitas **una liga por servicio de precio fijo y una por cada rango** (asesoría = 1, auditoría = 3, contratos = 3 → 7 ligas).

1. Entra a [dashboard.stripe.com](https://dashboard.stripe.com) y activa **Modo de prueba** (interruptor arriba a la derecha).
2. Ve a **Catálogo de productos → Añadir producto**. Ej.: «Auditoría laboral 1–5 trabajadores», precio único **$1,160 MXN**. Como el precio ya incluye IVA, no actives impuestos automáticos que lo sumen de nuevo.
3. Ve a **Payment Links → Nuevo** y elige ese producto.
4. En la pestaña **Después del pago** elige **«No mostrar la página de confirmación → Redirigir a tu sitio web»** y pega:
   ```
   https://TU-DOMINIO.vercel.app/gracias?servicio=auditoria-laboral
   ```
   (cambia `auditoria-laboral` por el `id` del servicio: `asesoria`, `auditoria-laboral` o `contratos-laborales`).
5. Crea la liga, cópiala (`https://buy.stripe.com/test_…`) y pégala en `config.js`, en el `stripe` del servicio o rango que corresponde.
6. Repite para cada servicio y rango.

El sitio agrega a la liga `prefilled_email` (el correo del cliente) y `client_reference_id` (el folio, ej. `PIN-2612-4K7Q`), para que puedas cruzar el pago de Stripe con el formulario que llegó a tu correo.

**Para cobrar en real:** repite los pasos con el modo de prueba **desactivado**, reemplaza las ligas en `config.js` y cambia `stripeModoPrueba` a `false`.

---

## Formspree (formularios)

1. Crea una cuenta en [formspree.io](https://formspree.io) → **New form**.
2. Copia el endpoint (`https://formspree.io/f/abcdwxyz`) y pégalo en `integraciones.formspree`.
3. Envía una prueba desde el sitio publicado y confirma el correo de verificación que te manda Formspree.

Cada envío llega con asunto («Nueva contratación PIN-…» o «Solicitud de cotización…»), el folio, el servicio, el rango, el precio y, si aplica, los datos de facturación.

## Google Calendar (agenda)

1. En Google Calendar: **Crear → Agenda de citas**. Duración 30 min, con **Google Meet** como lugar.
2. Abre la agenda → **Compartir** → copia la **liga de la página de reserva**.
3. Pégala en `integraciones.agenda`.

---

## Desplegar en Vercel

1. Sube el proyecto a GitHub (pasos abajo).
2. Entra a [vercel.com](https://vercel.com) → **Add New… → Project** → importa el repositorio.
3. **Framework Preset:** `Other`. No hay comando de build ni carpeta de salida: déjalos vacíos.
4. **Deploy.** Cada `git push` a `main` vuelve a publicar el sitio automáticamente.
5. (Opcional) **Settings → Domains** para conectar tu dominio propio, y actualiza las ligas de redirección de Stripe.

Para probar en tu computadora sin instalar nada:

```bash
python3 -m http.server 8000
```

y abre `http://localhost:8000`.

---

### Si los cambios no se ven en un celular

Las páginas cargan sus archivos con un número de versión (`styles.css?v=20261212a`). Si cambias algo en `assets/` o `config.js` y alguien sigue viendo la versión vieja, cambia ese número en todos los `.html` (por ejemplo, a la fecha del día) para obligar a los navegadores a descargar lo nuevo.

---

## Tipografías y licencias

- **Títulos:** Playfair Display (Google Fonts, licencia OFL).
- **Texto:** Montserrat (Google Fonts, licencia OFL), en lugar de Gotham.
- **CS Brenan** (tipografía del manual de identidad) **no se usa**: el archivo disponible es una versión demo con licencia *Personal Use Only*, que no permite uso comercial en web. Si compras una licencia web, agrega el `@font-face` y cambia `tipografias.titulos`.
- `.gitignore` bloquea archivos de fuentes (`.otf`, `.ttf`, `.woff`) para que no se suban por error tipografías con licencia restringida como Gotham.

## Pendientes antes de publicar

- [ ] Revisar la carta de encargo (`assets/js/encargo.js`), llenar `encargo.domicilio` y `encargo.nombreLegal`, y poner `encargo.revisado: true`.
- [ ] Revisar y firmar como definitivos `terminos.html` y `privacidad.html` (hoy dicen **BORRADOR**), incluido domicilio, plazos ARCO y autoridad competente.
- [ ] Pegar ligas de Stripe, endpoint de Formspree, liga de Google Calendar y datos SPEI.
- [ ] Sustituir `assets/img/foto-abogada.svg` por una foto real (vertical, 4:5).
- [ ] Testimonios reales con permiso del cliente, o `secciones.testimonios: false`.
- [ ] Cambiar `despacho.sitioWeb` por el dominio final.

---

Abogada Fernanda Pino · Fundadora de Pinea Estudio Legal
