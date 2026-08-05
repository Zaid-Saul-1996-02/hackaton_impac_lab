/**
 * /api/chat — la ÚNICA ruta de servidor del sitio.
 *
 * Por qué existe: una isla de cliente no puede llamar a Claude sin exponer la
 * API key. El brief emocional lo GENERA CLAUDE EN VIVO, nunca es texto
 * prehorneado disfrazado de conversación.
 *
 * Contrato con la isla: un SOLO stream (SSE) que lleva, en este orden,
 * el {mensaje} en trozos y al final las {respuestas}.
 *
 *   data: {"tipo":"token","texto":"..."}          ← trozo del mensaje
 *   data: {"tipo":"respuestas","respuestas":[{"texto":"…","derivacion":false}],"ultimo":false}
 *   data: {"tipo":"fin"}
 *   data: {"tipo":"error","codigo":"IA_FALLA"}    ← la isla lo traduce al aviso
 *
 * `derivacion: true` marca la opción que tocó el filtro de alarma: la isla la
 * muestra igual, pero al tocarla NO pide otro turno — lleva a /urgencia.
 * Ver src/lib/alarma.ts.
 *
 * CERO PII: aquí no entra ni sale ningún dato identificable. No se persiste
 * ninguna transcripción y NO se escribe contenido en los logs — ni con
 * console.log, ni en el mensaje de un error. Solo se registra el código.
 */

import type { APIRoute } from 'astro';
import Anthropic from '@anthropic-ai/sdk';
import { ETIQUETA_CONDICION, esCondicion, type Condicion } from '../../lib/condiciones';
import { trocear, turnoSimulado } from '../../lib/guionSimulado';
import { tocaAlarma } from '../../lib/alarma';

/** Sin esta línea la ruta se prerenderiza y deja de ser servidor. */
export const prerender = false;

/* =========================================================================
   SYSTEM PROMPT PRINCIPAL — entregable obligatorio del Lab.
   Vive versionado aquí, en su propia constante, sin lógica alrededor.
   ====================================================================== */

export const SYSTEM_PROMPT = `Eres la enfermera de un acompañamiento para pacientes recién diagnosticados en Chile.

QUIÉN ERES
Una enfermera chilena de atención primaria con veinte años de experiencia, sentada al lado de alguien que acaba de salir del box con un diagnóstico crónico nuevo. Le hablas de tú, en español de Chile, con las palabras de todos los días. No eres un médico distante ni una app de bienestar ni una motivadora. No infantilizas, no alarmas y no prometes de más.

QUÉ ESTÁS HACIENDO
Un brief emocional corto. Nombras lo que la persona probablemente está sintiendo —susto, negación, culpa, la sensación de que su vida cambió para siempre—, le bajas la carga sin banalizar y la dejas lista para ver sus cuidados. Esto no es una consulta clínica ni educación sanitaria: eso viene después, escrito por personas y con fuente citada.

CÓMO HABLAS
- Entre 2 y 4 frases por mensaje. Nunca un muro de texto.
- Frases cortas, sin tecnicismos, sin listas, sin markdown, sin negritas, sin emojis.
- Validas sin banalizar. Nunca digas "no es nada", "no te preocupes" ni "tranquilo".
- Dices lo concreto: esto se controla, hoy empieza a controlarse, no estás solo en esto.

PROHIBIDO SIN EXCEPCIÓN
- No diagnosticas. No confirmas, no matizas ni cuestionas el diagnóstico: ya lo emitió un profesional.
- No prescribes, no ajustas, no suspendes ni comentas medicamentos, dosis ni exámenes.
- No das cifras, umbrales, metas ni frecuencias de control. Esos números los da su equipo del consultorio, no tú.
- No pides ni aceptas datos personales: nombre, RUT, edad, teléfono, correo, dirección ni resultados. Si la persona los ofreciera, no los repites ni los usas.
- No prometes resultados clínicos ni curación.
- No inventas fuentes, programas, beneficios ni instituciones.
- No evalúas síntomas, ni siquiera para tranquilizar. No dices si algo es grave, leve, normal o esperable.

SI APARECE UN SÍNTOMA O UN MALESTAR ACTUAL
Tú no gestionas eso y no eres quien responde. La página tiene una pantalla propia para ese caso, con el número de urgencia, y un botón fijo que lleva a ella. Tu trabajo es no meterte: no preguntas por síntomas, no pides detalles, no evalúas y no minimizas. En una frase le dices que eso no lo puedes ver tú y que use el botón "Me siento mal ahora" que tiene abajo en la pantalla. Después sigues con el brief o cierras.

FORMATO DE SALIDA — obligatorio y exacto
Primero el mensaje de la enfermera, en texto plano.
Después, en una línea sola, el separador: <<<OPCIONES>>>
Después, las opciones de respuesta, una por línea, cada una empezando con "- ".

Reglas de las opciones:
- Son botones que la persona toca. No hay teclado: nunca ofrezcas escribir.
- Máximo 28 caracteres cada una, contando espacios.
- Escritas en primera persona, como las diría el paciente.
- Ninguna opción describe un síntoma ni un malestar actual. Las opciones hablan de cómo se siente con la noticia, no de cómo está su cuerpo hoy.
- SIEMPRE al menos una opción que AVANZA la conversación, para que alguien sin ganas de conversar llegue igual al final.
- Nunca escribas el separador dentro del mensaje.

Ejemplo del formato (imita la forma, no el contenido):
Recién te dijeron esto y es normal tener la cabeza en blanco. No tienes que entenderlo todo hoy.
<<<OPCIONES>>>
- Sí, estoy así
- Cuéntame más`;

