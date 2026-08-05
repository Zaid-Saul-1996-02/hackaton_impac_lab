# Brief de diseño — solicitud de 3 propuestas

**Documento autocontenido.** Está escrito para entregarse a un diseñador o a Claude sin contexto previo del proyecto. Todo lo necesario está aquí.

---

## Lo que necesitamos

**Tres propuestas de diseño distintas** para una **página web** que acompaña a personas que acaban de ser diagnosticadas con una enfermedad crónica en Chile.

No queremos tres variaciones de la misma idea. Queremos **tres apuestas conceptualmente distintas** que podamos comparar y decidir.

Cada propuesta debe resolver **dos vistas**: móvil y escritorio. No es "la misma pantalla estirada" — más abajo se explica qué esperamos que cambie de verdad entre una y otra.

---

## Contexto en 60 segundos

Estamos en una hackatón de 2 días (Claude Impact Lab · Longevidad, Santiago, agosto 2026) resolviendo un problema del sistema de salud chileno.

**El problema:** una persona recibe un diagnóstico de diabetes tipo 2 o hipertensión, se va de la consulta con una receta y una hoja de papel, y desaparece. No vuelve a los controles. Meses después reaparece en urgencias, descompensada. El sistema colapsa por gente que se pudo haber mantenido sana.

**Nuestra tesis:** si el paciente asistiera a sus controles y tuviera acompañamiento, se descompensaría menos y no saturaría el sistema.

**Nuestra apuesta:** intervenir en el minuto exacto del diagnóstico, cuando el paciente todavía está en la consulta y todavía es alcanzable.

---

## Formato: qué es exactamente lo que se diseña

**Una página web. Nada más que eso.** Construida con **Astro**: HTML prerenderizado, con interactividad solo donde hace falta.

**Es** una URL a la que se entra escaneando un QR, responsive, con vista móvil y vista escritorio: se entra y se usa. **No es** una app nativa (no hay App Store ni Play Store), ni una PWA instalable con ícono y notificaciones push, ni un producto con cuenta o sesión. **Nunca hay login.**

Que no haya app ni instalación no es una limitación técnica: es la decisión central del producto. **Supuesto del equipo, no medido:** la ventana de atención al cierre de una consulta se cuenta en segundos. Cualquier paso entre el QR y el contenido mata el flujo.

### Las dos vistas

| Vista | Ancho | Prioridad de diseño |
|---|---|---|
| **Móvil** | 360–430 px. **Diseñar a 360 px** — el Android de gama media-baja más común en Chile, no el iPhone de 375. | **Primera.** Es el momento real del producto: el paciente, su celular, el pasillo del CESFAM. |
| **Intermedio** | 768–1199 px | Sin concepto propio: la misma columna única de móvil, centrada y con más aire. Declaren explícitamente qué pasa en esta zona. |
| **Escritorio / web** | ≥ 1200 px, contenedor útil ~1120–1200 px | **Ciudadano de primera clase**, no un fallback. Requiere decisiones propias de layout. |

> 🎯 **La regla que no queremos que se rompa:** en escritorio, el ancho extra es para **reorganizar**, no para estirar. Un botón de 1200 px de ancho, una burbuja de chat que cruza la pantalla entera o una línea de texto de 180 caracteres son señales de que la vista escritorio no se diseñó, se dejó pasar.

### Quién usa cada vista — supuesto declarado

| Vista | Quién asumimos que la usa (nada de esto está validado con usuarios) |
|---|---|
| **Móvil** | El **paciente**, en el box o el pasillo, recién diagnosticado, apurado y asustado. Es el escenario que motiva todo el proyecto. |
| **Escritorio** | ⚠️ **Supuesto por validar:** el **acompañante o familiar** que lo ayuda, y el propio **paciente en su casa después**, más calmado, viendo qué papeles tiene que juntar. Un profesional mostrándolo en la pantalla del box es uso secundario: no optimizar para él. |

