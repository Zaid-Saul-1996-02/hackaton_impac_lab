# Preguntas abiertas — revisión

Revisado el **5 de agosto de 2026**, después de construir la app, verificar el catálogo contra ChileAtiende e investigar integraciones y mercado.

**Qué cambió:** de 19 preguntas, **11 están cerradas**, **4 siguen abiertas** y **1 quedó refutada por el código**. Y aparecieron **5 preguntas nuevas** que no existían antes de tomar las decisiones.

---

## Tablero

| # | Pregunta | Estado |
|---|---|---|
| A1 | Coordinación de agenda | ✅ Cerrada — derivación asistida |
| A2 | Quién es el adoptante | ✅ Cerrada — La Araucana + Mediclic |
| A3 | Qué se demuestra en vivo | 🔴 **Abierta y urgente** |
| A4 | Consentimiento y documentos | ✅ Cerrada por arquitectura |
| A5 | Profesional de salud en el equipo | ✅ Cerrada — Patricio Pacheco |
| B1 | La persona del pitch | ✅ Cerrada — Rosa |
| B2 | Nombre del producto | ✅ Cerrada — Hilo |
| B3 | Entra el botón de apoyos | ✅ Cerrada — sí, construido y verificado |
| B4 | Línea base real | 🔴 Abierta — la das tú |
| B5 | Por qué ahora | 🟡 Parcial — falta respaldo |
| C1 | Canal de recordatorios | ✅ Cerrada — solo web |
| C2 | Quién sube los documentos | ✅ Cerrada — el paciente |
| C3 | Quién no tiene smartphone | 🟡 Propuesta abajo |
| C4 | Termina en el paso 3 | 🟡 Propuesta abajo |
| C5 | Síntoma preocupante | ⚠️ **Refutada por el código** |
| D1 | Cómo saben que fue al control | ⚠️ **Contradice a C1** |
| D2 | Diferenciación | 🟡 Propuesta abajo |
| D3 | Sostenibilidad | 🟡 Propuesta abajo |
| D4 | Claude se equivoca leyendo | 🟡 Reformulada abajo |

---

## Lo que se cerró

**A1 · Agenda → derivación asistida.** No prometemos integración. El argumento: *"la agenda pública ya está digitalizada — SIDRA superó el 95% en módulos de agenda. El problema no es que falte el dato, es que el paciente no llega a él."* Más los datos abiertos de establecimientos por comuna, que sí son factibles hoy. Detalle en [integraciones-y-mercado.md](integraciones-y-mercado.md).

**A2 · Adoptante → La Araucana, con Mediclic como socio y no competidor.** Las cuatro cajas ya compiten en telemedicina barata; ninguna compite en continuidad.

**A4 · Consentimiento → resuelto por arquitectura.** No hay `<input>` en el sitio, así que no hay dónde entre un dato personal. Dejó de ser una promesa de política y pasó a ser una propiedad del código.

**B2 · Nombre → Hilo.** Sale de la tesis de diseño, es de una sílaba y tiene el doble sentido exacto: el hilo de la conversación y el hilo de atención que se corta.

**B3 · Apoyos → sí, y quedó verificado.** 4 de 8 entradas contrastadas contra fichas de ChileAtiende. Salió una corrección importante: GES **no es "gratis"** en general — es Copago Cero en FONASA y 20% en Isapre.

**C1 · Canal → solo web.** Con una consecuencia que nadie había mirado: ver D1.

---

## ⚠️ C5 — la respuesta fue refutada por el propio código

**Tu respuesta fue:** *"no existen respuestas de paciente, todo el sistema conversacional es vía botones."*

**El código dice lo contrario**, y lo dice explícitamente en `src/lib/alarma.ts`:

> *"Los botones de la conversación los ESCRIBE CLAUDE EN VIVO, así que la lista de opciones no la controlamos nosotros. Un botón que dice «me duele el pecho» es un síntoma reportado, aunque sea un botón y no un teclado. Decir «todo es por botones, entonces no hay riesgo» es falso."*

Que no haya teclado elimina el riesgo de **PII**, pero no el de **síntoma reportado** — porque el que escribe los botones es el modelo, no nosotros.

