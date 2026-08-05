# Pitch — 3 minutos

Problema, solución y KPIs de validación. Guion cronometrado + material de respaldo para preguntas del jurado.

---

## Guion (≈ 3:00)

### 0:00 – 0:40 · El problema

> Rosa tiene 62 años y trabaja de manipuladora de alimentos en un colegio de La Pintana.
>
> Fue al consultorio por un dolor de rodilla, y salió con un diagnóstico de diabetes tipo 2. Le pasaron una receta y una hoja con la fecha de su próximo control: martes, nueve de la mañana.
>
> Rosa no volvió. No porque no quisiera: **a las nueve de la mañana de un martes ella está sirviendo desayuno a cuatrocientos niños.** Nadie le dijo que podía pedir otra hora. La receta quedó en un cajón.
>
> Ocho meses después Rosa llegó a urgencias, descompensada. Ahí sí la atendieron: con cama, con especialista, con costo.
>
> El sistema no colapsa por gente que enferma. **Colapsa por gente que se pudo haber mantenido sana.**
>
> En Chile, 1 de cada 4 adultos tiene hipertensión y 1 de cada 8 tiene diabetes tipo 2. Un tercio del país entrando a una condición que **se controla** — si hay continuidad.

**Rosa es un caso compuesto, no una persona real.** Decirlo si el jurado pregunta; no hace falta decirlo en el pitch.

**Nota de entrega:** una sola persona, un solo caso. Nada de cifras hasta el final del bloque — la cifra cierra, no abre. Y el detalle del horario importa: convierte "no fue" en "no pudo", que es una historia distinta y es la verdadera.

**Cierre del pitch:** volver a Rosa. *"Rosa no necesitaba un hospital. Necesitaba que alguien le dijera que podía pedir otra hora."* Es el recurso más barato y más efectivo que existe en 3 minutos.

---

### 0:40 – 1:50 · La solución

> Nuestra tesis es simple: **si el paciente asistiera a sus controles y tuviera acompañamiento, se descompensaría menos y no saturaría el sistema.**
>
> Así que intervenimos en el único minuto en que todavía lo tenemos: **el minuto del diagnóstico.**
>
> El profesional le muestra un QR. El paciente lo escanea. No hay app que instalar, no hay cuenta que crear. Y de ahí, tres pasos.

**Paso 1 — Entra sin fricción.**
> Elige su condición: diabetes o hipertensión. Dos botones. Nada más. No le pedimos ni el nombre.

**Paso 2 — Entiende qué le pasa.**
> Claude le explica, a demanda y en su idioma, qué es su enfermedad y qué cambia en su vida: qué puede hacer, qué no, y qué cuidados necesita. No es un chat donde tenga que saber preguntar — son botones. Porque alguien que acaba de recibir un diagnóstico no sabe qué preguntar.

**Paso 3 — Se organiza.**
> Le decimos qué apoyos le corresponden por tener esta condición, y **qué papeles le van a pedir en cada uno**: la cédula por ambos lados, la receta vigente, el comprobante de inscripción. Una sola lista, sin repetirse, para que junte todo una vez.
>
> Porque la continuidad no se rompe por falta de ganas. Se rompe porque nadie le avisó qué tenía que llevar.

**Nota de entrega:** demo en vivo en el paso 2. Que se vea a Claude escribiendo en streaming, y que se vea el botón que no aparece —el filtro de alarma— cuando se explica el guardarraíl. Es lo que corre hoy y prueba que Claude es el motor.

> 🔵 **Si A3 sale "go"** (Claude leyendo un documento subido), acá vuelve esta frase y la nota de entrega cambia al paso 3:
> *"Sube la foto de los documentos que le dio el equipo de salud. Claude los lee, y él confirma campo por campo antes de que eso se convierta en su calendario."*
> No se dice en el escenario mientras no corra en vivo.

---

### 1:50 – 2:40 · Cómo lo validamos

> Un producto de salud que no se mide es una buena intención. Medimos en tres niveles.

**Nivel 1 — ¿Lo usan?**
> Cuántos escanean el QR, cuántos llegan al final y cuántos inscriben un canal de recordatorio. Si esto falla, nada más importa.

**Nivel 2 — ¿Van al control?** ← *la que prueba la tesis*
> **Asistencia al primer control post-diagnóstico.** Esa es nuestra métrica norte.
> Medimos asistencia a los 3 y a los 6 meses, contra la línea base del mismo centro.

