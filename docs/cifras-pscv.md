# Cifras del Programa de Salud Cardiovascular (PSCV) — dossier de Hilo

**Claude Impact Lab · Longevidad 2026 — línea Continuidad y Medicina de Precisión**
Documento de cifras. Cerrado el 5 de agosto de 2026.

> **Cómo leer los estados.** Cada cifra viene marcada:
> - **CONFIRMADA** — fuente primaria descargada, cifra leída en el documento, URL verificada. Se puede decir en el escenario.
> - **SIN FICHA** — la reportó un bloque de investigación pero no pasó la verificación adversarial documentada aquí, o le falta el enlace. **No usar en el escenario hasta cerrarla.**
> - **RECHAZADA** — se buscó, se encontró, y se decidió no usarla. Está documentada abajo para que nadie la resucite.
>
> Regla de la hackatón: afirmación clínica sin fuente verificable = descalificación inmediata. Ante la duda, no se dice.

---

## 1. Resumen

Se investigó si el Programa de Salud Cardiovascular del MINSAL es un solo programa con una sola lógica de control para todas sus poblaciones, y cuántas personas están efectivamente bajo control en él, evitando la trampa de sumar prevalencias.

Se confirmó lo central: el Manual REM 2026 Serie P del DEIS registra **nueve** patologías y factores de riesgo cardiovascular en un único formulario (el REM-P4) —no ocho, falta insuficiencia cardiaca en nuestro brief—, con los mismos controles y la misma definición de abandono; que la última cifra pública deduplicada por persona es de **2.301.144 personas bajo control en 2017** (DIPRES/FOFAR); y que el propio MINSAL declara que la **cobertura efectiva de hipertensión arterial en atención primaria fue 38,2% en 2023** contra una meta de 80% al 2030.

El argumento nuevo es este: **el problema del PSCV no es encontrar al paciente, es no perderlo después**, y eso lo dice el Estado con sus propios números —el manual REM define que a los 11 meses y 29 días de inasistencia la persona se egresa por abandono, hay un oficio ministerial de 2021 que estandariza el rescate, y las coberturas de prevención secundaria en gente **ya captada** siguen bajo meta. Ese hueco es idéntico para las nueve poblaciones, y por eso Hilo les sirve a todas sin cambiar una línea de código.

---

## 2. El argumento de expansión (la tesis del documento)

Hilo se construyó para dos condiciones: diabetes tipo 2 e hipertensión. El hallazgo es que el mercado ya era nueve veces más grande sin tocar el producto.

**Paso 1 — Es un solo programa, y está documentado.**
El Manual REM 2026 Serie P del Departamento de Estadística e Información en Salud (DEIS) del MINSAL, sección REM-P4 "Población en Control Programa de Salud Cardiovascular (PSCV)", Sección A, páginas 77-78, registra en **un mismo formulario** a las personas con:

1. Hipertensión Arterial (HTA)
2. Diabetes Mellitus tipo 2 (DM2)
3. Insuficiencia cardiaca
4. Dislipidemia
5. Antecedentes de Infarto agudo al miocardio (IAM)
6. Ataque cerebrovascular (ACV)
7. Tabaquismo actual en personas de 55 años o más
8. Antecedentes de otra enfermedad cardiovascular (excluyendo IAM y ACV): enfermedad arterial periférica, aórtica aterosclerótica, renovascular, carotídea y/o fibrilación auricular
9. Enfermedad Renal Crónica (ERC)

→ https://repositoriodeis.minsal.cl/ContenidoSitioWeb2020/REM/2026/SERIE/MANUALREMP2026Version1.1.pdf

**Corrección obligatoria al brief: son nueve, no ocho.** La que falta en nuestra lista original es insuficiencia cardiaca. Decir nueve y estar en lo cierto es mejor que decir ocho y que alguien las cuente. Y "Enfermedad Renal Crónica" va sin "etapas 1 a 5": el manual no lo especifica en la Sección A.

**Paso 2 — Comparten la misma máquina de perder pacientes.**
El mismo manual define, textual, qué significa estar "bajo control": la persona tiene una citación para un próximo control "hasta un plazo máximo de inasistencia de 11 meses 29 días, desde la última citación (...) en este periodo de inasistencia se debe activar el sistema de rescate de inasistentes, con tres rescates efectivos". Pasado ese plazo, "se considera abandono y deja su condición de 'población en control'".

Esa definición **no distingue entre las nueve poblaciones**. El reloj de abandono, el mecanismo de rescate y el registro estadístico son los mismos para el hipertenso, el diabético, el dislipidémico, el que tuvo un infarto y el renal crónico.

**Paso 3 — El Estado ya normó el rescate y ya reconoce que se le pierden.**
El Ord. C51 N° 4156 del 27 de diciembre de 2021, de la Subsecretaría de Redes Asistenciales, entrega a todos los Servicios de Salud los "Lineamientos de Rescate de Personas Inasistentes a Controles de Salud por condiciones de Salud Cardiovascular": a los 3 meses sin reagendar se activa el rescate; a los 12 meses, con tres rescates efectivos documentados, la persona se egresa por abandono. Los medios de contacto válidos que define son cuatro —llamado telefónico, visita domiciliaria, carta certificada y correo electrónico—, **todos posteriores a que la persona ya se perdió**. No contempla canal web ni QR.

**Paso 4 — El producto no cambia porque el trabajo no cambia.**
Hilo hace tres cosas en el momento del diagnóstico: explicar la condición, entregar los cuidados con fuente citada, y decir qué apoyos corresponden y qué papeles van a pedir. Ninguna de esas tres depende de cuál de las nueve condiciones tiene la persona. Cambia el contenido clínico —que es data, no código—, no la arquitectura, no el flujo, no la interfaz, no la integración. Un paciente con antecedente de ACV que sale del hospital sin saber qué le toca es exactamente el mismo problema de producto que un diabético recién diagnosticado en el consultorio.

