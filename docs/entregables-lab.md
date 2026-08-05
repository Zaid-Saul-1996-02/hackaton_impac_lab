# Entregables del Lab — equipo Gecko

Todo listo para copiar y pegar en el formulario de `longevidad.benditaia.cl/app`.

**Producto:** Hilo · **Repo:** https://github.com/artiko00/hackaton_impac_lab

> Cada campo va en su propio bloque. Los que dicen ⚠️ necesitan que alguien del equipo complete algo antes de enviar.

---

# 1 · Ficha cívica

## Problema *(máximo 300 caracteres, sin jerga)*

```
Una persona sale del consultorio recién diagnosticada con una enfermedad crónica, con una receta y una hoja. Nadie le explicó qué significa ni qué debe hacer. No vuelve al control. Meses después llega a urgencias descompensada, y ahí sí la atienden: con cama, con especialista y con costo.
```

*(283 caracteres)*

## Población específica

```
Personas de 15 años y más recién diagnosticadas con hipertensión arterial o diabetes tipo 2, beneficiarias de FONASA, que ingresan al Programa de Salud Cardiovascular (PSCV) en la atención primaria pública. Territorio: nacional, con foco inicial en CESFAM urbanos de la Región Metropolitana.
```

## Canal de adopción

```
Código QR impreso que el profesional (médico, enfermera o matrona) le muestra al paciente en el box, en el minuto final de la consulta en que se confirma el diagnóstico.

Llega a este segmento porque no exige nada: no hay app que instalar, no hay cuenta que crear, no hay login y no hay teclado. La persona escanea y ya está adentro. Es el único momento en que el sistema todavía tiene al paciente en frente, y el mismo profesional es quien lo entrega, sin agregar carga a su consulta.
```

## Impacto cuantificado

```
La cobertura efectiva de hipertensión arterial en atención primaria fue de 38,2% en 2023: de cada 100 personas de 15 años y más que se esperaría que tuvieran hipertensión entre las inscritas y validadas en APS, solo 38 están bajo control y con la presión bajo meta. La meta del propio MINSAL al 2030 es 80%.

En prevención secundaria, entre las personas con antecedente cardiovascular ya bajo control en el PSCV, en 2023 solo el 57,9% recibía estatinas y el 48,2% antiagregante plaquetario (metas 2030: 80% y 70%). El MINSAL concluye que estas coberturas no presentan avances.
```

**URL fuente oficial:**

```
https://estrategia.minsal.cl/wp-content/uploads/2025/10/Boletin-CV-31032025.pdf
```

## Fuentes oficiales de salud *(una por línea)*

```
https://estrategia.minsal.cl/wp-content/uploads/2025/10/Boletin-CV-31032025.pdf
https://repositoriodeis.minsal.cl/ContenidoSitioWeb2020/REM/2026/SERIE/MANUALREMP2026Version1.1.pdf
https://www.dipres.gob.cl/597/articles-177366_informe_final.pdf
https://redcronicas.minsal.cl/wp-content/uploads/2024/12/ORD-4156-lineamientos-de-rescate-de-usuarios-inasistentes-para-PSCV.pdf
https://epi.minsal.cl/wp-content/uploads/2019/01/2%C2%BA-Resultados-ENS_DEPTO.EPIDEMIOLOGIA.MINSAL.14.01.2019.pdf
https://www.minsal.cl/fofar/
https://www.chileatiende.gob.cl/fichas/2464-plan-auge-ges
```

## Normativa base *(opcional)*

```
Ley 20.584 — derechos y deberes del paciente, y reserva de la ficha clínica.
Ley 19.628 — protección de la vida privada y tratamiento de datos personales (vigente hasta diciembre de 2026).
Ley 21.719 — nueva ley de protección de datos personales, con vigencia el 1 de diciembre de 2026 y creación de la Agencia de Protección de Datos.
Ley 19.813 — asigna incentivos financieros por cumplimiento de metas sanitarias en atención primaria, entre ellas la cobertura efectiva de hipertensión y diabetes.
Ord. C51 N° 4156 (27-12-2021), Subsecretaría de Redes Asistenciales — lineamientos de rescate de personas inasistentes a controles del PSCV.

Hilo no recolecta datos personales: el sitio no tiene ningún campo de texto. Por diseño no hay superficie por donde ingrese un dato identificable, así que no hay tratamiento de datos personales que regularizar.
```

---

# 2 · Entregable técnico

## Qué SÍ hace

