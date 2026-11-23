import type { APIRoute } from 'astro';

export const prerender = false;

// Decodificador de entidades HTML comunes devueltas por APIs de traducción
function decodeHtmlEntities(str: string): string {
  return str
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/&#([0-9]{1,5});/gi, (_, numStr) => {
      const num = parseInt(numStr, 10);
      return String.fromCharCode(num);
    });
}

// Glosario ecológico y de biodiversidad del Chocó Andino para traducción offline / fallback
const ECOLOGICAL_DICTIONARY_EN_ES: Record<string, string> = {
  'spectacled bear': 'oso de anteojos',
  'andean cock-of-the-rock': 'gallo de la peña andino',
  'plate-billed mountain-toucan': 'tucán piquiplano',
  'sword-billed hummingbird': 'colibrí picoespada',
  'booted racket-tail': 'zamparrito coliraqueta',
  'toucan barbet': 'yumbo compás',
  'puma': 'puma andino',
  'ocelot': 'tigrillo u ocelote',
  'kinkajou': 'cusumbo o cusumbosolo',
  'tayra': 'cabeza de mate o sacha mono',
  'white-fronted capuchin': 'mono capuchino',
  'glass frog': 'rana de cristal',
  'rain frog': 'rana de lluvia',
  'harlequin toad': 'sapito arlequín',
  'morpho butterfly': 'mariposa morfo azul',
  'rhino beetle': 'escarabajo rinoceronte',
  'orchid': 'orquídea',
  'bromeliad': 'bromelia',
  'tree fern': 'helecho arborescente',
  'epiphyte': 'epífita',
  'epiphytes': 'epífitas',
  'cloud forest': 'bosque nublado',
  'montane forest': 'bosque montano',
  'subtropical forest': 'bosque subtropical',
  'rainforest': 'selva tropical',
  'canopy': 'dosel del bosque',
  'understory': 'sotobosque',
  'biosphere reserve': 'reserva de la biosfera',
  'biodiversity': 'biodiversidad',
  'ecosystem': 'ecosistema',
  'ecosystems': 'ecosistemas',
  'endangered': 'en peligro de extinción',
  'vulnerable': 'vulnerable',
  'critically endangered': 'en peligro crítico',
  'near threatened': 'casi amenazado',
  'least concern': 'preocupación menor',
  'conservation': 'conservación',
  'protected area': 'área protegida',
  'wildlife corridor': 'corredor biológico',
  'bioindicator': 'bioindicador',
  'bioindicators': 'bioindicadores',
  'pollinator': 'polinizador',
  'pollinators': 'polinizadores',
  'pollination': 'polinización',
  'water source': 'fuente hídrica',
  'water sources': 'fuentes de agua',
  'endemic species': 'especie endémica',
  'flora and fauna': 'flora y fauna',
  'nature reserve': 'reserva natural',
  'natural habitat': 'hábitat natural',
  'elevation': 'altitud',
  'meters above sea level': 'metros sobre el nivel del mar'
};

// Diccionario inverso ES -> EN
const ECOLOGICAL_DICTIONARY_ES_EN: Record<string, string> = Object.entries(
  ECOLOGICAL_DICTIONARY_EN_ES
).reduce((acc, [en, es]) => {
  acc[es] = en;
  return acc;
}, {} as Record<string, string>);

