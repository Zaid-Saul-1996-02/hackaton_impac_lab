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
> En Chile, 1 de cada 4 adultos tiene hipertensión y 1 de cada 8 tiene diabetes. Un tercio del país entrando a una condición que **se controla** — si hay continuidad.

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
> Lo recibe una enfermera que le nombra lo que está sintiendo: el susto, la sensación de que su vida cambió. **Eso lo genera Claude en vivo.**
>
> Los cuidados —qué puede hacer, qué no— **no los genera Claude: los escribieron personas, y cada bloque muestra su fuente.** Contenido clínico sin fuente no va delante de un paciente.
>
> Y son botones, no un chat: alguien recién diagnosticado no sabe qué preguntar.

**Nota de entrega:** esta división es una fortaleza, no una limitación — decirla en voz alta. **Claude hace lo que ninguna persona puede hacer a las nueve de la mañana con treinta pacientes esperando: acompañar ese minuto. Lo clínico lo siguen escribiendo personas.** Si se dice al revés, el primer juez que apunte a un bloque de cuidados y pregunte "¿esto lo generó Claude?" deja el pitch sin piso.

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
> Cuántos escanean el QR, cuántos llegan al final y cuántos alcanzan a juntar los papeles que les van a pedir. Si esto falla, nada más importa.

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
> Empezamos por dos. Pero no son dos cualquiera: son **2 de las 9 condiciones que el Programa de Salud Cardiovascular registra en un mismo formulario**. Mismo programa, misma ficha, mismos controles, la misma definición de abandono. Lo que funcione acá no escala a un mercado nuevo — escala al resto del programa sin cambiar una línea de código.
>
> El paciente fue atendido. Nosotros respondemos qué pasa ahora.

---

## Tabla de KPIs

### Nivel 1 — Activación

| KPI | Definición | Por qué |
|---|---|---|
| Tasa de escaneo | Escaneos / diagnósticos entregados | Si el QR no se escanea, no hay producto |
| Completitud del flujo | Llega al paso 3 / total de ingresos | Mide si los pasos 1–2 retienen |
| **Papeles marcados** ⭐ | Marca al menos un papel / llega al paso 3 | **El mejor predictor que tenemos hoy del nivel 2.** Juntar los papeles es el acto previo a ir |
| Apoyos abiertos | Abre al menos un apoyo / desbloquea la sección | Mide si el incentivo de FOFAR/PACAM engancha |

> **"Inscripción a recordatorios" sale de la tabla, y con ella el "mix de canal".** Hoy el producto es web y **no tiene canal de salida**: no se puede medir una inscripción a algo que no existe. Vuelven juntos cuando exista canal saliente operativo. "Carga de documento" vuelve solo si **A3** sale "go".
>
> ⚠️ **Coherencia:** esto tiene que calzar con la respuesta *"¿cómo saben que fue al control?"* más abajo. Si en el escenario se dice "recordatorios", esa respuesta se cae — y es de las buenas.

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
> No hay cuenta y no hay base de datos de pacientes. Se recuerdan exactamente tres cosas —**la condición que eligió, en qué bloque de cuidados va y qué papeles marcó**—, viven en la memoria de su navegador, no salen de ahí, y en cuanto hay algo recordado aparece un botón al pie que lo borra.
>
> La conversación no se persiste y no se escribe en los logs — ni siquiera cuando falla: ahí se registra el tipo de error, nunca el contenido.

**Esto está en el código, no en el discurso:** `Conversacion.astro` no tiene `<input>` ni `<textarea>`, y `api/chat.ts` no hace `console.log` de la conversación. Se puede mostrar en vivo si lo piden.

### "¿Dónde está Claude?"

> **Genera la conversación del paso 2 en vivo**, adaptada a la condición: el brief emocional de los primeros minutos después del diagnóstico. Se ve escribiendo en streaming, token a token — no es texto prehorneado y por eso se nota.
>
> Y le pusimos un límite a propósito: **Claude acompaña, no educa clínicamente.** Los cuidados los escribieron personas y cada bloque muestra su fuente. Se lo prohibimos en el system prompt, no es una convención de equipo.
>
> Y lo que se ve al lado también importa: **lo que Claude escribe pasa por un filtro nuestro antes de llegar a pantalla.** Claude es el motor, no la última palabra.

**El system prompt lo dice literal:** *"Esto no es una consulta clínica ni educación sanitaria: eso viene después, escrito por personas y con fuente citada."* Está en `api/chat.ts`, es el entregable obligatorio del Lab y se puede mostrar.

