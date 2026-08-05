# Pitch — Hilo

**Equipo Gecko** · Claude Impact Lab · Longevidad 2026
Presentación en vivo, 6 de agosto · 3 minutos
Repositorio: https://github.com/artiko00/hackaton_impac_lab

---

## En una frase

**Hilo es el acompañamiento que no se corta entre un control y el siguiente.** Entra por un QR en el minuto del diagnóstico, sin app, sin cuenta y sin teclado.

---

## El guion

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
> Y no es una impresión nuestra: el propio Ministerio lo mide. En 2023 la cobertura efectiva de hipertensión en atención primaria fue de **38,2%**. De cada cien personas que se esperaría que tuvieran hipertensión, solo treinta y ocho están en control y con la presión bajo meta. La meta que el Ministerio se puso al 2030 es 80%.

*Rosa es un caso compuesto, no una persona real. Decirlo solo si lo preguntan.*

### 0:40 – 1:50 · La solución

> Nuestra tesis: **si el paciente asistiera a sus controles y tuviera acompañamiento, se descompensaría menos y no saturaría el sistema.**
>
> Así que intervenimos en el único minuto en que todavía lo tenemos: **el minuto del diagnóstico.**
>
> Se llama **Hilo**. La enfermera le muestra un QR, el paciente lo escanea, y entra. Sin app, sin cuenta, sin login. **Y sin teclado: en todo el sitio no hay un solo campo de texto.**

**Paso 1 — Entra sin fricción.** Dos botones: diabetes o hipertensión. No le pedimos ni el nombre ni el RUT. Nunca.

**Paso 2 — Alguien le explica.** Se abre una conversación y **Claude habla primero**, sin esperar. Le nombra lo que está sintiendo y le dice lo único que importa ese día: esto se controla.

> Y acá está la decisión de la que estamos más orgullosos: **Claude genera el mensaje y también los botones de respuesta.** El paciente nunca escribe — elige. Porque alguien asustado, de pie en un pasillo, con presbicia, no sabe qué escribirle a un chat.
>
> Eso resuelve tres cosas de una: se acaba el "no sé qué preguntar", se acaba el teclado que tapa media pantalla, y **la recolección de datos personales se vuelve imposible por construcción** — no hay por dónde entren.

**Paso 3 — Se lleva algo concreto.** Sus cuidados, dosificados de a un bloque, cada uno con su fuente citada. Y al final lo que de verdad le sirve: **qué papeles tiene que juntar.** Su cédula por ambos lados. Su receta, que caduca a los seis meses.

> Porque el trámite no se cae por falta de ganas. Se cae en el mesón, cuando le piden un papel que dejó en la casa.

### 1:50 – 2:40 · Cómo lo validamos

> **Nivel 1 — ¿Lo usan?** Cuántos escanean el QR y cuántos llegan hasta sus papeles.
>
> **Nivel 2 — ¿Van al control?** Asistencia al primer control post-diagnóstico. Esa es la métrica norte, y hoy nadie la está midiendo en Chile.
>
> **Nivel 3 — ¿Se descompensan menos?** Cobertura efectiva, que es el indicador que el propio MINSAL ya usa y al que ya asocia incentivos financieros. No inventamos una métrica: hablamos su idioma.
>
> Los tres se miden **sin datos identificables**: cohortes agregadas contra línea base pública de DEIS.

> Y somos honestos con el alcance: los niveles 2 y 3 requieren un piloto de meses. Lo que traemos hoy es el instrumento y la línea base, no el resultado.

### 2:40 – 3:00 · Cierre

> Chile envejece más rápido de lo que construye hospitales.
>
> Empezamos por dos condiciones. Pero no son dos cualquiera: son **2 de las 9 que el Programa de Salud Cardiovascular registra en un mismo formulario**. Mismo programa, misma ficha, mismos controles, la misma definición de abandono. Lo que funcione acá escala al resto del programa sin cambiar una línea de código.
>
> Las cajas de compensación ya le dan a su afiliado una consulta gratis. **Ninguna le da lo que pasa después.** La telemedicina resuelve el episodio; Hilo resuelve el intervalo.
>
> Rosa no necesitaba un hospital. **Necesitaba que alguien le dijera que podía pedir otra hora.**

---

## Guion de demo — 90 segundos

**1. El QR y los dos botones** *(10 s)* — velocidad. De escanear a elegir condición.

**2. El hilo, dos veces** *(50 s)* — **el momento que prueba que Claude es el motor.**

Entrar al brief y tocar *"Cuéntame más"*. Volver atrás y tocar *"Sí, estoy así"*. **Sale un texto distinto y botones distintos.**

Decirlo en voz alta: *"esto no está prehorneado — Claude escribe el mensaje y también las opciones, en la misma llamada."*

**3. El bloque negro** *(30 s)* — abrir un apoyo y mostrar DOCUMENTOS.

*"Es la única superficie negra de todo el sitio. Si aparece algo negro, es un papel que tienes que llevar. Cédula por ambos lados. Y la receta caduca a los seis meses — eso está verificado contra ChileAtiende, no lo inventamos."*

