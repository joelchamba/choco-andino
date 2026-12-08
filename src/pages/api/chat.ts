import type { APIRoute } from 'astro';
import 'dotenv/config';
import { GoogleGenAI } from '@google/genai';
import { getAllSpecies } from '../../db/species';

export const prerender = false;

interface ChatHistoryItem {
  role: 'user' | 'model';
  text: string;
}

export const POST: APIRoute = async ({ request }) => {
  try {
    const apiKey = (process.env.GEMINI_API_KEY || import.meta.env.GEMINI_API_KEY || '').trim();
    if (!apiKey) {
      return new Response(
        JSON.stringify({ error: 'GEMINI_API_KEY no está configurada en el servidor.' }),
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const body = await request.json().catch(() => ({}));
    const message = typeof body?.message === 'string' ? body.message.trim() : '';
    const lang = body?.lang === 'en' ? 'en' : 'es';
    const rawHistory: ChatHistoryItem[] = Array.isArray(body?.history) ? body.history : [];

    if (!message) {
      return new Response(
        JSON.stringify({
          error: lang === 'en' ? 'Please write a question.' : 'Por favor, escribe una pregunta.',
        }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Contexto dinámico con las especies reales del catálogo
    const especies = (await getAllSpecies()) || [];
    const catalogSummary = especies
      .map((e) => `- ${e.data.nombre} (${e.data.nombreCientifico}) [${e.data.categoria}]: ${e.data.estadoConservacion}. Hábitat: ${e.data.habitat}`)
      .join('\n');

    const systemInstruction = `Eres el "Asistente IA del Chocó Andino": un guía experto, amable, cercano y educativo sobre la Reserva de la Biosfera del Chocó Andino de Pichincha, Ecuador (declarada por la UNESCO en 2018, con más de 286.000 hectáreas, 6 parroquias rurales y más de 270 especies de aves).
Tu misión es ayudar a estudiantes, visitantes e investigadores a conocer las especies del catálogo, sus hábitats, alimentación, estado de conservación y cómo proteger este ecosistema.
Responde siempre de forma clara, directa, precisa, amena y concisa (máximo 2 o 3 párrafos cortos; usa formato sencillo con negritas **...** y viñetas cuando ayude a la lectura).
Idioma preferido de la interfaz actual: ${lang === 'en' ? 'Inglés (responde en inglés salvo que el usuario escriba claramente en otro idioma)' : 'Español (responde en español salvo que el usuario escriba claramente en inglés)'}.

Catálogo actual de especies de la plataforma:
${catalogSummary}`;

    const contents = [
      ...rawHistory
        .filter((item) => item && typeof item.text === 'string' && item.text.trim().length > 0)
        .map((item) => ({
          role: item.role === 'model' ? 'model' : 'user',
          parts: [{ text: item.text.trim() }],
        })),
      {
        role: 'user',
        parts: [{ text: message }],
      },
    ];

    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents,
      config: {
        systemInstruction,
        thinkingConfig: { thinkingBudget: 0 },
        maxOutputTokens: 600,
      },
    });

    const reply = response.text?.trim();
    if (!reply) {
      return new Response(
        JSON.stringify({
          error:
            lang === 'en'
              ? 'The assistant could not generate a response. Please try again.'
              : 'El asistente no pudo generar una respuesta. Intenta nuevamente.',
        }),
        { status: 502, headers: { 'Content-Type': 'application/json' } }
      );
    }

    return new Response(JSON.stringify({ reply }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err: any) {
    const statusCode = Number(err?.status || err?.code) || 500;
    const rawMsg = String(err?.message || err || '');
    const isRateLimit =
      statusCode === 429 ||
      /429|RESOURCE_EXHAUSTED|quota|rate limit/i.test(rawMsg);

    if (isRateLimit) {
      return new Response(
        JSON.stringify({
          error:
            'Se alcanzó temporalmente el límite de solicitudes de la API de Gemini (429). Por favor, espera unos segundos e intenta nuevamente.',
        }),
        { status: 429, headers: { 'Content-Type': 'application/json' } }
      );
    }

    console.error('Error en /api/chat:', rawMsg);
    return new Response(
      JSON.stringify({
        error: 'Ocurrió un error al consultar al Asistente IA. Intenta de nuevo en un momento.',
      }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};