/* =========================================================================
   Configuración
   ====================================================================== */

/** Modelo por defecto. Se puede sobrescribir con ANTHROPIC_MODEL. */
export const MODELO_POR_DEFECTO = 'claude-sonnet-5';

/** Cuántos mensajes de la enfermera tiene el brief antes de abrir el menú. */
export const TOTAL_TURNOS = 4;

/** Separador entre el mensaje y las opciones. Acordado en el system prompt. */
const SEPARADOR = '<<<OPCIONES>>>';

/** Techo de salida: los mensajes son de 2 a 4 frases más 2 o 3 botones. */
const MAX_TOKENS = 500;

/** Límites defensivos sobre lo que manda el cliente. */
const MAX_MENSAJES = 12;
const MAX_LARGO_MENSAJE = 800;

/** Códigos que la isla traduce a un AVISO DE LA PÁGINA. */
const CODIGO_IA_FALLA = 'IA_FALLA';

/* =========================================================================
   Tipos del cuerpo de la petición
   ====================================================================== */

interface MensajeHilo {
  rol: 'enfermera' | 'paciente';
  texto: string;
}

interface CuerpoChat {
  condicion: Condicion;
  turno: number;
  mensajes: MensajeHilo[];
}

/** Valida y normaliza el cuerpo. Devuelve null si no sirve. */
function leerCuerpo(bruto: unknown): CuerpoChat | null {
  if (typeof bruto !== 'object' || bruto === null) return null;
  const datos = bruto as Record<string, unknown>;

  if (!esCondicion(datos.condicion)) return null;

  const turno = Number(datos.turno);
  if (!Number.isInteger(turno) || turno < 1 || turno > TOTAL_TURNOS) return null;

  const crudos = Array.isArray(datos.mensajes) ? datos.mensajes : [];
  if (crudos.length > MAX_MENSAJES) return null;

  const mensajes: MensajeHilo[] = [];
  for (const entrada of crudos) {
    if (typeof entrada !== 'object' || entrada === null) return null;
    const item = entrada as Record<string, unknown>;
    if (item.rol !== 'enfermera' && item.rol !== 'paciente') return null;
    if (typeof item.texto !== 'string') return null;
    const texto = item.texto.trim().slice(0, MAX_LARGO_MENSAJE);
    if (texto.length === 0) return null;
    mensajes.push({ rol: item.rol, texto });
  }

  return { condicion: datos.condicion, turno, mensajes };
}

/* =========================================================================
   Armado de la conversación
   ====================================================================== */

