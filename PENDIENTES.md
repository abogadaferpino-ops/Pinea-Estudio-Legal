# Pendientes del catálogo 2027

Datos que faltan o que hay que confirmar. **Ninguno se inventó en la web.** Donde faltaba un dato, la web usa un texto general («se acuerda en la asesoría», «cotización»).

## Para confirmar con Fer

1. **Derechos del IMPI por clase.** Hoy son `DERECHOS_IMPI = 3126` (registro de marca: $5,446 por clase). Si la solicitud se presenta en línea serían $2,814 y el total quedaría en $5,134. Se cambia en una sola línea, al inicio de `config.js`.
2. **Plazos de entrega que no venían en el catálogo.** La carta dice «El plazo de entrega se acuerda en la asesoría» para:
   - Rescisión laboral
   - Aplicación de sanciones
   - Expedientes laborales
   - Análisis de viabilidad de marca
   - Registro de marca
3. **Descripciones de una línea que no venían en el catálogo.** Las tomé del texto que ya tenía la web:
   - Análisis de viabilidad de marca: «Analizamos si tu marca es viable ante el IMPI antes de solicitar su registro.»
   - Registro de marca: «Presentamos tu solicitud de registro de marca ante el IMPI.»
   - Convenio de cotitularidad: «Redactamos el convenio de cotitularidad con las reglas de uso y decisión sobre la marca.»
   - Aviso de privacidad: «Redactamos tu aviso de privacidad según los datos que realmente tratas.»
4. **«Qué recibes» de los nuevos servicios de compra.** La carta de encargo lo necesita. Lo redacté solo con lo que dice el catálogo; revísalo en `config.js`:
   - Rescisión: «El aviso de rescisión elaborado y notificado.»
   - Sanciones: «La medida disciplinaria aplicada y documentada.»
   - Expedientes: «Los expedientes de tu personal integrados y resguardados.»
   - Viabilidad: «Un dictamen de viabilidad.»
   - Registro: «Tu solicitud de registro presentada ante el IMPI.»
5. **Iguala Básica, fila «Inspecciones».** El catálogo solo menciona inspecciones en la Integral, así que en la Básica aparece «—». Confirmar.
6. **Representación patronal.** El juicio aparece como «según el caso», sin precio.
7. **Fundamento de la Reforma 2027** (LFT, arts. 59 y 132, fr. XXXIV, y Transitorio Segundo, DOF 01/05/2026). Se copió tal cual del catálogo; verifica la cita antes de publicar.
8. **Nombre de la asesoría.** Ahora se llama «Asesoría inicial de 30 minutos» (antes «Asesoría legal de 30 minutos»).

## Ligas de Stripe (todas siguen en `PENDIENTE`, en modo prueba)

Mientras digan `PENDIENTE`, el pago funciona en modo demostración. Cada monto distinto necesita su propia liga:

| Servicio | Ligas necesarias |
|---|---|
| Asesoría inicial | 1 ($580) |
| Auditoría laboral preventiva | 3 ($1,160 · $1,740 · $2,320) |
| Expedientes laborales | 15 (un monto por cada número de trabajadores, de $580 a $7,888) o una liga de Stripe con «cantidad ajustable» por tramo |
| Contención | 1 ($580) |
| Rescisión laboral | 2: sin notificación ($2,900) y con notificación por el Tribunal ($4,060, campo `stripeCon`) |
| Aplicación de sanciones | 1 ($1,160) |
| Análisis de viabilidad de marca | 1 ($1,160) |
| Registro de marca | 1 liga con «cantidad ajustable» ($5,446 por clase) |
| Aviso de privacidad | 1 ($2,320) |

## Otros pendientes que ya existían

- **Formspree.** El endpoint sigue en `PENDIENTE`: no se cambió.
- **Agenda de Google Calendar.** Sigue en `PENDIENTE`.
- **Datos SPEI.** Banco, titular y CLABE siguen en `PENDIENTE`.
- **Términos y Aviso de privacidad.** Siguen marcados como BORRADOR, con fecha de actualización pendiente.
- **Ubicación en Google Maps.** El mapa usa la ficha «Pinea Estudio Legal» de tu liga (https://maps.app.goo.gl/Mc3HSwQ7emscfYzk7). Confirma que el pin coincide con el domicilio nuevo.