**Qué cambia esto:** el usuario de escritorio no está en crisis emocional aguda, está en modo *organizarse*. Eso justifica mostrar más información simultánea sin traicionar el principio de baja carga cognitiva del móvil.

---

## El usuario

No es un usuario de app. Es una persona que **acaba de recibir una mala noticia sobre su salud**.

| Dimensión | Realidad |
|---|---|
| **Estado emocional** | Susto, negación, culpa, sensación de que la vida cambió. Puede estar por llorar. |
| **Capacidad de procesar** | Muy baja. Lo que le dijo el doctor hace dos minutos, no lo retuvo. |
| **Edad** | Amplio rango, con peso importante en 50+. Presbicia frecuente. |
| **Dispositivo** | Su propio celular. Gama media-baja. Datos móviles limitados. |
| **Alfabetización digital** | Variable, hasta muy baja. Usa WhatsApp; puede no haber instalado una app nunca. |
| **Contexto físico** | De pie o sentado en un box o pasillo de CESFAM. Ruido. Prisa. Puede haber un familiar al lado. |
| **Qué quiere en ese momento** | Que alguien le diga que va a estar bien y qué tiene que hacer ahora. |

> ⚠️ **Esta tabla es un perfil de trabajo del equipo, no un hallazgo de investigación.** No está validada con usuarios ni con estudio propio; trátenla como hipótesis. Lo único con fuente es el volumen del problema: 27,6 % de prevalencia de hipertensión y 12,3 % de diabetes tipo 2 en mayores de 15 años (Encuesta Nacional de Salud 2016–2017, MINSAL). El perfil emocional y el de dispositivo están por validar.

**Consecuencia de diseño:** cada elemento en pantalla compite por una atención que casi no existe. La restricción no es el espacio, es la carga cognitiva. En escritorio ese mismo usuario está más calmado, pero sigue teniendo presbicia y alfabetización digital variable: **el ancho no es permiso para volverse un dashboard.**

---

## El flujo a diseñar

### Entrada — el QR

Al terminar la consulta, el profesional (médico o enfermera) le muestra al paciente un **código QR**. El paciente lo escanea con su celular y entra a la web. **No hay app que instalar. No hay cuenta que crear. No hay login. Nunca.**

Es **una sola URL** para todo. La misma dirección abre la vista móvil o la de escritorio según el dispositivo — no hay dos sitios ni un "ver versión de escritorio".

### Pantalla 1 — ¿Qué te diagnosticaron?

Dos botones, misma jerarquía: **DIABETES** e **HIPERTENSIÓN**. Nada más en la pantalla.

La elección define todo el contenido siguiente.

### Pantalla 2 — Chat: el brief emocional

Se abre una conversación. **La IA habla primero**, sin esperar que el paciente escriba.

En pocos mensajes: nombra lo que probablemente está sintiendo, baja la carga, le dice que esta condición se controla y que mucha gente vive bien con ella, y reencuadra el diagnóstico como el inicio de un tratamiento y no como una sentencia.

Es breve. No es un muro de texto. El paciente puede escribir, pero el flujo avanza igual si no lo hace.

**El chat no se cierra al terminar el brief.** Queda disponible como chat libre en cualquier momento posterior: es una de las dos rutas legítimas al final del viaje. Hay que diseñar dónde vive esa entrada cuando el paciente ya está en cuidados o en apoyos.

> ⚠️ **El input libre es el único lugar donde el paciente puede regalar datos personales sin que nadie se los pida** — su nombre, su RUT, sus síntomas. El placeholder y el copy tienen que desalentarlo activamente, sin sonar a advertencia legal.

### Pantalla 3 — Tres botones

Al terminar el brief aparecen tres acciones:

1. **"¿Qué cuidados debo tener?"** — activo
2. **"Apoyos estatales"** — **bloqueado hasta completar el 1**
3. **Reservado para el enganche con el acompañamiento continuo** — el recordatorio del primer control. El contenido está por definir, pero el espacio debe soportar una acción de **peso equivalente a las otras dos**, no un botón de relleno.

