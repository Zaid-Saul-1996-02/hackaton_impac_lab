# Viaje del usuario

Definición del recorrido del paciente desde el diagnóstico hasta la activación de sus apoyos.

> Contexto del proyecto: [../README.md](../README.md) · Arquitectura de agentes: [../AGENTS.md](../AGENTS.md) · Flujo detallado: [flujo-usuario.md](flujo-usuario.md)

---

## Resumen en una línea

El profesional que entrega el diagnóstico muestra un QR; el paciente lo escanea con su celular y entra a una conversación que lo acompaña emocionalmente, le explica sus cuidados y le abre el acceso a los apoyos concretos que le corresponden.

---

## Actores

| Actor | Rol en el viaje |
|---|---|
| **Paciente recién diagnosticado** | Usuario principal. Acaba de recibir la noticia. Estado emocional alterado, capacidad de retención baja. |
| **Profesional de salud** (médico, enfermera/o, matrón/a) | Entrega el diagnóstico y presenta el QR. Su acción es de bajo esfuerzo: mostrar un código. |
| **Acompañante** (opcional) | Familiar o cuidador presente en la consulta. Puede ser quien escanea. |

---

## Momento cero: la consulta

**Dónde ocurre:** box de atención, CESFAM u hospital, al cierre de la consulta en que se confirma el diagnóstico.

**Qué pasa:**
1. El profesional confirma el diagnóstico de diabetes tipo 2 o hipertensión arterial.
2. Presenta al paciente un **código QR** (impreso, en un tríptico, en una lámina del box o en su propia pantalla).
3. El paciente lo escanea con su celular.

**Por qué así:**
- **Fricción cero para el profesional.** No hay cuenta que crear, formulario que llenar ni sistema que integrar. Mostrar un QR cabe en el minuto final de una consulta real.
- **El paciente se va con algo.** Hoy se va con una receta y una hoja. La retención de información en ese momento es baja; el acompañamiento persistente compensa eso.
- **Sin PII.** El QR es genérico: no codifica identidad del paciente ni datos clínicos. Lleva a una URL pública.

### Decisiones de diseño del QR

| Aspecto | Definición |
|---|---|
| Contenido | URL pública de la web. Sin identificadores. |
| Variantes | Se evaluará un QR por patología (evita el paso de selección) vs. un QR único (más simple de distribuir). **Pendiente de decisión.** |
| Soporte físico | Lámina/tríptico entregable al box. Fuera del alcance de la demo. |

---

## Paso 1 — Landing: elección de condición

El paciente aterriza en una pantalla mínima con **dos botones**:

```
┌─────────────────────────────┐
│                             │
│   ¿Qué te diagnosticaron?   │
│                             │
│  ┌───────────────────────┐  │
│  │      DIABETES         │  │
│  └───────────────────────┘  │
│                             │
│  ┌───────────────────────┐  │
│  │     HIPERTENSIÓN      │  │
│  └───────────────────────┘  │
│                             │
└─────────────────────────────┘
```

**Reglas:**
- Sin login, sin registro, sin formulario. La primera pantalla no pide nada.
- Dos opciones y nada más. Cualquier elemento adicional compite por atención que el paciente no tiene disponible en ese momento.
- La elección determina todo el contenido posterior (contenido clínico, cuidados y apoyos son distintos por condición).

---

## Paso 2 — Brief emocional conversacional

Al elegir la condición se abre un **chat**. La IA toma la palabra primero.

**Qué hace este brief:**
- Nombra lo que el paciente probablemente está sintiendo: susto, negación, culpa, sensación de que la vida cambió para siempre.
- Baja la carga: esta condición se controla, mucha gente vive bien con ella, no está solo.
- Corrige el marco: no es una sentencia, es el inicio de un tratamiento que funciona si se sigue.
- Es **breve**. Unos pocos mensajes, no un muro de texto.

**Qué NO hace (guardarraíles):**
- ❌ No confirma, matiza ni cuestiona el diagnóstico.
- ❌ No indica ni comenta tratamiento farmacológico.
- ❌ No promete resultados clínicos.
- ❌ No minimiza la condición ("no es nada", "no te preocupes"). Valida sin banalizar.
- ❌ No pide datos personales.

**Por qué el ángulo emocional primero:** un paciente que acaba de recibir un diagnóstico crónico no está en condiciones de procesar información clínica. Si el primer contacto es una lista de cuidados, se pierde. Bajar la carga emocional es la condición previa para que lo demás entre.

---

## Paso 3 — Los botones de acción

Tras el brief, el chat presenta botones de acción. **El segundo permanece deshabilitado hasta que se presiona el primero.**

```
   ┌────────────────────────────────┐
   │  1. ¿Qué cuidados debo tener?  │  ← habilitado
   └────────────────────────────────┘
   ┌────────────────────────────────┐
   │  2. Apoyos estatales           │  ← bloqueado hasta completar el 1
   └────────────────────────────────┘
   ┌────────────────────────────────┐
   │  3. [POR DEFINIR]              │  ← pendiente
   └────────────────────────────────┘
```

