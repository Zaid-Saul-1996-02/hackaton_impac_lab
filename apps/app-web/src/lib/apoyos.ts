/**
 * apoyos.ts — catálogo de apoyos.
 *
 * ⚠️ TODAS las entradas están marcadas `verificado: false`. Vienen de
 * docs/catalogo-apoyos.md, que las declara pendientes de verificación contra
 * fuente oficial. La interfaz DEBE mostrarlas como dato de ejemplo / no
 * verificado, en cada tarjeta y en cada detalle. Las bases del Lab descalifican
 * afirmaciones sin fuente verificable.
 *
 * Lo que aporta valor aquí no es "existen beneficios": es INSTITUCIÓN CONCRETA
 * + PAPEL EXACTO CON FORMATO EXACTO. Los documentos son el campo que evita que
 * el trámite se caiga en el mesón.
 *
 * 🚫 La app LISTA documentos. No los guarda, no los fotografía, no los sube.
 */

import type { Condicion } from './condiciones';

/* -------------------------------------------------------------------------
   Tipos
   ---------------------------------------------------------------------- */

export type TipoApoyo = 'publico' | 'publico-privado' | 'convenio';

/** Etiqueta legible del tipo, para la meta de la tarjeta y del detalle. */
export const ETIQUETA_TIPO: Record<TipoApoyo, string> = {
  publico: 'público',
  'publico-privado': 'público-privado',
  convenio: 'convenio',
};

export interface DocumentoRequerido {
  /** Nombre EXACTO. La deduplicación compara por este string: no lo varíes. */
  nombre: string;
  /** Detalle de formato: "por ambos lados", "vigencia máxima 6 meses". */
  formato: string;
}

export interface FuenteApoyo {
  texto: string;
  url: string | null;
  /** Siempre false hoy: ninguna entrada fue contrastada contra fuente oficial. */
  verificada: boolean;
}

export interface Apoyo {
  /** Slug de la URL propia y compartible del detalle. */
  slug: string;
  /** Campo 1 de 8 — quién entrega el beneficio, con nombre. */
  institucion: string;
  /** Campo 2 de 8 */
  tipo: TipoApoyo;
  /** Nombre del programa, el titular del detalle. */
  nombre: string;
  /** Una línea para la tarjeta de la lista. */
  resumen: string;
  /** Campo 3 de 8 */
  beneficio: string;
  /** Campo 4 de 8 */
  requisitos: string[];
  /** Campo 5 de 8 — el que decide si el trámite se cae o no. */
  documentos: DocumentoRequerido[];
  /** Campo 6 de 8 — plazo de caducidad, con la advertencia escrita. */
  vigencia: string;
  /** Campo 7 de 8 */
  donde: string;
  /** Campo 8 de 8 */
  fuente: FuenteApoyo;
  /** A qué condiciones aplica. */
  condiciones: Condicion[];
  /** false en todas: pendiente de verificar contra fuente oficial. */
  verificado: boolean;
  /** Advertencia específica de esta entrada, si la hay. */
  advertencia?: string;
}

/** Texto que la interfaz debe mostrar junto a cualquier apoyo. */
export const AVISO_DATOS_EJEMPLO = 'datos de ejemplo · pendientes de verificar';

/* -------------------------------------------------------------------------
   Documentos recurrentes.
   Se definen UNA vez para que el nombre sea idéntico entre apoyos y la
   deduplicación de la pantalla 7 funcione sin trucos.
   ---------------------------------------------------------------------- */

const DOC_CEDULA: DocumentoRequerido = {
  nombre: 'Cédula de identidad',
  formato: 'Por ambos lados · vigente',
};

const DOC_RECETA: DocumentoRequerido = {
  nombre: 'Receta médica vigente',
  formato: 'En convenios FONASA la piden con menos de 6 meses',
};

const DOC_INSCRIPCION: DocumentoRequerido = {
  nombre: 'Comprobante de inscripción en el CESFAM',
  formato: 'El papel que te dan al inscribirte en tu consultorio',
};

const DOC_CONSTANCIA_GES: DocumentoRequerido = {
  nombre: 'Constancia GES',
  formato: 'Firmada por el prestador que confirmó el diagnóstico',
};