**El bloqueo del botón 2 es intencional.** Queremos que el paciente entienda su condición antes de ver los beneficios. Pero el bloqueo **no puede ser una puerta muda**: si lo toca, debe responder con una explicación del orden y la promesa de que el beneficio está ahí.

> 🎯 **Este es uno de los puntos difíciles del diseño.** Un paciente que vino por el beneficio y encuentra un candado puede abandonar. Necesitamos que el bloqueo se lea como cuidado, no como obstáculo.

**Dos precisiones.** El bloqueo es de **interfaz, no de acceso**: sin login nada impide que alguien escriba directo la URL de apoyos, y tampoco es lo que buscamos evitar. Lo que diseñamos es el **camino guiado**. Y sobre el alcance: la tesis del proyecto es que el paciente vuelva a sus controles, pero estas 7 pantallas **abren la puerta a esa tesis, no la cierran** — ninguna agenda ni recuerda nada todavía. Por eso el tercer botón no es decorativo.

### Pantalla 4 — Cuidados

Contenido educativo específico por condición: qué cambia en el día a día, alimentación, actividad física, tratamiento, señales de alarma.

El desafío: es harta información para alguien que no puede procesar información. Hay que dosificarla.

Al terminar, se desbloquea el botón 2 — y eso debe sentirse como una recompensa.

### Pantalla 5 — Apoyos

Lista de programas de ayuda públicos y privados a los que el paciente puede acceder.

**El valor no está en decir "existen beneficios". Está en decir exactamente qué institución, qué beneficio y qué papeles llevar.**

### Pantalla 6 — Detalle de un apoyo

Cada apoyo muestra ocho campos obligatorios:

```
INSTITUCIÓN     nombre concreto y reconocible
TIPO            público / privado / convenio
BENEFICIO       qué obtiene, en concreto
REQUISITOS      qué condiciones debe cumplir
DOCUMENTOS      lista exacta, con detalle de formato
                ej: "cédula de identidad, por ambos lados"
                ej: "receta médica, máximo 6 meses de vigencia"
VIGENCIA        qué caduca y en cuánto tiempo
DÓNDE           canal o lugar de trámite
FUENTE          enlace oficial verificable
```

> 🎯 **El campo DOCUMENTOS es el que más importa.** La fricción real es que el paciente llega al mesón y le piden la cédula por ambos lados o una receta que dejó en la casa, y el trámite se cae. Ese campo tiene que ser imposible de pasar por alto. **VIGENCIA va pegado a él, no en otra parte de la ficha:** lo que caduca es el papel, y una receta vencida bota el trámite igual que una receta olvidada.

### Pantalla 7 — Documentos consolidados

Los mismos documentos se piden una y otra vez en distintas instituciones. Esta vista consolida **todo lo que le van a pedir en cualquier trámite**, sin repetir.

**Importante:** la web solo **lista** los documentos. No los guarda, no los fotografía, no los sube. Eso está prohibido por normativa de datos.

---

## Las 7 pantallas, en los dos anchos

Son las mismas siete pantallas: **cambia el layout, no el contenido ni el orden.** Estas son las preguntas que cada propuesta tiene que responder — son preguntas, no instrucciones encubiertas.