**Nivel 3 — ¿Se descompensan menos?**
> Cobertura efectiva — el porcentaje de pacientes compensados. Es el indicador que el propio MINSAL ya usa y al que ya asocia incentivos.
> Y consultas de urgencia por descompensación, que es donde está el costo evitado.

> Los tres niveles se miden **sin datos identificables**: eventos agregados y cohortes, contra la línea base pública de DEIS y FONASA.

---

### 2:40 – 3:00 · Cierre

> Chile envejece más rápido de lo que construye hospitales. No vamos a construir los que ese envejecimiento necesita.
>
> Lo que sí podemos hacer es que la gente que ya está diagnosticada **no llegue a necesitarlos**.
>
> Empezamos por dos enfermedades porque comparten programa, guía clínica y desenlace. Lo que funcione acá, escala.
>
> El paciente fue atendido. Nosotros respondemos qué pasa ahora.

---

## Tabla de KPIs

### Nivel 1 — Activación

| KPI | Definición | Por qué |
|---|---|---|
| Tasa de escaneo | Escaneos / diagnósticos entregados | Si el QR no se escanea, no hay producto |
| Completitud del flujo | Llega al paso 3 / total de ingresos | Mide si los pasos 1–2 retienen |
| Papeles marcados | Marca al menos un papel / llega al paso 3 | Proxy de intención de ir: junta lo que le van a pedir |
| **Inscripción a recordatorios** | Elige al menos un canal / total | **Predictor directo del nivel 2.** Sin canal no hay acompañamiento |

> El "mix de canal" (SMS / WhatsApp / Telegram) sale de la tabla: hoy el producto es web y **C1 ya decidió** que así se demuestra. Vuelve cuando exista un canal saliente operativo. "Carga de documento" vuelve solo si **A3** sale "go".

### Nivel 2 — Continuidad *(prueba de la tesis)*

| KPI | Definición | Por qué |
|---|---|---|
| **Asistencia al primer control** ⭐ | Asiste al primer control post-diagnóstico / total | **Métrica norte.** Es el eslabón donde la cadena se rompe hoy |
| Tiempo diagnóstico → primer control | Días transcurridos | Mide oportunidad, no solo ocurrencia |
| Adherencia a 3 y 6 meses | Asistencia sostenida | El PSCV fija la frecuencia **según riesgo cardiovascular**: cada 3 meses es el caso de riesgo alto, no la regla general |
| Tasa de abandono | Deja de asistir tras el primer control | Distingue enganche de continuidad real |

### Nivel 3 — Impacto sistémico

| KPI | Definición | Por qué |
|---|---|---|
| **Cobertura efectiva** | % de pacientes compensados | Indicador que el MINSAL ya usa y al que asocia incentivos financieros — hablamos su idioma |
| Consultas de urgencia por descompensación | Tasa en la cohorte | Traducción directa de la tesis |
| Hospitalizaciones evitadas | Diferencia vs. línea base | Donde está el costo |
| Costo evitado | Estimación sobre lo anterior | Lo que le interesa a un adoptante como Caja La Araucana |

### Reglas de medición

- **Toda métrica va contra línea base**, no en absoluto. Un 60% de asistencia no dice nada sin saber que la base era 40%.
- Línea base desde fuentes públicas: DEIS, FONASA, estadísticas PSCV.
- Todo agregado y anonimizado. Cero identificadores.
- Los niveles 2 y 3 **no se validan en la hackatón**: requieren piloto de meses. Lo que presentamos es el instrumento de medición y la línea base, no el resultado.

> ⚠️ **Honestidad que suma:** decir "el nivel 3 no lo probamos en dos días, así se probaría" es más creíble que insinuar impacto. El jurado distingue.

---

## Preguntas del jurado — respuestas preparadas

### "¿Y la privacidad?"

> No pedimos nombre, ni RUT, ni edad, ni teléfono. **No hay un solo campo de texto en todo el sitio**: el paciente avanza tocando botones, y esa es la razón — sin teclado no hay por dónde entre un dato personal.
>
> No hay cuenta y no hay base de datos de pacientes. Lo único que se recuerda es la condición que eligió y en qué bloque va, vive en la memoria de su navegador, y hay un botón en el pie de cada pantalla que lo borra.
>
> La conversación no se persiste y no se escribe en los logs — ni siquiera cuando falla: ahí se registra el tipo de error, nunca el contenido.

