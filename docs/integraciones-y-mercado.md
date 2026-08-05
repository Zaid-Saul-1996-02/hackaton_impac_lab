# Integraciones y mercado

Respuesta a las preguntas **A1** (coordinación de agenda) y **A2** (adoptante y competencia) de [preguntas-abiertas.md](preguntas-abiertas.md).

---

# A1 · Coordinación de agenda

## Las 5 integraciones que importan

Ordenadas por lo que sirven a este proyecto, no por tamaño de mercado.

### 1. Hospital Digital / interconsulta MINSAL — **la más relevante**

| | |
|---|---|
| **Qué es** | Plataforma del MINSAL que permite **agendar horas en consultorios por internet**, más telemedicina |
| **Cobertura** | Sistema público. Es la vía oficial del Estado |
| **Cómo entra el paciente** | **RUT + ClaveÚnica**, y debe **estar inscrito en el CESFAM** |
| **Por qué importa** | Es exactamente nuestro usuario: paciente FONASA recién diagnosticado que tiene que volver al CESFAM |
| **Enlace** | [interconsulta.minsal.cl](https://interconsulta.minsal.cl/) · [anuncio MINSAL](https://www.minsal.cl/ministro-de-salud-lanzo-sitio-web-del-hospital-digital-y-el-agendamiento-remoto-de-horas-en-consultorios/) |
| **Realismo de integración** | 🔴 Requiere convenio institucional. **No es una API pública.** No se integra en una hackatón |

> ⚠️ El requisito de **ClaveÚnica** es un obstáculo real para nuestro perfil de usuario: alfabetización digital variable, y mucha gente mayor no la tiene activada o no recuerda la clave. Vale la pena decirlo en el pitch — es una fricción que nosotros podemos reducir explicando cómo obtenerla.

### 2. Rayen Salud — el sistema de ficha clínica de la APS

| | |
|---|---|
| **Qué es** | Registro clínico electrónico y sistema de información para atención primaria y hospitales. Ofrece **agendamiento web, agendamiento telefónico automatizado y teleconsulta** |
| **Cobertura** | Ampliamente desplegado en la red pública chilena |
| **Interoperabilidad** | Declara tecnología de interoperabilidad para integrarse con otros sistemas y bases de datos |
| **Enlace** | [rayensalud.com](https://www.rayensalud.com/) |
| **Realismo** | 🔴 Integración comercial, vía convenio. Es la puerta correcta si el adoptante es un municipio o servicio de salud |

### 3. SIDRA (estrategia MINSAL) y AVIS

| | |
|---|---|
| **Qué es** | SIDRA es la estrategia ministerial que informatizó los procesos asistenciales; **más del 95% de informatización en módulos de atención ambulatoria y agenda**. AVIS es otro de los sistemas desplegados |
| **Por qué importa** | Explica por qué la agenda del sistema público **ya está digitalizada**: el problema no es que no exista el dato, es que el paciente no llega a él |
| **Interoperabilidad** | Hay documentación de **APIs FHIR** para datos de paciente, gestión de agendas y consulta de historiales |
| **Realismo** | 🟡 FHIR es el estándar correcto para plantear la integración en el roadmap. No en día y medio |

### 4. Portales municipales de agendamiento (CESFAM en Línea, Agenda Fácil)

| | |
|---|---|
| **Qué es** | Cada municipio grande tiene el suyo. Santiago: [CESFAM en Línea](https://cesfamenlinea.saludstgo.cl/). Renca: "Agenda Fácil" |
| **Cobertura** | Fragmentada, comuna a comuna |
| **Por qué importa** | Es donde el paciente **realmente** pide la hora. Y es la razón por la que la derivación asistida funciona: podemos decirle exactamente a qué portal entrar según su comuna |
| **Realismo** | ✅ **Enlazar es gratis y no requiere convenio.** Esta es la vía factible |

### 5. Plataformas privadas (para el eje asegurador/caja)

| | |
|---|---|
| **Cuáles** | [Doctoralia](https://pro.doctoralia.cl/) · [AgendaPro](https://agendapro.com/cl/agenda-medica) · [Reservo](https://reservo.cl/cl/) · [IntegraMédica](https://www.integramedica.cl/integramedica/agendamiento) · [Agenda RedSalud](https://agenda.redsalud.cl/) |
| **Por qué importa** | Si el adoptante es una caja de compensación o un prestador privado, la integración pasa por acá, no por MINSAL |
| **Detalle útil** | Doctoralia ya ofrece **recordatorios automáticos de visita para reducir el no-show** — o sea el problema de la inasistencia está reconocido y monetizado en el mundo privado |
| **Realismo** | 🟡 APIs comerciales. Más accesibles que las públicas, pero igual requieren cuenta |

## Recomendación para el pitch

**Derivación asistida, declarada como tal.** No prometer integración.

El argumento honesto y fuerte: *"la agenda del sistema público ya está digitalizada — SIDRA superó el 95% de informatización. El problema no es que falte el dato: es que el paciente no llega a él. Nosotros lo llevamos hasta la puerta correcta, con su comuna, su portal y sus papeles. La integración directa es el paso siguiente y ya sabemos por dónde va: FHIR sobre los sistemas de APS."*

Eso convierte una debilidad en una tesis de producto, y no se desarma con una pregunta.

## Datos públicos comuna a comuna

Para decirle al paciente **dónde** queda su CESFAM y cómo contactarlo:

| Fuente | Qué entrega | Enlace |
|---|---|---|
| **Establecimientos de Salud vigentes** (datos.gob.cl) | Dataset descargable de todos los establecimientos del país | [datos.gob.cl/dataset/establecimientos-de-salud-vigentes](https://datos.gob.cl/dataset/establecimientos-de-salud-vigentes) |
| **Buscador de establecimientos, Salud Responde** | Búsqueda por región, comuna o nombre, más mapa georreferenciado | [saludresponde.minsal.cl](https://saludresponde.minsal.cl/buscador-de-establecimientos-de-salud/) |
| **MINSAL en datos.gob.cl** | Todos los datasets del ministerio | [datos.gob.cl/organization/ministerio_de_salud](https://datos.gob.cl/organization/ministerio_de_salud) |
| **Geoportal de Chile** | Capas geográficas de salud | [geoportal.cl](https://geoportal.cl/geoportal/catalog?categories%5B%5D=health) |
| **Salud Responde (teléfono)** | 600 360 7777, 24/7 | — |

✅ **Todos son datos abiertos y agregados: cero PII, cumplen las bases del Lab.** El dataset de establecimientos vigentes es descargable y se puede empaquetar dentro del sitio estático — funciona incluso con conexión mala, que es justo el contexto de uso.

> 🎯 **Esto es un entregable factible hoy**, no un roadmap. Le da al paciente el nombre, la dirección y el teléfono de su CESFAM, filtrado por comuna, sin depender de ninguna integración.

---

# A2 · Adoptante y competencia

## El mapa de cajas de compensación

En Chile existen **cuatro**: **Caja Los Andes, Caja Los Héroes, Caja La Araucana y Caja 18**. Son entidades sin fines de lucro, con más de 70 años de historia.

**La Araucana es el partner estratégico del Lab**, así que es el adoptante natural. Pero eso significa que sus tres competidores son también adoptantes potenciales — y, más importante, que **el terreno ya está ocupado**.

### Qué ofrece cada una hoy en salud

| Caja | Oferta de salud detectada |
|---|---|
| **La Araucana** *(partner del Lab)* | Telemedicina **100% bonificada** vía **Mediclic**, para el afiliado y **3 invitados**. Medicina general 24/7 y especialistas de lunes a domingo, 8:00 a 3:00. Nutrición, psicología, urología, pediatría, veterinaria |
| **Los Andes** | Telemedicina con **copago desde $0** (tope $6.580 por atención), más de 20 especialidades agendables online. Convenio con **RedSalud**. Reembolso médico con copago $100. Vigente hasta 31 dic 2026 |
| **Los Héroes** | Medicina general **desde $990**, telemedicina sin costo, hasta **45% de descuento en medicamentos genéricos** |
| **Caja 18** | 🔴 Sin datos recogidos |

## La conclusión incómoda, y qué hacer con ella

**Las cuatro cajas ya compiten en lo mismo: telemedicina barata o gratis, y descuento en medicamentos.** Es un mercado saturado de *acceso puntual a una consulta*.

**Ninguna compite en continuidad.** Nadie ofrece acompañamiento entre una atención y la siguiente. La telemedicina resuelve el episodio; nuestro producto resuelve el intervalo.

> 🎯 **Este es el argumento de posicionamiento más fuerte que salió de toda la investigación.**
>
> *"Las cuatro cajas ya le dan a su afiliado una consulta gratis. Ninguna le da lo que pasa después. La telemedicina resuelve el episodio; nosotros resolvemos el intervalo — y el intervalo es donde el paciente crónico se descompensa."*

Y hay un segundo filo: **La Araucana ya entrega telemedicina por Mediclic**, que también es partner del Lab. O sea el canal de atención ya existe y ya está integrado. Lo que le falta a ese canal es exactamente lo nuestro: qué pasa entre una teleconsulta y la siguiente.

Eso convierte la propuesta de **competir con Mediclic** a **completar a Mediclic**, que es una venta mucho más fácil.

## Recomendación de adoptante

**Caja La Araucana como adoptante primario**, con el argumento de costo evitado y bienestar del afiliado, y **Mediclic como socio de integración**, no como competidor.

El CESFAM queda como el eje de validación de impacto (es donde se mide la asistencia al control), no como el que paga.

---

## Fuentes

- [Hospital Digital / interconsulta MINSAL](https://interconsulta.minsal.cl/) · [anuncio oficial](https://www.minsal.cl/ministro-de-salud-lanzo-sitio-web-del-hospital-digital-y-el-agendamiento-remoto-de-horas-en-consultorios/)
- [Rayen Salud](https://www.rayensalud.com/)
- [CESFAM en Línea, Santiago](https://cesfamenlinea.saludstgo.cl/) · [Agenda Fácil, Renca](https://renca.cl/agenda-facil-nuevo-sistema-para-agendar-tu-hora-medica-y-control-de-salud/)
- [Establecimientos de Salud vigentes — datos.gob.cl](https://datos.gob.cl/dataset/establecimientos-de-salud-vigentes) · [Buscador Salud Responde](https://saludresponde.minsal.cl/buscador-de-establecimientos-de-salud/)
- [Mediclic](https://www.mediclic.cl/) · [Mediclic — La Araucana](https://www.mediclic.cl/beneficios/la-araucana) · [La Araucana salud](https://beneficios.laaraucana.cl/salud)
- [Caja Los Andes — telemedicina](https://masbeneficios.cajalosandes.cl/beneficios?criterio=telemedicina) · [Cajas de Chile](https://cajasdechile.cl/)
- [Doctoralia PRO Chile](https://pro.doctoralia.cl/) · [AgendaPro](https://agendapro.com/cl/agenda-medica) · [Reservo](https://reservo.cl/cl/)