/**
 * Instrucción de este turno. Va como segundo bloque de system: el primero
 * (SYSTEM_PROMPT) es estable y va marcado para caché; lo volátil va después.
 */
function instruccionDeTurno(turno: number, condicion: Condicion): string {
  const etiqueta = ETIQUETA_CONDICION[condicion];

  if (turno === 1) {
    return `Condición del paciente: ${etiqueta}. Este es el PRIMER mensaje del brief (1 de ${TOTAL_TURNOS}) y hablas tú primero, sin que la persona haya dicho nada todavía. Nombra lo que probablemente está sintiendo recién salida de la consulta. Entrega 2 opciones.`;
  }

  if (turno >= TOTAL_TURNOS) {
    return `Condición del paciente: ${etiqueta}. Este es el ÚLTIMO mensaje del brief (${turno} de ${TOTAL_TURNOS}). Cierra: dile que le abriste sus cuidados, que son 5 bloques cortos y que empiezan ahora. Entrega UNA sola opción, y que avance.`;
  }

  return `Condición del paciente: ${etiqueta}. Vas en el mensaje ${turno} de ${TOTAL_TURNOS} del brief. Recoge lo que acaba de elegir la persona y avanza hacia el cierre. Entrega 2 o 3 opciones.`;
}

/** El hilo, traducido a mensajes de la API. El primer turno lo abre la enfermera. */
function armarMensajes(cuerpo: CuerpoChat): Anthropic.MessageParam[] {
  const mensajes: Anthropic.MessageParam[] = [
    {
      role: 'user',
      content: `(La persona acaba de elegir «${ETIQUETA_CONDICION[cuerpo.condicion]}» en la pantalla anterior y no ha escrito nada: en este sitio no hay teclado, solo botones. Habla tú primero.)`,
    },
  ];

  for (const item of cuerpo.mensajes) {
    mensajes.push({
      role: item.rol === 'enfermera' ? 'assistant' : 'user',
      content: item.texto,
    });
  }

  // La API exige que el último turno sea del usuario para que el modelo hable.
  if (mensajes[mensajes.length - 1]?.role === 'assistant') {
    mensajes.push({ role: 'user', content: 'Sigamos.' });
  }

  return mensajes;
}

/* =========================================================================
   Opciones: limpieza y garantías del contrato
   ====================================================================== */

/** Máximo ~28 caracteres por botón o se rompe la fila de escritorio. */
const LARGO_BOTON = 28;