**Esto está en el código, no en el discurso:** `Conversacion.astro` no tiene `<input>` ni `<textarea>`, y `api/chat.ts` no hace `console.log` de la conversación. Se puede mostrar en vivo si lo piden.

### "¿Dónde está Claude?"

> **Genera la conversación del paso 2 en vivo**, adaptada a la condición: el brief emocional de los primeros minutos después del diagnóstico. Se ve escribiendo en streaming, token a token — no es texto prehorneado y por eso se nota.
>
> Y lo que se ve al lado también importa: **lo que Claude escribe pasa por un filtro nuestro antes de llegar a pantalla.** Claude es el motor, no la última palabra.

### "El paso 2 es solo botones. ¿No es contenido estático?"

> Los botones son la interfaz, no el motor. El paciente recién diagnosticado no sabe qué preguntar — darle un cursor parpadeando es ponerle una barrera. Los botones son la pregunta; **la respuesta la genera Claude**, en función de su condición.

### "¿No existe ya esto? FOFAR manda recordatorios."

> Existe, y es la mejor prueba de que el problema es real: el Estado ya reconoce que la continuidad se rompe.
>
> FOFAR recuerda **la hora que ya existe**. Nosotros entramos antes: en el minuto del diagnóstico, cuando todavía no hay hora que recordar. Y agregamos lo que hoy no está: entender qué le pasa y saber qué le van a pedir antes de ir.
>
> Y hay algo que descubrimos verificando el catálogo y que le da vuelta al argumento: **FOFAR exige estar en control en el CESFAM y pertenecer al Programa Cardiovascular. PACAM exige tener los controles al día.** O sea la continuidad **ya es requisito de acceso al beneficio** — no es una promesa nuestra, es cómo funciona el Estado hoy. Nosotros hacemos legible ese incentivo: si vas a tus controles, además desbloqueas esto.

**Fuentes:** minsal.cl/fofar (requisitos de acceso) · saludresponde.minsal.cl (PACAM, controles al día).

### "¿Por qué solo dos enfermedades?"

> Porque comparten el mismo programa de seguimiento, tienen guía clínica nacional explícita, alta prevalencia y comorbilidad entre sí. Validamos el modelo con reglas verificables antes de escalar.

### "¿Cómo coordinan agenda con instituciones?"

> **No coordinamos la hora, y lo decimos primero: es derivación asistida.** Le decimos exactamente dónde, con qué papeles y qué pedir; la hora la pide él.
>
> Lo decimos así porque lo fuimos a ver. Ninguno de los sistemas de agendamiento de Chile —RAYEN, que está en más del 76% de la atención primaria, SIDRA, Doctoralia, I-MED— expone una API que un tercero pueda usar sin convenio previo. Prometer integración en dos días sería mentirles.
>
> Lo que sí es público es dónde ir: el MINSAL publica en datos.gob.cl, con licencia abierta, **5.303 establecimientos vigentes en 344 comunas** con dirección y teléfono. Eso es real y es de hoy.
>
> Y el camino formal existe: el MINSAL tiene un Núcleo de Interoperabilidad sobre FHIR. Esa es la integración de verdad, y es un convenio, no un fin de semana.

**Fuentes:** rayensalud.com (cobertura APS) · `datos.gob.cl/dataset/establecimientos-de-salud-vigentes`, licencia CC0, CSV descargado y contado el 2026-08-05 · `interoperabilidad.minsal.cl` (IG FHIR, v0.4.7 STU1 Draft).

**⚠️ No nombrar Hospital Digital.** `hospitaldigital.gob.cl` no tiene registro DNS: si alguien lo busca en vivo, no existe.

### "El paciente puede decir que se siente mal. ¿Qué hacen?"

> Los botones no cierran ese riesgo, y por eso no nos apoyamos en ellos. Un botón que dice "me siento mal" es un síntoma reportado igual — y esos botones los escribe Claude en vivo, así que la lista no la controlamos nosotros.
>
> Entonces pusimos tres cosas. **Uno:** las opciones que devuelve el modelo pasan por un filtro nuestro, código nuestro, determinista, antes de mostrarse. Si una toca el léxico de alarma, no se convierte en conversación: se convierte en derivación. **Dos:** hay un botón fijo, "Me siento mal ahora", en el pie de todas las pantallas — prefiero controlarlo yo a que aparezca por azar. **Tres:** esa pantalla es terminal. No la contesta la enfermera, la contesta el sistema: entrega el 131, y ahí se corta.
>
> **No gestionamos urgencias, no evaluamos síntomas, y lo dice la pantalla.**