| # | Pantalla | Móvil | Escritorio — la pregunta que hay que responder |
|---|---|---|---|
| 1 | **Landing** | Dos botones apilados, cada uno enorme, ocupando la pantalla. | Estirar dos botones a 1200 px se ve absurdo. ¿Se acotan? ¿Se ponen lado a lado? ¿El aire sobrante da contexto o queda vacío a propósito? La decisión de 5 segundos tiene que seguir siendo de 5 segundos. |
| 2 | **Chat — brief emocional** | Columna única, burbujas, input abajo. | Regla única: la columna de lectura **no supera ~680 px** en ningún ancho. Con eso resuelto, ¿el resto del ancho queda vacío o hace algo? |
| 3 | **Menú de 3 botones** | Apilados, en orden, tras el chat. | ¿En fila horizontal —donde los tres pesan igual y se diluye la jerarquía "1 primero, 2 bloqueado"— o siguen apilados? Si viven en un panel lateral fijo, el paciente ve el botón bloqueado desde el principio del chat: ¿eso anticipa la recompensa o distrae del brief? |
| 4 | **Cuidados** | Dosificado: un bloque a la vez, avance explícito. | **La dosificación es una decisión de contenido, no de ancho**: que quepa todo no autoriza a mostrarlo todo. ¿Cómo se hace legible cuánto falta para desbloquear el botón 2 sin romper esa dosificación? |
| 5 | **Lista de apoyos** | Lista de cards; tocar una lleva al detalle a pantalla completa. | ¿Lista y detalle conviven en pantalla o se mantiene la navegación por pasos del móvil? Sea cual sea la respuesta, cada apoyo conserva su URL propia, compartible por WhatsApp — es lo que este usuario sí sabe hacer. |
| 6 | **Detalle de un apoyo** | Scroll vertical, DOCUMENTOS + VIGENCIA destacados. | ¿Se reparte en columnas o se mantiene en una? **Regla dura, no pregunta: DOCUMENTOS no puede terminar en la columna secundaria ni bajo el pliegue.** Si el layout ancho lo debilita, el layout ancho está mal. |
| 7 | **Documentos consolidados** | Lista larga tipo checklist. | Es la pantalla que más puede ganar con el ancho, porque el dato es cruzado (documento × apoyos que lo piden × formato exigido). ¿Se aprovecha ese cruce o se pierde legibilidad al hacerlo? |

---

## Qué implica Astro para el diseño

Hay **tres** clases de pieza en este sitio, no dos. La distinción importa porque define qué se puede diseñar barato y qué no:

| Clase | Qué es | Qué vive ahí |
|---|---|---|
| **Estático** | HTML prerenderizado, cero JavaScript | Landing · contenido de cuidados · catálogo de apoyos y cada detalle · documentos consolidados · fuentes citadas |
| **Isla de cliente** | JavaScript en el navegador, acotado a un componente | Desbloqueo del botón 2 · mensaje al tocar el botón bloqueado · avance por bloques en cuidados · la interfaz del chat |
| **Endpoint de servidor** | Ruta que corre en el servidor y habla con la API de Claude | **Las respuestas del chat.** Sin esto no hay producto |

> ⚠️ **Lo más importante de esta sección.** Una isla de cliente **no puede** llamar a Claude: eso obligaría a exponer la clave de la API en el navegador. El chat necesita sí o sí una ruta de servidor, y esa ruta es la razón por la que el sitio no es 100 % estático. Y al revés: **el brief emocional no se puede prehornear como texto fijo.** Un chat que en realidad es una secuencia de mensajes escritos a mano no usa Claude, y "ausencia de Claude como motor principal" es **causal de descalificación inmediata** en esta hackatón. Diseñen para una conversación que se genera en vivo, con la latencia y la incertidumbre que eso implica.

**Por qué le importa a quien diseña:**

1. **Astro elimina el costo de ejecutar JavaScript, no el de descargar y renderizar.** Un catálogo completo en una sola vista scrolleable sigue siendo un HTML enorme que se transfiere entero por datos móviles y que el navegador tiene que armar. **Paginar y filtrar por condición sigue siendo obligatorio**, y ninguna pantalla debe mostrar apoyos que no correspondan a la condición elegida.
2. **Diseñar para el primer render.** Lo estático aparece completo de una vez; la isla del chat tarda en despertar y la primera respuesta de Claude llega con latencia. Hay que diseñar ese intervalo: un estado inicial legible, no un hueco vacío ni un spinner genérico.
3. **El presupuesto visual va en tipografía y contraste, no en assets.** Una sola familia tipográfica, dos pesos como máximo, en WOFF2 — o directamente la del sistema, que es gratis. Íconos: SVG inline. Nada de librerías de íconos, ilustraciones pesadas ni fotos de stock.
4. **Sin login, el estado vive solo en el navegador — y eso tiene un costo de privacidad.** Recordar "esta persona tiene diabetes" en el computador familiar deja un dato de salud a la vista del siguiente que abra la URL, y esa persona sí es identificable: es quien vive en esa casa. Por defecto, memoria de sesión; si algo persiste más allá, **debe existir un control visible para borrar lo que este navegador recuerda**.
5. **Y su reverso: la reentrada sin estado.** Quien escaneó en el box y después abre el sitio en el computador de la casa llega sin condición y sin desbloqueo, y lo primero que le espera es un brief de contención escrito para alguien en crisis, que ya no es. Repetírselo entero está en el tono equivocado.