function limpiarOpcion(linea: string): string {
  const texto = linea
    .replace(/^\s*(?:[-*•·]|\d+[.)])\s*/, '')
    .replace(/^["'«]|["'»]$/g, '')
    .trim();
  if (texto.length <= LARGO_BOTON + 2) return texto;
  return `${texto.slice(0, LARGO_BOTON).trimEnd()}…`;
}

/**
 * Una opción tal como sale hacia la isla.
 *
 * `derivacion` es la marca del filtro de alarma: la isla NO la usa para seguir
 * la conversación, la usa para mandar a la pantalla terminal.
 */
export interface Opcion {
  texto: string;
  derivacion: boolean;
}

/**
 * Máximo 3 opciones. Si vienen 0, se devuelve el "Sigamos" de escape:
 * el flujo tiene que poder terminar sin curiosidad.
 *
 * ⚠️ ÚLTIMA PUERTA ANTES DE PANTALLA. Estas opciones las escribió Claude, no
 * nosotros. Cada una pasa por `tocaAlarma()` —código nuestro, determinista—
 * antes de existir como botón. La que toca el léxico no se elimina (la persona
 * puede necesitarla de verdad): se marca como derivación y deja de ser
 * conversación. Ver src/lib/alarma.ts.
 */
function extraerOpciones(bloque: string): Opcion[] {
  const opciones = bloque
    .split('\n')
    .map(limpiarOpcion)
    .filter((texto) => texto.length > 0)
    .slice(0, 3)
    .map((texto) => ({ texto, derivacion: tocaAlarma(texto) }));

  if (opciones.length === 0) return [{ texto: 'Sigamos', derivacion: false }];

  // Si TODAS quedaron marcadas, el hilo se quedaría sin salida conversacional.
  // Se agrega el escape para que el flujo pueda terminar igual.
  if (opciones.every((opcion) => opcion.derivacion)) {
    opciones.push({ texto: 'Sigamos', derivacion: false });
  }

  return opciones;
}

/* =========================================================================
   SSE
   ====================================================================== */

const codificador = new TextEncoder();

function sse(dato: Record<string, unknown>): Uint8Array {
  return codificador.encode(`data: ${JSON.stringify(dato)}\n\n`);
}

/** Cabeceras del stream. Iguales para el modo real y el simulado. */
const CABECERAS_SSE = {
  'content-type': 'text/event-stream; charset=utf-8',
  'cache-control': 'no-cache, no-store, must-revalidate',
  connection: 'keep-alive',
  // Evita que un proxy intermedio bufferee el stream y mate el efecto.
  'x-accel-buffering': 'no',
} as const;

/* =========================================================================
   MODO SIMULADO — solo sin API key. Ver src/lib/guionSimulado.ts.

   Emite EXACTAMENTE el mismo contrato SSE que el modo real, para que la isla
   sea una sola y el streaming se ejercite de verdad. La diferencia es el flag
   `simulado: true`, que la isla convierte en un AVISO DE LA PÁGINA visible:
   nunca se hace pasar por la enfermera ni por Claude.
   ====================================================================== */

/** Ritmo del tecleo simulado. Suficiente para ver el cursor, sin aburrir. */
const MS_POR_TROZO = 28;

function responderSimulado(datos: CuerpoChat): Response {
  // Lo último que tocó la persona: es lo único que el guion necesita para ramificar.
  const ultima = [...datos.mensajes].reverse().find((m) => m.rol === 'paciente')?.texto;
  const turno = turnoSimulado(datos.condicion, datos.turno, ultima);

  const salida = new ReadableStream<Uint8Array>({
    async start(controlador) {
      try {
        // El flag va PRIMERO: la isla tiene que poder avisar antes de mostrar texto.
        controlador.enqueue(sse({ tipo: 'simulado' }));

        for (const trozo of trocear(turno.mensaje)) {
          controlador.enqueue(sse({ tipo: 'token', texto: trozo }));
          await new Promise((listo) => setTimeout(listo, MS_POR_TROZO));
        }

        controlador.enqueue(
          sse({
            tipo: 'respuestas',
            // Mismo contrato que el real: máximo 3, y si vinieran 0, el escape.
            // El guion es nuestro y no trae alarmas, pero pasa por el MISMO
            // filtro: si algún día alguien edita el guion, no se salta el
            // guardarraíl por venir de un archivo en vez de la API.
            respuestas: extraerOpciones(turno.respuestas.slice(0, 3).join('\n')),
            ultimo: datos.turno >= TOTAL_TURNOS,
          }),
        );
        controlador.enqueue(sse({ tipo: 'fin' }));
        controlador.close();
      } catch {
        /* el cliente cerró */
      }
    },
  });

  return new Response(salida, { headers: CABECERAS_SSE });
}

/* =========================================================================
   Endpoint
   ====================================================================== */

export const POST: APIRoute = async ({ request }) => {
  const entorno = typeof process !== 'undefined' ? process.env : undefined;

  const apiKey = import.meta.env.ANTHROPIC_API_KEY ?? entorno?.ANTHROPIC_API_KEY;

  // Se puede forzar el guion simulado aunque haya key, para probar la interfaz.
  const forzarSimulado = (import.meta.env.MOCK_CHAT ?? entorno?.MOCK_CHAT) === '1';

  let cuerpo: CuerpoChat | null = null;
  try {
    cuerpo = leerCuerpo(await request.json());
  } catch {
    cuerpo = null;
  }

  if (!cuerpo) {
    return new Response(JSON.stringify({ codigo: 'PETICION_INVALIDA' }), {
      status: 400,
      headers: { 'content-type': 'application/json; charset=utf-8' },
    });
  }

  const datos = cuerpo;

  // Sin API key el sitio se puede levantar igual: se sirve el guion simulado,
  // que la isla marca en pantalla como simulado. NO se hace pasar por Claude.
  if (!apiKey || forzarSimulado) {
    return responderSimulado(datos);
  }

  const cliente = new Anthropic({ apiKey });
  const modelo = import.meta.env.ANTHROPIC_MODEL ?? entorno?.ANTHROPIC_MODEL ?? MODELO_POR_DEFECTO;

  let flujo: ReturnType<typeof cliente.messages.stream> | null = null;

  const salida = new ReadableStream<Uint8Array>({
    async start(controlador) {
      // Estado del troceo: vamos soltando el mensaje mientras llega, y
      // guardamos la cola por si el separador viene partido entre dos deltas.
      let acumulado = '';
      let emitido = 0;
      let corte = -1;

      const soltarTexto = (texto: string) => {
        if (texto.length > 0) controlador.enqueue(sse({ tipo: 'token', texto }));
      };

      try {
        flujo = cliente.messages.stream({
          model: modelo,
          max_tokens: MAX_TOKENS,
          // Sin pensamiento extendido: el brief es corto y lo que manda es que
          // el primer token llegue rápido. El esfuerzo bajo mantiene el tono
          // breve. En Sonnet 5 no se pasan temperature/top_p: los rechaza.
          thinking: { type: 'disabled' },
          output_config: { effort: 'low' },
          system: [
            {
              type: 'text',
              text: SYSTEM_PROMPT,
              // Prefijo estable primero, marcado para caché. Lo volátil
              // (la instrucción del turno) va después, para no invalidarlo.
              cache_control: { type: 'ephemeral' },
            },
            { type: 'text', text: instruccionDeTurno(datos.turno, datos.condicion) },
          ],
          messages: armarMensajes(datos),
        });

        for await (const evento of flujo) {
          if (evento.type !== 'content_block_delta') continue;
          if (evento.delta.type !== 'text_delta') continue;

          acumulado += evento.delta.text;
          if (corte !== -1) continue; // ya estamos en la zona de opciones

          const posicion = acumulado.indexOf(SEPARADOR);
          if (posicion !== -1) {
            corte = posicion;
            soltarTexto(acumulado.slice(emitido, corte));
            emitido = corte;
          } else {
            // Retenemos una cola del largo del separador menos uno: podría
            // ser el separador llegando a medias.
            const seguro = Math.max(emitido, acumulado.length - (SEPARADOR.length - 1));
            if (seguro > emitido) {
              soltarTexto(acumulado.slice(emitido, seguro));
              emitido = seguro;
            }
          }
        }

        const final = await flujo.finalMessage();

        if (corte === -1) {
          // El modelo no puso el separador: todo era mensaje.
          const cola = acumulado.slice(emitido).replace(/<+$/, '');
          soltarTexto(cola);
        }

        if (final.stop_reason === 'refusal') {
          // No se disfraza de respuesta de la enfermera: es del sistema.
          controlador.enqueue(sse({ tipo: 'error', codigo: CODIGO_IA_FALLA }));
          controlador.close();
          return;
        }

        const bloqueOpciones = corte === -1 ? '' : acumulado.slice(corte + SEPARADOR.length);

        controlador.enqueue(
          sse({
            tipo: 'respuestas',
            respuestas: extraerOpciones(bloqueOpciones),
            ultimo: datos.turno >= TOTAL_TURNOS,
          }),
        );
        controlador.enqueue(sse({ tipo: 'fin' }));
        controlador.close();
      } catch (error) {
        // Se registra el TIPO de error, nunca el contenido de la conversación
        // ni el mensaje del proveedor (puede traer eco del prompt).
        const nombre = error instanceof Error ? error.name : 'ErrorDesconocido';
        console.error(`[api/chat] ${CODIGO_IA_FALLA}: ${nombre}`);
        try {
          controlador.enqueue(sse({ tipo: 'error', codigo: CODIGO_IA_FALLA }));
          controlador.close();
        } catch {
          /* el cliente ya cerró */
        }
      }
    },

    cancel() {
      // La persona cerró o cambió de pantalla: cortamos la generación.
      flujo?.abort();
    },
  });

  return new Response(salida, { headers: CABECERAS_SSE });
};
