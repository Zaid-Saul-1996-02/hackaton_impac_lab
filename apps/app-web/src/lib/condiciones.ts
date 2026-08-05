/**
 * condiciones.ts — las dos condiciones del MVP y sus 5 bloques de cuidados.
 *
 * REGLAS DURAS QUE ATRAVIESAN ESTE ARCHIVO:
 * - El sistema NO diagnostica. Todo parte de un diagnóstico ya emitido por un
 *   profesional. Ningún texto de aquí confirma, matiza ni cuestiona nada.
 * - NO se prescribe, ajusta ni suspende tratamiento farmacológico.
 * - Ninguna afirmación clínica sin fuente. Donde no hay fuente verificada,
 *   NO se escribe un número: se escribe "te lo va a decir tu equipo".
 *   Por eso en este archivo no hay umbrales, metas ni dosis.
 * - Español de Chile, cotidiano, no clínico. Ni distante, ni infantilizante,
 *   ni alarmista, ni optimista de más.
 *
 * ESTADO DE VERIFICACIÓN: todas las fuentes de abajo están marcadas
 * `verificada: false`. Son las guías correctas por nombre, pero nadie del
 * equipo las ha contrastado contra el documento vigente a agosto de 2026.
 * La interfaz DEBE mostrar el marcador de dato no verificado.
 */

/* -------------------------------------------------------------------------
   Tipo y etiquetas
   ---------------------------------------------------------------------- */

export type Condicion = 'diabetes' | 'hipertension';

/** Las dos condiciones del MVP, en el orden en que aparecen en la landing. */
export const CONDICIONES: readonly Condicion[] = ['diabetes', 'hipertension'] as const;

/** Guarda de tipo. Úsala para validar un parámetro de URL o de sessionStorage. */
export function esCondicion(valor: unknown): valor is Condicion {
  return valor === 'diabetes' || valor === 'hipertension';
}

/** Nombre clínico legible. Para títulos y barra del hilo. */
export const ETIQUETA_CONDICION: Record<Condicion, string> = {
  diabetes: 'Diabetes tipo 2',
  hipertension: 'Hipertensión arterial',
};

/** Palabra corta, la del botón de la landing. */
export const ETIQUETA_CORTA: Record<Condicion, string> = {
  diabetes: 'Diabetes',
  hipertension: 'Hipertensión',
};

/** Texto exacto de la barra superior del hilo (pantalla 2). */
export const BARRA_HILO: Record<Condicion, string> = {
  diabetes: 'Diabetes tipo 2 · sin cuenta, sin datos',
  hipertension: 'Hipertensión arterial · sin cuenta, sin datos',
};

/**
 * Cifra epidemiológica citable, la única con fuente verificable del proyecto.
 * ENS 2016-2017, MINSAL — población de 15 años y más.
 */
export const CIFRA_ENS: Record<Condicion, { texto: string; fuente: string }> = {
  diabetes: {
    texto: '12,3% de las personas de 15 años y más vive con diabetes tipo 2 en Chile.',
    fuente: 'Encuesta Nacional de Salud 2016-2017, MINSAL',
  },
  hipertension: {
    texto: '27,6% de las personas de 15 años y más vive con hipertensión en Chile.',
    fuente: 'Encuesta Nacional de Salud 2016-2017, MINSAL',
  },
};

/* -------------------------------------------------------------------------
   Bloques de cuidados
   ---------------------------------------------------------------------- */

/** Cuántos bloques tiene el recorrido de cuidados. Son 5, siempre. */
export const TOTAL_BLOQUES = 5;

export interface FuenteCitada {
  /** Texto exacto a mostrar tras "Fuente: ". */
  texto: string;
  /** URL oficial, o null si aún no se fijó la URL exacta. */
  url: string | null;
  /**
   * false = pendiente de verificar contra fuente oficial.
   * La interfaz debe mostrarlo como dato no verificado.
   */
  verificada: boolean;
}

export interface BloqueCuidado {
  /** Slug estable del bloque. Sirve para URLs y para memoria. */
  id: string;
  /** Posición 1..5. */
  indice: number;
  /** Etiqueta corta: "Comida", "Movimiento". Va en "Bloque 2 de 5 · Comida". */
  etiqueta: string;
  /** Titular del bloque. */
  titulo: string;
  /** Cuerpo, un elemento por párrafo. */
  cuerpo: string[];
  /** Fuente citada del bloque. Siempre presente. */
  fuente: FuenteCitada;
}

/** Aviso que la interfaz debe mostrar junto a cualquier fuente no verificada. */
export const AVISO_NO_VERIFICADO = 'dato pendiente de verificar contra fuente oficial';

const FUENTE_GES_DM2: FuenteCitada = {
  texto: 'Guía GES Diabetes Mellitus tipo 2, MINSAL',
  url: 'https://www.minsal.cl/',
  verificada: false,
};

const FUENTE_GES_HTA: FuenteCitada = {
  texto: 'Guía GES Hipertensión Arterial Primaria, MINSAL',
  url: 'https://www.minsal.cl/',
  verificada: false,
};