**Está resuelto en el producto:** filtro determinista sobre las opciones, pantalla `/urgencia`, botón fijo en todas las pantallas, teléfonos con fuente citada. Es de lo más fuerte que hay para mostrar al jurado.

> 🎯 Vale la pena contar esto tal cual en el pitch si preguntan: *"creímos que los botones nos protegían, y no era cierto. Los botones los escribe el modelo."* Reconocer un error de diseño propio y mostrar cómo se cerró vale más que decir que nunca hubo riesgo.

---

## ⚠️ D1 — contradice a C1, y es un agujero real

**C1 dice:** el producto es solo web, sin canal saliente.
**D1 dice:** medimos la asistencia al control por auto-reporte y encuesta CSAT.

**No se puede hacer las dos cosas.** Sin login, sin correo y sin canal saliente, **no hay forma de volver a contactar a Rosa a los tres meses para preguntarle si fue al control.** Ella tendría que volver sola al sitio, y si volviera sola es precisamente porque ya está enganchada — o sea la medición estaría sesgada hacia los que menos la necesitan.

Esto no es un detalle: **es el instrumento de medición de la métrica norte.** Sin él, el bloque 3 del pitch —un tercio del tiempo— se cae con una pregunta.

**Tres salidas, de más honesta a más ambiciosa:**

1. **Declararlo como límite.** *"Hoy medimos el nivel 1. Los niveles 2 y 3 requieren un canal de reencuentro, y ese es el siguiente paso."* Cuesta cero y es defendible.
2. **Medirlo del lado del CESFAM, no del paciente.** La asistencia al control ya la registra el sistema público. La cohorte se compara agregada y anonimizada, sin tocar al paciente. **Es la más sólida** y encaja con el adoptante.
3. **Un canal opt-in mínimo.** Que el paciente elija dar un canal, con consentimiento explícito. Contradice "cero datos" y hay que sopesarlo.

**Recomiendo la 2**, y decir la 1 si el jurado aprieta.

---

## Lo que sigue abierto

### 🔴 A3 · Qué se demuestra en vivo — lo más urgente

Tu respuesta fue *"estamos construyendo eso"*, refiriéndote a la carga de documentos. **No se construyó.** Lo que existe es el hilo conversacional, cuidados, apoyos y papeles.

**El pitch ya se corrigió** para demostrar el paso 2 (Claude generando mensaje y botones en vivo, recorriendo dos caminos) y cerrar en el bloque negro de documentos. Falta que lo confirmes: **¿se queda así, o alguien alcanza a construir la carga de documentos?** Si no hay respuesta, se queda así — y está bien.

### 🔴 B4 · Línea base — la das tú

Sin ella, el nivel 2 no tiene ancla. Y si no existe públicamente, **decirlo también es un hallazgo**: "nadie está midiendo esto" es en sí un argumento.

### 🟡 B5 · Por qué ahora

Dijiste costo-eficiencia y aumento de casos, con datos por venir. Un tercer argumento que ya tienes gratis: **la ley 21.719 entra en vigencia el 1 de diciembre de 2026** y obliga a repensar el manejo de datos de salud. Un producto que nace sin recolectar datos personales llega en el momento exacto.

---

## Propuestas que pediste

### C3 · Quién no tiene smartphone

Tienes razón en que es raro. Pero la respuesta honesta y corta es mejor que negar el caso:

> *"El QR lo puede escanear quien lo acompaña — hijo, nieto, vecino. Y como es una URL sin login, se puede dictar por teléfono y abrir después en cualquier computador. Para el que no tiene ninguna de las dos cosas, el valor lo entrega igual el profesional: la lista de papeles se imprime. No pretendemos llegar al 100% desde el día uno."*

Reconocer el límite en la última frase es lo que la hace creíble.

### C4 · ¿Termina en el paso 3?

**Sí, y decirlo.** Una frase de visión, sin prometer:

> *"Esto es la puerta de entrada. Lo que sigue es el acompañamiento entre controles y la alerta temprana al equipo clínico cuando alguien deja de aparecer. Hoy construimos la puerta, porque si la puerta no funciona lo demás da lo mismo."*

Evita el error clásico de vender los cinco agentes de `AGENTS.md` cuando está construido uno.