const DOC_CONTROLES: DocumentoRequerido = {
  nombre: 'Comprobante de controles al día',
  formato: 'Lo emite tu CESFAM',
};

/* -------------------------------------------------------------------------
   Catálogo. Orden: primero lo gratuito y de acceso inmediato.
   ---------------------------------------------------------------------- */

export const APOYOS: Apoyo[] = [
  {
    slug: 'programa-salud-cardiovascular',
    institucion: 'CESFAM — MINSAL, Atención Primaria',
    tipo: 'publico',
    nombre: 'Programa de Salud Cardiovascular',
    resumen: 'Controles y equipo de salud sin costo',
    beneficio:
      'Controles periódicos con equipo completo — médico, enfermería, nutrición y trabajo social — y seguimiento de tu riesgo cardiovascular. Es el programa donde queda tu tratamiento y desde donde se abren los demás apoyos.',
    requisitos: ['Diagnóstico confirmado por un profesional', 'Estar inscrito en un establecimiento de atención primaria'],
    documentos: [DOC_CEDULA, DOC_INSCRIPCION],
    vigencia:
      'El programa no caduca, pero tu inscripción tiene que ser del CESFAM donde te atiendes hoy. Si te cambiaste de comuna, hay que actualizarla.',
    donde: 'El CESFAM donde estás inscrito. Se pide hora en el mesón de SOME.',
    fuente: {
      texto: 'Orientación Técnica Programa de Salud Cardiovascular, MINSAL',
      url: 'https://www.minsal.cl/',
      verificada: false,
    },
    condiciones: ['diabetes', 'hipertension'],
    verificado: false,
  },
  {
    slug: 'fofar',
    institucion: 'Farmacia del CESFAM — MINSAL, Atención Primaria',
    tipo: 'publico',
    nombre: 'FOFAR — Fondo de Farmacia',
    resumen: 'Tus remedios sin costo en el consultorio',
    beneficio:
      'Entrega gratuita de los medicamentos de tu tratamiento en la farmacia de tu CESFAM. Incluye apoyo para no perder el hilo: recordatorio de citas y de la toma, y material como pastilleros y bolsos térmicos para insulina.',
    requisitos: [
      'Tener 15 años o más',
      'Diagnóstico con indicación de tratamiento farmacológico',
      'Estar en control en un CESFAM',
      'Pertenecer al Programa de Salud Cardiovascular',
    ],
    documentos: [DOC_CEDULA, DOC_RECETA, DOC_INSCRIPCION],
    vigencia:
      '⏳ La receta caduca. Si la tuya es más vieja que tu último control, pide otra antes de ir: sin receta vigente no te entregan.',
    donde: 'La farmacia del CESFAM donde estás inscrito.',
    fuente: {
      texto: 'Fondo de Farmacia (FOFAR), MINSAL',
      url: 'https://www.minsal.cl/fofar/',
      verificada: false,
    },
    condiciones: ['diabetes', 'hipertension'],
    verificado: false,
  },
  {
    slug: 'ges-auge',
    institucion: 'MINSAL · FONASA · Isapres',
    tipo: 'publico',
    nombre: 'GES / AUGE — Garantías Explícitas en Salud',
    resumen: 'Tu atención garantizada por ley',
    beneficio:
      'Garantías de acceso, oportunidad, calidad y protección financiera para tu condición. En la práctica: te tienen que atender, dentro de un plazo, en la red del prestador que te corresponde.',
    requisitos: ['Diagnóstico confirmado', 'Atenderte en la red del prestador designado'],
    documentos: [DOC_CEDULA, DOC_CONSTANCIA_GES],
    vigencia:
      'La constancia GES no caduca, pero los plazos garantizados corren desde que se confirma el diagnóstico. Guárdala.',
    donde: 'El CESFAM o consultorio donde estás inscrito. En isapre, la sucursal.',
    fuente: {
      texto: 'Garantías Explícitas en Salud, MINSAL y FONASA',
      url: 'https://www.fonasa.cl/',
      verificada: false,
    },
    condiciones: ['diabetes', 'hipertension'],
    verificado: false,
    advertencia:
      'La cobertura y el copago dependen de tu tramo FONASA y de tu previsión. No damos un porcentaje: pregúntalo en el mesón.',
  },
  {
    slug: 'convenio-medicamentos-fonasa',
    institucion: 'FONASA + farmacias en convenio',
    tipo: 'publico-privado',
    nombre: 'Convenio de medicamentos FONASA',
    resumen: 'Precio rebajado en farmacias adheridas',
    beneficio:
      'Precios rebajados en medicamentos e insumos clínicos en las farmacias que están en convenio con FONASA. Sirve cuando la farmacia del CESFAM no tiene lo que necesitas.',
    requisitos: ['Ser beneficiario o beneficiaria FONASA'],
    documentos: [DOC_CEDULA, DOC_RECETA],
    vigencia:
      '⏳ La receta caduca a los 6 meses. Si la tuya es más vieja, pide otra antes de ir.',
    donde: 'Farmacias en convenio. El buscador oficial es medicamentos.fonasa.cl',
    fuente: {
      texto: 'Convenio de medicamentos, FONASA',
      url: 'https://www.fonasa.cl/',
      verificada: false,
    },
    condiciones: ['diabetes', 'hipertension'],
    verificado: false,
    advertencia: 'La cobertura cambia por cadena y por región. Confírmala antes de ir.',
  },
  {
    slug: 'farmacia-cruz-verde',
    institucion: 'Farmacias Cruz Verde',
    tipo: 'convenio',
    nombre: 'Convenio de crónicos — Cruz Verde',
    resumen: 'Descuento en remedios del tratamiento crónico',
    beneficio:
      'Descuento en los medicamentos de tu tratamiento crónico en locales de la cadena.',
    requisitos: ['Varían según el convenio vigente', 'Tener el tratamiento indicado por receta'],
    documentos: [DOC_CEDULA, DOC_RECETA],
    vigencia:
      '⏳ La receta tiene que estar vigente. El plazo exacto lo fija el convenio: pregúntalo en el mesón antes de hacer la fila.',
    donde: 'Locales de la cadena adheridos al convenio.',
    fuente: {
      texto: 'Sitio oficial de la cadena y medicamentos.fonasa.cl',
      url: 'https://www.fonasa.cl/',
      verificada: false,
    },
    condiciones: ['diabetes', 'hipertension'],
    verificado: false,
    advertencia:
      'El porcentaje y la cobertura varían por cadena, región y medicamento: por eso no mostramos un número. Cada cadena debe ser su propia entrada; aquí va una sola como ejemplo.',
  },
  {
    slug: 'pacam',
    institucion: 'MINSAL — Atención Primaria',
    tipo: 'publico',
    nombre: 'PACAM — Alimentación complementaria del adulto mayor',
    resumen: 'Alimentos fortificados si tienes tus controles al día',
    beneficio: 'Entrega de alimentos fortificados con micronutrientes.',
    requisitos: [
      'Ser beneficiario FONASA',
      'Estar inscrito en atención primaria',
      'Tener los controles de salud al día',
      'Rango etario del programa — pendiente de confirmar',
    ],
    documentos: [DOC_CEDULA, DOC_INSCRIPCION, DOC_CONTROLES],
    vigencia:
      'Depende de tus controles: si te atrasas, se corta hasta que te pongas al día. Es una razón más para no faltar.',
    donde: 'El establecimiento de atención primaria donde estás inscrito.',
    fuente: {
      texto: 'Programa de Alimentación Complementaria del Adulto Mayor, MINSAL',
      url: 'https://saludresponde.minsal.cl/',
      verificada: false,
    },
    condiciones: ['diabetes', 'hipertension'],
    verificado: false,
    advertencia: 'El rango etario exacto está pendiente de confirmar contra fuente oficial.',
  },
];