---

## Restricciones duras

| # | Restricción | Origen |
|---|---|---|
| 1 | **Sin login, sin registro, sin formulario.** Ni siquiera un correo. | Fricción cero |
| 2 | **Mobile-first real, pero no mobile-only.** El móvil manda el diseño (gama baja, conexión mala, una mano, de pie); la vista escritorio se diseña aparte, no se hereda estirando. | Contexto de uso |
| 3 | **Accesible para 50+, en las dos vistas.** Móvil: tipografía grande por defecto, contraste alto, áreas táctiles amplias. Escritorio: foco visible en todo elemento interactivo, orden de tabulación que siga el orden de lectura, y **a zoom de navegador 200 % el layout vuelve a columna única** — es el caso más frecuente en alguien con presbicia frente a un monitor, y el que rompe cualquier layout de dos zonas. | Perfil del usuario |
| 4 | **Cero recolección de datos personales.** Tampoco de forma indirecta: el endpoint del chat **no persiste transcripciones ni las escribe en logs**, y el navegador no guarda nada que permita identificar a alguien. | Ley 19.628 / 21.719 · descalifica en la hackatón |
| 5 | **No diagnostica, no prescribe.** El tono nunca puede sonar a decisión médica. | Descalifica en la hackatón |
| 6 | **Toda afirmación clínica lleva fuente citada.** Hay que diseñar dónde vive esa fuente sin ensuciar la pantalla. | Descalifica en la hackatón |
| 7 | **El botón 2 se desbloquea solo tras el botón 1.** Es gating de interfaz, no control de acceso. | Decisión de producto |
| 8 | **Español de Chile.** Lenguaje cotidiano, no clínico, no español neutro. | Usuario |
| 9 | **Página web con Astro.** Sin app nativa, sin store, sin prompt de instalación ni ícono en el escritorio. Una sola URL, alcanzada por QR. *(Un service worker que cachee el contenido estático sí es aceptable: no es una app instalable y es la mitigación más barata para conexión mala.)* | Decisión técnica del equipo |
| 10 | **Contenido estático por defecto.** Solo el chat justifica una ruta de servidor; el desbloqueo y los micro-estados son islas de cliente. Todo lo demás se sirve prerenderizado. | Astro · performance en gama baja |
| 11 | **El brief emocional lo genera Claude en vivo.** Nunca texto prehorneado disfrazado de conversación. | Descalifica en la hackatón |

---

## Tono

**Sí:** cálido, directo, tranquilo, cercano, honesto.

**No:** clínico ni frío. Infantilizante. Alarmista. Optimista de más ("¡no es nada!"). Corporativo. Motivacional genérico.

La referencia mental: **cómo te habla una enfermera con veinte años de experiencia que te ve asustado.** Ni médico distante ni app de bienestar.

---

## Qué queremos recibir

### Tres propuestas, cada una con seis bloques. Ni uno más

