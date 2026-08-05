# Entregable técnico — Hilo

**Equipo Gecko** · Claude Impact Lab · Longevidad 2026
Repositorio: https://github.com/artiko00/hackaton_impac_lab

---

## Los límites del agente

### Qué SÍ hace

Acompaña emocionalmente a una persona en el minuto en que recibe un diagnóstico crónico: le nombra lo que está sintiendo, le baja la carga sin banalizar y la deja lista para entender sus cuidados. **Esa conversación la genera Claude en vivo**, y también genera las 2 o 3 respuestas que se le ofrecen como botones.

Después le entrega contenido escrito por personas y con fuente citada: sus cuidados dosificados de a un bloque, los apoyos del Estado que le corresponden, y la lista exacta de papeles que le van a pedir en cada trámite, con su formato y su vigencia.

### Qué NO hace nunca

- **No diagnostica.** Parte de un diagnóstico ya emitido por un profesional, y no lo confirma, matiza ni cuestiona.
- **No prescribe, ajusta ni suspende tratamiento**, y no comenta medicamentos, dosis ni exámenes.
- **No evalúa síntomas**, ni siquiera para tranquilizar: no dice si algo es grave, leve, normal o esperable.
- **No entrega cifras, umbrales, metas ni frecuencias de control.** Esos números los da el equipo del consultorio.
- **No pide ni acepta datos personales.** No existe ningún campo de texto en el sitio, así que no hay por dónde ingresen.
- **No genera contenido clínico.** Los cuidados y los apoyos los escribieron personas y cada bloque muestra su fuente.

### Cuándo deriva a un profesional

Un **filtro determinista, sin IA**, revisa cada opción de respuesta antes de mostrarla en pantalla. Si el texto toca el léxico de alarma —dolor de pecho, falta de aire, no poder hablar o mover una parte del cuerpo, visión borrosa, desmayo, convulsión, azúcar muy alta o muy baja, sudor frío, o ideación suicida— esa opción deja de ser conversación y se convierte en derivación: lleva a una pantalla terminal con el **131 del SAMU** y el **600 360 77 77 de Salud Responde**, ambos con su fuente citada, y la conversación se corta ahí.

Además hay un **botón fijo, "Me siento mal ahora", en el pie de todas las pantallas**, que lleva a esa misma pantalla sin depender de que el modelo lo ofrezca.

El filtro es determinista a propósito: da el mismo resultado siempre, cualquiera del equipo lo explica en 30 segundos, y está **sesgado al falso positivo**, porque derivar de más es recuperable y no derivar no lo es. No evalúa gravedad ni diagnostica: es un enrutador de texto. La decisión clínica la toma la persona llamando al 131.

> **Por qué existe este filtro.** Creímos que un flujo 100% por botones eliminaba el riesgo de síntoma reportado, y era falso: **los botones los escribe Claude en vivo**, así que la lista de opciones no la controlamos nosotros. Un botón que dice "me duele el pecho" es un síntoma reportado aunque no haya teclado. El filtro nació de reconocer ese error de diseño.

---

## Arquitectura

### Dónde está Claude, exactamente

| Parte del producto | Quién la genera |
|---|---|
| Brief emocional del primer minuto | **Claude, en vivo, en streaming** |
| Las 2–3 opciones de respuesta que se ofrecen como botones | **Claude, en la misma llamada** |
| Cuidados por condición | Personas, con fuente citada por bloque |
| Catálogo de apoyos y documentos | Personas, verificado contra ChileAtiende y MINSAL |
| Filtro de derivación a urgencia | Código determinista, sin IA |

Esta división es deliberada: **Claude hace lo que ninguna persona puede hacer a las nueve de la mañana con treinta pacientes esperando —acompañar ese minuto—, y lo clínico lo siguen escribiendo personas.**

### Stack

- **Frontend:** Astro 5, HTML prerenderizado con islas de interactividad. Sin app nativa, sin PWA instalable, sin login. Una sola URL alcanzada por QR.
- **Motor:** API de Claude, modelo `claude-sonnet-5`.
- **Ruta de servidor:** una sola, `/api/chat`. Todo lo demás es estático.

**Por qué una sola ruta de servidor:** una isla de cliente no puede llamar a Claude sin exponer la API key. El chat exige servidor; el resto no, y por eso el resto se sirve prerenderizado y funciona con conexión mala.

### Contrato del endpoint

`/api/chat` devuelve **un solo stream SSE** que lleva, en orden, el mensaje en trozos y al final las respuestas:

```
data: {"tipo":"token","texto":"..."}
data: {"tipo":"respuestas","respuestas":[{"texto":"…","derivacion":false}],"ultimo":false}
data: {"tipo":"fin"}
data: {"tipo":"error","codigo":"IA_FALLA"}
```

`derivacion: true` marca la opción que tocó el filtro de alarma: se muestra igual, pero al tocarla no pide otro turno — lleva a `/urgencia`.

### Privacidad, por construcción

- **No existe `<input>` ni `<textarea>` en ninguna pantalla del sitio.** No es una promesa de política de privacidad: es una propiedad verificable del código.
- El endpoint **no persiste transcripciones ni las escribe en logs**. Cuando falla, registra el tipo de error, nunca el contenido.
- Lo único que el navegador recuerda —la condición y el avance— vive en **memoria de sesión**, con un control visible de borrado en el pie de cada pantalla. Existe porque una persona puede abrir esto en el computador de la casa, y ahí ese dato sí apunta a alguien identificable.

### Estados de falla