### "El paso 2 es solo botones. ¿No es contenido estático?"

> Hay que separar dos cosas, y las separamos a propósito.
>
> **La conversación la genera Claude en vivo**, y se ve: llega en streaming, token a token, distinta cada vez. Los botones son la interfaz, no el motor — darle un cursor parpadeando a alguien que acaba de recibir un diagnóstico es ponerle una barrera. Los botones son la pregunta; la respuesta la genera Claude.
>
> **Los bloques de cuidados sí son estáticos, y es deliberado.** Los escribieron personas y cada uno muestra su fuente. Generar contenido clínico con un modelo y ponerlo delante de un paciente es justo lo que no vamos a hacer.

**⚠️ No decir "todo lo genera Claude".** Es falso y es verificable en 30 segundos abriendo `condiciones.ts`. La respuesta honesta es más fuerte: la división del trabajo es una decisión de diseño, no una carencia.

### "¿No existe ya esto? FOFAR manda recordatorios."

> Existe, y es la mejor prueba de que el problema es real: el Estado ya reconoce que la continuidad se rompe.
>
> FOFAR recuerda **la hora que ya existe**. Nosotros entramos antes: en el minuto del diagnóstico, cuando todavía no hay hora que recordar. Y agregamos lo que hoy no está: entender qué le pasa y saber qué le van a pedir antes de ir.
>
> Y hay algo que descubrimos verificando el catálogo y que le da vuelta al argumento: **FOFAR exige estar en control en el CESFAM y pertenecer al Programa Cardiovascular. PACAM exige tener los controles al día.** O sea la continuidad **ya es requisito de acceso al beneficio** — no es una promesa nuestra, es cómo funciona el Estado hoy. Nosotros hacemos legible ese incentivo: si vas a tus controles, además desbloqueas esto.

**Fuentes:** minsal.cl/fofar (requisitos de acceso) · saludresponde.minsal.cl (PACAM, controles al día).

### "¿Por qué solo dos enfermedades?"

> Porque son las dos de mayor prevalencia de un grupo de **nueve** que ya se atienden juntas: **las que el PSCV registra en un mismo formulario.** Hipertensión, diabetes tipo 2, insuficiencia cardiaca, dislipidemia, antecedente de infarto, de ACV, tabaquismo desde los 55, otras cardiovasculares y enfermedad renal crónica.
>
> No es un recorte nuestro: es el programa. **El Manual REM 2026 Serie P del DEIS las registra a las nueve en el formulario REM-P4**, mismo equipo, misma ficha, mismos controles, y la misma definición de abandono: once meses y veintinueve días sin asistir.
>
> Por eso empezar por dos no es empezar chico — es empezar por la puerta de entrada del resto.

**Fuente:** MINSAL/DEIS, Manual REM 2026 Serie P v1.1, REM-P4 Sección A, pp. 77-78. → `repositoriodeis.minsal.cl`

**Y esto está en el código, no en la promesa:** `src/lib/condiciones.ts` declara las nueve en `CATALOGO_PSCV`. Siete están marcadas `activa: false` y **no son navegables a propósito**: no tienen contenido clínico con fuente verificada, y mostrar una pantalla genérica sería peor que no tenerla. Se puede abrir el archivo si lo piden.

> Si preguntan cuándo entran las otras siete: *"no es trabajo de arquitectura, es trabajo de fuente. Cada bloque de cuidados necesita su guía citada, y ese es el cuello de botella honesto."*

✅ **Verificado el 5 de agosto de 2026 contra el manual.** Son **nueve, no ocho** — faltaba insuficiencia cardiaca. Y "Enfermedad Renal Crónica" va **sin "etapas 1 a 5"**: el manual no lo especifica en esa sección. Detalle en [cifras-pscv.md](cifras-pscv.md).

### "¿Esto no es un recordatorio de citas más?"

> **No, y a propósito.** DIPRES ya evaluó la mensajería de recordatorio del PSCV y concluyó, textual, que **"el recordatorio de citas tiene un efecto marginal respecto de la inasistencia a los controles"**.
>
> Nosotros no actuamos sobre la agenda: actuamos sobre **la comprensión, en el momento del diagnóstico**. Le explicamos al paciente qué tiene, qué cuidados le corresponden con fuente citada, y qué papeles le van a pedir.
>
> Y hay un dato que lo ordena todo: el Ordinario C51 N° 4156 de 2021 define los cuatro medios de rescate del inasistente —teléfono, visita domiciliaria, carta certificada y correo—. **Los cuatro son posteriores a que la persona ya se perdió.** Nosotros llegamos antes.