1. **Nombre y tesis de diseño** — una frase que capture la apuesta y por qué es la correcta para este usuario.
2. **Sistema visual y reglas responsive** — paleta con valores de contraste, escala tipográfica, forma y espacio. Debe funcionar en pantalla chica, con sol encima y con presbicia. Incluye: breakpoints elegidos, ancho máximo del contenedor, ancho de la columna de lectura y **qué se reorganiza** (no qué se estira) en cada salto.
3. **Las pantallas** — las 7 en móvil como mockup o descripción estructural clara; **solo 2 en escritorio** (lista de apoyos y documentos consolidados, donde el layout de verdad cambia); una línea por cada una de las 5 restantes sobre cómo se comportan al ensanchar. Queda día y medio: el volumen de entrega es parte de la restricción.
4. **Los tres momentos críticos** — el chat (una conversación que no puede parecer bot de soporte), el botón bloqueado (estado, mensaje al tocarlo, momento del desbloqueo) y el campo DOCUMENTOS + VIGENCIA (imposible de pasar por alto, también cuando sobra ancho para diluirlo).
5. **Los estados que nadie diseña** — y que aquí deciden si el producto se sostiene:
   - Chat **esperando** la respuesta de Claude (streaming o escribiendo), y chat **con error de red o sin conexión**.
   - Chat cuando **la IA falla**. Regla dura: puede reconocer la falla y ofrecer seguir al contenido estático, pero **no puede mostrar texto enlatado haciéndose pasar por respuesta de la IA**.
   - **Reentrada sin estado** (atajo tipo "ya vi esto, llévame a mis cuidados") y **control de borrado** de lo que el navegador recuerda: cómo se ven y dónde viven.
6. **Trade-offs** — qué gana y qué pierde esta propuesta frente a las otras dos. Sin esto no podemos decidir.

### Cómo queremos que se diferencien

Que cada propuesta tome una postura distinta sobre **la tensión central del proyecto**: es un producto de salud que debe transmitir seriedad y confianza, pero le habla a alguien emocionalmente frágil que necesita calidez.

Tres formas legítimas de resolver esa tensión — no las prescribimos, pero esperamos que las tres respuestas sean genuinamente distintas y no tres skins del mismo layout. Si una propuesta apuesta fuerte por un extremo, mejor: queremos ver el rango.

**Un segundo eje válido de diferenciación:** qué tan lejos lleva cada propuesta la vista escritorio. Una puede mantenerla deliberadamente austera —una columna centrada, casi idéntica al móvil, con coherencia total y mucho menos que codear— y otra puede apostar por layouts de dos zonas donde el ancho cambia la experiencia. **Las dos son respuestas correctas.** Lo que no aceptamos es que la decisión no esté tomada, o que esté tomada por omisión.

Por eso las preguntas de la tabla de arriba son preguntas y no instrucciones: si las tres propuestas vuelven con el mismo layout, el ejercicio no sirvió.

---

## Cómo vamos a decidir

| Criterio | Peso |
|---|---|
| ¿Funciona para una persona de 50+, asustada, en el pasillo de un CESFAM? | Alto |
| ¿El brief emocional se siente humano o se siente un bot? | Alto |
| ¿Se puede construir en día y medio, con Astro y CSS, sin librerías pesadas? | Alto |
| ¿El botón bloqueado se lee como cuidado o como obstáculo? | Medio |
| ¿El campo DOCUMENTOS es imposible de pasar por alto? | Medio |
| ¿La decisión sobre escritorio está **tomada y argumentada** —sea austera o de dos zonas— o quedó por omisión? | Medio |
| ¿Los estados de falla del chat están resueltos o dan por hecho que todo funciona? | Medio |
| Originalidad visual | Bajo |

**Recordatorio de contexto:** esto se construye en lo que queda de la hackatón y se demuestra en vivo ante un jurado en un video de 3 a 5 minutos. Una propuesta hermosa e inconstruible no nos sirve. Dos vistas resueltas con reglas simples valen más que un sistema responsive elaborado que no alcanzamos a codear.

---

## Referencias del proyecto

- Viaje del usuario completo: [viaje-usuario.md](viaje-usuario.md)
- Flujo, estados y pantallas: [flujo-usuario.md](flujo-usuario.md)
- Catálogo de apoyos: [catalogo-apoyos.md](catalogo-apoyos.md)
- Contexto y tesis: [../README.md](../README.md)