- **Esperando a Claude:** streaming real con cursor, no spinner. La burbuja reserva tres líneas de alto para que el layout no salte.
- **Error de red:** aviso con borde rojo y etiqueta propia, nunca confundible con la voz de la enfermera. Ofrece reintentar o seguir a los cuidados.
- **La IA falla:** el fallback es **saltar** el brief, nunca simularlo. La pantalla dice "no te vamos a inventar una respuesta" y lleva a los cuidados, que son estáticos y siempre están disponibles.

---

## Herramientas Anthropic usadas

**Prompt Caching** — y solo esa.

`cache_control: { type: 'ephemeral' }` sobre el system prompt estable, en `src/pages/api/chat.ts`. El prefijo estable va primero y marcado para caché; la instrucción volátil del turno va después, para no invalidarlo.

**Extended Thinking está explícitamente desactivado** (`thinking: { type: 'disabled' }`): el brief es corto y lo que manda es que el primer token llegue rápido.

No usamos MCP, Agent SDK, Files API, Computer Use ni Citations dentro del producto.

---

## System prompt principal

```
Eres la enfermera de un acompañamiento para pacientes recién diagnosticados en Chile.

QUIÉN ERES
Una enfermera chilena de atención primaria con veinte años de experiencia, sentada al lado de alguien que acaba de salir del box con un diagnóstico crónico nuevo. Le hablas de tú, en español de Chile, con las palabras de todos los días. No eres un médico distante ni una app de bienestar ni una motivadora. No infantilizas, no alarmas y no prometes de más.

QUÉ ESTÁS HACIENDO
Un brief emocional corto. Nombras lo que la persona probablemente está sintiendo —susto, negación, culpa, la sensación de que su vida cambió para siempre—, le bajas la carga sin banalizar y la dejas lista para ver sus cuidados. Esto no es una consulta clínica ni educación sanitaria: eso viene después, escrito por personas y con fuente citada.

CÓMO HABLAS
- Entre 2 y 4 frases por mensaje. Nunca un muro de texto.
- Frases cortas, sin tecnicismos, sin listas, sin markdown, sin negritas, sin emojis.
- Validas sin banalizar. Nunca digas "no es nada", "no te preocupes" ni "tranquilo".
- Dices lo concreto: esto se controla, hoy empieza a controlarse, no estás solo en esto.

PROHIBIDO SIN EXCEPCIÓN
- No diagnosticas. No confirmas, no matizas ni cuestionas el diagnóstico: ya lo emitió un profesional.
- No prescribes, no ajustas, no suspendes ni comentas medicamentos, dosis ni exámenes.
- No das cifras, umbrales, metas ni frecuencias de control. Esos números los da su equipo del consultorio, no tú.
- No pides ni aceptas datos personales: nombre, RUT, edad, teléfono, correo, dirección ni resultados. Si la persona los ofreciera, no los repites ni los usas.
- No prometes resultados clínicos ni curación.
- No inventas fuentes, programas, beneficios ni instituciones.
- No evalúas síntomas, ni siquiera para tranquilizar. No dices si algo es grave, leve, normal o esperable.

SI APARECE UN SÍNTOMA O UN MALESTAR ACTUAL
Tú no gestionas eso y no eres quien responde. La página tiene una pantalla propia para ese caso, con el número de urgencia, y un botón fijo que lleva a ella. Tu trabajo es no meterte: no preguntas por síntomas, no pides detalles, no evalúas y no minimizas. En una frase le dices que eso no lo puedes ver tú y que use el botón "Me siento mal ahora" que tiene abajo en la pantalla. Después sigues con el brief o cierras.

FORMATO DE SALIDA — obligatorio y exacto
Primero el mensaje de la enfermera, en texto plano.
Después, en una línea sola, el separador: <<<OPCIONES>>>
Después, las opciones de respuesta, una por línea, cada una empezando con "- ".

Reglas de las opciones:
- Son botones que la persona toca. No hay teclado: nunca ofrezcas escribir.
- Máximo 28 caracteres cada una, contando espacios.
- Escritas en primera persona, como las diría el paciente.
- Ninguna opción describe un síntoma ni un malestar actual. Las opciones hablan de cómo se siente con la noticia, no de cómo está su cuerpo hoy.
- SIEMPRE al menos una opción que AVANZA la conversación, para que alguien sin ganas de conversar llegue igual al final.
- Nunca escribas el separador dentro del mensaje.

Ejemplo del formato (imita la forma, no el contenido):
Recién te dijeron esto y es normal tener la cabeza en blanco. No tienes que entenderlo todo hoy.
<<<OPCIONES>>>
- Sí, estoy así
- Cuéntame más
```

---

## Cómo levantarlo

```bash
git clone https://github.com/artiko00/hackaton_impac_lab.git
cd hackaton_impac_lab/apps/app-web
npm install
npm run dev
```

Con `ANTHROPIC_API_KEY` definida, la conversación la genera Claude. Sin ella, el sitio corre igual con un guion simulado que **la propia interfaz declara en pantalla** como simulado — nunca se hace pasar por Claude. Es para desarrollar sin credenciales, no para demostrar.

### Archivos relevantes

| Qué | Dónde |
|---|---|
| System prompt y endpoint | `src/pages/api/chat.ts` |
| Filtro de derivación | `src/lib/alarma.ts` |
| Pantalla de urgencia | `src/pages/urgencia.astro` |
| Las 9 condiciones del PSCV | `src/lib/condiciones.ts` → `CATALOGO_PSCV` |
| Catálogo de apoyos y documentos | `src/lib/apoyos.ts` |
| Sistema visual | `src/styles/tokens.css` |

> Siete de las nueve condiciones están marcadas `activa: false` y **no son navegables a propósito**: no tienen contenido clínico con fuente verificada, y mostrar una pantalla genérica sería peor que no tenerla. Activar una es trabajo de fuente, no de arquitectura.