### D2 · Diferenciación

> *"Salud Responde te contesta si tú llamas. La app de FONASA te sirve si sabes qué buscar. Las dos suponen que la persona ya tomó la iniciativa — y nuestro problema es exactamente el que no la toma.*
>
> *Nosotros no esperamos que venga: entramos en el minuto del diagnóstico, sin que tenga que instalar, registrarse ni saber qué preguntar. No somos un directorio de beneficios. Somos el acompañamiento entre un control y el siguiente."*

### D3 · Sostenibilidad

> *"El adoptante es una caja de compensación, y el negocio es costo evitado: un afiliado crónico compensado cuesta mucho menos que uno que llega a urgencias.*
>
> *La Araucana ya tiene el canal armado — entrega telemedicina por Mediclic. Nosotros no competimos con eso: lo completamos. Mediclic resuelve la consulta; Hilo resuelve el intervalo entre una consulta y la siguiente, que es donde el paciente crónico se descompensa."*

### D4 · Reformulada — "¿qué pasa si Claude se equivoca?"

La pregunta original (Claude leyendo mal un documento) **no aplica**: no hay carga de documentos. Pero la pregunta de fondo sí viene, y la arquitectura ya la responde:

> *"Claude no escribe el contenido clínico. Los cuidados, los apoyos y los papeles los escribieron personas y cada uno lleva su fuente citada. Claude hace una sola cosa: el acompañamiento emocional del primer minuto, y las opciones de respuesta.*
>
> *Si Claude falla, la página lo dice con sus palabras y te lleva igual a tus cuidados. Lo que no hace nunca es inventarte una respuesta y hacerla pasar por la enfermera."*

Es de las respuestas más fuertes que hay, y es verdad en el código hoy.

---

## Preguntas nuevas que surgieron de las decisiones

### N1 · ¿El proyecto se llama Hilo o Proyecto Continuidad?

Si Hilo queda, hay que actualizar `README.md`, la ficha de impacto y el video. **Es un cambio de cinco minutos, pero si no se hace el jurado ve dos nombres distintos** entre el repo y el pitch.

### N2 · ¿El léxico de alarma apunta a la superficie correcta?

`tocaAlarma()` corre sobre **las opciones que genera Claude**, no sobre lo que dice el paciente — porque el paciente no escribe. Pero el system prompt ya le prohíbe a Claude ofrecer opciones sobre síntomas.

Entonces: **si el prompt funciona, el filtro no se dispara nunca; y si el filtro se dispara, es que el prompt falló.** Eso está bien como defensa en profundidad, pero conviene tenerlo claro antes de que el jurado pregunte "¿y cuándo se activa esto?". La respuesta correcta es *"es la red bajo el trapecio: si nunca se usa, mejor"*.

Y falta decidir quién mantiene el léxico y con qué criterio se agregan términos.

### N3 · ¿Qué comuna usa la demo?

Farmacia Popular **es municipal, no nacional**: listado, precios y requisitos cambian por comuna. Rosa es de La Pintana. O la demo se ancla a una comuna concreta y se dice, o se declara la variabilidad. Mostrarlo como beneficio universal es una afirmación falsa.

### N4 · ¿Mediclic sabe que lo estamos proponiendo como socio?

El pitch dice "no competimos con Mediclic, lo completamos". Mediclic es partner del Lab y podría estar en la sala. **Es una fortaleza si está conversado y una incomodidad si se enteran ahí.** Vale la pena mencionarlo antes.

### N5 · Si no hay canal saliente, ¿qué hace el botón 3?

El menú tiene tres botones y el tercero está reservado al enganche con el acompañamiento continuo. Pero C1 cerró que no hay canal saliente. **Entonces el botón 3 no puede recordar nada.** Hoy apunta a los papeles, lo cual funciona, pero deja de ser "tu primer control" en sentido estricto. O se renombra o se acota lo que promete.

---

## Orden sugerido

Si el tiempo alcanza para tres: **A3, D1, N1.**

- **A3** define qué se demuestra, y sin eso no hay demo ensayada.
- **D1** sostiene un tercio del pitch y hoy se contradice con C1.
- **N1** cuesta cinco minutos y evita que el jurado vea dos nombres distintos.