**Está en el código:** `src/lib/alarma.ts` (léxico + `tocaAlarma`), aplicado en `api/chat.ts` → `extraerOpciones()`, pantalla en `src/pages/urgencia.astro`. El 131 (SAMU) y el 600 360 77 77 (Salud Responde) van con su fuente citada en pantalla.

### "¿Esto es sostenible? ¿Quién lo paga?"

> El adoptante es una caja de compensación, y el negocio es **costo evitado**: un afiliado crónico compensado cuesta mucho menos que uno que llega a urgencias.
>
> Y hay un hecho de mercado que nos ordenó el foco: en Chile hay **cuatro cajas de compensación, y las cuatro ya compiten en lo mismo** — telemedicina gratis o casi, y descuento en medicamentos. Los Andes con copago cero, Los Héroes desde $990, La Araucana con Mediclic.
>
> **Ninguna compite en continuidad.** La telemedicina resuelve el episodio; nosotros resolvemos el intervalo — y el intervalo es donde el paciente crónico se descompensa.
>
> Por eso no llegamos a competir con Mediclic: **llegamos a completarlo.** El canal de atención ya existe y ya está integrado. Lo que le falta es qué pasa entre una teleconsulta y la siguiente.

**⚠️ Mediclic es partner del Lab y puede estar en la sala.** Conviene conversarlo antes de decirlo en el escenario — es una fortaleza si está hablado y una incomodidad si se enteran ahí.

### "¿Qué los diferencia de Salud Responde o de la app de FONASA?"

> Salud Responde te contesta si tú llamas. La app de FONASA te sirve si sabes qué buscar. **Las dos suponen que la persona ya tomó la iniciativa** — y nuestro problema es exactamente el que no la toma.
>
> Nosotros no esperamos que venga: entramos en el minuto del diagnóstico, sin que tenga que instalar nada, registrarse ni saber qué preguntar.
>
> Y no somos un directorio de beneficios. Un directorio te dice que el beneficio existe. Nosotros te decimos **qué papel te van a pedir en el mesón y si el tuyo está vencido.**

### "¿Cómo saben que el paciente efectivamente fue al control?"

> Hoy no lo sabemos, y no vamos a decir que sí.
>
> Sin cuenta y sin canal de salida no hay forma de volver a preguntarle a los tres meses — y si volviera solo al sitio, estaríamos midiendo justo a los que menos lo necesitan.
>
> **La medición correcta no es del lado del paciente, es del lado del centro de salud:** la asistencia al control ya queda registrada en el sistema público. Se compara la cohorte de forma agregada y anonimizada, sin tocar al paciente y sin pedirle nada. Eso además encaja con quien adoptaría esto.

**⚠️ Ojo con la contradicción interna:** si en algún momento se dice "recordatorios" o "encuesta post-atención", esta respuesta se cae — ambas requieren un canal de salida que hoy no existe. Ver D1 en [preguntas-abiertas.md](preguntas-abiertas.md).

---

## Nombre del producto — propuestas

Hoy es "Proyecto Continuidad", que es una descripción, no un nombre. Cinco candidatos, en español de Chile, cortos y entendibles al escucharlos:

| Nombre | Por qué | Contra |
|---|---|---|
| **Hilo** ⭐ | Es literalmente la tesis de diseño: *"el sitio entero es una conversación que se va llenando de cosas concretas"*. Y tiene el doble sentido exacto — el hilo de la conversación y **el hilo de atención que hoy se corta**. Una sílaba, se entiende al oírlo, no hay que explicarlo | Palabra común, difícil de posicionar en búsqueda |
| **Al Día** | *"Estar al día con tus controles"* es literalmente el requisito que FOFAR y PACAM le exigen al paciente. El nombre es el comportamiento que queremos producir | Dos palabras, suena a app de trámites |
| **Siguiente** | Responde la pregunta de la línea 03: *"el paciente fue atendido, ¿y ahora qué?"*. Siguiente control, siguiente paso | Vago sin contexto |
| **Cercano** | El tono de la enfermera que se sienta al lado | Genérico, lo usa medio mundo |
| **Vuelve** | Directo al comportamiento: volver al control | Imperativo, suena a reproche. Descartado |

