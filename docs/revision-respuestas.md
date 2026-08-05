# Revisión de respuestas — preguntas abiertas

Se tomaron las 19 respuestas escritas en [preguntas-abiertas.md](preguntas-abiertas.md) y se hicieron tres cosas: (1) investigar lo que las respuestas delegaban —agendamiento, adoptantes y competidores, apoyos estatales, competencia y línea base—; (2) verificar cada hallazgo abriendo la URL o descargando el archivo, descartando todo lo que no resistió; (3) auditar cada respuesta desde cuatro lentes: jurado del Lab, revisor de cumplimiento, medicina familiar/APS y lead de producto con día y medio de plazo. El criterio único de la auditoría fue: **¿esta respuesta aguanta una pregunta de seguimiento en vivo, y existe en el código de `apps/app-web` o solo en el guion?** Este documento se lee **al lado** de `preguntas-abiertas.md`, no lo reemplaza.

**Leyenda de verificación** (consistente con [catalogo-apoyos.md](catalogo-apoyos.md)): 🔴 sin verificar / refutado · 🟡 verificado parcialmente · ✅ verificado con fuente abierta

---

## Veredicto en una tabla

Calidad **consensuada** entre los 4 lentes. Cuando discrepan, se toma la más severa y se anota la discrepancia.

| ID | Pregunta | Calidad | Accionable en una línea | Prioridad |
|---|---|---|---|---|
| **A1** | Agenda con instituciones | débil | Declarar **derivación asistida** y borrar "coordinamos hora con especialistas" (pitch.md L44). | alta |
| **A2** | Quién es el adoptante | débil ¹ | Elegir **solo Caja La Araucana** para el cierre; Mediclic únicamente como canal a Los Andes/Los Héroes. | alta |
| **A3** | Qué se demuestra en vivo | ausente | Go/no-go **hoy con hora tope** sobre lectura de documento; si no va, el momento demo es el streaming de Claude. | alta |
| **A4** | Consentimiento y documentos | débil | Escribir quién prepara el sintético, política de no persistencia y pantalla de consentimiento. | alta |
| **A5** | Profesional de salud | aceptable ² | Asignar a Patricio Pacheco las respuestas clínicas (C5, D4) y su profesión en la ficha de impacto. | media |
| **B1** | Persona de apertura | ausente | Aprobar el caso compuesto "Marisol" con placa en pantalla y sin ninguna cifra clínica. | media |
| **B2** | Nombre del producto | ausente | Decidir hoy o congelar "Proyecto Continuidad". No cambiarlo después de grabar. | baja |
| **B3** | Apoyos estatales | aceptable | Reemplazar `apoyos.ts` con citas verificadas, eliminar la entrada de Cruz Verde y usar la frase exacta de PACAM. | alta |
| **B4** | Línea base | ausente | Adoptar la respuesta honesta: no hay base pública; el instrumento es **REM‑P4**; la línea base es entregable del piloto. | alta |
| **B5** | Por qué ahora | débil | Cambiar "aumento de casos" (sin fuente) por Decreto 29/2025 (24 h) + Ley 21.719 (1‑dic‑2026). | media |
| **C1** | Canal de recordatorios | aceptable ³ | La decisión es correcta: borrar de pitch.md los 4 canales (L44) y el KPI "Mix de canal". | alta |
| **C2** | Quién sube documentos | débil ⁴ | Resolver la contradicción con `papeles/[condicion].astro`: o hay subida con consentimiento, o se corrige pitch.md L42. | alta |
| **C3** | Sin smartphone | débil | Dejar de decir "todos tienen celular": diseñamos para el 42 %. URL tecleable + hoja imprimible. | alta |
| **C4** | Dónde termina el producto | ausente | Frase puente de 15 s: agentes 4 y 5 "diseñados, no construidos". Cero código. | media |
| **C5** | Síntoma de alarma | débil | `extraerOpciones()` publica sin filtro lo que escribe Claude: filtro determinista + pantalla terminal, hoy. | alta |
| **D1** | Cómo saben que fue | aceptable | No‑respuesta cuenta como no‑asistencia; separar CSAT del indicador; declarar el sesgo antes de que lo pregunten. | alta |
| **D2** | Diferenciación | ausente | Memorizar un solo eje: quién activa el contacto y en qué minuto. Frase ancla + Formulario Constancia GES. | alta |
| **D3** | Sostenibilidad | ausente | La Caja **no** captura el ahorro hospitalario: retención + promesa ya hecha + exposición crediticia. | alta |
| **D4** | Si Claude se equivoca | ausente | Ficha campo por campo con cita textual, campos `nullable`, sin calendario hasta que la persona confirme. | alta |

**Discrepancias entre lentes:**
1. **A2** — tres lentes la dan *aceptable*; APS la baja a *débil* porque ninguno de los tres adoptantes controla la prestación: la atención de DM2/HTA ocurre en APS pública o isapre, así que la Caja financia el acompañamiento pero nunca ve la asistencia al control.
2. **A5** — tres lentes la dan *sólida*; APS la baja a *aceptable*: un profesional listado y mudo no aporta la credibilidad que se le pide al equipo.
3. **C1** — tres lentes la dan *sólida* (es una decisión clara y honesta); APS la baja a *aceptable*: un recordatorio por web no es un recordatorio, nadie reabre una página a los tres meses.
4. **C2** — tres lentes *aceptable*; cumplimiento la baja a *débil*: un documento médico subido es dato sensible de salud (19.628 art. 10, 20.584, 21.719) y hoy el repo tiene dos definiciones opuestas del producto.

---

## Las 5 cosas que hay que arreglar hoy

### 1. Borrar del pitch las tres promesas que no corren — **15 minutos**

**Qué está mal.** `docs/pitch.md` líneas 42‑44 prometen, en el mismo párrafo, tres cosas que hoy no existen:
- "Claude los lee y arma su calendario" → no hay endpoint de lectura de documentos en `apps/app-web` (solo `src/pages/api/chat.ts`).
- "Desde ahí coordinamos hora con especialistas, públicos y privados" → ningún sistema chileno de agendamiento es integrable sin convenio (ver A1).
- "recordatorios por SMS, correo, WhatsApp o Telegram" → C1 ya decidió que la demo es solo web. La tabla de KPIs nivel 1 repite el "Mix de canal" de cuatro canales.

**Qué hacer.** Editar las tres líneas y eliminar la fila "Mix de canal" de la tabla de nivel 1. Es una contradicción que un juez detecta **leyendo la slide**, sin preguntar nada. Hacerlo antes de escribir una sola línea de código.

### 2. Filtro determinista de alarma + pantalla terminal — **1 hora**

**Qué está mal.** La respuesta C5 dice "todo el sistema conversacional es vía botones", pero `src/pages/api/chat.ts` → `extraerOpciones()` (≈línea 206) toma las opciones **tal como las escribió Claude**, las limpia, las corta a 28 caracteres y las renderiza **sin filtro de contenido**. Nada impide que en vivo aparezca un botón que describa un síntoma. El propio `SYSTEM_PROMPT` ya contempla el caso ("solo mencionas urgencia si la persona describe una emergencia"), lo que contradice el guardarraíl de `AGENTS.md`. Es la única de las 19 donde el fallo es **observable en pantalla delante del jurado** y cruza la regla dura 3.