/* -------------------------------------------------------------------------
   Consultas
   ---------------------------------------------------------------------- */

/** Solo los apoyos de la condición elegida. No hay contenido genérico. */
export function apoyosDe(condicion: Condicion): Apoyo[] {
  return APOYOS.filter((apoyo) => apoyo.condiciones.includes(condicion));
}

/** Un apoyo por su slug. undefined si no existe. */
export function apoyoPorSlug(slug: string): Apoyo | undefined {
  return APOYOS.find((apoyo) => apoyo.slug === slug);
}

/** Cuántos apoyos tiene esta condición. Va en "Son 6 para diabetes". */
export function totalApoyos(condicion: Condicion): number {
  return apoyosDe(condicion).length;
}

/** Meta del detalle y de la tarjeta: "CESFAM · público". */
export function metaApoyo(apoyo: Apoyo): string {
  return `${apoyo.institucion} · ${ETIQUETA_TIPO[apoyo.tipo]}`;
}

/** Línea 4 de la tarjeta: "Necesitas 2 documentos". */
export function conteoDocumentos(apoyo: Apoyo): string {
  const n = apoyo.documentos.length;
  return n === 1 ? 'Necesitas 1 documento' : `Necesitas ${n} documentos`;
}

/**
 * Clave estable para marcar un documento en memoria de sesión.
 * Úsala tanto en el detalle (pantalla 6) como en el consolidado (pantalla 7)
 * para que el ☑ sea el mismo papel en las dos vistas.
 */
