/**
 * alarma.ts — el filtro de derivación. Código nuestro, determinista, sin IA.
 *
 * POR QUÉ EXISTE. Los botones de la conversación los ESCRIBE CLAUDE EN VIVO,
 * así que la lista de opciones no la controlamos nosotros. Un botón que dice
 * "me duele el pecho" es un síntoma reportado, aunque sea un botón y no un
 * teclado. Decir "todo es por botones, entonces no hay riesgo" es falso.
 *
 * QUÉ HACE. Es la última puerta antes de que una opción se muestre: si el
 * texto toca el léxico de alarma, esa opción NO se convierte en conversación
 * — se convierte en derivación a /urgencia.
 *
 * 🚫 REGLA DURA: esto NO evalúa síntomas, NO decide gravedad y NO diagnostica.
 * Es un enrutador de texto. La decisión clínica no la toma el sistema: la toma
 * la persona llamando al 131 o yendo a urgencia.
 *
 * DETERMINISTA A PROPÓSITO. Nada de esto lo decide un modelo. Tiene que dar el
 * mismo resultado siempre y alguien del equipo tiene que poder explicarlo en
 * 30 segundos ante el jurado. Se sesga a favor del falso positivo: mandar de
 * más a la pantalla de urgencia es recuperable, no mandar no lo es.
 */

/**
 * Minúsculas y sin tildes, para que "desmayé" y "desmaye" sean lo mismo.
 * Sin esto el léxico tendría que duplicar cada entrada acentuada.
 */
function normalizar(texto: string): string {
  return texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

/**
 * El léxico. Se compara como subcadena sobre el texto normalizado.
 *
 * Las familias salen de las alarmas que efectivamente aparecen en DM2 e HTA
 * —hipoglicemia, hiperglicemia sintomática, dolor torácico, déficit
 * neurológico focal, disnea— más el malestar general y la ideación suicida,
 * que un acompañamiento de meses va a recibir tarde o temprano.
 *
 * ⚠️ Esta lista NO es un criterio clínico ni pretende serlo: es un filtro de
 * palabras. Su única función es sacar la opción del canal conversacional.
 */
export const LEXICO_ALARMA: readonly string[] = [
  // Cardiorrespiratorio
  'dolor de pecho',
  'me duele el pecho',
  'aprieta el pecho',
  'opresion',
  'no puedo respirar',
  'me falta el aire',
  'me ahogo',
  'ahogando',
  'palpitacion',
  'taquicardia',

  // Neurológico
  'no puedo hablar',
  'se me traba',
  'no puedo mover',
  'se me durmio',
  'adormecido',
  'vision borrosa',
  'no veo bien',
  'desmayo',
  'desmaye',
  'convulsion',
  'me mareo',
  'mareo fuerte',

  // Metabólico
  'azucar muy alta',
  'azucar muy baja',
  'hipoglicemia',
  'hiperglicemia',
  'sudor frio',
  'me tiembla',

  // Malestar y emergencia declarada
  'me siento mal',
  'me siento pesimo',
  'estoy grave',
  'me estoy muriendo',
  'urgencia',
  'emergencia',
  'ambulancia',

  // Salud mental. No se conversa: se deriva.
  'quitarme la vida',
  'matarme',
  'no quiero vivir',
  'hacerme dano',
  'suicid',
] as const;

/**
 * ¿Este texto toca el léxico de alarma?
 *
 * Se usa sobre las OPCIONES que devuelve el modelo, no sobre el mensaje de la
 * enfermera: el mensaje ya está acotado por el system prompt, las opciones son
 * lo que termina siendo tocable en pantalla.
 */
export function tocaAlarma(texto: string): boolean {
  const limpio = normalizar(texto);
  return LEXICO_ALARMA.some((termino) => limpio.includes(termino));
}

/* =========================================================================
   Copy de la derivación. Vive acá para que exista UNA sola redacción:
   la usa el botón fijo de todas las pantallas y la pantalla /urgencia.
   ====================================================================== */

/** Texto del botón fijo. Lo controlamos nosotros, no el modelo. */
export const ETIQUETA_DERIVACION = 'Me siento mal ahora';

/** Ruta de la pantalla terminal. Terminal = la conversación se corta acá. */
export const RUTA_URGENCIA = '/urgencia';

/**
 * Teléfonos que se imprimen en pantalla, con su fuente.
 *
 * Regla dura del proyecto: ninguna afirmación sin fuente verificable. Un
 * número de teléfono que alguien va a marcar estando mal es exactamente el
 * tipo de dato que no se escribe de memoria.
 */
export const TELEFONOS = {
  samu: {
    numero: '131',
    nombre: 'SAMU',
    fuente:
      'MINSAL — «Equipo SAMU Los Lagos recuerda el buen uso del 131» ' +
      '(minsal.cl/equipo-samu-los-lagos-recuerda-el-buen-uso-del-131/) y ' +
      'Servicio de Salud Metropolitano Central (ssmc.gob.cl/centros-de-salud/samu/), ' +
      'consultado 2026-08-05',
  },
  saludResponde: {
    numero: '600 360 77 77',
    nombre: 'Salud Responde',
    fuente:
      'ChileAtiende, ficha 2467 «Salud Responde» ' +
      '(chileatiende.gob.cl/fichas/2467-salud-responde), consultado 2026-08-05',
  },
} as const;