const FUENTE_PSCV: FuenteCitada = {
  texto: 'Orientación Técnica Programa de Salud Cardiovascular, MINSAL',
  url: 'https://www.minsal.cl/',
  verificada: false,
};

const CUIDADOS_DIABETES: BloqueCuidado[] = [
  {
    id: 'dm2-dia-a-dia',
    indice: 1,
    etiqueta: 'Tu día a día',
    titulo: 'Esto se controla, y se controla en tu casa.',
    cuerpo: [
      'La diabetes tipo 2 no se cura de una vez, pero sí se controla. Y la mayor parte de ese control no pasa en el consultorio: pasa en tu casa, en cosas chicas que se hacen todos los días.',
      'No tienes que cambiar tu vida entera esta semana. Tienes que cambiar unas pocas cosas y sostenerlas. Eso pesa más que un mes perfecto y después nada.',
      'Tu equipo del consultorio te va a decir cuáles son tus metas y cada cuánto te toca controlarte. Esos números son tuyos, no salen de una app.',
    ],
    fuente: FUENTE_GES_DM2,
  },
  {
    id: 'dm2-comida',
    indice: 2,
    etiqueta: 'Comida',
    titulo: 'No tienes que dejar de comer rico.',
    cuerpo: [
      'Nadie te va a pedir que comas lechuga el resto de tu vida. Lo que cambia es el equilibrio: menos azúcar suelta y menos harina blanca, más verdura, más legumbre, más agua.',
      'Lo que más mueve la aguja es lo que tomas. Las bebidas y los jugos azucarados suben el azúcar rapidísimo y no llenan. Cambiar eso por agua es el cambio más barato y más grande que puedes hacer hoy.',
      'Si en tu casa cocina otra persona, cuéntale. Esto es mucho más fácil cuando la olla es la misma para todos.',
      'En el consultorio hay nutricionista dentro del programa cardiovascular, y la hora no te cuesta. Pídela.',
    ],
    fuente: FUENTE_GES_DM2,
  },
  {
    id: 'dm2-movimiento',
    indice: 3,
    etiqueta: 'Movimiento',
    titulo: 'Caminar cuenta. En serio.',
    cuerpo: [
      'Moverse ayuda a que tu cuerpo use mejor el azúcar. No hace falta gimnasio ni ropa deportiva: caminar cuenta, bajarse una parada antes cuenta, la escalera cuenta.',
      'Lo importante es que sea seguido, no que sea intenso. Todos los días un poco le gana a una vez a la semana mucho.',
      'Si tienes problemas al caminar, dolor en el pecho o te has caído, dilo en tu control antes de empezar. Ahí te van a decir qué te sirve a ti.',
      'Revísate los pies cuando te saques los zapatos. Una ampolla o una herida chica que no duele es algo que hay que mostrar en el consultorio, no dejar pasar.',
    ],
    fuente: FUENTE_PSCV,
  },
  {
    id: 'dm2-remedios',
    indice: 4,
    etiqueta: 'Remedios y controles',
    titulo: 'Los remedios funcionan si los tomas siempre igual.',
    cuerpo: [
      'Tómatelos como te los indicaron, a la misma hora, todos los días. No los suspendas ni cambies la dosis por tu cuenta, aunque te sientas bien: sentirse bien es justamente lo que se busca, no la señal de que ya no hacen falta.',
      'Si algo te cae mal, te da sueño o simplemente se te olvidan, eso se conversa en el control. Hay maneras de arreglarlo, pero solo si lo dices.',
      'Los remedios de tu tratamiento los puedes retirar sin costo en la farmacia de tu CESFAM a través del Fondo de Farmacia (FOFAR), si estás en control ahí.',
      'Anda a tus controles aunque te sientas bien. Ir cuando ya te sientes mal es llegar tarde.',
    ],
    fuente: FUENTE_PSCV,
  },
  {
    id: 'dm2-alarma',
    indice: 5,
    etiqueta: 'Señales de alarma',
    titulo: 'Cuándo no hay que esperar al próximo control.',
    cuerpo: [
      'Hay cosas que se consultan al tiro, sin esperar la hora que tenías: sed y ganas de orinar que no paran, vómitos que no te dejan comer ni tomar agua, respiración agitada, mucha confusión o somnolencia.',
      'También: temblor, sudor frío, mucha hambre repentina o sentirte "raro" y desorientado. Eso puede ser azúcar baja y se atiende ahora.',
      'Y cualquier herida en los pies que no cierra, se pone roja o huele mal. Aunque no te duela. Sobre todo si no te duele.',
      'Ante cualquiera de estas, llama a Salud Responde (600 360 7777) o anda al servicio de urgencia. No es exagerar.',
    ],
    fuente: FUENTE_GES_DM2,
  },
];

