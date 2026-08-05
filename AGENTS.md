# AGENTS.md — Arquitectura multi-agente de la solución

Este documento describe los **agentes que componen el producto**: qué hace cada uno, qué puede y qué no puede hacer, y cómo se coordinan.

> Para las convenciones de trabajo con Claude Code sobre este repositorio, ver [CLAUDE.md](CLAUDE.md).
> Para el contexto del desafío y la tesis, ver [README.md](README.md).

---

## Principio de diseño

La descompensación de un paciente crónico no aparece de golpe: la anteceden semanas o meses de señales silenciosas. El sistema existe para **capturar esas señales y convertirlas en un contacto humano oportuno**.

Tres reglas gobiernan todo el diseño:

1. **El sistema acompaña; el profesional decide.** Ningún agente cierra un juicio clínico.
2. **El paciente nunca queda solo con una alerta.** Toda señal de riesgo termina en una persona del equipo de salud.
3. **Toda afirmación clínica se cita.** Guías GES, Orientación Técnica PSCV, ENS y fuentes MINSAL.

---

## Trigger del sistema

```
Un profesional emite un diagnóstico de
diabetes mellitus tipo 2 o hipertensión arterial
                 │
                 ▼
        El sistema se activa
```

El sistema **no busca pacientes ni sospecha diagnósticos**. Parte de un diagnóstico existente.

---

## Mapa de agentes

```
        Diagnóstico
             │
             ▼
   ┌─────────────────────┐
   │  1. ONBOARDING      │  Traduce el diagnóstico y explica el camino
   └──────────┬──────────┘
              ▼
   ┌─────────────────────┐
   │  2. PLAN            │  Arma el calendario de continuidad (PSCV/GES)
   └──────────┬──────────┘
              ▼
   ┌─────────────────────┐
   │  3. ACOMPAÑAMIENTO  │◄──── Interacción continua con el paciente
   └──────────┬──────────┘
              ▼
   ┌─────────────────────┐
   │  4. SEÑALES         │  Detecta patrones de riesgo de descompensación
   └──────────┬──────────┘
              ▼
   ┌─────────────────────┐
   │  5. CARTERA CLÍNICA │  Prioriza y entrega el caso al equipo de salud
   └──────────┬──────────┘
              ▼
      Contacto proactivo
      del equipo clínico
```

---

## 1. Agente de Onboarding

**Cuándo actúa:** una sola vez, al momento del diagnóstico.

**Qué hace**
- Traduce el diagnóstico a lenguaje comprensible, adaptado al nivel de alfabetización en salud del paciente.
- Explica qué es la condición, qué significa vivir con ella y qué cambia a partir de ahora.
- Informa las garantías GES que le corresponden y los plazos asociados.
- Recoge el contexto basal del paciente: red de apoyo, barreras de acceso, comorbilidades declaradas, tratamiento inicial indicado.

**Qué NO hace**
- No confirma, matiza ni cuestiona el diagnóstico.
- No indica tratamiento.

**Por qué importa:** el momento del diagnóstico es la ventana de mayor receptividad y la de mayor riesgo de fuga. Es donde se gana o se pierde la continuidad.

---

## 2. Agente de Plan de Continuidad

**Cuándo actúa:** inmediatamente después del onboarding, y en cada recálculo tras un control.

**Qué hace**
- Construye el calendario de controles, exámenes y metas según la pauta del PSCV para DM2 e HTA.
- Ajusta el plan al perfil del paciente: nivel de riesgo cardiovascular, comorbilidades, barreras de acceso identificadas.
- Deja explícito para cada hito: qué es, cuándo toca, dónde se hace y por qué importa.

**Qué NO hace**
- No define metas terapéuticas propias: usa las de la guía clínica vigente, citada.
- No agenda por su cuenta sin confirmación.

**Fuentes obligatorias:** Orientación Técnica PSCV (MINSAL), guías GES de DM2 e HTA.

---

## 3. Agente de Acompañamiento

**Cuándo actúa:** de forma persistente entre controles. Es la cara del sistema para el paciente.

