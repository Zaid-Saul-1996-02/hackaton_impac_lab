# Flujo de usuario

Especificación de estados, transiciones y pantallas. Complementa [viaje-usuario.md](viaje-usuario.md), que explica el *por qué*; este documento define el *qué pasa exactamente*.

---

## Diagrama de flujo

```mermaid
flowchart TD
    A[Consulta médica<br/>Diagnóstico confirmado] --> B[Profesional muestra QR]
    B --> C{¿Paciente escanea?}
    C -->|No| Z1[Fin: no ingresa<br/>fuga en momento cero]
    C -->|Sí| D[Landing web<br/>sin login]

    D --> E{Elige condición}
    E -->|Diabetes tipo 2| F1[Contexto: DM2]
    E -->|Hipertensión| F2[Contexto: HTA]

    F1 --> G[Chat: brief emocional]
    F2 --> G

    G --> H[Se muestran 3 botones<br/>B1 activo · B2 bloqueado · B3 por definir]

    H --> I{¿Qué presiona?}
    I -->|B2 bloqueado| J[Mensaje explicativo:<br/>primero veamos tus cuidados]
    J --> H
    I -->|B1| K[Contenido de cuidados<br/>específico por condición]

    K --> L[Se desbloquea B2]
    L --> M{¿Presiona B2?}
    M -->|No| N[Chat abierto<br/>puede seguir preguntando]
    M -->|Sí| O[Catálogo de apoyos<br/>filtrado por condición]

    O --> P[Detalle del apoyo:<br/>institución · beneficio ·<br/>requisitos · documentos]
    P --> Q[Vista consolidada:<br/>documentos que te van a pedir]
    Q --> R[Salida: paciente sabe<br/>qué tiene, qué hacer y qué llevar]

    N --> R

    style Z1 fill:#fee,stroke:#c33
    style R fill:#efe,stroke:#3a3
    style J fill:#ffd,stroke:#cc3
```

---

## Máquina de estados

| Estado | Entrada | Qué ve el paciente | Salidas posibles |
|---|---|---|---|
| `S0_QR` | Escaneo del QR | — | → `S1_LANDING` |
| `S1_LANDING` | Carga de la web | Dos botones: Diabetes / Hipertensión | → `S2_BRIEF` (con condición fijada) |
| `S2_BRIEF` | Condición elegida | Chat: mensajes de contención emocional | → `S3_MENU` (automático al terminar el brief) |
| `S3_MENU` | Fin del brief | 3 botones. B1 activo, B2 bloqueado, B3 por definir | → `S4_CUIDADOS` (B1) · → `S3_BLOQUEO` (B2) |
| `S3_BLOQUEO` | Toca B2 sin haber visto B1 | Mensaje explicativo del orden | → `S3_MENU` |
| `S4_CUIDADOS` | Toca B1 | Contenido de cuidados por condición, con fuentes | → `S5_MENU_DESBLOQUEADO` |
| `S5_MENU_DESBLOQUEADO` | Fin de cuidados | 3 botones, B2 ya habilitado | → `S6_APOYOS` (B2) · → `S7_CHAT_LIBRE` |
| `S6_APOYOS` | Toca B2 | Lista de apoyos filtrada por condición | → `S6a_DETALLE` · → `S6b_DOCUMENTOS` |
| `S6a_DETALLE` | Toca un apoyo | Institución, beneficio, requisitos, documentos, dónde, vigencia, fuente | → `S6_APOYOS` |
| `S6b_DOCUMENTOS` | Toca "qué documentos me van a pedir" | Lista consolidada y deduplicada de documentos | → `S6_APOYOS` |
| `S7_CHAT_LIBRE` | En cualquier momento tras el brief | Chat abierto para preguntas | → cualquier estado vía botones |

### Invariantes

- `S1_LANDING` **nunca** pide datos. Ni nombre, ni RUT, ni teléfono, ni correo.
- La condición elegida en `S1` **filtra todo** el contenido posterior. No hay contenido genérico.
- El **camino guiado** hacia `S6_APOYOS` pasa siempre por `S4_CUIDADOS`. Es gating de interfaz, no control de acceso: sin login ni sesión, una URL directa al catálogo es alcanzable y no pretendemos impedirlo.
- Ningún estado emite diagnóstico, prescripción ni ajuste de tratamiento.
- Todo contenido clínico mostrado lleva fuente citada visible o accesible.

---

## Detalle por pantalla

### P1 · Landing

| Elemento | Definición |
|---|---|
| Copy principal | Pregunta directa sobre el diagnóstico recibido |
| Acciones | 2 botones grandes, igual jerarquía |
| Elementos prohibidos | Login, formulario, menú, banner, cookie wall que bloquee |
| Tiempo objetivo | El paciente decide en < 5 segundos |

