# Ficha cívica — Hilo

**Equipo Gecko** · Claude Impact Lab · Longevidad 2026
Línea 03 — Continuidad y Medicina de Precisión
Repositorio: https://github.com/artiko00/hackaton_impac_lab

---

## El problema

Una persona sale del consultorio recién diagnosticada con una enfermedad crónica, con una receta y una hoja. Nadie le explicó qué significa ni qué debe hacer. No vuelve al control. Meses después llega a urgencias descompensada, y ahí sí la atienden: con cama, con especialista y con costo.

El sistema no se satura por la gente que enferma. Se satura por la gente que se pudo haber mantenido sana.

---

## Población específica

Personas de **15 años y más recién diagnosticadas con hipertensión arterial o diabetes tipo 2**, beneficiarias de **FONASA**, que ingresan al **Programa de Salud Cardiovascular (PSCV)** en la atención primaria pública.

**Territorio:** nacional, con foco inicial en CESFAM urbanos de la Región Metropolitana.

### Por qué esta población y no otra

Hipertensión y diabetes tipo 2 son 2 de las **9 condiciones que el PSCV registra en un mismo formulario**: el REM-P4 del Departamento de Estadística e Información en Salud. Las otras siete son insuficiencia cardiaca, dislipidemia, antecedente de infarto agudo al miocardio, antecedente de ataque cerebrovascular, tabaquismo en personas de 55 años y más, antecedente de otra enfermedad cardiovascular, y enfermedad renal crónica.

Las nueve comparten el mismo programa, el mismo equipo, los mismos controles y **la misma definición de abandono**: 11 meses y 29 días de inasistencia, con tres rescates efectivos obligatorios en el intertanto. Empezamos por las dos de mayor prevalencia, pero el problema que resolvemos es idéntico para las nueve.

---

## Canal de adopción

**Un código QR impreso que el profesional —médico, enfermera o matrona— le muestra al paciente en el box, en el minuto final de la consulta en que se confirma el diagnóstico.**

### Por qué llega a este segmento

Porque no exige nada. No hay app que instalar, no hay cuenta que crear, no hay login y no hay teclado. La persona escanea y ya está adentro.

Ese minuto es el único en que el sistema todavía tiene al paciente en frente. Y el canal no agrega carga al profesional: mostrar un QR cabe en el cierre de una consulta real.

El diseño responde a la población, no al revés: según la Encuesta Nacional de Salud 2016-2017, el **51,2% de las personas con menos de 8 años de estudio tiene riesgo cardiovascular alto**. Un producto para ese grupo no puede pedir que alguien instale, se registre o sepa qué escribir.

---

## Impacto cuantificado

### La brecha de continuidad, medida por el propio Estado

**La cobertura efectiva de hipertensión arterial en atención primaria fue de 38,2% en 2023.** De cada 100 personas de 15 años y más que se esperaría que tuvieran hipertensión entre las inscritas y validadas en APS, solo 38 están bajo control y con la presión bajo meta. La meta que el propio MINSAL se fijó al 2030 es 80%.

Serie: 28,7% (2021) → 35,2% (2022) → 38,2% (2023). Desagregada: 44,5% en mujeres, 30,7% en hombres.

Ese indicador mezcla dos brechas —la de captación y la de compensación— y las dos son exactamente lo que ataca Hilo.

### El problema no es encontrar al paciente: es no perderlo después

Entre las personas con antecedente cardiovascular **ya bajo control** en el PSCV, en 2023 solo el **57,9% recibía estatinas** y el **48,2% antiagregante plaquetario**. Las metas al 2030 son 80% y 70%. El propio MINSAL concluye que estas coberturas no presentan avances, y apunta a la continuidad de la atención y al seguimiento de la prescripción en los controles.

### Y termina en camas

La tasa de hospitalizaciones por hipertensión lleva tres años estancada entre 14,3 y 14,9 por cada 100.000 habitantes. El boletín del MINSAL las describe como hospitalizaciones que "podrían evitarse con un control ambulatorio adecuado".

### Tamaño de la población

En 2017 había **2.301.144 personas de 15 años y más bajo control en el PSCV** en la atención primaria pública, con hipertensión, diabetes tipo 2 y/o dislipidemia. Es una cifra **deduplicada por persona**.

Esa deduplicación importa: la suma de los tres diagnósticos por separado da 3.799.639, es decir **1,65 diagnósticos por persona**. La misma persona, varias carpetas, ninguna conversación que las una.