**Qué hacer.** (a) En `extraerOpciones()`, antes de devolver: cada opción pasa por una lista de léxico de alarma; si hace match, no se emite como botón conversacional sino como `{tipo:"derivacion"}`. (b) Botón fijo "Me siento mal ahora" al pie de toda pantalla. (c) Pantalla terminal renderizada con `AvisoPagina.astro`, que ya existe y ya tiene `role="alert"`. (d) Endurecer la línea de urgencia del `SYSTEM_PROMPT`.

### 3. Go/no-go de A3 + D4, con hora tope — **decisión hoy; 6‑10 h si va**

**Qué está mal.** El pitch vende "Claude lee tu documento y arma tu calendario" como su momento más fuerte y su prueba de que Claude es el motor. No existe — y el código construido **declara lo contrario**: `src/components/BloqueDocumentos.astro` y `src/pages/papeles/[condicion].astro` dicen textualmente que "la web LISTA papeles. No los guarda, no los fotografía y no los sube. Guardarlos sería PII y es causal de descalificación". No es una feature pendiente: es una decisión de arquitectura que habría que revertir.

**Qué hacer.** Fijar una hora tope hoy. **Si va:** `/api/leer-documento.ts` con tool de campos `nullable`, imagen en memoria y nunca escrita a disco, sin loguear contenido, más la ficha de confirmación de D4 (que no es un extra: es lo que hace defendible a A3). **Si no va:** mover el momento demo al streaming de Claude en la conversación —que sí corre y sí prueba el motor— y reescribir el paso 3 como "te decimos qué papeles te van a pedir", que es lo que la app hace de verdad. Lo que no es opción es llegar al video sin haber elegido.

### 4. Arreglar `src/lib/apoyos.ts` con citas verificadas — **1‑2 horas**

**Qué está mal.** Los seis apoyos navegables son la parte más terminada del producto, pero `apoyos.ts` declara en su propio comentario que ninguna entrada fue contrastada contra fuente oficial, e incluye un "Convenio de crónicos — Cruz Verde" cuya fuente apunta a fonasa.cl: **es una atribución cruzada mostrada en pantalla**, exactamente lo que prohíbe la regla dura 4.

**Qué hacer.** Reemplazar el contenido con las citas verificadas (ver sección B3 más abajo), eliminar la entrada de Cruz Verde hasta verificarla, y corregir el matiz de FOFAR: el requisito de "controles al día" es de PACAM y de un subprograma acotado de FOFAR, no del FOFAR general.

### 5. Cerrar las seis decisiones que cuestan cero horas de código — **2 horas de conversación**

**Qué está mal.** De las 19 respuestas, 8 son "dame propuestas" o "te lo doy después". **Seis de esas ocho no requieren programar nada**: A2 (elegir un adoptante), B1 (aprobar a Marisol), B4 (respuesta honesta de línea base), C4 (frase puente), D2 y D3 (memorizar). Mañana es día de grabar.

**Qué hacer.** Sentarse hoy con la sección "Propuestas listas para usar" de este documento y aprobar o rechazar cada una. Las otras dos (A3 y B4 en su versión con dato) son las que duelen y ya están cubiertas arriba.

---

## Lo que investigamos (respuestas a lo que pediste)

### A1 · Agendamiento

**✅ CONFIRMADO — El activo real: registro nacional de establecimientos del MINSAL.** Descargado y contado directamente sobre el archivo.

| Métrica | Valor |
|---|---:|
| Registros totales en el archivo | 5.717 |
| Vigentes en operación habitual | 5.303 |
| Cerrados | 414 |
| Comunas con al menos un establecimiento vigente | 344 |
| Establecimientos públicos vigentes | 3.073 |

Desglose de **vigentes** relevante para APS: 1.114 Postas de Salud Rural · 607 CESFAM · 300 CECOSF · 232 SAPU · 228 hospitales · 173 Servicios de Urgencia Rural · 102 SAR. **338 comunas** tienen al menos un CESFAM, CECOSF o posta rural vigente.

- Licencia: **Creative Commons CCZero** (`license_id: cc-zero`, verificado vía `package_show`). Metadatos actualizados 2026‑08‑05.
- Fuente: <https://datos.gob.cl/dataset/establecimientos-de-salud-vigentes>
- API: <https://datos.gob.cl/api/3/action/datastore_search?resource_id=2c44d782-3365-44e3-aefb-2c8b8363a1bc>

> ⚠️ **Tres correcciones obligatorias antes del pitch.** (1) El CSV tiene **33 campos, no 34**. (2) Las cifras de completitud sobre **vigentes** son **3.578 con teléfono y 5.206 con lat/lon**; los valores 3.805 y 5.272 están calculados sobre los 5.717 totales e incluyen los 414 cerrados. Decir "5.303 vigentes… 3.805 con teléfono" mezcla dos universos y es detectable en un minuto con el CSV abierto. (3) De los 607 CESFAM vigentes, **548 tienen teléfono publicado**.