---

## Preguntas del jurado

**"¿Dónde está Claude?"**
En el corazón del producto: genera el brief emocional en vivo, y genera también las opciones de respuesta. Las dos cosas en la misma llamada. Eso no se puede hacer con reglas: el árbol de respuestas cambia según el camino que la persona eligió antes.

**"Es todo por botones. ¿No es contenido estático?"**
Los botones son la interfaz, no el motor. Un paciente recién diagnosticado no sabe qué preguntar — darle un cursor parpadeando es ponerle una barrera, no una libertad. Claude escribe la pregunta y la respuesta.

**"¿Y la privacidad?"**
No hay dónde poner un dato personal: no existe un campo de texto en todo el sitio. Lo poco que el navegador recuerda vive en memoria de sesión y hay un control visible para borrarlo. El endpoint no persiste transcripciones ni las escribe en logs.

**"¿Qué pasa si alguien dice que se siente mal?"**
Un filtro determinista, sin IA, corre sobre las opciones antes de mostrarlas. Si tocan el léxico de alarma, dejan de ser conversación y se convierten en derivación a una pantalla con el 131. Hay además un botón fijo en todas las pantallas. Está sesgado al falso positivo: derivar de más es recuperable, no derivar no lo es.

**"¿Esto no es un recordatorio de citas más?"**
No, y a propósito. DIPRES ya evaluó la mensajería de recordatorio del PSCV y concluyó que tiene efecto marginal. Nosotros no actuamos sobre la agenda: actuamos sobre la comprensión, en el momento del diagnóstico. Y el Ordinario 4156 define cuatro medios de rescate —teléfono, visita, carta y correo—: los cuatro son posteriores a que la persona ya se perdió. Nosotros llegamos antes.

**"¿Cómo coordinan agenda con las instituciones?"**
No coordinamos la hora, y lo decimos primero: es derivación asistida. Ninguno de los sistemas de agendamiento de Chile expone una API usable por un tercero sin convenio. Lo que sí es público es dónde ir: el MINSAL publica 5.303 establecimientos vigentes en 344 comunas con licencia abierta.

**"¿Cómo saben que el paciente fue al control?"**
Hoy no lo sabemos, y no vamos a decir que sí. Sin cuenta y sin canal de salida no hay forma de preguntarle a los tres meses. La medición correcta no es del lado del paciente: es del lado del centro de salud, donde la asistencia ya queda registrada. Cohorte agregada y anonimizada.

**"¿Quién lo paga?"**
Una caja de compensación, y el negocio es costo evitado. Las cuatro cajas ya compiten en telemedicina barata; ninguna compite en continuidad. No competimos con Mediclic: lo completamos.

**"¿Por qué solo dos enfermedades?"**
Porque son las dos de mayor prevalencia de las nueve del PSCV, comparten programa, guía clínica y desenlace. Las otras siete están declaradas en el código y marcadas como no activas: activarlas es trabajo de fuente, no de arquitectura.

---

## Cifras del pitch y sus fuentes

| Cifra | Fuente |
|---|---|
| Cobertura efectiva HTA 38,2% (2023), meta 80% al 2030 | [Boletín Monitoreo ECV 2021–2023, MINSAL, marzo 2025](https://estrategia.minsal.cl/wp-content/uploads/2025/10/Boletin-CV-31032025.pdf) |
| 9 condiciones en el formulario REM-P4 · abandono a los 11 meses y 29 días | [Manual REM 2026 Serie P, DEIS/MINSAL, pp. 77-78](https://repositoriodeis.minsal.cl/ContenidoSitioWeb2020/REM/2026/SERIE/MANUALREMP2026Version1.1.pdf) |
| Cuatro medios de rescate, todos posteriores a la pérdida | [Ord. C51 N° 4156, Subsecretaría de Redes Asistenciales, 2021](https://redcronicas.minsal.cl/wp-content/uploads/2024/12/ORD-4156-lineamientos-de-rescate-de-usuarios-inasistentes-para-PSCV.pdf) |
| Efecto marginal del recordatorio de citas | [DIPRES, Informe Final Evaluación FOFAR, 2018](https://www.dipres.gob.cl/597/articles-177366_informe_final.pdf) |
| 5.303 establecimientos en 344 comunas | [datos.gob.cl, dataset MINSAL, CC0](https://datos.gob.cl/dataset/establecimientos-de-salud-vigentes) |
| Cédula por ambos lados · receta máx. 6 meses | [ChileAtiende](https://www.chileatiende.gob.cl) / Farmacia Popular / convenio FONASA |
| GES: Copago Cero en FONASA, 20% en Isapre | [ChileAtiende ficha 2464](https://www.chileatiende.gob.cl/fichas/2464-plan-auge-ges) |

> **Cifra sin verificar, cifra que no se dice.** Retiramos deliberadamente varias que habrían sido convenientes pero no resistieron la verificación contra fuente primaria. El detalle está en `docs/cifras-pscv.md` del repositorio.