> ⚠️ **Pendiente:** el viaje contempla tres botones, pero solo dos están definidos. El tercero está sin especificar.

### Botón 1 — "¿Qué cuidados debo tener?"

Contenido educativo inicial, específico por condición: qué cambia en el día a día, alimentación, actividad física, adherencia al tratamiento, señales de alarma y cuándo consultar.

**Estado:** habilitado desde el inicio.

**Guardarraíl:** todo contenido clínico debe citar su fuente (guía GES, Orientación Técnica PSCV, MINSAL). Sin fuente verificable no se muestra.

### Botón 2 — "Apoyos estatales"

Resumen de los programas de apoyo **públicos y privados** a los que el paciente puede acceder desde ya.

**Estado:** **deshabilitado hasta que el paciente complete el botón 1.**

**Racional del bloqueo:** obliga a un orden de aprendizaje. Primero el paciente entiende qué implica su condición; recién ahí los beneficios tienen sentido y no se convierten en el único motivo de uso. Es un gating pedagógico deliberado, no una limitación técnica.

> ⚠️ **Riesgo a validar:** un paciente que llega buscando el beneficio y encuentra un botón bloqueado puede abandonar. Conviene que el bloqueo sea legible ("primero veamos tus cuidados, después revisamos tus beneficios") y no una puerta muda.

---

## El corazón del botón 2: catálogo de apoyos

El valor de este botón no está en decir "existen beneficios". Está en decir **exactamente qué institución, exactamente qué beneficio y exactamente qué papeles llevar**.

### Modelo de dato de cada apoyo

Cada entrada del catálogo tiene, obligatoriamente:

| Campo | Descripción | Ejemplo |
|---|---|---|
| **Institución** | Nombre concreto y reconocible de quién entrega el beneficio. | Farmacias Cruz Verde |
| **Tipo** | Público / Privado / Convenio | Convenio |
| **Beneficio** | Qué obtiene el paciente, en concreto. | Descuento en medicamentos del tratamiento crónico |
| **Requisitos** | Qué condiciones debe cumplir. | Ser beneficiario FONASA; diagnóstico vigente |
| **Documentos** | **Lista explícita de lo que le van a pedir**, incluyendo el detalle de formato. | Cédula de identidad **por ambos lados**; receta médica vigente (≤ 6 meses) |
| **Dónde** | Canal o lugar de trámite. | Local en convenio / sitio web |
| **Vigencia** | Si el beneficio o el documento caduca. | Receta válida por 6 meses |
| **Fuente** | URL oficial verificable. | minsal.cl / fonasa.cl |

### Por qué los documentos son campo obligatorio

Es la fricción real. El paciente llega al mesón, le piden la cédula por ambos lados o una receta que dejó en la casa, y el trámite se cae. Como los documentos se piden **de forma recurrente** en distintas instituciones, la app debe:

1. Listar el documento con su detalle de formato ("ambos lados", "vigencia máxima 6 meses").
2. Identificar los documentos que se repiten entre apoyos, para que el paciente los prepare una sola vez.

> 💡 **Idea a evaluar:** una vista de "tu carpeta de documentos" que consolide todo lo que le van a pedir en cualquier trámite. **No implica almacenar los documentos** — solo listar cuáles son. Almacenarlos sería PII y está prohibido por las bases del Lab.

### Semilla del catálogo

El catálogo inicial vive en [catalogo-apoyos.md](catalogo-apoyos.md). **Todas sus entradas están marcadas como pendientes de verificación contra fuente oficial** antes de mostrarse al paciente.

---

## Requisitos derivados del viaje

| # | Requisito | Origen |
|---|---|---|
| R1 | Sin login ni registro en todo el flujo | Fricción cero desde el QR |
| R2 | Mobile-first, funcional en gama baja y con conexión pobre | Se usa en el celular del paciente, en el box o saliendo de él |
| R3 | Accesible para adultos mayores: tipografía grande, contraste alto, targets amplios | Perfil demográfico del paciente crónico |
| R4 | El contenido cambia completo según la condición elegida | Paso 1 |
| R5 | Cero recolección de PII | Bases del Lab · Ley 19.628 / 21.719 |
| R6 | Toda afirmación clínica con fuente citada | Bases del Lab (descalificador) |
| R7 | El botón 2 se habilita solo tras completar el botón 1 | Gating pedagógico |
| R8 | Cada apoyo lista institución, beneficio y documentos con su formato | Definición del botón 2 |
| R9 | El brief emocional debe ser breve y no clínico | Estado del paciente en el momento cero |

---

## Decisiones pendientes

- [ ] **Definir el tercer botón.**
- [ ] ¿QR único o un QR por patología?
- [ ] ¿Cómo se comunica el bloqueo del botón 2 sin frustrar?
- [ ] ¿El viaje termina aquí o engancha con el acompañamiento persistente (agente 3 de `AGENTS.md`)?
- [ ] ¿Hay estado persistente entre sesiones sin login? (afecta si el paciente puede volver al QR y retomar)
- [ ] Verificar cada entrada del catálogo de apoyos contra fuente oficial