**✅ CONFIRMADO — Lo que el Estado NO publica.** Verificación negativa reproducida: de los 33 campos del CSV, ninguno contiene horario de atención (búsqueda case‑insensitive de "horari": cero resultados). No existe fuente pública nacional de horarios de APS, de disponibilidad de cupos ni de listas de espera por establecimiento. Los horarios están dispersos en sitios municipales (ejemplo verificado: <https://vitacura.cl/salud/cesfam/horario-atencion/>).

**✅ CONFIRMADO — El canal estatal que cierra el ciclo: Salud Responde.** Ficha oficial <https://www.chileatiende.gob.cl/fichas/2467-salud-responde>, citas textuales:
- "Permite acceder a un servicio telefónico compuesto por médicos, enfermeros, enfermeras, matrones y matronas del Ministerio de Salud (MINSAL)."
- "El servicio está disponible durante todo el año, las 24 horas del día."
- "**Lugares y horarios**: orientación sobre temas administrativos, que incluyen direcciones y horarios de los centros de salud, y farmacias de turno en todo Chile."
- Teléfono **600 360 77 77**; número corto 4141 publicado en <https://saludresponde.minsal.cl/>.

**✅ CONFIRMADO — Otros datasets MINSAL (10 en total, vía API).** `Atenciones de urgencias respiratorias` 2026‑08‑05 · `Establecimientos de Salud` 2026‑08‑05 · `Defunciones por semana epidemiológica` 2026‑08‑05 · `Indicadores de hospitalización` 2026‑07‑25 · `Notificaciones ENO` 2026‑07‑22 · `ENCAVI 2023‑2024` 2025‑08‑12 · `Farmacias en Chile` 2024‑09‑24 · ⚠️ `Atenciones de urgencia de la red pública` **2024‑03‑11, desactualizado — no citarlo como fuente viva**. Fuente: <https://datos.gob.cl/api/3/action/package_search?fq=organization:ministerio_de_salud>

**Guion del bloque de agenda (literal):**

> "**Hoy no agendamos: derivamos con precisión.** Le decimos a la persona exactamente a qué establecimiento de su comuna ir, con qué dirección y teléfono, qué pedir y con qué documento — usando el registro oficial del MINSAL, licencia CC0, actualizado ayer, que cubre las 344 comunas del país. El horario y el cupo no están en ningún dato abierto nacional, así que los cierra Salud Responde, el canal estatal que ya existe y opera 24/7. El agendamiento automático requiere convenio con RAYEN o con el servicio de salud dueño del dato."

#### 🟡 Parcial y 🔴 refutado — A1

- 🟡 **RAYEN.** Sobrevive: rayensalud.com dice literal "presente en más del 76 % de los establecimientos de Atención Primaria del país" y "somos socios fundadores del Capítulo Chileno HL7". **Es autodeclaración comercial del proveedor** — atribuirla siempre ("Rayen declara en su sitio"). 🔴 Refutado el "40 de las 52 comunas de la RM": el artículo citado no contiene esa cifra. 🔴 URL rota del Manual Citas RAYEN (saludtarapaca.gob.cl, HTTP 000).
- 🟡 **SIDRA / TrakCare.** Sobrevive vía <https://www.gerencia.cl/transformacion-digital/proyecto-sidra-conectando-en-linea-a-la-salud-publica-en-chile-con-trakcare-de-intersystems/>: Coquimbo "el primero del país en integrarse". Y <https://www.saludoriente.cl/websaludoriente/?p=3329> (**15 de octubre de 2020, hay que decir la fecha si se cita**): "integración de **datos demográficos** entre hospitales y APS", Rayen en seis de las ocho comunas del SSMO. 🔴 Refutada la descripción de módulos atribuida a minsal.cl/SIDRA/: esa página es una entrada de 2015 que no la contiene. Los cinco módulos priorizados reales son Agenda de Recursos, Referencia y Contrarreferencia, Dispensación de Fármacos, Registro de Población en Control y Registro de Atenciones de Urgencia.
- 🔴 **Hospital Digital — REFUTADO como afirmación en presente.** `hospitaldigital.gob.cl` **no tiene registro DNS tipo A**, solo MX de Outlook. El sitio no existe. Toda la evidencia es de 2019 y esa nota declara una **meta** ("esperamos que de aquí a fin de año el 75 % de los Cesfam…"), no un logro. `portalpaciente.minsal.cl` responde 200 pero es una SPA vacía: ninguna de sus funcionalidades está verificada. **No nombrar el dominio en escenario.**
- 🟡 **Doctoralia / Docplanner.** Sobrevive el núcleo técnico: "Docplanner Integrations API (1.11.0)" con Facilities, Doctors, Calendars y Bookings (create, cancel, move, confirm) en <https://integrations.docplanner.com/docs/>. Restricción textual: *"API access is limited to authorized Docplanner customers"* y *"Each partner is granted access only to resources for clinics or customers who have provided express authorization"*. 🔴 Refutado "el marketplace más grande de Chile" y 🔴 **cualquier cifra de tamaño en Chile**: doctoralia.cl solo publica cifras globales del grupo.
- 🟡 **I‑MED / Mimed.** Sobrevive el menú de productos vía <https://www.imed.cl/>. 🔴 URL rota: `imed.cl/personas/mimed.html` (404). No verificado que Mimed integre ficha clínica ni notificación GES. **No ponerlo en el pitch principal.**
- 🟡 **FHIR / Núcleo de Interoperabilidad de Datos.** Existe y declara "NID ‑ MINSAL (v0.4.7: STU1 Draft)" *"based on FHIR (HL7® FHIR® Standard) R4"* (<https://interoperabilidad.minsal.cl/fhir/ig/nid/0.4.7/StructureDefinition-MINSALPrestadorOrganizacional.html>). **Matiz obligatorio:** la página "Estándares y Perfiles" NO consagra FHIR R4 como estándar único — lo lista junto a DICOM, SNOMED‑CT, LOINC y otros, y dice que *"será el comité técnico el encargado de definir cuáles serán los estándares más adecuados"*. Decir "el MINSAL adoptó FHIR R4" es más fuerte que la fuente. Proyectos publicados: solo dos, Tiempos de Espera Interoperable (`/fhir/ig/tei`) y Receta Electrónica Interoperable (`/fhir/ig/snre`). 🔴 Refutada la guía de "Atención de Urgencia" (no existe) y la URL `build.fhir.org/ig/Minsal-CL/SIGTEv2-IG/` (404).
- 🔴 **Geoportal / capa IDE — REFUTADO.** El hallazgo afirmaba "n=5.295 vigentes al 12 de junio de 2026"; la ficha citada dice literal "al 12 de febrero de 2026… (n=5.159)". Cifra y fecha atribuidas a una fuente que dice otra cosa. **Se elimina, y con ella el argumento de "respaldo cruzado".** El CSV de datos.gob.cl ya trae lat/lon y sí tiene licencia CC0.
- 🟡 **datosabiertos.fonasa.cl.** El portal existe y carga (el 403 previo era bloqueo por user‑agent). Es WordPress, **no CKAN**. Declara "Datos actualizados con fecha 23 de julio de 2026". 🔴 Refutado que publique bases GRD de 65 hospitales y 🔴 refutado que exponga una API. **No usarlo en el bloque de costo evitado.**

---

### A2 · Adoptantes y competidores

**✅ CONFIRMADO — Tamaño de las cuatro cajas.** Planilla oficial SUSESO, último mes con datos: **mayo 2026**. Descargada y verificada dato a dato: `articles-19331_archivo_01.xlsx`, enlazada desde <https://www.suseso.gob.cl/608/w3-article-19331.html>

| CCAF | Trabajadores | Pensionados | **Total afiliados** | Empresas |
|---|---:|---:|---:|---:|
| Los Andes | 3.883.811 | 413.825 | **4.297.636** | 54.751 |
| **La Araucana** | 1.135.591 | **233.332** | **1.368.923** | 8.501 |
| Los Héroes | 484.570 | **636.252** | **1.120.822** | 9.222 |
| 18 de Septiembre | 262.354 | 178.800 | **441.154** | 7.544 |
| **TOTAL** | 5.766.326 | 1.462.209 | **7.228.535** | 80.018 |

Lecturas que se sostienen: Los Andes es **3,14×** La Araucana en afiliados y **6,4×** en empresas. **Los Héroes tiene la mayor base de pensionados del sistema (636.252)**, más que Los Andes, con un cuarto de sus afiliados totales.

> ⚠️ Los "5 millones de beneficiarios" que circulan en prensa son **cobertura potencial extendida** (el afiliado puede sumar 3 personas), **no afiliados**. No mezclarlas.

**✅ CONFIRMADO — Son cuatro cajas, no cinco.** CCAF Gabriela Mistral fue absorbida por Los Héroes mediante fusión por incorporación, **Decreto 103 del Ministerio del Trabajo y Previsión Social, publicado en el Diario Oficial el 30 de noviembre de 2018** (escrituras públicas del 16 de noviembre de 2018), "absorbiendo ésta a aquélla, sucediéndola en todos sus derechos y obligaciones". Fuente: <https://www.tributariolaboral.cl/610/w3-article-151119.html>. *Ya se puede afirmar en el pitch con la cita normativa.*

**✅ CONFIRMADO — Dónde está el dinero de la Caja.** SUSESO, textual: "El monto total de créditos sociales otorgados en el año 2025 por las cajas de compensación ascendió a **M$ 1.380.191.822** de pesos", "un **23,7 %** más que el año anterior", y "existen cuatro cajas de compensación que reúnen a cerca de **7,5 millones** de personas trabajadoras y pensionadas afiliadas". Fuente: <https://www.suseso.gob.cl/605/w3-article-774153.html>

> 🔴 **Límite duro:** la correlación entre descompensación crónica y morosidad del crédito social **no tiene fuente pública**. Se plantea como hipótesis a validar en el piloto, **nunca como cifra**.

**✅ CONFIRMADO — Sirak no tiene capa digital.** Su propio sitio lista "**Telemedicina (próximamente)**" y no menciona telemonitoreo ni gestión de pacientes crónicos. Verificados: casa central Armando Carrera 5239, Ñuñoa; atención 24 horas; hospitalización domiciliaria, enfermería a domicilio, rehabilitación integral, visitas médicas programadas y traslados en ambulancia; clientes FONASA, Consalud, MasVida, BioNet, Santander, Larraín Vial y BCI; CEO Álvaro Reyes, director médico Dr. Daniel Mora. Fuente: <https://www.sirak.cl/quienes-somos/>

**✅ CONFIRMADO — SURA (auspiciador del Lab) ya vende un programa de crónicos, operado por MediSmart.** Verificado en <https://seguros.sura.cl/complementarios/telemedicina>: programa de salud integral sin costo para **hipertensión, obesidad y diabetes** con "acompañamiento y seguimiento específico"; "Atención médica general disponible las 24 horas del día, los 7 días de la semana, sin necesidad de agendamiento previo"; 11 especialidades sin costo más 11 a costo preferente; "Descarga 13 tipos de exámenes médicos sin la necesidad de realizar una consulta médica". Los enlaces de acceso apuntan a `segurossura.medismart.live`.

**✅ CONFIRMADO — El gremio de hospitalización domiciliaria.** Diario Financiero, jueves 23 de febrero de 2023: socias fundadoras Medic Home, Aconcagua, Peter Swuan, **Sirak**, San Juan de Dios y Teveuci; preside Diego Hurtado; 3.200 pacientes en 2022 (60 % adultos, 40 % niños); 800 pacientes crónicos de larga estadía; 64.000 días‑cama liberados; 2.600 camas; **400 pacientes por millón de habitantes en Chile frente a cuatro mil en España**. Fuente: <https://www.df.cl/empresas/salud/empresas-de-hospitalizacion-domiciliaria-crean-su-primera-asociacion>

#### 🟡 Parcial y 🔴 refutado — A2

- 🔴 **EL ERROR MÁS GRAVE: Mediclic NO es el proveedor de La Araucana.** El programa "Tu Salud Más Cerca" declara cinco aliados ejecutores: **Medismart, Integramédica, Búho, T Salud y Happ**. Mediclic no aparece. En consecuencia quedan refutados "un cliente, tres cajas" y los "~6,8 millones de afiliados combinados". **Solo Los Andes y Los Héroes (≈5,4 M afiliados) son clientes verificados de Mediclic.** Con gente de La Araucana, Mediclic y SURA en la sala, este error es visible al instante.
- 🔴 Mediclic se autodeclara "la primera plataforma de telemedicina acreditada por Fonasa", pero **no figura** en el listado del Sello de Calidad de Telemedicina de CENS (<https://cens.cl/sello-calidad-soft-telemedicina/>), donde sí están Medismart, RedSalud, Bupa y Accuhealth. **No repetir esa acreditación como hecho.**
- 🟡 **"Tu Salud Más Cerca" — cambiar la fuente.** La página oficial del beneficio es una SPA de 3.730 bytes sin contenido verificable. Lo verificado textual está en la prensa del lanzamiento (2024): "descuentos en medicamentos y **acompañamiento personalizado para pacientes crónicos con un geriatra**" y "una plataforma tecnológica para monitoreo de salud personal" (<https://infogate.cl/2024/04/mas-de-4-millones-de-personas-se-podran-beneficiar-con-nuevo-programa-de-salud-de-la-araucana/>). El caso de Pacto Global confirma telemedicina sin costo, 3 beneficiarios adicionales, medicamentos 33 % más baratos, 50 % BUPA / 60 % Integramédica y estaciones híbridas en **Maipú, Temuco y Chillán** atendidas por TENS. **El vacío es el hallazgo: ninguna fuente describe un protocolo de seguimiento de crónicos.**
- 🟡 **Telemedicina commoditizada — son tres cajas, no cuatro.** Verificado: Los Andes (Mediclic, copago $0, tope de bonificación **$6.690** —el valor $6.580 no aparece en la fuente—, "sin límite de atenciones", vigente hasta 31‑12‑2026), Los Héroes (Mediclic, desde $990; salud mental desde $2.990) y La Araucana (Medismart, vía prensa). 🔴 Refutado que Caja 18 de Septiembre tenga telemedicina: ninguna URL lo menciona. Su modelo es de **reembolso**: "un tope anual 3,0 UF por cada afiliado y cada una de sus cargas familiares", plazo "hasta 120 días desde la emisión del bono" (<https://www.caja18.cl/trabajadores/salud/reembolso-red-de-prestadores/>).
- 🟡 **AccuHealth — corrección grave de tiempo verbal.** El convenio FONASA – SSMSO fue el **lanzamiento de un piloto en noviembre de 2014** en el Cesfam Flor Fernández de La Pintana, $120 millones, cerca de 2.000 pacientes (la nota vive bajo la ruta `Old_Noticias`). **No hay evidencia de vigencia en 2026.** Hablar siempre en pasado y con fecha. 🔴 La URL del estudio en accuhealth.cl devuelve 404; el estudio real es *CES Medicina, 2019*, **cualitativo**: 46 participantes en 10 grupos focales. El dato de "377 pacientes DM2 2013‑2014 con mejoras en HbA1c" es un antecedente citado en su introducción, no un resultado propio.
- 🟡 **Hospital Digital del MINSAL como competidor público.** Confirmado textual: "el Departamento de Salud Digital entrega soluciones de telemedicina a los **29 Servicios de Salud del país**"; el flujo asincrónico es **médico‑a‑médico** ("el paciente acude a un médico u odontólogo general de la APS o de un Hospital, quien puede derivarlo a un especialista"), respuesta en "un plazo promedio de cinco días"; especialidades incluyen literalmente Dermatología, Nefrología, **"Diabetes 2"**, Geriatría, Patología oral y Ortodoncia (<https://portalsaluddigital.minsal.cl/telemedicina-asincronica/>). 🔴 Corrección: la modalidad sincrónica apoya a profesionales "mayoritariamente **TENS**", no enfermeras. 🔴 Refutado que "la teleconsulta ya está en el arancel FONASA": se descargó el PDF completo del Programa Nacional de Telesalud y la palabra "arancel" no aparece ni una vez.
- 🔴 Refutados por URL inexistente: `convenios.laaraucana.cl` (no resuelve en DNS) y `achisad.cl` (no resuelve en DNS).
- 🔴 Refutado "HMC, más de 30 años": Empresas Banmédica dice "21 años de presencia en el mercado" y hmc.cl dice "más de 25 años". Sí verificado: "Somos la empresa líder en hospitalización domiciliaria" y "más de 75 pacientes hospitalizados al día".
- 🔴 Refutados los atributos de Reservo ("empresa chilena desde 2015", "certificación Fonasa y CENS"): no aparecen en reservo.cl. 🔴 RedSalud, Clínica Santa María y MEDS se nombraban sin URL: no nombrarlos.

---

### B3 · Apoyos estatales (ChileAtiende)

La decisión ya está tomada ("sí entra") y es el argumento más potente disponible: **la continuidad ya es requisito de acceso a beneficios.** Pero viene con la trampa de regla 4 más cara del proyecto.

**✅ La frase segura, verificada, para el pitch:**

> "El FOFAR entrega medicamentos a la población bajo control en atención primaria, y el PACAM exige tener los controles de salud al día, incluido el control cardiovascular."

**🟡 Fuentes a citar en `apoyos.ts`:**
- **PACAM** — ficha ChileAtiende **15622**. 🟡 Confirmar la URL exacta antes de imprimirla en pantalla.
- **FOFAR** — Orientación Técnica FOFAR 2023, MINSAL. 🟡 Confirmar la URL del PDF vigente.
- **GES** — Decreto Supremo N°29/2025 MINSAL, **Diario Oficial N°44.316 del 4 de diciembre de 2025**: fija inicio de tratamiento en **24 horas desde la confirmación diagnóstica** para HTA y DM2.
- **PSCV** — Orientación Técnica PSCV 2017 (MINSAL): ingreso lo hace el médico (p. 22); Flujograma 1 con control de enfermera a las **2‑4 semanas**; **abandono a los 11 meses 29 días**; "los protocolos de rescate deberán ser desarrollados por cada establecimiento según los recursos disponibles".

#### 🔴 Prohibiciones — B3

- 🔴 **"Si faltas a un control pierdes el GES" es FALSO.** La OT PSCV 2017 (p. 47) establece que la garantía es **de por vida**. Prohibido en el guion.
- 🔴 **"Si faltas pierdes tus remedios" es impreciso.** El requisito literal de "controles de salud al día" es de **PACAM** y de un **subprograma acotado de FOFAR** (60+ con dependencia severa, ELEAM, Centro Diurno SENAMA), **no del FOFAR general**. Un jurado que abra el PDF encuentra la frase en otro contexto.
- 🔴 **Eliminar de `apoyos.ts` la entrada "Convenio de crónicos — Cruz Verde"**: su campo de fuente apunta a fonasa.cl. Atribución cruzada en pantalla.
- ⚠️ **Matiz de alcance:** FOFAR y PACAM son beneficios de **APS pública / FONASA**. No aplican a un afiliado de isapre — lo que choca de frente con el argumento comercial de A2/D3. Decirlo antes de que lo pregunten.

---

### D2 · Competencia

El eje de comparación es uno solo, y no es funcionalidades: **quién activa el contacto y en qué minuto.** Comparando funcionalidades siempre se pierde ("eso ya lo hace X").

**✅ CONFIRMADO — Lo que hay hoy en el minuto del diagnóstico: el Formulario de Constancia de Información al Paciente GES.** Es el único instrumento y es puramente administrativo. Lo que el paciente firma dice textualmente:

> "Tomo conocimiento que tengo derecho a acceder a las Garantías Explícitas en Salud, en la medida que me atienda en la red de Prestadores que asigne el Fonasa o la Isapre, según corresponda."

No explica la enfermedad, no indica controles, no contiene calendario. Fuente: <https://www.superdesalud.gob.cl/app/uploads/2024/05/formulario-paciente-ges.pdf>

**✅ CONFIRMADO — El resto del eje.** Salud Responde se activa **cuando el paciente llama** (ficha ChileAtiende 2467, ver A1). El Hospital Digital del MINSAL conecta **profesional con profesional** y requiere que alguien derive. El gestor de citas del PSCV es herramienta del CESFAM y quedó como recomendación condicionada a "los centros que cuenten con sistemas informatizados" (OT PSCV 2017, p. 28); el rescate del paciente perdido no tiene estándar nacional y el abandono se define recién a los 11 meses 29 días.

**Refuerzo normativo (usar solo si sobra tiempo):** el propio GES fija inicio de tratamiento en 24 horas desde la confirmación diagnóstica (Decreto Supremo N°29/2025 MINSAL, DO N°44.316 del 4‑12‑2025). La ley ya definió que la ventana es de horas.

#### 🔴 Prohibiciones — D2

- 🔴 **No nombrar `hospitaldigital.gob.cl`**: el dominio no resuelve. Si un jurado lo tipea, se cae la credibilidad en diez segundos. Decir "la Unidad Hospital Digital del MINSAL" y, si piden fuente, `portalsaluddigital.minsal.cl`.
- 🔴 **No decir "Hospital Digital no agenda nada"**: el informe DIPRES aclara que "si se requiere control, el profesional HD agenda hora para el control del paciente y cierra el caso". La formulación segura es "**cierra el caso y no hace seguimiento posterior**".
- 🔴 **La app de FONASA no está verificada.** Si el jurado la nombra, **no describirla**: responder por el eje.
- 🔴 **Ninguna cifra de tamaño de Doctoralia en Chile** y ninguna cifra de población bajo control PSCV.

---

### B4 / B5 · Línea base y "por qué ahora"

**✅ CONFIRMADO — El instrumento oficial existe y se llama REM‑P4.** Se descargó el manual y se extrajo su texto: el índice contiene literal "REM‑P4 POBLACIÓN EN CONTROL PROGRAMA DE SALUD CARDIOVASCULAR (PSCV)", con "SECCIÓN A: PROGRAMA SALUD CARDIOVASCULAR (PSCV)" y "SECCIÓN C: VARIABLES DE SEGUIMIENTO DEL PSCV AL CORTE", y trata explícitamente la "Enfermedad Cardiovascular (DM/HTA)" — el alcance exacto del MVP. Documento: *Manual Resumen Estadístico (REM) 2026 Serie P, versión 1.1*, Departamento de Estadística e Información en Salud, División de Planificación Sanitaria, MINSAL.

<https://repositoriodeis.minsal.cl/ContenidoSitioWeb2020/REM/2026/SERIE/MANUALREMP2026Version1.1.pdf>

> 🔴 **Solo está verificado el MANUAL (el instrumento). NO existe verificada una base descargable con valores por comuna** — el repositorio devolvió 403 al intentar listarlo. **No citar ninguna cifra de PSCV en el pitch.**

**🔴 PROHIBIDO — no usar el 54 % / 35 % como línea base.** Esa cifra es **adherencia farmacológica antihipertensiva estimada** en un documento de 2017 sobre estudios de 2013. No es asistencia a controles y no cubre diabetes. Usarla como línea base es exactamente la sustitución que prohíbe la regla dura 4.

**B5 — el "por qué ahora" verificable.** 🔴 Eliminar "aumento de casos": es una afirmación epidemiológica sin fuente. Reemplazar por dos hechos que no requieren cifras nuevas:
1. Recién ahora un modelo lee un documento fotografiado y mal encuadrado sin plantilla.
2. La **Ley 21.719** entra en vigencia el **1 de diciembre de 2026** y obliga a rediseñar el manejo de datos de salud.
3. (Opcional, más duro) El GES ya fijó la ventana en horas — Decreto Supremo N°29/2025 — y la OT PSCV dejó el recordatorio de citas como recomendación **solo para centros informatizados**. La ventana normativa existe y la herramienta quedó opcional.

🔴 **PENDIENTE** — costo unitario en Chile de una hospitalización por descompensación de DM2 o HTA (canasta GES, arancel FONASA o costo isapre). Sin fuente. **No inventar un número, ni siquiera "del orden de".** Los copagos que publica Supersalud corresponden a prestaciones puntuales, no a un episodio.

---

## Propuestas listas para usar

### B1 · La persona (caso compuesto, declarado como tal)

**MARISOL, 58 años.** Puente Alto. Vende verduras en la feria libre, miércoles y sábados; arma el puesto a las siete de la mañana. Vive con su hija y su nieto de 6. Diagnóstico de diabetes tipo 2 emitido por un profesional en su CESFAM en marzo. **Sin ninguna cifra clínica asociada** — no hay fuente posible para una persona que no existe. Placa fija en pantalla durante toda la apertura: **"Caso compuesto. No es una paciente real."**

**Apertura · 0:00–0:25, literal:**

> "Marisol tiene 58 años, vive en Puente Alto y vende verduras en la feria.
> *[pausa]*
> Es un caso compuesto, no una paciente real.
> En marzo le dijeron que tiene diabetes tipo 2. Salió con una receta y una hoja de papel.
> *[pausa de 1 segundo]*
> No volvió.
> *[pausa]*
> Su razón: «si yo me sentía bien… y la hora hay que ir a pedirla a las siete, y a las siete yo estoy armando el puesto»."

La frase de Marisol se dice más lento y más bajo. La pausa después de "No volvió" es la más importante de los tres minutos. Si te pasas de 25 segundos, elimina la frase hablada "es un caso compuesto" y déjala solo en la placa.

**Cierre · 2:40–3:00, literal:**

> "Volvamos a Marisol.
> Si en marzo hubiera escaneado ese QR, hoy nosotros no sabríamos su nombre —nunca se lo pedimos—, pero sabríamos que fue a su control.
> Esa es toda la diferencia: entre una paciente que se pierde y una que sigue adentro.
> El paciente fue atendido. Nosotros respondemos qué pasa ahora."

"Hoy no sabríamos su nombre, nunca se lo pedimos" cierra la historia y demuestra el cero PII sin explicarlo. No cortarlo. **Aporte de APS:** anclar el quiebre en el control de ingreso con enfermera a las 2‑4 semanas (Flujograma 1 del PSCV) para que un jurado clínico reconozca el momento exacto.

### B2 · Nombre

| Nombre | Evoca | Al oído | Riesgo |
|---|---|---|---|
| **AL DÍA** (rec. #1) | Control vigente, no atrasarse. Es la misma condición que PACAM exige. | Imposible confundirlo, se deletrea solo | Genérico: casi imposible de registrar y de buscar. Necesita bajada fija |
| **HILO** (rec. #2) | El hilo de continuidad que se corta el día del diagnóstico | Corto, pero compite con "kilo/filo/silo" | Abstracto; hoy "hilo" también es hilo de redes |
| RUTA / MI RUTA | "Ruta asistencial", vocabulario clínico real | Limpio | Muy genérico; "Mi Ruta" suena a programa municipal |
| FARO | Orientación justo después del diagnóstico | El más fácil de deletrear | Saturado en fundaciones y programas sociales |
| CERCA · RUMBO · CONTIGO | Acompañamiento | Claros | Preposición común / coaching / eslogan político |
| ⛔ VÍNCULO | El vínculo paciente‑equipo | 3 sílabas con tilde | **Colisión probable con el Programa Vínculos del MDS** — misma industria |

**Descartados:** CADENA (atadura), ANCLA (quedarse quieto), LATIDO (promesa clínica), TEJIDO (biológico), SOSTÉN (doble sentido), BASTÓN (marca fragilidad), PASO A PASO (colisión con el plan sanitario COVID), BITÁCORA/BRÚJULA, NEXO/ENLACE.

**Decisión requerida hoy:** o se cambia en todo de una vez (repo, ficha, slides, guion, video) o se congela "Proyecto Continuidad". No cambiar después de grabar. 🔴 Verificar en INAPI antes de imprimir cualquier nombre.

### C3 · Quien no tiene smartphone — 25 s, literal

> "Buena pregunta, y la respuesta pública no es una sola.
> Subtel, en su encuesta de 2024, dice que el 84 % de los mayores de 60 usa smartphone a diario. El Observatorio del Envejecimiento de la UC, el mismo año, dice que solo la mitad de los que tienen celular tiene uno inteligente, y que apenas el 42 % usó internet el último mes.
> **Nosotros diseñamos para el 42.**
> Por eso el producto no le pide nada al paciente: no hay app, no hay cuenta, no hay contraseña. Sirve cualquier navegador — y sirve el teléfono del hijo, porque la sesión es del dispositivo, no de la persona. Y el que entra una sola vez y no vuelve sale con una hoja impresa: sus cuidados y los papeles que le van a pedir."

Si insisten: *"No me quedo con la optimista. Y ojo: en ese grupo la brecha no es de aparato, es de uso — solo el 20 % de los mayores de 60 ha usado un computador. Por eso no hicimos un portal."*

**Mecanismo de respaldo, barato y demostrable:** (1) la sesión de dispositivo ya está construida en `memoria.ts` — declararla como decisión, no como accidente; (2) **URL corta tecleable** además del QR (dos redirects en Astro — quien no sabe escanear tampoco escanea); (3) **botón "imprimir esta hoja"** con `window.print()` y una hoja `@media print`, ~1 hora, demostrable en 5 segundos.

**Fuentes:** ✅ Subtel, *XI Encuesta sobre Acceso, Usos y Usuarios de Internet en Chile*, Informe Final, 16‑nov‑2024 (Cadem, lic. 606‑11‑LP24): 84,0 % de 60+ usa smartphone a diario (Q.7); 85,9 % usa internet a diario; 20,3 % ha usado computador — **verificado en el PDF**. 🟡 Observatorio del Envejecimiento UC‑Confuturo, *Población mayor: ¿Hacia la superación de la brecha digital?*, junio 2024: 89 % de 60+ tiene celular, 51 % de esos es smartphone; 42 % usó internet el último mes — **verificar la fuente primaria antes del video**. 🟡 CASEN 2013‑2022 vía Fundación País Digital: 69,5 % de hogares sin internet encabezados por 60+ — verificar.

### C4 · Dónde termina el producto — frase puente, ≈1:50, 15 s, literal

> "Hasta aquí es lo que corre hoy.
> Y hasta aquí no se prueba nuestra tesis. Se prueba la puerta de entrada.
> La tesis se cierra con dos piezas más, **diseñadas y no construidas**: una que lee las señales de que alguien se está descompensando —controles que no asistió, mediciones fuera de rango, silencio prolongado— y otra que le pone al equipo del CESFAM una lista en la mano: a quién llamar hoy, y por qué.
> No las vamos a demostrar, porque no existen. Las nombro porque son la razón por la que esto empieza en el minuto del diagnóstico y no en la urgencia."

Si preguntan por qué no las construyeron: *"Porque en dos días se construye una cosa bien o cinco a medias. Elegimos la puerta, porque es donde se pierde al paciente."* **No mostrar el mapa de los cinco agentes en escenario** — va en la ficha de impacto.

### C5 · Síntoma de alarma — 25 s, literal

> "Los botones no cierran ese riesgo, y por eso no nos apoyamos en ellos. Un botón que dice 'me siento mal' es un síntoma reportado igual. Y esos botones los genera Claude en vivo, así que la lista no la controlamos nosotros.
> Entonces pusimos tres cosas.
> Uno: las opciones que devuelve el modelo pasan por un filtro nuestro, código nuestro, antes de mostrarse. Si una toca el léxico de alarma, no se convierte en conversación: se convierte en derivación.
> Dos: hay un botón fijo, 'me siento mal ahora', en todas las pantallas. Prefiero controlarlo yo a que aparezca por azar.
> Y tres: esa pantalla es terminal. No la contesta la enfermera, la contesta el sistema. Dice que esto no lo evaluamos nosotros, entrega el número de urgencia, y ahí se corta la conversación. No gestionamos urgencias y lo decimos en pantalla."

**Copy de la pantalla terminal** (etiqueta "Aviso de la página", renderizada con `AvisoPagina.astro`):

```
Esto no lo puedo evaluar yo.

Si te sientes mal ahora, no esperes tu próximo control.

[ Llamar al 131 · SAMU ]                        ← 🔴 verificar antes de imprimir
[ Ir al servicio de urgencia más cercano ]

Si no es una emergencia y tienes dudas, llama a Salud Responde: 600 360 77 77.

Esta página no atiende urgencias, no evalúa síntomas y no reemplaza a tu equipo de salud.

·  Volver a mis cuidados                        ← enlace apagado, al final, nunca arriba
```

🔴 **El 131 (SAMU) NO está verificado en fuente MINSAL.** ✅ El 600 360 77 77 sí lo está (ficha ChileAtiende 2467). Verificar el 131 antes de imprimirlo. 🔴 **Regla:** la pantalla no nombra la condición ni ningún síntoma concreto — nombrarlo es acercarse a evaluarlo.

**Aporte de APS:** en DM2 e HTA las alarmas que importan (hipoglicemia, hiperglicemia sintomática, dolor torácico, déficit neurológico focal, disnea) tienen ventana de **horas**, y un producto que acompaña meses las va a recibir. Regla adicional: **el sistema nunca comenta ni interpreta un valor de laboratorio leído de un documento.**

### D2 · Diferenciación — frase ancla

> **"Todos esperan a que el paciente pregunte. Nosotros llegamos antes de que sepa qué preguntar."**

Ancla de respaldo: *"El sistema tiene rescate al mes 12. Nosotros tenemos acompañamiento desde el día 0."*

**Plan B — 15 segundos si nombran un competidor inesperado, en este orden:**
1. No fingir: *"No la conozco al detalle y no voy a opinar de lo que no verifiqué."*
2. Ubicarla en el eje, en voz alta: ¿quién la activa, el paciente o el sistema? ¿en qué minuto entra? ¿a quién conecta, a un profesional o al paciente?
3. Cerrar: *"Si se activa cuando el paciente lo pide o cuando un profesional deriva, no competimos: somos la capa anterior, y probablemente su mejor fuente de derivación."*

**Fichas precargadas.** *AccuHealth:* siempre en pasado y con fecha (piloto 2014); diferenciación → requiere hardware en el domicilio y opera sobre pacientes ya seleccionados; nosotros entramos el día 0, sin dispositivos, sobre el 100 % de los recién diagnosticados. *SURA + MediSmart:* **reconocerlo primero, sin que te lo saquen** — "SURA ya validó que este producto se compra; la diferencia es que el suyo empieza cuando el paciente lo pide, el nuestro cuando el médico firma el diagnóstico." *Mediclic:* la teleconsulta es requisito de entrada, no diferenciador.

**Alternativa por artefacto (10 s de slide, cero riesgo):** proyectar el Formulario de Constancia GES y leer la única frase que firma el paciente. *"Esto es todo lo que recibe hoy."* Elimina el riesgo de equivocarse con un competidor.

### D3 · Sostenibilidad — quién paga

**Quién paga: Caja La Araucana. Modelo B2B2C — la Caja paga, el afiliado no paga nada.**

**Decir primero la parte incómoda:** la Caja **no** paga la hospitalización de su afiliado; eso lo paga FONASA o su isapre. El ahorro clínico lo captura el asegurador. Forzar un "ahorro hospitalario para la Caja" es el error que un jurado con conocimiento del sistema desarma en una pregunta. **Corregir la fila "Costo evitado" de la tabla de nivel 3 de pitch.md.**

**El ROI real de la Caja, en este orden:**
1. **Promesa ya hecha, sin protocolo.** Lanzó "Tu Salud Más Cerca" en 2024 con "acompañamiento personalizado para pacientes crónicos con un geriatra". Ninguna fuente pública describe un protocolo de seguimiento. No le vendemos una idea nueva: le vendemos el cumplimiento de una promesa que ya hizo.
2. **Presión competitiva auditable** (SUSESO mayo 2026): Los Andes la triplica en afiliados; Los Héroes la supera en pensionados. En telemedicina no puede diferenciarse. En continuidad post‑diagnóstico no hay nadie todavía.
3. **Exposición crediticia:** M$ 1.380.191.822 colocados en 2025, +23,7 %. 🔴 La correlación con descompensación crónica **es hipótesis de piloto, nunca cifra**.

**Primer piloto pagado, concreto:** 6 meses con La Araucana; cohorte de afiliados recién diagnosticados de DM2 o HTA captados en puntos de contacto que la Caja ya controla (incluidas sus estaciones híbridas de Maipú, Temuco y Chillán); grupo de comparación equivalente sin acompañamiento; **fee fijo de implementación + precio por paciente activado** (nunca precio por afiliado total: la Caja no compra 1,3 millones de licencias, compra los diagnósticos del semestre); cláusula de éxito ligada a asistencia al primer control contra la línea base de la misma cohorte. **El entregable que hoy nadie tiene:** prevalencia de DM2/HTA en su base afiliada, línea base de asistencia y la primera evidencia sobre la hipótesis crediticia — todo anonimizado y agregado, conforme a 19.628 hoy y al estándar de la 21.719 desde el 1‑dic‑2026.

**Sobre el costo evitado:** *"No tenemos ese número y no vamos a inventarlo. Producirlo es precisamente el primer entregable del piloto."*

🔴 **Prohibido decir "entregamos vía Mediclic a La Araucana".** Mediclic solo se nombra como canal potencial hacia Los Andes y Los Héroes (5,4 M afiliados verificados), y **en preguntas, nunca en el escenario** — decirlo en escenario es nombrar a los competidores de tu cliente objetivo delante de él.

### D4 · Si Claude se equivoca leyendo el documento — 30 s, literal

> "Asumimos que se va a equivocar. Por eso Claude no arma el calendario: propone una lectura.
> El paciente ve una ficha campo por campo —qué condición, qué fecha, qué exámenes— y al lado de cada uno, la frase textual de su papel de donde salió. Puede comparar sin entender nada de inteligencia artificial.
> Confirma o corrige. Si corrige, gana él, sin discusión.
> Y si el papel no dice algo, el campo queda vacío y lo decimos: 'tu papel no dice cuándo es tu próximo control, eso lo define tu equipo del consultorio'. No lo rellenamos con la pauta del programa, aunque la tengamos, porque rellenar ahí ya es indicar. Preferimos un campo en blanco a una fecha inventada.
> El calendario no existe hasta que toca 'sí, esto dice mi papel'.
> Y registramos, sin ningún dato de la persona, cuántos campos se corrigen. Esa es nuestra métrica de calidad del modelo, y se la puedo mostrar."

**Diseño mínimo irrenunciable:** ficha campo por campo (condición · fecha del documento · próximo control · exámenes indicados), con la **cita textual del documento en letra chica debajo de cada valor**; certeza en palabras, no en porcentaje ("Lo leí claro" / "No lo pude leer bien" / "Tu papel no lo dice"); botón final "Sí, esto dice mi papel" sin el cual no se genera calendario. Corrección con selectores acotados, sin teclado. **Campos `nullable` en el schema de la tool** con la instrucción explícita: *"Si el dato no está en el documento, devuelve null. Está prohibido inferir una fecha."*

🔴 **Regla clínica de alcance (aporte de APS):** excluir del schema **todo medicamento, dosis y frecuencia**. Un error de lectura sobre una fecha es un error de agenda; sobre un fármaco deja de serlo.

Evento registrado, sin PII: `lectura_documento: { condicion, campos_extraidos, campos_vacios, campos_corregidos, confirmado }`. Nunca el valor, nunca la cita, nunca la imagen. Este schema de tool cubre además el entregable **bonus "Schema de tools"** del Lab.

**Si no alcanza el tiempo:** la versión mínima es la confirmación global sí/no. Si dice "no", el flujo lo manda a mostrarle el papel a su equipo del consultorio y no genera calendario.

---

## Riesgos de descalificación

Lo que el revisor de cumplimiento marcó como **grave**. Los tres son verificables abriendo el repo.

### 1. 🔴 El repo tiene hoy dos productos contradictorios, y ninguno está cubierto legalmente

`pitch.md` línea 42 promete "sube la foto de su diagnóstico, Claude los lee". `apps/app-web/src/pages/papeles/[condicion].astro` declara literalmente: *"la web LISTA papeles. No los guarda, no los fotografía y no los sube. Guardarlos sería PII y es causal de descalificación."* Verificado: **no existe ningún endpoint de subida ni `input type=file` en toda la app**. Y la única respuesta sobre PII es "todo esto será con data mockup", que no dice quién prepara el documento, si se guarda o se descarta, ni si hay consentimiento previo.

**El peligro concreto** no es la contradicción: es que para salvar A3 la noche antes alguien construya la subida en dos horas y quede abierta la superficie de dato sensible de salud (Ley 19.628 art. 10, Ley 20.584, Ley 21.719) sin pantalla de consentimiento, sin política de retención y sin garantía de no escritura a disco — en el entregable más visible del proyecto. Además, el modo habitual de fabricar un "mockup" es fotografiar un papel real y tachar datos: exactamente el caso prohibido.

**Acción:** decidir hoy si se sube o no se sube; alinear pitch, código y comentarios en la misma dirección **antes de grabar el video**; y si va, el documento sintético se genera desde cero, con el campo de paciente en blanco o con guion — nada de nombre inventado ni RUT, ni siquiera falso.

### 2. 🔴 El guardarraíl clínico no existe y C5 lo da por existente

`extraerOpciones()` en `src/pages/api/chat.ts` publica como botones el texto que escribe Claude, **sin ningún filtro de contenido**. El `SYSTEM_PROMPT` ya contempla el escenario ("solo mencionas urgencia si la persona describe una emergencia"), lo que contradice el guardarraíl de `AGENTS.md` de que toda señal de alarma termina en una persona del equipo de salud. Un botón tocado es un síntoma reportado igual: el canal de entrada cambia el vocabulario, no el riesgo clínico ni la responsabilidad bajo la Ley 20.584.

**Esto no es una pregunta que se responde mal: es una descalificación observable en pantalla durante la demo** (regla dura 3). El filtro determinista es la única línea de código irrenunciable.

### 3. 🔴 El bloque de KPIs se sostiene sobre cifras que no existen

La métrica norte es asistencia al primer control y no hay línea base. El único dato disponible (54 % a 4 meses / 35 % a 12) es **adherencia farmacológica antihipertensiva** estimada en un documento de 2017 sobre estudios de 2013 — no asistencia a controles, y no cubre diabetes. A eso se suma que las dos cifras de apertura del pitch (1 de cada 4 con HTA, 1 de cada 8 con DM2) y el 20 % sobre 60 años del cierre siguen marcadas 🟡/🔴 sin verificar en el propio documento. **Regla dura 4: cifra sin verificar, cifra que no se dice — y hoy el pitch abre y cierra con tres de ellas.**

### 4. 🔴 Riesgo de demo: el modo simulado de `chat.ts`

`chat.ts` tiene un modo simulado que se activa solo cuando falta la API key y emite **exactamente el mismo contrato SSE**. Si al grabar la key no está cargada, la demo se ve idéntica pero Claude no participó, y la **regla dura 1** queda sin evidencia. **Grabar con la consola de Anthropic abierta** — es además un entregable obligatorio (screenshot de consola).

### 5. 🔴 Atribución cruzada en pantalla

La entrada "Convenio de crónicos — Cruz Verde" de `src/lib/apoyos.ts` cita como fuente fonasa.cl. Es una afirmación mostrada al usuario con una fuente que no la respalda (regla dura 4). Eliminar hasta verificar.

---

## Pendientes que siguen abiertos

| Pendiente | Estado | Quién debería cerrarlo |
|---|---|---|
| **Go/no-go de la lectura de documento (A3)** y su pantalla de confirmación (D4) | 🔴 abierto | Lead de producto, **hoy con hora tope** |
| **Costo de una hospitalización por descompensación de DM2/HTA en Chile** (canasta GES, arancel FONASA o costo isapre) | 🔴 sin fuente | Nadie lo tiene. Se declara como primer entregable del piloto |
| **Base descargable del REM‑P4 por comuna/establecimiento** (solo está verificado el manual; el repositorio DEIS devolvió 403) | 🔴 abierto | Preguntar al equipo DEIS o al CESFAM del piloto |
| **Vigencia del 131 (SAMU)** en fuente MINSAL antes de imprimirlo en la pantalla de urgencia | 🔴 sin verificar | Patricio Pacheco, antes de grabar |
| **URL exacta de la ficha ChileAtiende 15622 (PACAM)** y de la Orientación Técnica FOFAR 2023 | 🟡 parcial | Quien edite `apoyos.ts` |
| **Fuente primaria del reporte del Observatorio del Envejecimiento UC‑Confuturo** (PDF no abierto) | 🟡 parcial | Antes de citarlo en el video |
| **Verificación INAPI del nombre elegido** (B2) | 🔴 abierto | Solo si se decide cambiar el nombre |
| **Contenido real del componente "crónicos" de Tu Salud Más Cerca**: ¿es solo acceso a geriatra o hay protocolo? | 🔴 abierto | **Preguntárselo directamente a La Araucana en el Lab** |
| **Si el convenio de telemedicina de La Araucana es exclusivo** (aparecen Medismart, Integramédica, Búho, T Salud y Happ) | 🟡 parcial | Conversación en el Lab |
| **Vigencia 2026 del convenio FONASA–SSMSO–AccuHealth** (la evidencia disponible es de 2014) | 🔴 abierto | No afirmar nada en presente hasta cerrarlo |
| **Prevalencia de DM2/HTA en la base afiliada de cada caja** | 🔴 no existe públicamente | Solo se obtiene dentro del piloto |
| **Correlación descompensación crónica ↔ morosidad del crédito social** | 🔴 sin fuente | Hipótesis del piloto. Nunca cifra en el pitch |
| **Programa de integración o API de Rayen Salud para terceros** | 🔴 abierto | Requiere contacto comercial directo |
| **Sandbox o procedimiento de acceso al NID del MINSAL** (guía en 0.4.7 STU1 Draft, sin endpoint público) | 🔴 abierto | Contacto MINSAL, fuera de la ventana de hackatón |
| **Catálogo del Portal de API de la Superintendencia de Salud** (SPA de 617 bytes, ilegible) | 🔴 abierto | No citarlo como evidencia de nada |
| **Cifras de apertura y cierre del pitch** (1 de cada 4 HTA, 1 de cada 8 DM2, 20 % sobre 60 años) | 🟡/🔴 | Verificar o borrarlas antes de grabar |