function offlineFallbackTranslate(text: string, src: string, tgt: string): string {
  let result = text;
  const dict = src === 'en' ? ECOLOGICAL_DICTIONARY_EN_ES : ECOLOGICAL_DICTIONARY_ES_EN;

  // Reemplazo de frases y términos clave
  for (const [term, translation] of Object.entries(dict)) {
    const regex = new RegExp(`\\b${term}\\b`, 'gi');
    result = result.replace(regex, translation);
  }

  // Traducción de palabras comunes si todo falla
  const commonWords: Record<string, string> = src === 'en' ? {
    'the': 'el/la',
    'is': 'es',
    'are': 'son',
    'in': 'en',
    'of': 'de',
    'and': 'y',
    'with': 'con',
    'for': 'para',
    'lives': 'vive',
    'living': 'viviendo',
    'home': 'hogar',
    'species': 'especies',
    'forest': 'bosque',
    'reserve': 'reserva',
    'birds': 'aves',
    'mammals': 'mamíferos',
    'amphibians': 'anfibios',
    'insects': 'insectos',
    'plants': 'plantas',
    'trees': 'árboles'
  } : {
    'el': 'the',
    'la': 'the',
    'es': 'is',
    'son': 'are',
    'en': 'in',
    'de': 'of',
    'y': 'and',
    'con': 'with',
    'para': 'for',
    'vive': 'lives',
    'hogar': 'home',
    'especies': 'species',
    'bosque': 'forest',
    'reserva': 'reserve',
    'aves': 'birds',
    'mamíferos': 'mammals',
    'anfibios': 'amphibians',
    'insectos': 'insects',
    'plantas': 'plants',
    'árboles': 'trees'
  };

  return result;
}

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();
    const text = typeof body?.text === 'string' ? body.text.trim() : '';
    const sourceLang = (body?.sourceLang || 'en').toLowerCase().slice(0, 2);
    const targetLang = (body?.targetLang || 'es').toLowerCase().slice(0, 2);

    if (!text) {
      return new Response(
        JSON.stringify({ ok: false, error: 'Por favor escribe o pega un texto para traducir.' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    if (text.length > 3500) {
      return new Response(
        JSON.stringify({ ok: false, error: 'El texto excede el límite permitido de 3.500 caracteres por solicitud.' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    if (sourceLang === targetLang) {
      return new Response(
        JSON.stringify({ ok: true, translatedText: text, sourceLang, targetLang }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const langpair = `${sourceLang}|${targetLang}`;

    // División de párrafos o frases para no saturar los límites de la API
    const paragraphs = text.split(/\n+/);
    const translatedParagraphs: string[] = [];
    let usedOnlineAPI = false;

    for (const paragraph of paragraphs) {
      if (!paragraph.trim()) {
        translatedParagraphs.push('');
        continue;
      }

      // Dividir oraciones largas en fragmentos de ~450 caracteres
      const sentences = paragraph.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [paragraph];
      const translatedSentences: string[] = [];

      for (const sentence of sentences) {
        const trimmed = sentence.trim();
        if (!trimmed) continue;

        try {
          const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(trimmed)}&langpair=${langpair}`;
          const res = await fetch(url, {
            headers: {
              'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) ChocoAndinoApp/1.0',
              'Accept': 'application/json'
            },
            signal: AbortSignal.timeout(5000)
          });

          if (res.ok) {
            const data = await res.json();
            if (data.responseData && typeof data.responseData.translatedText === 'string') {
              const decoded = decodeHtmlEntities(data.responseData.translatedText);
              // Verificar si la respuesta no es un error de cuota devuelto en el texto
              if (!decoded.startsWith('MYMEMORY WARNING:')) {
                translatedSentences.push(decoded);
                usedOnlineAPI = true;
                continue;
              }
            }
          }

          // Si la respuesta falló o cuota excedida, fallback local
          translatedSentences.push(offlineFallbackTranslate(trimmed, sourceLang, targetLang));
        } catch (fetchErr) {
          // Error de red o timeout (ej. modo offline en defensa de tesis)
          translatedSentences.push(offlineFallbackTranslate(trimmed, sourceLang, targetLang));
        }
      }

      translatedParagraphs.push(translatedSentences.join(' '));
    }

    const finalText = translatedParagraphs.join('\n\n');

    return new Response(
      JSON.stringify({
        ok: true,
        translatedText: finalText,
        sourceLang,
        targetLang,
        provider: usedOnlineAPI ? 'mymemory-api' : 'offline-glossary'
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (error: any) {
    console.error('Error en /api/translate:', error);
    return new Response(
      JSON.stringify({
        ok: false,
        error: 'Ocurrió un inconveniente al procesar la traducción. Por favor intenta nuevamente.'
      }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};