**Paso 5 — Y la expansión es gratis porque la comorbilidad ya nos puso al paciente en varias filas.**
En 2017 había 2.301.144 personas bajo control en el PSCV, pero 3.799.639 diagnósticos registrados solo entre hipertensión, diabetes tipo 2 y dislipidemia: **1,65 diagnósticos por persona**. La misma persona, tres carpetas, tres conversaciones distintas, ningún hilo que las una. Cubrir las nueve condiciones no es sumar nueve mercados: es dejar de partir en pedazos a la misma persona.

**Lo que NO se puede afirmar (guardarraíl del propio argumento):** la cifra de 2.301.144 mide **tres** de las nueve poblaciones (HTA, DM2, dislipidemia), porque el informe DIPRES evaluó solo las que financia FOFAR. Las otras seis son mercado adicional **no cuantificado**. Hay que decirlo separado, en frases distintas, con fuentes distintas. Encadenarlas en una sola frase es la forma más rápida de perder el pitch.

---

## 3. Tabla de cifras confirmadas

| # | Concepto | Valor | Año | Fuente (enlace) | Frase para el escenario |
|---|---|---|---|---|---|
| 1 | Cobertura efectiva de hipertensión arterial en Atención Primaria de Salud | **38,2%** (2021: 28,7%; 2022: 35,2%). Mujeres 44,5%, hombres 30,7%. Meta MINSAL 2030: 80% | 2023 | MINSAL, Depto. Estrategia Nacional de Salud, "Boletín: Monitoreo situación de las Enfermedades Cardiovasculares y Cerebrovasculares 2021-2023", marzo 2025, Vol. 2 N°1, p. 8 (Gráfico 13) — datos DEIS. [PDF](https://estrategia.minsal.cl/wp-content/uploads/2025/10/Boletin-CV-31032025.pdf) | "De cada cien personas que se esperaría que tuvieran hipertensión entre las inscritas y validadas en atención primaria, solo treinta y ocho están en control y con la presión bajo meta. El propio Ministerio se puso 80% al 2030." |
| 2 | Personas bajo control en el PSCV en la APS pública, cifra deduplicada por persona (HTA, DM2 y/o dislipidemia) | **2.301.144 personas** de 15 años y más. Serie: 2.090.174 (2014) → 2.301.144 (2017), +10,1% | 2017 | DIPRES, Informe Final de Evaluación EPG, Programa Fondo de Farmacia (FOFAR), MINSAL – Subsecretaría de Redes Asistenciales, 2018, Cuadro 7, p. 7. [PDF](https://www.dipres.gob.cl/597/articles-177366_informe_final.pdf) | "En 2017 había 2.301.144 personas de quince años y más bajo control en el Programa de Salud Cardiovascular en la atención primaria pública. Es cifra deduplicada por persona, es el último dato oficial que pudimos verificar, y es de 2017: no se la vamos a presentar como cifra de hoy." |
| 3 | Diagnósticos por persona dentro del PSCV (prueba dura de la comorbilidad) | **1,65 diagnósticos por persona**: 3.799.639 diagnósticos sobre 2.301.144 personas. Sobreconteo: 1.498.495 | 2017 | DIPRES, Informe FOFAR, 2018, Cuadros 5 y 7. [PDF](https://www.dipres.gob.cl/597/articles-177366_informe_final.pdf) | "Por cada cien personas bajo control hay ciento sesenta y cinco diagnósticos registrados solo en estas tres patologías. Por eso las prevalencias no se suman: se apilan sobre el mismo paciente." |
| 4 | Desglose por patología dentro del PSCV (**no sumables**) | HTA **1.841.059**; Dislipidemia **1.104.473**; DM2 **854.107**. Suma bruta 3.799.639. Variación 2014-2017: DLP +21,0%, DM2 +17,1%, HTA +7,7% | 2017 | DIPRES, Informe FOFAR, 2018, Cuadro 7. [PDF](https://www.dipres.gob.cl/597/articles-177366_informe_final.pdf) | "1.841.059 con hipertensión, 1.104.473 con dislipidemia y 854.107 con diabetes tipo 2. Y esas tres cifras no se suman: lo advierte el propio informe." |
| 5 | Cobertura de la población objetivo respecto de la potencial | **50,2%** (2.301.144 de 4.583.177 estimados) | 2017 | DIPRES, Informe FOFAR, 2018, Cuadro 10. [PDF](https://www.dipres.gob.cl/597/articles-177366_informe_final.pdf) | "Solo la mitad de quienes deberían estar bajo control lo están." |
| 6 | Cascada de atención de la hipertensión arterial | Prevalencia **27,6%** → conoce el diagnóstico **68,7%** → en tratamiento **62,2%** → compensado **33,2%**. Mujeres 40,0%, hombres 26,2% | 2016-2017 | MINSAL, Depto. Estrategia Nacional de Salud, "Análisis crítico de temas: Enfermedad Cardiovascular", enero 2020, Tabla 4 (fila Chile), pp. 37-38 — datos ENS 2016-17. [PDF](https://estrategia.minsal.cl/wp-content/uploads/2025/10/Analisis-Critico-Enfermedades-Cardiovasculares-2020.pdf) | "De cada cien hipertensos, sesenta y nueve saben que lo son, sesenta y dos se tratan, y solo treinta y tres están compensados. Dos de cada tres hipertensos chilenos no están compensados." |
| 7 | Estado oficial de los indicadores de cobertura efectiva poblacional de HTA y diabetes | HTA: línea base **33,2%** (2017), estado "Sin información actualizada / No evaluable". Diabetes: línea base **44,4%** (2017), mismo estado. **16,4%** de todos los indicadores de impacto de la ENS están "No Evaluable" | Informe de abril de 2026, líneas base 2017 | MINSAL, "Monitoreo de Indicadores de Impacto de la Estrategia Nacional de Salud 2021-2030. Avances a mitad de periodo", abril 2026, indicadores 2.2c y 2.3. [PDF](https://estrategia.minsal.cl/wp-content/uploads/2026/04/Monitoreo-Indicadores-de-Impacto-Estrategia-Nacional-de-Salud.pdf) | "El Estado se puso la meta de superar esos números al 2030 y hoy, a mitad de camino, no puede decir si avanzó: el indicador está marcado como no evaluable." |
| 8 | Prevención secundaria en personas con antecedentes cardiovasculares y cerebrovasculares **bajo control** en el PSCV | Estatinas **57,9%** (53% en 2021, 65,9% en 2022). Antiagregante plaquetario **48,2%** (45,8% en 2021, 49,3% en 2022). Metas 2030: 80% y 70% | 2023 | MINSAL, Boletín CV 2021-2023, marzo 2025 — datos REM P4 y DEIS. [PDF](https://estrategia.minsal.cl/wp-content/uploads/2025/10/Boletin-CV-31032025.pdf) | "Entre la gente que el sistema YA captó, solo el 57,9% recibía estatinas y el 48,2% antiagregante. Y el propio MINSAL lo atribuye a la continuidad de la atención." |
| 9 | Hospitalizaciones por hipertensión arterial (indicador de efectividad de la APS) | **14,3 a 14,9 por 100.000 habitantes**, estancada. Meta 2030: 12,4 | 2021-2023 | MINSAL, Boletín CV 2021-2023, marzo 2025 — egresos DEIS, CIE-10 I10-I11, tasa ajustada por edad y sexo. [PDF](https://estrategia.minsal.cl/wp-content/uploads/2025/10/Boletin-CV-31032025.pdf) | "El boletín lo dice textual: estas hospitalizaciones 'podrían evitarse con un control ambulatorio adecuado'. Y la tasa no ha bajado en tres años." |
| 10 | Definición operativa de abandono del PSCV | **11 meses y 29 días** de inasistencia desde la última citación, con **tres rescates efectivos** obligatorios en el intertanto | Manual 2026 | MINSAL/DEIS, "Manual REM 2026 Serie P", v1.1, sección REM-P4, pp. 77-78. [PDF](https://repositoriodeis.minsal.cl/ContenidoSitioWeb2020/REM/2026/SERIE/MANUALREMP2026Version1.1.pdf) | "Nuestro trabajo es que ese reloj no llegue nunca a los once meses y veintinueve días." |
| 11 | Nueve patologías y factores de riesgo registrados en el mismo formulario REM-P4 | **9 condiciones**, no ocho (falta insuficiencia cardiaca en nuestro brief) | Manual 2026 | MINSAL/DEIS, "Manual REM 2026 Serie P", v1.1, REM-P4 Sección A, pp. 77-78. [PDF](https://repositoriodeis.minsal.cl/ContenidoSitioWeb2020/REM/2026/SERIE/MANUALREMP2026Version1.1.pdf) | "No lo deducimos nosotros: el manual estadístico vigente del DEIS registra estas nueve condiciones en el mismo formulario, del mismo programa." |
| 12 | Instrucción ministerial vigente de rescate de inasistentes | Ord. C51 N° 4156, 27/12/2021. Rescate a los 3 meses sin reagendar; egreso por abandono a los 12 meses con 3 rescates efectivos. Medios válidos: teléfono, visita domiciliaria, carta certificada, correo electrónico | 2021 | MINSAL, Subsecretaría de Redes Asistenciales, DIVAP, Depto. Gestión de los Cuidados. [PDF](https://redcronicas.minsal.cl/wp-content/uploads/2024/12/ORD-4156-lineamientos-de-rescate-de-usuarios-inasistentes-para-PSCV.pdf) · [listado oficial](https://redcronicas.minsal.cl/programa-de-salud-cardiovascular/) | "El Ministerio ya instruyó el rescate. Los cuatro medios que define son todos posteriores a que la persona ya se perdió. Hilo actúa antes, el día del diagnóstico." |
| 13 | Prevalencia de riesgo cardiovascular ALTO | **25,5%** (bajo 48,5%, moderado 26,0%). En 65 años y más: **65,6%**. En personas con menos de 8 años de estudio: **51,2%** | 2016-2017 | MINSAL, Depto. Epidemiología, ENS 2016-2017, Segunda entrega de resultados, láminas 36-37. [PDF](https://epi.minsal.cl/wp-content/uploads/2019/01/2%C2%BA-Resultados-ENS_DEPTO.EPIDEMIOLOGIA.MINSAL.14.01.2019.pdf) | "Uno de cada cuatro adultos evaluados con examen en ayunas tiene riesgo cardiovascular alto. Y llega a 51,2% en quienes cursaron menos de ocho años de estudio: por eso Hilo es sin login, sin app y sin teclado." |
| 14 | Prevalencia de colesterol total elevado (>200 mg/dL) | **27,8%** en personas de 20 años y más. En 45-64 años: **40,1%** | 2016-2017 | MINSAL, Depto. Epidemiología, ENS 2016-2017, Segunda entrega, láminas 28 y 31. [PDF](https://epi.minsal.cl/wp-content/uploads/2019/01/2%C2%BA-Resultados-ENS_DEPTO.EPIDEMIOLOGIA.MINSAL.14.01.2019.pdf) | "El 27,8% de las personas de veinte años y más tiene el colesterol total sobre 200 mg/dL, y entre los 45 y 64 años llega al 40,1%." |
| 15 | Prevalencia de fumador actual (diario u ocasional) | **32,5%** — 4.717.448 personas de 15 años y más. Hombres 36,7%, mujeres 28,5%. Serie: 42,2% (2003) → 39,8% (2009-10) → 32,5% | 2016-2017 | MINSAL, Depto. Epidemiología, "Informe ENS 2016-2017: Consumo de tabaco", noviembre 2018, Tabla 3 y Figura 2. [PDF](https://epi.minsal.cl/wp-content/uploads/2021/07/Informe_tabaco_ENS_2016_17.pdf) | "Un 32,5% de las personas de quince años y más es fumadora actual. Y aclaro de inmediato: esos 4,7 millones NO son la población de tabaquismo del PSCV, porque el programa ingresa a fumadores de 55 años y más." |
| 16 | Sobrevida a los 12 meses post infarto agudo al miocardio con supradesnivel ST (pacientes hospitalizados) | **80%** en ambos sexos (hombres 83%, mujeres 75%) | Guía 2019, datos ~2018 | MINSAL, Resumen Ejecutivo GPC "Infarto Agudo al Miocardio con Supradesnivel del segmento ST" 2018. [PDF](https://redcronicas.minsal.cl/wp-content/uploads/2020/11/08.-RE_GPC-IAM_2018.pdf) | "De cada cinco personas hospitalizadas por este tipo de infarto, una no llega al año. Y la brecha contra las mujeres es de ocho puntos." |

### Cifras de detalle lipídico (confirmadas, pero de anexo — no llevar al pitch hablado)

| Concepto | Valor | Año | Fuente | Advertencia |
|---|---|---|---|---|
| Colesterol HDL bajo (<40 mg/dL hombres, <50 mg/dL mujeres) | 45,8% (hombres 51,5%, mujeres 39,9%) | 2016-2017 | [ENS 2016-17, 2ª entrega, láminas 27-28](https://epi.minsal.cl/wp-content/uploads/2019/01/2%C2%BA-Resultados-ENS_DEPTO.EPIDEMIOLOGIA.MINSAL.14.01.2019.pdf) | Población de 20 años y más **con ayuno ≥8 horas**. La OT Dislipidemias 2018 del MINSAL advierte que para HDL bajo "no se ha establecido una relación etiológica directa con la aterosclerosis". Es el número más grande y el menos accionable: es el más atacable del bloque. |
| Triglicéridos elevados (≥150 mg/dL) | 35,8% (hombres 41,5%, mujeres 30,2%; 45-64 años 43,8%) | 2016-2017 | [ENS 2016-17, 2ª entrega, láminas 28 y 30](https://epi.minsal.cl/wp-content/uploads/2019/01/2%C2%BA-Resultados-ENS_DEPTO.EPIDEMIOLOGIA.MINSAL.14.01.2019.pdf) | Población de 20 años y más con ayuno ≥8 horas. Misma advertencia de la OT. No es criterio de ingreso al PSCV. |
| Colesterol LDL elevado (≥160 mg/dL) | 5,2% | 2016-2017 | [ENS 2016-17, 2ª entrega](https://epi.minsal.cl/wp-content/uploads/2019/01/2%C2%BA-Resultados-ENS_DEPTO.EPIDEMIOLOGIA.MINSAL.14.01.2019.pdf) | **Trampa del punto de corte**: con corte en 160 mg/dL da 5,2%; con corte en 100 mg/dL da 52,3% sobre la misma población. Nunca citar LDL sin decir el corte pegado a la frase. |

### Anclas que ya teníamos (confirmadas antes de esta ronda)

| Concepto | Valor | Fuente |
|---|---|---|
| Prevalencia de hipertensión arterial, 15 años y más | 27,6% | ENS 2016-2017, vía Orientaciones Técnicas Metas Sanitarias Ley 19.813, MINSAL |
| Prevalencia de diabetes, 15 años y más | 12,3% | Misma fuente. Ojo: la fuente dice "diabetes", no "diabetes tipo 2" |
| Establecimientos de salud vigentes | 5.303 en 344 comunas | datos.gob.cl, CC0, contado el 5 de agosto de 2026 |
| Penetración de RAYEN en atención primaria | más del 76% | Confirmada en ronda previa |

---

## 4. Las poblaciones del PSCV, una por una

Son **nueve**, no ocho. Se listan en el orden del brief y se agrega la que faltaba.

### 4.1 Hipertensión Arterial
La población mejor documentada de todas, y donde está la cifra ancla del problema.
- Prevalencia: **27,6%** en 15 años y más (ENS 2016-17). **CONFIRMADA**
- Bajo control en el PSCV: **1.841.059** personas en 2017, 48,5% de los diagnósticos del programa, +7,7% entre 2014 y 2017. **CONFIRMADA**
- Cascada: conoce 68,7% → se trata 62,2% → compensado **33,2%**. **CONFIRMADA**
- Cobertura efectiva en APS: **38,2%** en 2023, meta 80% al 2030. **CONFIRMADA** — es la mejor cifra de toda la investigación: reciente, MINSAL, y su construcción metodológica *es* la tesis de Hilo (mide de una vez la brecha de captación y la de compensación).
- Hospitalizaciones evitables: **14,3-14,9 por 100.000**, estancada, meta 12,4. **CONFIRMADA**

### 4.2 Diabetes Mellitus tipo 2
- Prevalencia: **12,3%** en 15 años y más, y la fuente dice "diabetes", no "diabetes tipo 2". Decirlo así. **CONFIRMADA**
- Bajo control en el PSCV: **854.107** personas en 2017, 22,5% de los diagnósticos, +17,1% entre 2014 y 2017. **CONFIRMADA**
- Cobertura efectiva poblacional: línea base **44,4%** (2017), marcada por MINSAL como "no evaluable" en abril de 2026. **CONFIRMADA**
- No encontramos cobertura efectiva de diabetes en APS actualizada, equivalente al 38,2% de hipertensión.

### 4.3 Dislipidemia
- Bajo control en el PSCV: **1.104.473** personas en 2017. **Es la población que más creció del programa: +21,0% entre 2014 y 2017** (de 912.573 a 1.104.473). **CONFIRMADA** — es la cifra de expansión de mercado más concreta que tenemos.
- Prevalencia poblacional: la ENS 2016-17 **no publica un indicador llamado "dislipidemia"**. Lo más cercano es colesterol total >200 mg/dL: **27,8%** en 20 años y más (40,1% entre 45 y 64). **CONFIRMADA, pero hay que llamarla por su nombre**: "colesterol total elevado", nunca "dislipidemia".
- Advertencia de denominador: las cifras lipídicas son sobre 20 años y más; las de hipertensión y diabetes sobre 15 años y más. Mezclarlas en una lámina sin rotularlo es un error detectable.

### 4.4 Tabaquismo en personas de 55 años y más
- Prevalencia de fumador actual, 15 años y más: **32,5%**, 4.717.448 personas. **CONFIRMADA**
- **Lo que NO tenemos: el desagregado de 55 años y más.** La ENS no lo publica en ese corte y el REM no da la serie. Los 4,7 millones **no son** el mercado direccionable de esta población. Si alguien pregunta cuántos son los fumadores del PSCV, la respuesta honesta es "no lo sabemos con fuente primaria".
- Dos cifras muy citadas sobre tabaco fueron **rechazadas** (ver sección 5): las 16.532 muertes atribuibles y "Chile tiene la mayor prevalencia de América".

### 4.5 Antecedentes de Infarto Agudo al Miocardio (IAM)
- Sobrevida a 12 meses post IAM con supradesnivel ST, en hospitalizados: **80%** (hombres 83%, mujeres 75%). **CONFIRMADA**. Solo vale sobre ese denominador: hospitalizados por IAM con SDST. Extenderla a "los infartados" es falso.
- Prevención secundaria en esta población **ya bajo control**: estatinas **57,9%**, antiagregante **48,2%** en 2023, contra metas de 80% y 70%. **CONFIRMADA**. Es la evidencia de que el problema no es la captación.
- No tenemos población bajo control por antecedente de IAM: el desglose DIPRES cubre solo HTA, DM2 y dislipidemia.
- **SIN FICHA:** garantía GES de control a 30 días desde el alta, con prevención secundaria mensual en el arancel. Reportada por el bloque de prevención secundaria, sin enlace verificado en este paquete. No usar hasta cerrarla.

### 4.6 Antecedentes de Ataque Cerebrovascular (ACV)
- Prevención secundaria: la misma cifra de estatinas y antiagregante del 4.5 — el boletín agrupa a las personas "con antecedentes cardiovasculares y cerebrovasculares bajo control en el PSCV". Hay que decirlo agrupado, no separar IAM de ACV. **CONFIRMADA**
- **SIN FICHA** (reportadas por el bloque, sin ficha de verificación adversarial ni enlace en este paquete; **no usar en el escenario**):
  - Sobrevida al año post ACV: 75,4% (Modelo de Gestión de la Red Neurológica ACV, MINSAL 2020).
  - "Incorporar al Programa Salud Cardiovascular en APS a todo paciente que ha tenido un ACV o AIT" y control "dentro de los 7 días hábiles desde el egreso hospitalario" (Plan de Acción ACV, MINSAL 2014). **Es la cita más valiosa del paquete si se logra cerrar el enlace**: define la ventana exacta que Hilo ocupa.
  - Atribución de rehospitalizaciones evitables a "un alta no planificada, la falta de comprensión de las instrucciones al alta, la falta de identificación de una red de apoyo y la presencia de comorbilidades mal compensadas" (mismo Plan).
  - 30.313 egresos hospitalarios por ACV (DEIS 2018); 8.284 defunciones (2017).
- **Advertencia:** "el ACV es la primera causa de muerte en Chile" es afirmación del MINSAL pero referida al ACV como causa específica agrupada (I60-I69), no al capítulo circulatorio ni frente a tumores. Si se dice, decirlo completo: "primera causa específica de muerte según MINSAL". La **incidencia** de ACV en Chile no existe a nivel nacional: el único estudio es de Iquique, 2000-2002, y el propio MINSAL advierte que subestima. No llevarla al pitch.

### 4.7 Antecedentes de otras Enfermedades Cardiovasculares (excepto IAM y ACV)
Categoría que el manual define como enfermedad arterial periférica, aórtica aterosclerótica, renovascular, carotídea y/o fibrilación auricular.
- **No hay datos.** No existe desglose público de población bajo control para esta categoría, ni prevalencia comparable. Lo único confirmado es que la categoría **existe y se registra en el REM-P4**, que es exactamente lo que necesita el argumento de expansión. Si preguntan cuántos son: "no lo sabemos y no lo vamos a estimar".

### 4.8 Enfermedad Renal Crónica
Es la población que mejor cierra el argumento, porque no es un mercado nuevo: es el desenlace de los dos primeros.
- **SIN FICHA** (reportadas por el bloque de ERC; verificar enlace antes de usar en escenario):
  - De los 2.798 pacientes **incidentes** que ingresaron a hemodiálisis, **46,5%** llegó por nefropatía diabética y **12,2%** por nefroesclerosis: **58,7%** entra a diálisis por las dos condiciones que el MVP ya cubre. Fuente: Registro de Diálisis, Sociedad Chilena de Nefrología, XLIV Cuenta, corte 31 de agosto de 2024.
  - 9,5% de la población bajo control del PSCV tiene ERC etapa 3 a 5 (15,4% en mayores de 65 años), REM 2019.
  - ERC etapas 4 y 5 = 22% del presupuesto GES 2019, la patología más cara del Régimen; arancel GES de $838.420 mensuales por paciente, copago cero para FONASA.
- **No usar:** el gasto total anual de FONASA en diálisis en pesos **no existe publicado** en fuente primaria accesible. Solo prensa y gremios de prestadores.

### 4.9 Insuficiencia cardiaca — la que faltaba en el brief
- Está en el Manual REM 2026 Serie P, sección REM-P4, Sección A. **CONFIRMADA su existencia como categoría del programa.**
- No hay cifra de población bajo control ni prevalencia verificada. Se declara y se deja sin número.

---

## 5. Cifras rechazadas

**Ninguna de estas puede aparecer en el pitch, en el deck, ni en las respuestas.**

| Cifra | Valor que circula | Por qué se rechazó |
|---|---|---|
| Inasistencia a citas del PSCV y efecto de la mensajería de recordatorio | 11,6% de inasistencia en citas comunicadas vs. 13,3% en no comunicadas, sobre 4.481.282 citas (DIPRES, Cuadro 20, 2016-2017) | Los números son exactos y la aritmética cuadra, pero **DIPRES concluye textualmente en el mismo párrafo que "el recordatorio de citas tiene un efecto marginal respecto de la inasistencia a los controles"**. Un jurado que abra el PDF encuentra la refutación junto a la cifra. Además: no es nacional (291 de 2.027 establecimientos, 14,4%, con regiones enteras en cero); el grupo de comparación **no es aleatorio** (las "no comunicadas" son las de pacientes con datos de contacto erróneos o ausentes, sistemáticamente más desvinculados); la fuente del cuadro es "información entregada por el programa" y el propio panel documenta que el programa reportó mal sus datos; y son datos de 2016-2017. **Riesgo activo: si Hilo se presenta como recordatorio de citas, esta evaluación oficial lo mata en la primera pregunta.** |
| "El 65% de la población bajo control del PSCV tiene más de un diagnóstico" | 65% / 1.498.495 personas | La frase está literal en el informe DIPRES, pero es **matemáticamente inválida**. La fórmula divide diagnósticos excedentes por personas: un paciente con las tres condiciones aporta 2 al numerador, no 1. Formalmente, 1.498.495 = n₂ + 2n₃, mientras las personas con más de un diagnóstico son n₂ + n₃. El valor real está entre 32,6% y 65,1% y es **indeterminado**; el 65% es el techo. El propio informe declara que "no se tiene el desglose de la comorbilidad por problema de salud". Se desarma con una pregunta: "¿y los que tienen las tres?". **Reemplazo aprobado: el ratio de 1,65 diagnósticos por persona**, que es aritméticamente inatacable y prueba lo mismo con más fuerza. |
| Mortalidad atribuible al tabaquismo | 16.532 muertes al año = 18,5% de todas las muertes del país | El denominador es falso: el estudio de origen (IECS 2014) usó 89.217 muertes porque su modelo solo simula población de 35 a 100 años, pero el INE registró 99.769 defunciones en 2013. Con el denominador real da 16,6%, no 18,5%. Además la página del MINSAL que se citaba dice 18%, no 18,5%, no cita el estudio ni el año, y es una página de campaña sin metodología. El modelo corre sobre prevalencia de tabaquismo de 40,6% (ENS 2009-10), que la ENS 2016-17 bajó a 33,3%. Y no aplica al PSCV: el programa ingresa fumadores de 55 años y más, el estudio modela desde los 35. |
| "Chile tiene la mayor prevalencia de consumo de tabaco de América" | Afirmación cualitativa, con 38,7% / 29,2% / 42% circulando según la fuente | La frase existe en una página de comunicaciones del MINSAL de 2017 **que no cita nada**. La mitad de "jóvenes" está desmentida por el propio MINSAL en 2026 (EMTJ/GYTS: 11,7% de adolescentes, "el consumo va a la baja"). Los porcentajes que circulan son todos de años distintos y de informes OPS cuyo repositorio devuelve 403. Y ninguna prevalencia de tabaquismo sobre 15 años y más sirve para dimensionar la población de tabaquismo del PSCV, que es 55 años y más. |
| "Control mínimo cada 3 meses" | — | **Falsa como regla general.** Los 3 meses son el caso de riesgo cardiovascular alto. No confundir con el umbral de 3 meses que gatilla el rescate en el Ord. 4156: ese es otro concepto. |
| "20% de la población sobre 60 años al 2035" | — | No se pudo confirmar en fuente primaria del INE. **Nota:** el bloque de contexto reporta haber encontrado la fuente (INE, "Envejecimiento en Chile", septiembre 2022) y que el umbral de 20% se cruza en 2026, llegando a 32,1% en 2050. Esa versión corregida está **SIN FICHA** hasta que se adjunte el enlace. |
| "2,4 millones en lista de espera" | — | Solo prensa, sin fuente primaria. |
| "41,8% de la población hipertensa no tiene controlada su patología" | 41,8% | **Trampa dentro de nuestra propia fuente.** El Boletín CV lo dice en sus conclusiones, pero ese 41,8% es la **brecha contra la meta de 80%** (80 − 38,2), no la fracción de no controlados, que sería 61,8%. Citar el **38,2% directo**. Respuesta preparada si el jurado lo menciona: "ese 41,8% del boletín es la brecha contra la meta, por eso nosotros citamos el 38,2%". |
| "3,8 millones de pacientes crónicos" | 3.799.639 | Es conteo de **diagnósticos**, no de personas. Cuenta al mismo paciente hasta tres veces. |
| Costo económico de las enfermedades cardiovasculares en Chile | — | No existe estimación oficial chilena. La única cifra que circula la financió un laboratorio farmacéutico en 2015. |
| Costo de una hospitalización por descompensación en el sistema público | — | Sin fuente primaria. Tenemos el lado APS ($11.858 per cápita basal mensual por persona inscrita, Diario Oficial 19-01-2026, **SIN FICHA**), pero el contraste económico no se puede cerrar sin inventar. Dejarlo fuera. |
| Gasto anual de FONASA en diálisis | — | No publicado en fuente primaria accesible. Solo prensa y gremios. |

---

## 6. La trampa de la suma

**NO SE PUEDEN SUMAR PREVALENCIAS. Punto.**

Si alguien suma 27,6% de hipertensión + 12,3% de diabetes + 27,8% de colesterol elevado y anuncia que "el 67% de los chilenos necesita Hilo", el pitch se cae en la pregunta siguiente. Y se cae por tres razones distintas, cualquiera de las cuales basta:

**1. La comorbilidad es masiva, y está medida.** En 2017 la APS pública tenía 2.301.144 personas bajo control en el PSCV pero **3.799.639 diagnósticos** registrados entre hipertensión, diabetes tipo 2 y dislipidemia. Son **1,65 diagnósticos por persona**: 1.498.495 diagnósticos más que personas. La misma persona está en varias filas.

**2. Los denominadores son distintos.** Hipertensión y diabetes se miden sobre población de 15 años y más. Colesterol, triglicéridos, HDL, LDL y riesgo cardiovascular, sobre población de 20 años y más, y varios de ellos **con ayuno de 8 horas o más**. Fumador actual, sobre 15 años y más pero el PSCV solo ingresa a los de 55 y más. Sumar universos distintos no es una imprecisión: es un error.

**3. El propio MINSAL advierte que no se sumen.** El Manual REM 2026 Serie P dice textual que en la sección de patologías "se debe registrar el número de personas por patología o factor de riesgo, **independiente si presenta una o más patologías y uno o más riesgos**". Es decir, el Estado declara que esas filas se solapan por diseño.

### El número correcto a usar

**Para tamaño de mercado: 2.301.144 personas bajo control en el PSCV en 2017.** Es la única cifra deduplicada por persona que existe publicada. Se dice siempre con su año en voz alta, con su población de referencia completa —"personas de 15 años y más bajo control en el Programa de Salud Cardiovascular en establecimientos de atención primaria del sistema público"— y con su alcance: cubre **tres** de las nueve poblaciones.

**Para tamaño del problema: 38,2% de cobertura efectiva de hipertensión arterial en APS (2023), contra meta de 80% al 2030.** Es reciente, es MINSAL, y mide exactamente lo que Hilo intenta mover.

**Para severidad: 25,5% de riesgo cardiovascular alto.** Esa sí está deduplicada por persona: se calcula con la función de Framingham adaptada a la población chilena integrando todos los antecedentes y variables medidas. Pero es severidad, no tamaño del programa: son denominadores distintos y no se mezclan.

### Frases prohibidas — cualquiera descalifica

- "3,8 millones de pacientes crónicos" (son diagnósticos, no personas)
- "el 65% de los pacientes del PSCV tiene más de una enfermedad" (matemáticamente inválido)
- "2,3 millones de personas cubiertas por las nueve poblaciones del PSCV" (cubre tres)
- "el 32,5% de los chilenos fuma" / "el 35,8% de los chilenos" (los denominadores son 15+ y 20+ con ayuno)
- "el 27,8% tiene dislipidemia" (es colesterol total elevado, no dislipidemia)
- "actualmente" / "hoy" sobre cualquier dato de 2016-2017 o de 2017
- Cualquier suma de dos o más prevalencias

---

## 7. Qué decir en el pitch

Cuatro formulaciones listas. Todas usan **solo cifras CONFIRMADAS**. Los tiempos son de lectura pausada en voz alta.

### A. Apertura del problema — 35 segundos

> "El propio Ministerio de Salud lo mide y lo publica. En 2023, la cobertura efectiva de hipertensión arterial en atención primaria fue de 38,2%. Eso significa que, de cada cien personas que se esperaría que tuvieran hipertensión entre las inscritas y validadas en atención primaria, solo treinta y ocho están en control y con la presión bajo meta. La meta que el propio Ministerio se puso al 2030 es 80%.
>
> Y esa brecha no es abstracta: termina en camas. La tasa de hospitalizaciones por hipertensión lleva tres años estancada entre 14,3 y 14,9 por cada cien mil habitantes, y el boletín del MINSAL lo dice textual: estas hospitalizaciones, cito, 'podrían evitarse con un control ambulatorio adecuado'.
>
> Fuente: Boletín de Monitoreo de Enfermedades Cardiovasculares y Cerebrovasculares 2021-2023, Departamento de Estrategia Nacional de Salud del MINSAL, marzo de 2025, con datos DEIS."

### B. El argumento de expansión — 40 segundos

> "Hilo lo construimos para dos condiciones: hipertensión y diabetes tipo 2. Pero el Programa de Salud Cardiovascular del MINSAL no cubre dos: cubre nueve. El Manual REM 2026 Serie P del Departamento de Estadística e Información en Salud, versión uno punto uno, registra en un mismo formulario a las personas con hipertensión, diabetes tipo 2, insuficiencia cardiaca, dislipidemia, antecedente de infarto, antecedente de ataque cerebrovascular, tabaquismo desde los 55 años, antecedente de otra enfermedad cardiovascular, y enfermedad renal crónica.
>
> Un solo programa, un solo formulario, los mismos controles, la misma lógica de compensación y la misma definición de abandono. Hilo les sirve a las nueve sin cambiar una línea de código.
>
> Y no se las voy a sumar. El propio manual advierte que a cada persona se le registra cada patología que tenga, así que sumarlas contaría varias veces al mismo paciente."

### C. La cifra de mercado, blindada — 30 segundos

> "El dato deduplicado más sólido que encontramos es de la evaluación de DIPRES al programa Fondo de Farmacia del MINSAL. En 2017 había 2.301.144 personas de quince años y más bajo control en el Programa de Salud Cardiovascular, en la atención primaria del sistema público, con hipertensión, diabetes tipo 2 y/o dislipidemia.
>
> Esa cifra está deduplicada por persona, y esa deduplicación importa: si uno suma los tres diagnósticos por separado da 3.799.639. Un millón y medio de sobreconteo. Por cada cien personas bajo control hay ciento sesenta y cinco diagnósticos registrados. Por eso nosotros no sumamos prevalencias.
>
> Y lo decimos con todas sus letras: el dato es de 2017, cubre tres de las nueve poblaciones del programa, y la cifra de hoy sería mayor. Pero no la vamos a inventar."

### D. El remate — por qué el problema es la continuidad, no la captación — 40 segundos

> "Miren lo que pasa con la gente que el sistema YA captó. Entre las personas con antecedentes cardiovasculares y cerebrovasculares que están bajo control en el Programa de Salud Cardiovascular, en 2023 solo el 57,9% recibía estatinas y el 48,2% antiagregante plaquetario. Las metas al 2030 son 80% y 70%. Y esto no lo decimos nosotros: el propio MINSAL concluye que estas coberturas no presentan avances, y apunta a la continuidad de la atención y al seguimiento de la prescripción en los controles.
>
> El Ministerio ya definió cuándo se pierde a una persona: once meses y veintinueve días sin asistir, con tres rescates efectivos obligatorios en el intertanto. Y ya instruyó el rescate, en el Ordinario C51 número 4156 de diciembre de 2021. Los cuatro medios de contacto que ese documento define —teléfono, visita domiciliaria, carta certificada y correo electrónico— son todos posteriores a que la persona ya se perdió.
>
> El problema no es encontrar al paciente. Es no perderlo después. Hilo actúa antes: el día del diagnóstico, con un QR, sin login, sin app y sin teclado. Y ese diseño tampoco es capricho: el 51,2% de las personas con menos de ocho años de estudio tiene riesgo cardiovascular alto."

### Bloque de respuestas preparadas (no van en los 3 minutos)

| Si preguntan | Respuesta |
|---|---|
| "¿Por qué usan datos de 2016-2017?" | "Porque el propio MINSAL declara, en su monitoreo de abril de 2026, que los indicadores de cobertura efectiva de hipertensión y diabetes están 'sin información actualizada, no evaluable'. Sus líneas base siguen siendo 33,2% y 44,4%, de 2017. El 16,4% de todos los indicadores de impacto de la Estrategia está en ese estado. No es que elegimos datos viejos: es que el Estado no ha vuelto a medir." |
| "¿Y hoy cuántos son en el PSCV?" | "No lo sabemos con fuente primaria. Buscamos la actualización en el repositorio del DEIS y en datos abiertos y no está publicada. Preferimos darles el dato de 2017 con su fecha antes que un número estimado." |
| "¿Esto no es un recordatorio de citas más?" | "No, y a propósito. DIPRES ya evaluó la mensajería de recordatorio del PSCV y concluyó que tiene efecto marginal. Nosotros no actuamos sobre la agenda: actuamos sobre la comprensión, en el momento del diagnóstico. Le explicamos al paciente su condición, sus cuidados con fuente citada, y qué apoyos le corresponden." |
| "Ese 41,8% del boletín…" | "Ese 41,8% es la brecha contra la meta de 80%, no la fracción de no controlados. Por eso nosotros citamos el 38,2% directo." |
| "¿Y los que tienen las tres condiciones?" (sobre comorbilidad) | "Por eso nosotros no decimos un porcentaje de pacientes: el informe entrega la comorbilidad agregada, sin desglose por par de patologías. Lo que sí es exacto es el ratio: 1,65 diagnósticos por persona. Y ese ya prueba el punto." |
| "¿La cifra de 2,3 millones cubre las nueve poblaciones?" | "No. Cubre tres: hipertensión, diabetes tipo 2 y dislipidemia, porque el informe DIPRES evaluó solo las que financia el Fondo de Farmacia. Las otras seis son mercado adicional que no cuantificamos." |

---

## 8. Pendientes

**No verificado, y hay que decirlo así si preguntan:**

1. **La cifra actual de población bajo control del PSCV.** MINSAL publica porcentajes de cobertura efectiva pero **no publica la serie nacional absoluta**. Se agotaron deis.minsal.cl, repositoriodeis.minsal.cl, la API de datos.gob.cl, el visor informesdeis (cerrado con login), el Boletín CV, el Monitoreo de Indicadores de abril 2026, el BGI de Redes Asistenciales y las OT de FOFAR y ECICEP. La única vía sería una solicitud de Transparencia a DEIS por el REM P4 Sección A consolidado.
2. **La cifra de compensados sobre los bajo control.** Tampoco está publicada.
3. **Población bajo control de seis de las nueve poblaciones**: insuficiencia cardiaca, tabaquismo ≥55, IAM, ACV, otras enfermedades cardiovasculares y ERC. No existe desglose público equivalente al de DIPRES.
4. **Fumadores de 55 años y más.** La ENS no publica ese corte. Los 4,7 millones no sirven como mercado direccionable.
5. **Cobertura efectiva de diabetes en APS actualizada**, equivalente al 38,2% de hipertensión. No la encontramos.
6. **Incidencia nacional de ACV.** No existe. El único estudio es de Iquique, 2000-2002, y el propio MINSAL advierte que subestima el país.
7. **Tasa chilena de reinfarto y de readmisión a 30 días.** No encontradas.
8. **Costo de una hospitalización por descompensación en el sistema público.** Sin fuente primaria. El contraste económico con el per cápita de APS no se puede cerrar.
9. **Costo económico de las enfermedades cardiovasculares en Chile.** No existe estimación oficial.
10. **Gasto anual de FONASA en diálisis.** No publicado en fuente primaria.

**Marcadas SIN FICHA — verificar enlace antes de usarlas en escenario:** las cifras de ERC (Registro de Diálisis SOCHINEF 2024, ERC en el PSCV según REM 2019, presupuesto GES 2019, arancel GES), las de ACV (sobrevida 75,4%, Plan de Acción ACV 2014 con la ventana de 7 días hábiles, egresos y defunciones), las de egresos hospitalarios cardiovasculares 2023-2025, la proyección de envejecimiento del INE 2022, la carga de enfermedad de 2004 y el per cápita basal de APS. Varias de ellas son excelentes —especialmente la ventana de 7 días hábiles post-alta del Plan de Acción ACV y el 58,7% de ingresos a diálisis por diabetes e hipertensión—, y vale la pena cerrarlas. Pero hasta que tengan enlace verificado, **no se dicen**.

---

*Regla final: un "no encontrado" honesto vale más que una cifra inventada. Si el jurado pregunta algo que no está en este documento, la respuesta correcta es "no lo verificamos".*