const CUIDADOS_HIPERTENSION: BloqueCuidado[] = [
  {
    id: 'hta-dia-a-dia',
    indice: 1,
    etiqueta: 'Tu día a día',
    titulo: 'La presión alta no se siente. Por eso se mide.',
    cuerpo: [
      'La hipertensión casi nunca duele ni avisa. Mucha gente se entera igual que tú: en un control cualquiera. Que no se sienta no significa que no esté haciendo daño.',
      'La buena noticia es que es de las condiciones que mejor responden. Con tratamiento y controles, la mayoría de las personas la mantiene a raya y sigue haciendo su vida.',
      'Tu equipo del consultorio te va a decir cuál es tu meta de presión y cada cuánto te toca medirte. Ese número es tuyo y sale de ellos, no de internet.',
    ],
    fuente: FUENTE_GES_HTA,
  },
  {
    id: 'hta-comida',
    indice: 2,
    etiqueta: 'Comida',
    titulo: 'El problema tiene nombre: la sal escondida.',
    cuerpo: [
      'No es tanto el salero de la mesa. Es la sal que ya viene adentro: cecinas, sopas de sobre, caldos en cubo, snacks, conservas, pan y comida preparada.',
      'Mira el sello negro de "ALTO EN SODIO". Es la forma más rápida de saber qué dejar en la góndola sin tener que estudiar nada.',
      'En la cocina, reemplaza sal por ajo, cebolla, limón, orégano, comino, merkén. La comida no queda insípida, queda distinta.',
      'En el consultorio hay nutricionista dentro del programa cardiovascular y la hora no te cuesta. Pídela.',
    ],
    fuente: FUENTE_GES_HTA,
  },
  {
    id: 'hta-movimiento',
    indice: 3,
    etiqueta: 'Movimiento',
    titulo: 'Caminar cuenta. En serio.',
    cuerpo: [
      'Moverse baja la presión por sí solo. No hace falta gimnasio ni ropa deportiva: caminar cuenta, bajarse una parada antes cuenta, la escalera cuenta.',
      'Lo importante es que sea seguido, no que sea intenso. Todos los días un poco le gana a una vez a la semana mucho.',
      'Si fumas, dejarlo es lo que más te va a servir junto con el tratamiento. Y no tienes que hacerlo solo: en el CESFAM hay apoyo para dejarlo.',
      'Si tienes dolor en el pecho, te falta el aire o te mareas al esforzarte, dilo en tu control antes de empezar.',
    ],
    fuente: FUENTE_PSCV,
  },
  {
    id: 'hta-remedios',
    indice: 4,
    etiqueta: 'Remedios y controles',
    titulo: 'Los remedios funcionan si los tomas siempre igual.',
    cuerpo: [
      'Tómatelos como te los indicaron, a la misma hora, todos los días. No los suspendas ni cambies la dosis por tu cuenta, aunque te sientas bien: la presión baja porque los estás tomando, no porque ya se arregló.',
      'Si algo te cae mal, te da tos, te hincha los tobillos o simplemente se te olvidan, eso se conversa en el control. Se puede ajustar, pero solo si lo dices.',
      'Los remedios de tu tratamiento los puedes retirar sin costo en la farmacia de tu CESFAM a través del Fondo de Farmacia (FOFAR), si estás en control ahí.',
      'Anda a tus controles aunque te sientas bien. Con la presión, sentirse bien no es información.',
    ],
    fuente: FUENTE_PSCV,
  },
  {
    id: 'hta-alarma',
    indice: 5,
    etiqueta: 'Señales de alarma',
    titulo: 'Cuándo no hay que esperar al próximo control.',
    cuerpo: [
      'Anda a urgencia o llama al 131 si aparece: dolor o presión en el pecho, falta de aire de golpe, dolor de cabeza muy fuerte y distinto a los de siempre.',
      'También si se te tuerce la cara, se te duerme un brazo o una pierna de un solo lado, se te traba el habla o ves borroso de repente. Eso se atiende en minutos, no en horas.',
      'No manejes ni esperes a que se pase. Pide ayuda de inmediato.',
      'Para dudas que no son urgencia, está Salud Responde (600 360 7777), que atiende todos los días a toda hora.',
    ],
    fuente: FUENTE_GES_HTA,
  },
];

/** Los 5 bloques de cada condición, en orden. */
export const CUIDADOS: Record<Condicion, BloqueCuidado[]> = {
  diabetes: CUIDADOS_DIABETES,
  hipertension: CUIDADOS_HIPERTENSION,
};

/** Los 5 bloques de una condición. */
export function obtenerCuidados(condicion: Condicion): BloqueCuidado[] {
  return CUIDADOS[condicion];
}

/** Un bloque por su posición 1..5. undefined si te sales del rango. */
export function obtenerBloque(condicion: Condicion, indice: number): BloqueCuidado | undefined {
  return CUIDADOS[condicion].find((bloque) => bloque.indice === indice);
}

/** Etiqueta exacta de la pantalla 4: "Bloque 2 de 5 · Comida". */
export function etiquetaBloque(bloque: BloqueCuidado): string {
  return `Bloque ${bloque.indice} de ${TOTAL_BLOQUES} · ${bloque.etiqueta}`;
}
