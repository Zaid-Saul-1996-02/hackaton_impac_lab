# Catálogo de apoyos — semilla

Base de datos inicial del **Botón 2 · Apoyos estatales**. Cada entrada sigue el modelo de dato definido en [viaje-usuario.md](viaje-usuario.md).

> ⚠️ **TODAS las entradas están pendientes de verificación contra fuente oficial.** Las bases del Lab descalifican afirmaciones sin fuente verificable. Ninguna entrada se muestra al paciente hasta estar validada y marcada ✅.

**Leyenda de estado:** 🔴 sin verificar · 🟡 verificado parcialmente · ✅ verificado con fuente oficial

---

## Apoyos públicos

### 🔴 GES / AUGE — Garantías Explícitas en Salud

| Campo | Valor |
|---|---|
| **Institución** | MINSAL / FONASA / Isapres |
| **Tipo** | Público (garantía legal) |
| **Aplica a** | Diabetes tipo 2 · Hipertensión arterial |
| **Beneficio** | Garantías de acceso, oportunidad, calidad y protección financiera. En FONASA, cobertura dentro de la red pública para las patologías garantizadas. |
| **Requisitos** | Diagnóstico confirmado · atenderse en la red del prestador designado |
| **Documentos** | Cédula de identidad · constancia GES firmada por el prestador |
| **Dónde** | CESFAM / consultorio de inscripción |
| **Fuente** | 🔴 Verificar en minsal.cl y fonasa.cl |

> ⚠️ **Crítico:** la cobertura y el copago GES dependen del tramo FONASA y del tipo de previsión. No afirmar "gratis" ni un porcentaje específico sin verificar contra el decreto GES vigente.

---

### 🔴 FOFAR — Fondo de Farmacia