export function claveDocumento(nombre: string): string {
  return nombre
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

/* -------------------------------------------------------------------------
   Consolidado de documentos — pantalla 7
   ---------------------------------------------------------------------- */

export interface DocumentoConsolidado {
  /** Clave estable, igual a claveDocumento(nombre). */
  clave: string;
  nombre: string;
  formato: string;
  /** Slugs de los apoyos que lo piden. */
  slugs: string[];
  /** Nombres de los apoyos que lo piden, para la tercera línea de escritorio. */
  apoyos: string[];
  /** En cuántos apoyos lo piden. */
  enCuantos: number;
  /** Total de apoyos de la condición. */
  deCuantos: number;
  /** Texto listo: "la piden en 4 de 6". */
  resumenConteo: string;
  /** Segunda línea lista: "Por ambos lados · la piden en 4 de 6". */
  lineaDetalle: string;
}

/**
 * Lista deduplicada de todos los papeles que le van a pedir, ordenada por
 * cuántos apoyos lo piden (primero el que se repite más).
 * NO guarda, NO fotografía, NO sube nada: solo lista.
 */
export function documentosConsolidados(condicion: Condicion): DocumentoConsolidado[] {
  const apoyos = apoyosDe(condicion);
  const total = apoyos.length;
  const mapa = new Map<string, DocumentoConsolidado>();

  for (const apoyo of apoyos) {
    for (const documento of apoyo.documentos) {
      const clave = claveDocumento(documento.nombre);
      const existente = mapa.get(clave);
      if (existente) {
        existente.slugs.push(apoyo.slug);
        existente.apoyos.push(apoyo.nombre);
        existente.enCuantos += 1;
      } else {
        mapa.set(clave, {
          clave,
          nombre: documento.nombre,
          formato: documento.formato,
          slugs: [apoyo.slug],
          apoyos: [apoyo.nombre],
          enCuantos: 1,
          deCuantos: total,
          resumenConteo: '',
          lineaDetalle: '',
        });
      }
    }
  }

  const lista = [...mapa.values()].sort((a, b) => b.enCuantos - a.enCuantos);
  for (const documento of lista) {
    documento.resumenConteo =
      documento.enCuantos === 1
        ? `la piden en 1 de ${documento.deCuantos}`
        : `la piden en ${documento.enCuantos} de ${documento.deCuantos}`;
    documento.lineaDetalle = `${documento.formato} · ${documento.resumenConteo}`;
  }
  return lista;
}

/** Titular exacto de la pantalla 7: "Junta estos 5 papeles y tienes todo". */
export function tituloConsolidado(condicion: Condicion): string {
  const n = documentosConsolidados(condicion).length;
  return n === 1 ? 'Junta este papel y tienes todo' : `Junta estos ${n} papeles y tienes todo`;
}

/** Bajada exacta de la pantalla 7. */
export function bajadaConsolidado(condicion: Condicion): string {
  return `Sirven para los ${totalApoyos(condicion)} apoyos. No los subas aquí: esta página no guarda nada.`;
}