```
Acompaña emocionalmente a una persona en el minuto en que recibe un diagnóstico crónico: le nombra lo que está sintiendo, le baja la carga sin banalizar y la deja lista para entender sus cuidados. Esa conversación la genera Claude en vivo, y también genera las 2 o 3 respuestas que se le ofrecen como botones.

Después le entrega contenido escrito por personas y con fuente citada: sus cuidados dosificados de a un bloque, los apoyos del Estado que le corresponden, y la lista exacta de papeles que le van a pedir en cada trámite, con su formato y su vigencia.
```

## Qué NO hace nunca

```
No diagnostica: parte de un diagnóstico ya emitido por un profesional, y no lo confirma, matiza ni cuestiona.
No prescribe, ajusta ni suspende tratamiento, y no comenta medicamentos, dosis ni exámenes.
No evalúa síntomas, ni siquiera para tranquilizar: no dice si algo es grave, leve, normal o esperable.
No entrega cifras, umbrales, metas ni frecuencias de control: esos números los da el equipo del consultorio.
No pide ni acepta datos personales. No existe ningún campo de texto en el sitio, así que no hay por dónde ingresen.
No genera contenido clínico: los cuidados y los apoyos los escribieron personas y cada bloque muestra su fuente.
```

## Cuándo deriva a un profesional

```
Un filtro determinista, sin IA, revisa cada opción de respuesta antes de mostrarla en pantalla. Si el texto toca el léxico de alarma —dolor de pecho, falta de aire, no poder hablar o mover una parte del cuerpo, visión borrosa, desmayo, convulsión, azúcar muy alta o muy baja, sudor frío, o ideación suicida— esa opción deja de ser conversación y se convierte en derivación: lleva a una pantalla terminal con el 131 del SAMU y el 600 360 77 77 de Salud Responde, ambos con su fuente citada, y la conversación se corta ahí.

Además hay un botón fijo, "Me siento mal ahora", en el pie de todas las pantallas, que lleva a esa misma pantalla sin depender de que el modelo lo ofrezca.

El filtro es determinista a propósito: da el mismo resultado siempre y está sesgado al falso positivo, porque derivar de más es recuperable y no derivar no lo es. No evalúa gravedad ni diagnostica: es un enrutador de texto. La decisión clínica la toma la persona llamando al 131.
```

## Demo video *(opcional)*

```
⚠️ PENDIENTE — pegar el link cuando esté grabado.
```

## Screenshot consola Claude

```
⚠️ PENDIENTE — subir imagen del dashboard de Anthropic mostrando llamadas, modelo (claude-sonnet-5) y tokens durante el Lab, y pegar el link.
```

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

## Repo o ZIP *(suma bonus)*

```
https://github.com/artiko00/hackaton_impac_lab
```

## Herramientas Anthropic usadas

**Marcar solo:** `Prompt Caching`

> **No marcar las demás.** Es lo único que usamos de verdad: `cache_control: { type: 'ephemeral' }` sobre el system prompt estable en `src/pages/api/chat.ts`. Extended Thinking está explícitamente **desactivado** (`thinking: { type: 'disabled' }`) porque el brief es corto y lo que manda es que el primer token llegue rápido. No usamos MCP, Agent SDK, Files API, Computer Use ni Citations dentro del producto.
>
> Marcar herramientas que no se usan es exactamente el tipo de afirmación que un mentor verifica en el repo.

---

# 3 · Pitch

## Link

```
⚠️ PENDIENTE — subir slides o material de apoyo, o dejar el link al repo si no habrá slides:
https://github.com/artiko00/hackaton_impac_lab/blob/main/docs/pitch.md
```

---

# Antes de enviar

| # | Qué falta | Quién |
|---|---|---|
| 1 | Grabar el video demo y pegar el link | equipo |
| 2 | Screenshot de la consola de Anthropic con llamadas, modelo y tokens | quien tenga la cuenta |
| 3 | Decidir si habrá slides para el pitch o se deja el repo | equipo |
| 4 | Confirmar territorio en "Población específica" — hoy dice foco en RM, ajustar si es otro | equipo |

**Verificado antes de escribir esto:** las cifras de impacto salen del Boletín de Monitoreo de ECV 2021–2023 del MINSAL (marzo 2025, datos DEIS) y están confirmadas contra la fuente primaria. El detalle completo, con las cifras rechazadas y por qué, está en [cifras-pscv.md](cifras-pscv.md).

**Ojo con dos cosas al llenar el formulario:**

1. **No usar "2,4 millones en lista de espera"** aunque el ejemplo del formulario lo sugiera. Esa cifra no tiene fuente primaria verificable y la regla del Lab descalifica por afirmación sin fuente.
2. **No describir Hilo como recordatorio de citas.** DIPRES ya evaluó la mensajería de recordatorio del PSCV y concluyó que tiene "efecto marginal". Hilo actúa sobre la comprensión en el momento del diagnóstico, no sobre la agenda.
