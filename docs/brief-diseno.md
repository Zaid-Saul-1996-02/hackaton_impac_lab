# Brief de diseño — solicitud de 3 propuestas

**Documento autocontenido.** Está escrito para entregarse a un diseñador o a Claude sin contexto previo del proyecto. Todo lo necesario está aquí.

---

## Lo que necesitamos

**Tres propuestas de diseño distintas** para una aplicación web móvil que acompaña a personas que acaban de ser diagnosticadas con una enfermedad crónica en Chile.

No queremos tres variaciones de la misma idea. Queremos **tres apuestas conceptualmente distintas** que podamos comparar y decidir.

---

## Contexto en 60 segundos

Estamos en una hackatón de 2 días (Claude Impact Lab · Longevidad, Santiago, agosto 2026) resolviendo un problema del sistema de salud chileno.

**El problema:** una persona recibe un diagnóstico de diabetes tipo 2 o hipertensión, se va de la consulta con una receta y una hoja de papel, y desaparece. No vuelve a los controles. Meses después reaparece en urgencias, descompensada. El sistema colapsa por gente que se pudo haber mantenido sana.

**Nuestra tesis:** si el paciente asistiera a sus controles y tuviera acompañamiento, se descompensaría menos y no saturaría el sistema.

**Nuestra apuesta:** intervenir en el minuto exacto del diagnóstico, cuando el paciente todavía está en la consulta y todavía es alcanzable.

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

**Consecuencia de diseño:** cada elemento en pantalla compite por una atención que casi no existe. La restricción no es el espacio, es la carga cognitiva.

---

## El flujo a diseñar

### Entrada — el QR

Al terminar la consulta, el profesional (médico o enfermera) le muestra al paciente un **código QR**. El paciente lo escanea con su celular y entra a la web. **No hay app que instalar. No hay cuenta que crear. No hay login. Nunca.**

### Pantalla 1 — ¿Qué te diagnosticaron?

Dos botones, misma jerarquía: **DIABETES** e **HIPERTENSIÓN**. Nada más en la pantalla.

La elección define todo el contenido siguiente.

### Pantalla 2 — Chat: el brief emocional

Se abre una conversación. **La IA habla primero**, sin esperar que el paciente escriba.

En pocos mensajes: nombra lo que probablemente está sintiendo, baja la carga, le dice que esta condición se controla y que mucha gente vive bien con ella, y reencuadra el diagnóstico como el inicio de un tratamiento y no como una sentencia.

Es breve. No es un muro de texto. El paciente puede escribir, pero el flujo avanza igual si no lo hace.

### Pantalla 3 — Tres botones

Al terminar el brief aparecen tres acciones:

1. **"¿Qué cuidados debo tener?"** — activo
2. **"Apoyos estatales"** — **bloqueado hasta completar el 1**
3. *(por definir — diseñar el espacio, no el contenido)*

**El bloqueo del botón 2 es intencional.** Queremos que el paciente entienda su condición antes de ver los beneficios. Pero el bloqueo **no puede ser una puerta muda**: si lo toca, debe responder con una explicación del orden y la promesa de que el beneficio está ahí.

> 🎯 **Este es uno de los puntos difíciles del diseño.** Un paciente que vino por el beneficio y encuentra un candado puede abandonar. Necesitamos que el bloqueo se lea como cuidado, no como obstáculo.

### Pantalla 4 — Cuidados

Contenido educativo específico por condición: qué cambia en el día a día, alimentación, actividad física, tratamiento, señales de alarma.

El desafío: es harta información para alguien que no puede procesar información. Hay que dosificarla.

Al terminar, se desbloquea el botón 2 — y eso debe sentirse como una recompensa.

### Pantalla 5 — Apoyos

Lista de programas de ayuda públicos y privados a los que el paciente puede acceder.

**El valor no está en decir "existen beneficios". Está en decir exactamente qué institución, qué beneficio y qué papeles llevar.**

### Pantalla 6 — Detalle de un apoyo

Cada apoyo muestra siete campos obligatorios:

```
INSTITUCIÓN     nombre concreto y reconocible
TIPO            público / privado / convenio
BENEFICIO       qué obtiene, en concreto
REQUISITOS      qué condiciones debe cumplir
DOCUMENTOS      lista exacta, con detalle de formato
                ej: "cédula de identidad, por ambos lados"
                ej: "receta médica, máximo 6 meses de vigencia"
DÓNDE           canal o lugar de trámite
FUENTE          enlace oficial verificable
```