> 🔴 **Riesgo activo, y por eso esta respuesta existe.** Si Hilo se presenta como recordatorio de citas, hay una evaluación oficial del Estado que lo contradice y un juez puede abrir el PDF en vivo. **Nunca decir "recordatorio" en el escenario.**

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

**⚠️ Ojo con la contradicción interna:** si en algún momento se dice "recordatorios" o "encuesta post-atención", esta respuesta se cae — ambas requieren un canal de salida que hoy no existe. Ver D1 en [preguntas-abiertas.md](preguntas-abiertas.md). Los KPIs de nivel 1 ya se corrigieron para no contradecirla.

**⚠️ Si ven el botón de WhatsApp en pantalla.** El detalle de cada apoyo tiene un "Mandar por WhatsApp". **Es compartir, no es un canal de recordatorio:** abre `wa.me` con la URL pública de ese apoyo, para que se lo mande a la hija o lo guarde. No manda nada nuestro, no lleva ningún dato de la persona y no lo iniciamos nosotros. Conviene decirlo antes de que lo pregunten, porque aparece justo donde uno acaba de decir "no tenemos canal de salida".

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
| **Cobertura efectiva de HTA en APS: 38,2% (2023)**, meta 80% al 2030 | Problema / Nivel 3 | Boletín Monitoreo ECV y Cerebrovasculares 2021–2023, MINSAL, marzo 2025, datos DEIS | ✅ Confirmada — **la más potente de todas** |
| Prevención secundaria: estatinas 57,9%, antiagregante 48,2% (2023) | Remate | Mismo boletín MINSAL | ✅ Confirmada — el propio MINSAL dice que no presentan avances |
| **9 condiciones** en el mismo formulario REM-P4 | Cierre / expansión | MINSAL/DEIS, Manual REM 2026 Serie P v1.1, pp. 77-78 | ✅ Confirmada — **son nueve, no ocho** |
| Abandono a los 11 meses y 29 días de inasistencia | Remate | Mismo manual REM | ✅ Confirmada — idéntica para las 9 |
| 2.301.144 personas bajo control en PSCV (2017) | Mercado | DIPRES, Informe Final Evaluación FOFAR 2018, Cuadro 7 | ✅ Confirmada — **decir siempre "2017" y "tres de las nueve"** |
| 1,65 diagnósticos por persona (3.799.639 / 2.301.144) | Trampa de la suma | DIPRES, mismo informe, Cuadros 5 y 7 | ✅ Confirmada |
| 50,2% de cobertura de la población objetivo (2017) | Problema | DIPRES, mismo informe, Cuadro 10 | ✅ Confirmada |
| 25,5% de riesgo cardiovascular alto · 51,2% en <8 años de estudio | Justifica el diseño sin login | ENS 2016–2017, 2ª entrega, MINSAL Epidemiología | ✅ Confirmada |
| ~~"65% tiene más de un diagnóstico"~~ | ~~Comorbilidad~~ | — | 🔴 **RETIRADA.** Matemáticamente inválida: el que tiene las tres aporta 2 al numerador. **Usar el ratio 1,65** |
| ~~"41,8%" del boletín MINSAL~~ | — | — | 🔴 **PROHIBIDA.** Es la brecha contra la meta de 80%, no la fracción de no controlados |
| ~~Recordatorio de citas reduce inasistencia~~ | — | DIPRES Cuadro 20 | 🔴 **PROHIBIDA.** DIPRES concluye "efecto marginal" en el mismo párrafo. Ver la respuesta preparada |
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
- [x] ~~Confirmar el listado de las condiciones del PSCV~~ — hecho: son **nueve**, verificadas contra el Manual REM 2026 Serie P. Corregido en el pitch y en `condiciones.ts`. Ver [cifras-pscv.md](cifras-pscv.md).
- [ ] **Nunca decir "recordatorio de citas"** — DIPRES ya lo evaluó y concluyó "efecto marginal". Hay respuesta preparada.
- [ ] Si se cita el mercado, decir siempre **"2017"** y **"tres de las nueve poblaciones"**. Encadenarlo con las nueve en una sola frase es la forma más rápida de perder el pitch.
