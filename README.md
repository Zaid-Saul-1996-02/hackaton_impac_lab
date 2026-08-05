# Proyecto Continuidad — Claude Impact Lab · Longevidad 2026

Solución de acompañamiento y continuidad asistencial para pacientes recién diagnosticados con enfermedades crónicas, construida para la **Línea 03 — Continuidad y Medicina de Precisión** del Claude Impact Lab · Longevidad (Santiago, 5–6 de agosto de 2026).

---

## El desafío

**Claude Impact Lab · Longevidad** es el primer Impact Lab del mundo dedicado a la longevidad. Lo ejecuta [Bendita IA](https://longevidad.benditaia.cl/) dentro del programa global de Anthropic, con Caja La Araucana como partner estratégico.

- **Reto país:** "Longevidad para todos en Chile"
- **Fechas de construcción:** 3–6 de agosto de 2026 (ventana válida). Jornadas presenciales: 5–6 de agosto, Parque La Florida, Santiago
- **Escala:** ~200 builders, ~50 equipos, 3 líneas de acción, 1 ganador por línea

### Línea 03 — Continuidad y Medicina de Precisión

> *"El paciente fue atendido. ¿Y ahora qué?"*

La línea identifica el seguimiento post-atención como el área sistémica sin cobertura. Sus focos son el monitoreo crónico persistente, la personalización terapéutica basada en datos y la autonomía funcional en adultos mayores.

**Nuestro proyecto ataca el primer foco: el monitoreo crónico persistente desde el momento del diagnóstico.**

---

## Nuestra tesis

> **Si el paciente diagnosticado como crónico se atendiera como corresponde —es decir, si asistiera a sus controles y tuviera acompañamiento— se descompensaría menos y no saturaría el sistema de salud.**

El corolario operativo: la descompensación no es un evento aleatorio, es el resultado predecible de una cadena de continuidad rota. Cada control perdido, cada duda sin responder y cada tratamiento abandonado en silencio es una señal temprana que hoy nadie captura hasta que el paciente reaparece en urgencias.

### Cadena causal que buscamos intervenir

```
Diagnóstico → (hoy: alta y espera pasiva) → control perdido → abandono
   → descompensación → urgencia / hospitalización → mayor carga y costo
```

```
Diagnóstico → onboarding + plan de controles → acompañamiento continuo
   → detección temprana de señales → contacto proactivo del equipo clínico
   → paciente compensado → menor presión sobre el sistema
```

### Contexto que sostiene la tesis

| Dato | Valor | Fuente |
|---|---|---|
| Prevalencia de hipertensión arterial (≥15 años) | 27,6 % | Encuesta Nacional de Salud 2016–2017, MINSAL |
| Prevalencia de diabetes mellitus tipo 2 (≥15 años) | 12,3 % | Encuesta Nacional de Salud 2016–2017, MINSAL |
| Frecuencia mínima de control en PSCV | cada 3 meses, equipo multidisciplinario | Orientación Técnica Programa de Salud Cardiovascular, MINSAL |
| Personas en lista de espera de atención en salud | ~2,4 millones | Comunicación oficial del Lab / prensa (por verificar contra fuente primaria) |
| Población mayor de 60 años proyectada a 2035 | 20 % | Claude Impact Lab · Longevidad |

> ⚠️ Toda cifra usada en el pitch debe quedar trazada a su fuente primaria. Ver [`docs/fuentes.md`](docs/fuentes.md) *(pendiente)*. La rúbrica descalifica afirmaciones clínicas sin fuente verificable.

---

## Alcance de la solución

### Punto de partida

El flujo **se activa en el momento del diagnóstico**, no cuando el paciente ya falló. Ese es el diferencial: intervenimos en la ventana en que el paciente todavía está en el sistema y es más receptivo.

### Patologías del MVP

Partimos con **dos condiciones**, ambas cubiertas por garantías GES y gestionadas por el Programa de Salud Cardiovascular (PSCV):

1. **Diabetes mellitus tipo 2**
2. **Hipertensión arterial**

Se eligieron porque comparten programa de seguimiento (PSCV), tienen guías clínicas nacionales explícitas, alta prevalencia, comorbilidad frecuente entre sí y un desenlace de descompensación bien tipificado. Eso permite validar el modelo de continuidad con reglas clínicas verificables antes de extender a otras condiciones.

### Qué hace la solución

| Etapa | Qué ocurre |
|---|---|
| **1. Onboarding al diagnóstico** | Se traduce el diagnóstico a lenguaje comprensible, se explica qué es la condición, qué controles corresponden y qué garantías GES tiene el paciente. |
| **2. Plan de continuidad** | Se construye el calendario de controles, exámenes y metas según la pauta del PSCV y el perfil del paciente. |
| **3. Acompañamiento persistente** | Contacto conversacional periódico: recordatorios, resolución de dudas, educación en salud, registro de adherencia y síntomas reportados. |
| **4. Detección de señales** | Se identifican patrones de riesgo de descompensación: controles no asistidos, abandono de tratamiento, síntomas de alarma, silencio prolongado. |
| **5. Escalamiento al equipo clínico** | Cartera priorizada para el profesional: quién necesita contacto proactivo hoy y por qué, con la evidencia que sustenta la alerta. |

### Fuera de alcance (límites duros)

- ❌ **No diagnostica.** El flujo parte de un diagnóstico ya emitido por un profesional.
- ❌ **No prescribe ni ajusta tratamiento.** Solo apoya la decisión del equipo clínico.
- ❌ **No reemplaza el control presencial.** Lo refuerza y lo hace más oportuno.
- ❌ **No opera con datos personales identificables.** Ver sección de datos.

---

## Datos y cumplimiento

Trabajamos **exclusivamente con datos anonimizados, agregados o sintéticos**, según la política del Lab.

**Fuentes habilitadas:**
- DEIS (MINSAL) — egresos hospitalarios, defunciones, dotación
- [datos.gob.cl](https://datos.gob.cl) — categoría salud
- FONASA — beneficiarios, prestaciones y gasto agregado
- BCN Ley Fácil — marco normativo
- Datasets curados del Lab
- Datos sintéticos que replican patrones reales sin exponer identidades

**Marco legal aplicable:**
- **Ley 19.628** — protección de datos personales (vigente hasta dic. 2026)
- **Ley 21.719** — nueva ley de protección de datos (vigencia 1 dic. 2026, con Agencia y sanciones)
- **Ley 20.584** — derechos del paciente y reserva de la ficha clínica

**Reglas no negociables:** privacy by design desde el prototipo, prohibida la re-identificación, nunca datos identificables de pacientes.

---

## Criterios de evaluación del Lab

La rúbrica es pública y visible durante las dos jornadas. Evalúa cuatro dimensiones:

1. **Problema y paciente** — especificidad del segmento e impacto cuantificado
2. **Datos responsables** — fuentes anonimizadas verificables, sin alucinaciones clínicas
3. **Uso de Claude y arquitectura** — implementación real de la API de Claude
4. **Funcionamiento demo y pitch** — demostración funcional en vivo

### Entregables

**Obligatorios:**
- [ ] Ficha de impacto (formulario estructurado)
- [ ] Video demo de 3–5 minutos
- [ ] Screenshot de consola Claude
- [ ] System prompt principal

**Opcionales con bonus:**
- [ ] Repositorio público *(este repo)*
- [ ] Schema de tools
- [ ] Declaración de herramientas Anthropic utilizadas (MCP, Agent SDK, Extended Thinking, Files API)

Los 12 equipos finalistas presentan 5 minutos ante el jurado. **El equipo debe poder explicar la arquitectura, las decisiones de modelo y el manejo de datos.**

### Causales de descalificación inmediata

- Ausencia de Claude como motor principal (se verifica en la consola de Anthropic)
- Uso de datos personales identificables (PII) o re-identificación
- Diagnóstico autónomo del paciente
- Afirmaciones clínicas sin fuente verificable
- Construcción fuera de la ventana 3–6 de agosto
- Incapacidad del equipo de explicar lo construido

---

## Arquitectura

La solución se organiza como un sistema multi-agente sobre la API de Claude. El detalle de roles, responsabilidades, herramientas y guardarraíles de cada agente está en **[AGENTS.md](AGENTS.md)**.

Las convenciones de trabajo con Claude Code en este repositorio están en **[CLAUDE.md](CLAUDE.md)**.

---

## Stack

**Frontend:** [Astro](https://astro.build) — página web responsive (vista móvil y vista escritorio), servida como HTML prerenderizado con islas de interactividad. Sin app nativa, sin PWA instalable, sin login. Se entra por URL desde un QR.

**Motor:** API de Claude, invocada desde un endpoint de servidor (el chat del brief emocional). Restricción firme: **Claude es el motor principal** y su uso debe ser verificable en la consola de Anthropic.

> El detalle de qué es estático, qué es isla de cliente y qué requiere servidor está en [`docs/brief-diseno.md`](docs/brief-diseno.md).

## Instalación

```bash
git clone https://github.com/artiko00/hackaton_impac_lab.git
cd hackaton_impac_lab
```

> Pendiente: dependencias y comandos de ejecución.

## Estructura del proyecto

```
.
├── README.md                  # Este archivo: desafío, tesis y alcance
├── CLAUDE.md                  # Convenciones para trabajar con Claude Code en el repo
├── AGENTS.md                  # Arquitectura multi-agente de la solución
└── docs/
    ├── viaje-usuario.md       # Recorrido del paciente desde el diagnóstico
    ├── flujo-usuario.md       # Estados, transiciones y pantallas
    ├── catalogo-apoyos.md     # Catálogo de beneficios (semilla, por verificar)
    └── brief-diseno.md        # Brief para solicitar 3 propuestas de diseño
```

## Equipo

- artiko00

## Licencia

Pendiente de definir. Cada equipo retiene los derechos sobre su trabajo según las bases del Lab.

---

## Enlaces

- [Sitio del Lab](https://longevidad.benditaia.cl/)
- [Bases del Lab](https://longevidad.benditaia.cl/bases)
- [Política de datos](https://longevidad.benditaia.cl/es/wiki-legal)
- [Código de conducta](https://longevidad.benditaia.cl/codigo-conducta)