> 🎯 **El campo DOCUMENTOS es el que más importa.** La fricción real es que el paciente llega al mesón y le piden la cédula por ambos lados o una receta que dejó en la casa, y el trámite se cae. Ese campo tiene que ser imposible de pasar por alto.

### Pantalla 7 — Documentos consolidados

Los mismos documentos se piden una y otra vez en distintas instituciones. Esta vista consolida **todo lo que le van a pedir en cualquier trámite**, sin repetir.

**Importante:** la app solo **lista** los documentos. No los guarda, no los fotografía, no los sube. Eso está prohibido por normativa de datos.

---

## Restricciones duras

| # | Restricción | Origen |
|---|---|---|
| 1 | **Sin login, sin registro, sin formulario.** Ni siquiera un correo. | Fricción cero |
| 2 | **Mobile-first real.** Gama baja, conexión mala, una mano, de pie. | Contexto de uso |
| 3 | **Accesible para 50+.** Tipografía grande por defecto, contraste alto, áreas táctiles amplias. | Perfil del usuario |
| 4 | **Cero recolección de datos personales.** | Ley 19.628 / 21.719 · descalifica en la hackatón |
| 5 | **No diagnostica, no prescribe.** El tono nunca puede sonar a decisión médica. | Descalifica en la hackatón |
| 6 | **Toda afirmación clínica lleva fuente citada.** Hay que diseñar dónde vive esa fuente sin ensuciar la pantalla. | Descalifica en la hackatón |
| 7 | **El botón 2 se desbloquea solo tras el botón 1.** | Decisión de producto |
| 8 | **Español de Chile.** Lenguaje cotidiano, no clínico, no español neutro. | Usuario |

---

## Tono

**Sí:** cálido, directo, tranquilo, cercano, honesto.

**No:** clínico ni frío. Infantilizante. Alarmista. Optimista de más ("¡no es nada!"). Corporativo. Motivacional genérico.

La referencia mental: **cómo te habla una enfermera con veinte años de experiencia que te ve asustado.** Ni médico distante ni app de bienestar.

---

## Qué queremos recibir

### Tres propuestas, cada una con

1. **Nombre y tesis de diseño** — una frase que capture la apuesta y por qué es la correcta para este usuario.
2. **Sistema visual** — paleta con valores de contraste, escala tipográfica, tratamiento de forma y espacio. Debe funcionar en pantalla chica, con sol encima y con presbicia.
3. **Las 7 pantallas** — mockups o descripción estructural clara de cada una.
4. **Tratamiento del chat** — cómo se ve una conversación que no debe parecer un bot de soporte.
5. **Tratamiento del botón bloqueado** — el estado bloqueado, el mensaje al tocarlo y el momento del desbloqueo.
6. **Tratamiento del campo DOCUMENTOS** — cómo lograr que sea imposible de pasar por alto.
7. **Trade-offs** — qué gana y qué pierde esta propuesta frente a las otras dos. Sin esto no podemos decidir.

### Cómo queremos que se diferencien

Que cada propuesta tome una postura distinta sobre **la tensión central del proyecto**: es un producto de salud que debe transmitir seriedad y confianza, pero le habla a alguien emocionalmente frágil que necesita calidez.

Tres formas legítimas de resolver esa tensión — no las prescribimos, pero esperamos que las tres respuestas sean genuinamente distintas y no tres skins del mismo layout. Si una propuesta apuesta fuerte por un extremo, mejor: queremos ver el rango.

---

## Cómo vamos a decidir

| Criterio | Peso |
|---|---|
| ¿Funciona para alguien de 65 años, asustado, en el pasillo de un CESFAM? | Alto |
| ¿El brief emocional se siente humano o se siente un bot? | Alto |
| ¿El botón bloqueado se lee como cuidado o como obstáculo? | Alto |
| ¿El campo DOCUMENTOS es imposible de pasar por alto? | Alto |
| ¿Se puede construir en una hackatón de 2 días? | Alto |
| Originalidad visual | Medio |

**Recordatorio de contexto:** esto se construye en dos días y se demuestra en vivo ante un jurado en un video de 3 a 5 minutos. Una propuesta hermosa e inconstruible no nos sirve.

---

## Referencias del proyecto

- Viaje del usuario completo: [viaje-usuario.md](viaje-usuario.md)
- Flujo, estados y pantallas: [flujo-usuario.md](flujo-usuario.md)
- Catálogo de apoyos: [catalogo-apoyos.md](catalogo-apoyos.md)
- Contexto y tesis: [../README.md](../README.md)