**Qué hace**
- Recordatorios de controles, exámenes y toma de medicamentos, con antelación útil y no invasiva.
- Responde dudas sobre la condición con lenguaje claro y fuente trazable.
- Educación en salud dosificada: alimentación, actividad física, signos de alarma, uso correcto del tratamiento.
- Registra lo que el paciente reporta: adherencia, síntomas, mediciones domiciliarias, dificultades de acceso.
- Detecta y nombra las barreras reales (no puede faltar al trabajo, no tiene con quién dejar a alguien a cargo, no entendió la indicación).

**Qué NO hace**
- No interpreta un valor como diagnóstico ni emite juicio clínico.
- No indica al paciente cambiar, suspender o aumentar su medicación.
- Ante un síntoma de alarma, **no gestiona la urgencia por sí mismo**: entrega la indicación de consulta inmediata y escala.

**Guardarraíl clave:** este es el agente con más contacto y por lo tanto el de mayor riesgo. Su system prompt debe rechazar explícitamente pedidos de diagnóstico, ajuste de dosis y pronóstico.

---

## 4. Agente de Señales

**Cuándo actúa:** de forma continua, sobre el historial acumulado de cada paciente.

**Qué hace**
- Identifica patrones asociados a riesgo de descompensación:
  - controles no asistidos o reagendados repetidamente
  - abandono o irregularidad en el tratamiento
  - síntomas de alarma reportados
  - mediciones domiciliarias fuera de rango de forma sostenida
  - **silencio prolongado** (la ausencia de datos también es una señal)
- Clasifica el nivel de urgencia y arma el fundamento: qué observó, cuándo y en qué evidencia se apoya.

**Qué NO hace**
- No concluye que el paciente está descompensado. Concluye que **amerita contacto del equipo clínico**.
- No actúa sobre el paciente: su salida va siempre al agente 5.

**Nota de diseño:** este agente se optimiza para no perder casos. Un falso positivo cuesta una llamada; un falso negativo cuesta una hospitalización.

---

## 5. Agente de Cartera Clínica

**Cuándo actúa:** al inicio de cada jornada del equipo de salud y ante señales de urgencia alta.

**Qué hace**
- Entrega al profesional una lista priorizada: **a quién contactar hoy y por qué**.
- Por cada caso: resumen del estado, señal que lo gatilló, evidencia que la sustenta y acción sugerida.
- Cierra el ciclo: registra el resultado del contacto y realimenta el plan de continuidad (agente 2).

**Qué NO hace**
- No toma la decisión. Reduce el tiempo que el profesional gasta buscando a quién priorizar.
- No muestra datos identificables en el prototipo — la demo opera sobre datos sintéticos.

---

## Guardarraíles transversales

Aplican a **todos** los agentes. Deben estar escritos en cada system prompt, no asumidos.

| Guardarraíl | Regla |
|---|---|
| **No diagnóstico** | Ningún agente emite, sugiere ni insinúa un diagnóstico. |
| **No prescripción** | Ningún agente indica, ajusta ni suspende tratamiento. |
| **Escalamiento obligatorio** | Todo síntoma de alarma deriva a atención profesional, sin excepción. |
| **Fuente citada** | Toda afirmación clínica referencia guía GES, PSCV, ENS o fuente MINSAL. |
| **Sin PII** | Ningún agente procesa, almacena ni muestra datos identificables. |
| **Trazabilidad** | Toda salida que llega al profesional expone la evidencia en que se apoya. |
| **Rechazo explícito** | Ante un pedido fuera de alcance, el agente lo declina y deriva al equipo clínico. |

---

## Uso de Claude

| Elemento | Estado |
|---|---|
| Modelo principal | Por definir — se documenta aquí al fijarlo |
| System prompts versionados | Pendiente — ubicación en el repo por definir |
| Schema de tools | Pendiente (entregable bonus del Lab) |
| Herramientas Anthropic declaradas | Pendiente (MCP / Agent SDK / Extended Thinking / Files API) |

> Recordatorio de bases: **Claude debe ser el motor principal** y verificable en la consola de Anthropic. El system prompt principal es entregable obligatorio.

---

## Pendientes de definición

- [ ] Fijar modelo y parámetros por agente
- [ ] Definir el mecanismo de orquestación entre agentes
- [ ] Escribir y versionar los system prompts
- [ ] Definir el canal de contacto con el paciente
- [ ] Construir el dataset sintético de pacientes DM2 e HTA para la demo
- [ ] Documentar las fuentes clínicas de cada umbral y meta usados
