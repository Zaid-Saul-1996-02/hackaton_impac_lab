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
> Sube la foto de su diagnóstico o de los documentos que le dio el equipo de salud. **Claude los lee**, entiende qué tiene indicado y arma su calendario de controles.
>
> Desde ahí coordinamos hora con especialistas, públicos y privados. Y le mandamos recordatorios por donde él quiera: SMS, correo, WhatsApp o Telegram.
>
> Porque la continuidad no se rompe por falta de ganas. Se rompe porque nadie le avisó.

**Nota de entrega:** demo en vivo en el paso 3. Que se vea a Claude leyendo un documento y devolviendo un calendario. Es el momento más fuerte y el que prueba que Claude es el motor.

---

### 1:50 – 2:40 · Cómo lo validamos

> Un producto de salud que no se mide es una buena intención. Medimos en tres niveles.

**Nivel 1 — ¿Lo usan?**
> Cuántos escanean el QR, cuántos llegan al final y cuántos inscriben un canal de recordatorio. Si esto falla, nada más importa.

**Nivel 2 — ¿Van al control?** ← *la que prueba la tesis*
> **Asistencia al primer control post-diagnóstico.** Esa es nuestra métrica norte.
> El PSCV exige control al menos cada 3 meses. Medimos asistencia a los 3 y a los 6 meses, contra la línea base del mismo centro.

**Nivel 3 — ¿Se descompensan menos?**
> Cobertura efectiva — el porcentaje de pacientes compensados. Es el indicador que el propio MINSAL ya usa y al que ya asocia incentivos.
> Y consultas de urgencia por descompensación, que es donde está el costo evitado.

> Los tres niveles se miden **sin datos identificables**: eventos agregados y cohortes, contra la línea base pública de DEIS y FONASA.

---

### 2:40 – 3:00 · Cierre

> Chile llega al 2035 con 20% de su población sobre 60 años. No vamos a construir los hospitales que eso necesita.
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
| Carga de documento | Sube al menos un documento / llega al paso 3 | Es la barrera más alta del flujo |
| **Inscripción a recordatorios** | Elige al menos un canal / total | **Predictor directo del nivel 2.** Sin canal no hay acompañamiento |
| Mix de canal | Distribución SMS / correo / WhatsApp / Telegram | Define dónde invertir después |

### Nivel 2 — Continuidad *(prueba de la tesis)*

| KPI | Definición | Por qué |
|---|---|---|
| **Asistencia al primer control** ⭐ | Asiste al primer control post-diagnóstico / total | **Métrica norte.** Es el eslabón donde la cadena se rompe hoy |
| Tiempo diagnóstico → primer control | Días transcurridos | Mide oportunidad, no solo ocurrencia |
| Adherencia a 3 y 6 meses | Asistencia sostenida | El PSCV exige control mínimo cada 3 meses |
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

### "¿Y la privacidad? Están subiendo documentos médicos."

> La demo corre **con documentos sintéticos**, no con pacientes reales.
>
> En producción esto opera con consentimiento expreso, que es lo que exige la Ley 19.628 para datos de salud, y bajo el estándar de la 21.719 que entra en vigencia en diciembre. El documento se procesa para extraer el plan de controles; no construimos una base de datos de pacientes.
>
> El canal de recordatorio es lo único que persiste, y lo entrega el paciente para ese fin específico.

**⚠️ Esto hay que tenerlo resuelto en el código, no solo en el discurso.** Un documento subido a un servidor es un dato de salud identificable. Si en la demo se ve un RUT real, es descalificación.

### "¿Dónde está Claude?"

> En dos lugares, y ambos se ven en la demo: **genera las explicaciones** del paso 2, adaptadas a la condición y al nivel de comprensión; y **lee los documentos** del paso 3 para extraer el diagnóstico y las indicaciones, y construir el calendario.
>
> El segundo es el que no se puede hacer con reglas: cada documento viene distinto.

### "El paso 2 es solo botones. ¿No es contenido estático?"

> Los botones son la interfaz, no el motor. El paciente recién diagnosticado no sabe qué preguntar — darle un cursor parpadeando es ponerle una barrera. Los botones son la pregunta; **la respuesta la genera Claude**, en función de su condición.

### "¿No existe ya esto? FOFAR manda recordatorios."

> Existe, y es la mejor prueba de que el problema es real: el Estado ya reconoce que la continuidad se rompe.
>
> FOFAR recuerda **la hora que ya existe**. Nosotros entramos antes: en el minuto del diagnóstico, cuando todavía no hay hora que recordar. Y agregamos lo que hoy no está: entender qué le pasa y coordinar con el especialista.

### "¿Por qué solo dos enfermedades?"

> Porque comparten el mismo programa de seguimiento, tienen guía clínica nacional explícita, alta prevalencia y comorbilidad entre sí. Validamos el modelo con reglas verificables antes de escalar.

### "¿Cómo coordinan agenda con instituciones?"

> ⚠️ **Pendiente de definir.** Hay que tener una respuesta antes del pitch: ¿integración real, derivación asistida o simulación en la demo? Prometer integración con la red pública sin tenerla es el tipo de afirmación que el jurado desarma en una pregunta.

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
| 27,6% hipertensión (≥15 años) → *"1 de cada 4"* | Apertura | ENS 2016–2017, MINSAL | 🟡 Verificar cita exacta |
| 12,3% diabetes tipo 2 (≥15 años) → *"1 de cada 8"* | Apertura | ENS 2016–2017, MINSAL | 🟡 Verificar cita exacta |
| Control mínimo cada 3 meses | Nivel 2 | Orientación Técnica PSCV, MINSAL | 🟡 Verificar |
| Cobertura efectiva con incentivos asociados | Nivel 3 | Evaluación de programas gubernamentales / MINSAL | 🔴 **Verificar antes de decirlo** |
| 20% de la población sobre 60 años al 2035 | Cierre | Claude Impact Lab · Longevidad | 🟡 Verificar fuente primaria |

> Las bases descalifican por afirmaciones clínicas sin fuente verificable. **Cifra sin verificar, cifra que no se dice.** El pitch funciona igual sin ninguna de ellas.

---

## Checklist previo

- [ ] Cronometrar en voz alta. 3:00 es poco: si te pasas, se corta.
- [ ] Verificar las 5 cifras. Eliminar las que no cierren.
- [ ] Demo del paso 3 ensayada, con documento sintético cargado y listo.
- [ ] Confirmar que no aparece ningún dato real en pantalla.
- [ ] Definir la respuesta sobre coordinación de agenda.
- [ ] Tener a mano la consola de Anthropic.
- [ ] Decidir quién habla. Una sola voz en 3 minutos.
