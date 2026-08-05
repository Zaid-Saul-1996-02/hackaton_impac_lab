/**
 * guionSimulado.ts — MODO SIMULADO del brief emocional.
 *
 * ⚠️ POR QUÉ EXISTE Y CUÁNDO SE USA
 *
 * Solo se activa cuando NO hay ANTHROPIC_API_KEY (o con MOCK_CHAT=1). Sirve
 * para levantar y revisar el sitio sin credenciales: la interfaz del hilo, el
 * streaming, los botones y los estados de falla se ejercitan de verdad.
 *
 * ⚠️ NO ES UN SUSTITUTO DE CLAUDE PARA LA DEMO.
 *
 * Las bases del Lab descalifican por "ausencia de Claude como motor principal"
 * y por texto prehorneado disfrazado de conversación. Por eso este módulo:
 *
 *   1. Marca cada respuesta con `simulado: true`, y la isla muestra un AVISO DE
 *      LA PÁGINA visible que dice que la conversación está simulada. Nunca se
 *      hace pasar por la enfermera ni por Claude.
 *   2. Se apaga solo en cuanto existe la API key. No hay que tocar código.
 *
 * Para la demo ante el jurado: define ANTHROPIC_API_KEY y este archivo deja de
 * ejecutarse. Se puede borrar entero sin tocar nada más que el `import` de
 * api/chat.ts.
 *
 * CERO PII, igual que el endpoint real: acá no entra ni se guarda nada.
 */

import { ETIQUETA_CORTA, type Condicion } from './condiciones';

/** Un turno del guion: lo que dice la enfermera y los botones que ofrece. */
export interface TurnoSimulado {
  mensaje: string;
  respuestas: string[];
}

/**
 * El guion ramifica según lo que tocó la persona en el turno anterior.
 * Existe para que se vea que el camino cambia — no para simular a Claude.
 */
type Rama = Record<string, TurnoSimulado>;

/** Normaliza la última elección para elegir rama. */
function clave(texto: string | undefined): string {
  return (texto ?? '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .trim();
}

/* =========================================================================
   Turno 1 — la enfermera habla primero y sola
   ====================================================================== */

const TURNO_1: Record<Condicion, TurnoSimulado> = {
  diabetes: {
    mensaje:
      'Recién te dijeron que tienes diabetes tipo 2. Es normal que tengas la cabeza en blanco y que no te acuerdes de la mitad de lo que te explicaron. No tienes que entenderlo todo hoy.',
    respuestas: ['Sí, estoy así', 'Cuéntame más'],
  },
  hipertension: {
    mensaje:
      'Recién te dijeron que tienes la presión alta. Es normal que te haya pillado de sorpresa, porque casi nunca se siente nada. No tienes que entenderlo todo hoy.',
    respuestas: ['Sí, me sorprendió', 'Cuéntame más'],
  },
};

/* =========================================================================
   Turno 2 — ramifica según lo que tocó
   ====================================================================== */

const TURNO_2: Record<Condicion, Rama> = {
  diabetes: {
    'si, estoy asi': {
      mensaje:
        'Te creo. Y no te voy a decir que no es nada, porque sí es algo. Pero es algo que se controla, y desde hoy empieza a controlarse.',
      respuestas: ['Tengo miedo', '¿Qué tengo que hacer?'],
    },
    'cuentame mas': {
      mensaje:
        'Tu cuerpo dejó de manejar bien el azúcar de la comida. No es por algo que hiciste mal, y no es una sentencia: es una condición que se acompaña todos los días y que mucha gente lleva bien.',
      respuestas: ['¿Y ahora qué pasa?', 'Tengo miedo'],
    },
  },
  hipertension: {
    'si, me sorprendio': {
      mensaje:
        'A casi todos les pasa. La presión alta no duele, por eso se descubre en un control y no porque uno se sienta mal. Eso no la hace menos importante, pero sí la hace muy manejable.',
      respuestas: ['Tengo miedo', '¿Qué tengo que hacer?'],
    },
    'cuentame mas': {
      mensaje:
        'Tu corazón está trabajando con más esfuerzo del que debería para mover la sangre. No se siente, y por eso el control es lo que manda. Se acompaña todos los días y se lleva bien.',
      respuestas: ['¿Y ahora qué pasa?', 'Tengo miedo'],
    },
  },
};

/* =========================================================================
   Turno 3 — ramifica de nuevo
   ====================================================================== */

const TURNO_3: Rama = {
  'tengo miedo': {
    mensaje:
      'El miedo es lo más común del mundo acá. Y baja cuando sabes qué hacer, que es justo lo que sigue ahora.',
    respuestas: ['Sigamos, dime qué hago'],
  },
  'que tengo que hacer': {
    mensaje:
      'Lo primero es entender qué cambia en tu día a día. Son cosas concretas, no un discurso: comida, movimiento, tu tratamiento y a qué señales ponerle atención.',
    respuestas: ['Sigamos, dime qué hago'],
  },
  'y ahora que pasa': {
    mensaje:
      'Ahora empieza el acompañamiento. Vas a tener controles, y entre control y control hay cosas que dependen de ti. Eso es lo que te voy a mostrar.',
    respuestas: ['Sigamos, dime qué hago'],
  },
};

/* =========================================================================
   Turno 4 — cierre
   ====================================================================== */

const TURNO_4: Record<Condicion, TurnoSimulado> = {
  diabetes: {
    mensaje:
      'Vamos entonces. Te abrí tus cuidados: son 5 bloques cortos, y los puedes leer de a uno.',
    respuestas: ['Ver mis cuidados'],
  },
  hipertension: {
    mensaje:
      'Vamos entonces. Te abrí tus cuidados: son 5 bloques cortos, y los puedes leer de a uno.',
    respuestas: ['Ver mis cuidados'],
  },
};

/* =========================================================================
   Selección del turno
   ====================================================================== */

/** Si una rama no matchea, se cae a la primera: el flujo nunca se queda pegado. */
function deRama(rama: Rama, eleccion: string | undefined): TurnoSimulado {
  const encontrado = rama[clave(eleccion)];
  if (encontrado) return encontrado;
  const primera = Object.values(rama)[0];
  return primera;
}

/**
 * Devuelve el turno simulado. `ultimaEleccion` es el texto del último botón
 * que tocó la persona, que es lo único que necesita el guion para ramificar.
 */
export function turnoSimulado(
  condicion: Condicion,
  turno: number,
  ultimaEleccion?: string,
): TurnoSimulado {
  if (turno <= 1) return TURNO_1[condicion];
  if (turno === 2) return deRama(TURNO_2[condicion], ultimaEleccion);
  if (turno === 3) return deRama(TURNO_3, ultimaEleccion);
  return TURNO_4[condicion];
}

/** Texto del aviso que la isla muestra mientras el modo simulado está activo. */
export function avisoModoSimulado(condicion: Condicion): string {
  return `Esta conversación está simulada: no hay una API key de Claude configurada, así que las respuestas vienen de un guion de ejemplo y no de la IA. El resto del sitio (${ETIQUETA_CORTA[condicion]}) funciona igual.`;
}

/** Trocea el texto en palabras para emitirlo como si se escribiera. */
export function trocear(texto: string): string[] {
  return texto.match(/\S+\s*/g) ?? [texto];
}