### P2 · Chat — brief emocional

| Elemento | Definición |
|---|---|
| Quién habla primero | La IA, sin esperar input |
| Extensión | Breve: pocos mensajes, ritmo de conversación real |
| Tono | Cálido, directo, sin tecnicismos, sin infantilizar |
| Input del paciente | Habilitado, pero el flujo avanza aunque no escriba nada |
| Cierre | Transición natural hacia los botones de acción |

### P3 · Menú de acciones

| Elemento | Definición |
|---|---|
| B1 | "¿Qué cuidados debo tener?" — activo |
| B2 | "Apoyos estatales" — bloqueado, con estado visualmente legible |
| B3 | **Por definir** |
| Bloqueo de B2 | Debe ser tocable y responder con explicación, no ser un elemento muerto |

### P4 · Cuidados

| Elemento | Definición |
|---|---|
| Contenido | Específico por condición: día a día, alimentación, actividad física, adherencia, señales de alarma |
| Formato | Dosificado, no un muro de texto |
| Fuentes | Visibles o accesibles en cada bloque clínico |
| Cierre | Confirmación explícita de que B2 quedó desbloqueado |

### P5 · Lista de apoyos

| Elemento | Definición |
|---|---|
| Orden | Por impacto para el paciente (primero lo gratuito y de acceso inmediato) |
| Card mínima | Institución + beneficio en una línea |
| Filtro | Solo apoyos aplicables a la condición elegida |
| Acceso a documentos | Atajo visible a la vista consolidada |

### P6 · Detalle de un apoyo

Campos obligatorios, todos visibles sin scroll oculto:

```
INSTITUCIÓN     Farmacias Cruz Verde
TIPO            Convenio
BENEFICIO       Descuento en medicamentos del tratamiento crónico
REQUISITOS      Ser beneficiario FONASA · diagnóstico vigente
DOCUMENTOS      ▸ Cédula de identidad (ambos lados)
                ▸ Receta médica vigente (máx. 6 meses)
DÓNDE           Locales en convenio
VIGENCIA        Receta válida 6 meses
FUENTE          [enlace oficial]
```

### P7 · Documentos consolidados

| Elemento | Definición |
|---|---|
| Qué muestra | Lista deduplicada de todos los documentos que le pedirán, con su detalle de formato |
| Por cada documento | Qué es, en qué formato lo piden, en qué apoyos se lo van a pedir |
| Qué NO hace | **No almacena documentos.** Solo los lista. Guardarlos sería PII. |

---

## Puntos de fuga y mitigación

| Punto | Riesgo | Mitigación |
|---|---|---|
| Momento cero | El paciente no escanea el QR | El profesional lo presenta como parte de la indicación, no como algo opcional |
| Landing | No sabe cuál de las dos condiciones tiene | Copy que use el lenguaje del diagnóstico, no el término técnico |
| Brief | Le parece largo y se sale | Brevedad estricta; botones visibles pronto |
| Bloqueo de B2 | Venía por el beneficio y encuentra una puerta cerrada | El bloqueo explica el orden y anticipa que el beneficio está ahí |
| Cuidados | Muro de texto | Contenido dosificado y conversacional |
| Apoyos | Lista genérica sin utilidad práctica | Institución concreta + documentos exactos. Es todo el valor del botón |
| Salida | Cierra la web y no vuelve | **Pendiente:** definir si existe reenganche sin login |

---

## Métricas del flujo

Instrumentar sin PII, solo eventos agregados:

| Métrica | Qué mide |
|---|---|
| Tasa de escaneo | Escaneos / diagnósticos entregados |
| Selección de condición | Llega a `S2_BRIEF` |
| Completitud del brief | Llega a `S3_MENU` |
| Activación de cuidados | Llega a `S4_CUIDADOS` |
| Desbloqueo efectivo | Llega a `S5_MENU_DESBLOQUEADO` |
| Consulta de apoyos | Llega a `S6_APOYOS` |
| Profundidad | Abre al menos un `S6a_DETALLE` |
| Fricción del bloqueo | Cuántos tocan B2 bloqueado y abandonan |

> La métrica que importa para la tesis no está en este flujo: es la **asistencia al primer control**. Este flujo la habilita; medirla requiere el acompañamiento persistente del agente 3.

---

## Pendientes

- [ ] Definir B3
- [ ] Definir si hay persistencia entre sesiones sin login
- [ ] Definir el enganche con el acompañamiento continuo post-flujo
- [ ] Validar la carga cognitiva del brief con usuarios reales
- [ ] Definir comportamiento sin conexión