> **Precisión obligatoria:** este dato es de 2017, es el último desglose público verificable, y cubre **tres** de las nueve poblaciones del programa —solo las que financia el Fondo de Farmacia, que fue lo que evaluó DIPRES—. Las otras seis son población adicional que no cuantificamos. La cifra de hoy sería mayor, pero no la vamos a estimar.

---

## Fuentes oficiales

| Dato | Fuente |
|---|---|
| Cobertura efectiva de HTA, prevención secundaria, hospitalizaciones evitables | [Boletín de Monitoreo de Enfermedades Cardiovasculares y Cerebrovasculares 2021–2023, MINSAL, marzo 2025 (datos DEIS)](https://estrategia.minsal.cl/wp-content/uploads/2025/10/Boletin-CV-31032025.pdf) |
| Las 9 condiciones del PSCV y la definición de abandono | [Manual REM 2026 Serie P, DEIS/MINSAL, REM-P4 Sección A, pp. 77-78](https://repositoriodeis.minsal.cl/ContenidoSitioWeb2020/REM/2026/SERIE/MANUALREMP2026Version1.1.pdf) |
| Población bajo control y comorbilidad | [DIPRES, Informe Final de Evaluación, Programa Fondo de Farmacia (FOFAR), MINSAL, 2018, Cuadros 5, 7 y 10](https://www.dipres.gob.cl/597/articles-177366_informe_final.pdf) |
| Lineamientos de rescate de inasistentes | [Ord. C51 N° 4156, Subsecretaría de Redes Asistenciales, 27-12-2021](https://redcronicas.minsal.cl/wp-content/uploads/2024/12/ORD-4156-lineamientos-de-rescate-de-usuarios-inasistentes-para-PSCV.pdf) |
| Riesgo cardiovascular por nivel educacional | [ENS 2016–2017, Segunda entrega de resultados, Depto. Epidemiología MINSAL](https://epi.minsal.cl/wp-content/uploads/2019/01/2%C2%BA-Resultados-ENS_DEPTO.EPIDEMIOLOGIA.MINSAL.14.01.2019.pdf) |
| Requisitos de acceso al Fondo de Farmacia | [MINSAL — FOFAR](https://www.minsal.cl/fofar/) |
| Garantías GES y copago | [ChileAtiende, ficha 2464 — Plan AUGE-GES](https://www.chileatiende.gob.cl/fichas/2464-plan-auge-ges) |

---

## Normativa base

- **Ley 20.584** — derechos y deberes del paciente, y reserva de la ficha clínica.
- **Ley 19.628** — protección de la vida privada y tratamiento de datos personales (vigente hasta diciembre de 2026).
- **Ley 21.719** — nueva ley de protección de datos personales, con vigencia el 1 de diciembre de 2026 y creación de la Agencia de Protección de Datos.
- **Ley 19.813** — asigna incentivos financieros por cumplimiento de metas sanitarias en atención primaria, entre ellas la cobertura efectiva de hipertensión y diabetes.
- **Ord. C51 N° 4156 (27-12-2021)**, Subsecretaría de Redes Asistenciales — lineamientos de rescate de personas inasistentes a controles del PSCV.

> **Hilo no recolecta datos personales.** El sitio no tiene ningún campo de texto: no existe `<input>` ni `<textarea>` en ninguna pantalla. Por diseño no hay superficie por donde ingrese un dato identificable, así que no hay tratamiento de datos personales que regularizar. Lo único que el navegador recuerda —la condición elegida y el avance— vive en memoria de sesión, y hay un control visible para borrarlo en el pie de cada pantalla.

---

## Nota sobre el rigor de estas cifras

Todas las cifras de este documento fueron verificadas contra su fuente primaria: se abrió el documento, se leyó el número y se confirmó el denominador y el año.

Deliberadamente **no usamos** algunas cifras que circulan en prensa y que habrían sido convenientes, porque no resistieron esa verificación. Entre ellas, "2,4 millones de personas en lista de espera" —sin fuente primaria localizable— y "el 65% de la población bajo control tiene más de un diagnóstico" —una frase que está literal en el informe DIPRES pero cuya fórmula es matemáticamente inválida, y que reemplazamos por el ratio de 1,65 diagnósticos por persona, que prueba lo mismo y es inatacable.

El detalle completo, con las cifras rechazadas y el motivo de cada rechazo, está en el repositorio: `docs/cifras-pscv.md`.