**Recomendación: Hilo.** Es el único que le da al jurado algo de una sílaba que repetir, y el único que sale directo de la tesis de diseño en vez de describir la categoría. *"Hilo: el acompañamiento que no se corta entre un control y el siguiente."*

---

## Cifras usadas y su estado

| Cifra | Uso en el pitch | Fuente | Estado |
|---|---|---|---|
| 27,6% hipertensión (≥15 años) → *"1 de cada 4"* | Apertura | ENS 2016–2017, vía OOTT Metas Sanitarias Ley 19.813, MINSAL | ✅ Confirmada |
| 12,3% diabetes (≥15 años) → *"1 de cada 8"* | Apertura | ENS 2016–2017, vía OOTT Metas Sanitarias Ley 19.813, MINSAL | ✅ Confirmada — **decir "diabetes", no "diabetes tipo 2"** |
| Cobertura efectiva con incentivos asociados | Nivel 3 | OOTT Metas Sanitarias Ley 19.813, MINSAL — bono de desempeño colectivo | ✅ Confirmada y más fuerte de lo que creíamos |
| 5.303 establecimientos vigentes en 344 comunas | Respuesta de agenda | `datos.gob.cl`, dataset MINSAL, CC0 — CSV descargado y contado 2026-08-05 | ✅ Confirmada |
| RAYEN en más del 76% de la APS | Respuesta de agenda | rayensalud.com (cita literal del sitio) | ✅ Confirmada |
| GES: **Copago Cero en FONASA, 20% en Isapre** | Apoyos / demo | ChileAtiende ficha 2464 | ✅ Confirmada — **nunca decir "gratis" a secas**, es falso para Isapre |
| Cédula por ambos lados · receta máx. 6 meses | Demo, bloque de documentos | ChileAtiende / Farmacia Popular / convenio FONASA | ✅ Confirmada |
| FOFAR exige control en CESFAM y PSCV | Respuesta a "¿no existe ya esto?" | minsal.cl/fofar | ✅ Confirmada |
| Cuatro cajas de compensación en Chile | Sostenibilidad | Cajas de Chile | ✅ Confirmada |
| ~~Control mínimo cada 3 meses~~ | ~~Nivel 2~~ | — | 🔴 **RETIRADA.** Falsa como regla general: los 3 meses son el caso de riesgo CV alto (OT PSCV 2017) |
| ~~20% sobre 60 años al 2035~~ | ~~Cierre~~ | — | 🔴 **RETIRADA.** No se pudo confirmar en fuente primaria del INE. El cierre ya no la necesita |

**Pendientes que NO se dicen mientras no cierren:**

- 🔴 Línea base de asistencia al primer control: **no existe públicamente en Chile.** El instrumento es el REM-P4, y la línea base es entregable del piloto. Decirlo así es más fuerte que inventarla.
- 🔴 No usar el "54% a 4 meses / 35% a 12 meses" como línea base: es **adherencia farmacológica**, no asistencia a control. Sirve para dimensionar el problema, no como base del KPI norte.
- 🔴 No decir "7 de cada 10 diabéticos del país": el denominador oficial es población FONASA inscrita y validada **por establecimiento**, no nacional.

> Las bases descalifican por afirmaciones clínicas sin fuente verificable. **Cifra sin verificar, cifra que no se dice.** El pitch funciona igual sin ninguna de ellas.

---

## Checklist previo

- [ ] Cronometrar en voz alta. 3:00 es poco: si te pasas, se corta.
- [x] ~~Verificar las 5 cifras~~ — hechas: 3 confirmadas, 2 retiradas. Ver tabla arriba.
- [ ] **Decidir A3 con hora tope** (Claude leyendo documento). Si no va, el momento demo es el streaming del paso 2 y esto ya está escrito así.
- [ ] Demo del paso 2 ensayada: streaming visible + explicar el filtro de alarma.
- [ ] Confirmar que no aparece ningún dato real en pantalla.
- [x] ~~Definir la respuesta sobre coordinación de agenda~~ — derivación asistida, con fuentes. Ver respuestas del jurado.
- [ ] Tener a mano la consola de Anthropic.
- [ ] Decidir quién habla. Una sola voz en 3 minutos.
- [ ] Que Patricio Pacheco tome las preguntas clínicas (síntoma de alarma, frecuencia de controles).