| Campo | Valor |
|---|---|
| **Institución** | MINSAL — Atención Primaria de Salud |
| **Tipo** | Público |
| **Aplica a** | Diabetes tipo 2 · Hipertensión arterial · Dislipidemia · Pie diabético |
| **Beneficio** | Entrega gratuita y oportuna de los medicamentos del tratamiento. Incluye apoyo a la adherencia: recordatorio de citas y de toma de medicamentos, y material de apoyo (pastilleros, bolsos térmicos para insulina). |
| **Requisitos** | Mayor de 15 años · diagnóstico con indicación de tratamiento farmacológico · estar en control en un CESFAM · pertenecer al Programa de Salud Cardiovascular (PSCV) |
| **Documentos** | Cédula de identidad · receta médica vigente |
| **Dónde** | Farmacia del CESFAM donde está inscrito |
| **Fuente** | 🔴 Verificar en [minsal.cl/fofar](https://www.minsal.cl/fofar/) y Orientación Técnica FOFAR |

> 💡 **Relevante para la tesis:** FOFAR ya contempla recordatorio de citas y de tratamiento. Es evidencia de que el Estado reconoce el problema de continuidad — y una oportunidad de complementar, no de duplicar.

---

### 🔴 PSCV — Programa de Salud Cardiovascular

| Campo | Valor |
|---|---|
| **Institución** | MINSAL — Atención Primaria |
| **Tipo** | Público |
| **Aplica a** | Diabetes tipo 2 · Hipertensión arterial |
| **Beneficio** | Controles periódicos con equipo multidisciplinario (médico, enfermería, nutrición, trabajo social) y seguimiento del riesgo cardiovascular. |
| **Requisitos** | Diagnóstico confirmado · inscripción en establecimiento de APS |
| **Documentos** | Cédula de identidad · comprobante de inscripción en el CESFAM |
| **Dónde** | CESFAM de inscripción |
| **Fuente** | 🔴 Verificar en Orientación Técnica PSCV (MINSAL) |

---

### 🔴 PACAM — Programa de Alimentación Complementaria del Adulto Mayor

| Campo | Valor |
|---|---|
| **Institución** | MINSAL |
| **Tipo** | Público |
| **Aplica a** | Pacientes ≥ 70 años (verificar rango etario exacto) |
| **Beneficio** | Entrega de alimentos fortificados con micronutrientes. |
| **Requisitos** | Beneficiario FONASA · inscrito en APS · **controles de salud al día** |
| **Documentos** | Cédula de identidad · comprobante de control al día |
| **Dónde** | Establecimiento de APS |
| **Fuente** | 🔴 Verificar en saludresponde.minsal.cl |

> 💡 El requisito "controles al día" es un argumento directo a favor de la tesis: la continuidad no solo evita descompensación, también condiciona el acceso a otros beneficios.

---

### 🔴 Convenio de medicamentos FONASA

| Campo | Valor |
|---|---|
| **Institución** | FONASA + farmacias en convenio |
| **Tipo** | Público-privado |
| **Aplica a** | Beneficiarios FONASA |
| **Beneficio** | Precios rebajados en medicamentos e insumos clínicos en farmacias adheridas. |
| **Requisitos** | Ser beneficiario FONASA |
| **Documentos** | Cédula de identidad · **receta médica con vigencia no superior a 6 meses** |
| **Dónde** | Farmacias en convenio. Buscador oficial: `medicamentos.fonasa.cl` |
| **Cobertura territorial** | Varía por cadena y región — **verificar antes de mostrar** |
| **Fuente** | 🔴 Verificar en fonasa.cl y minsal.cl |

---

## Apoyos privados y convenios

### 🔴 Farmacias en convenio (Cruz Verde, Salcobrand, Ahumada, Farmex y otras)

| Campo | Valor |
|---|---|
| **Institución** | Cadena específica — **una entrada por cadena, no agrupadas** |
| **Tipo** | Convenio |
| **Beneficio** | Descuento en medicamentos del tratamiento crónico. **El porcentaje y la cobertura varían por cadena, región y medicamento.** |
| **Requisitos** | Varían por convenio |
| **Documentos** | Cédula de identidad (**por ambos lados** en varios trámites) · receta médica vigente · credencial o convenio según el caso |
| **Cobertura territorial** | Difiere entre cadenas: algunas son nacionales, otras operan en regiones específicas |
| **Fuente** | 🔴 Verificar en el sitio oficial de cada cadena y en `medicamentos.fonasa.cl` |

> ⚠️ **Cada cadena debe ser una entrada separada** con sus propios requisitos, documentos y cobertura territorial. Agruparlas produce información inexacta para el paciente que llega al mesón.

---

## Documentos recurrentes

Insumo para la vista consolidada `P7` del [flujo](flujo-usuario.md). Estos son los documentos que se repiten entre apoyos:

| Documento | Detalle de formato | Aparece en |
|---|---|---|
| **Cédula de identidad** | Frecuentemente piden **ambos lados**. Vigente. | Prácticamente todos |
| **Receta médica** | Vigencia máxima 6 meses en convenios FONASA | FOFAR · convenios de farmacia |
| **Comprobante de inscripción en CESFAM** | — | FOFAR · PSCV · PACAM |
| **Constancia GES** | Firmada por el prestador | GES |
| **Comprobante de controles al día** | — | PACAM |

> 🚫 La app **lista** estos documentos. **No los almacena, no los fotografía y no los procesa.** Almacenarlos constituiría PII y es causal de descalificación.

---

## Protocolo de verificación

Antes de marcar una entrada como ✅:

1. Localizar la fuente oficial primaria (minsal.cl, fonasa.cl, sitio de la institución). Prensa y agregadores no cuentan.
2. Verificar que la información esté vigente a agosto de 2026.
3. Registrar la URL exacta y la fecha de consulta.
4. Confirmar que la cobertura territorial declarada es correcta.
5. No extrapolar: si la fuente no dice el porcentaje, no se escribe un porcentaje.

## Pendientes

- [ ] Verificar las 6 entradas contra fuente oficial
- [ ] Separar cada cadena de farmacia en su propia entrada
- [ ] Confirmar el rango etario de PACAM
- [ ] Confirmar cobertura territorial por cadena
- [ ] Definir qué apoyos aplican a DM2, a HTA o a ambas (el filtro por condición depende de esto)
- [ ] Evaluar apoyos municipales (farmacias populares comunales) — alta variabilidad territorial
