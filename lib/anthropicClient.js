// Ollama API Communication Layer
// Handles querying Ollama with the AleaSoft system prompt

import { OLLAMA_API_URL, MODEL, MAX_TOKENS } from '../config/apiConfig.js';
import { SYSTEM_PROMPT } from '../config/systemPrompt.js';

/**
 * Detect the language of user input
 * @param {string} text - The text to analyze
 * @returns {string} - 'Spanish', 'English', or 'English' (default)
 */
function detectLanguage(text) {
  // Check for Spanish-specific punctuation first (strongest indicator)
  if (/[¿¡]/.test(text)) {
    return 'Spanish';
  }

  // Spanish keywords (expanded list)
  const spanishKeywords = /\b(pero|ahora|porque|también|más|menos|solo|debe|puede|sabe|va|voy|vamos|dice|hace|tiempo|bien|mal|bueno|malo|nuevo|viejo|otro|alguno|todo|parte|cosa|hombre|mujer|persona|gente|ciudad|país|casa|agua|fuego|tierra|aire|cara|cabeza|cuerpo|hola|buenos|días|noches|tardes|gracias|porfa|por favor|ayuda|información|sí|no|es|está|están|tengo|tienes|tiene|hacemos|hacen|puedo|podemos|quiero|eres|soy|somos|español|espana|españa|hablar|decir|hacer|ir|dar|saber|querer|poder|deber|tener|llegar|parecer|dejar|seguir|encontrar|llamar|venir|pensar|salir|esperar|quedar|poner|conocer|vivir|sentir|tratar|mirar|contar|empezar|esperar|buscar|existir|entrar|trabajar|escribir|perder|producir|ocurrir|entender|pedir|recibir|recordar|terminar|permitir|aparecer|conseguir|comenzar|servir|sacar|necesitar|mantener|resultar|leer|caer|cambiar|llevar|crear|abrir|considerar|usar|realizar|mostrar|creer|habría|sería|estaría|tendría|podría|vendría|haría|saldría|traería|vería|diría|querría|sabría|podría)\b/gi;

  // English keywords (expanded list)
  const englishKeywords = /\b(but|now|because|also|more|less|only|must|can|knows|goes|am|going|says|do|does|time|good|bad|new|old|other|some|all|part|thing|man|woman|person|people|city|country|home|water|fire|earth|air|face|head|body|hello|hi|good|morning|evening|night|thanks|please|help|information|yes|no|is|are|have|has|can|could|would|should|do|does|want|need|like|make|made|think|see|go|get|know|take|come|think|see|look|make|give|tell|find|ask|work|call|try|ask|feel|become|leave|put|mean|keep|let|begin|seem|help|turn|start|show|hear|play|run|move|like|live|believe|hold|bring|happen|write|provide|sit|stand|lose|pay|meet|include|continue|set|learn|change|lead|understand|watch|follow|stop|create|speak|read|allow|add|spend|grow|open|walk|win|offer|remember|love|consider|appear|buy|wait|serve|die|send|expect|build|stay|fall|cut|reach|kill|remain|suggest|raise|pass|sell|require|report|decide|pull|explain|develop|carry|break|receive|agree|support|hit|produce|eat|cover|catch|draw|choose|cause|follow|close|deal|release|try|ask|name|drop|describe|escape|repeat|avoid|arrange|manage|charge|reach|collect|gather|identify|indicate|interest|join|lead|miss|offer|participate|propose|reduce|release|represent|reveal|reverse|satisfy|select|separate|serve|shift|signal|simplify|sit|spend|stand|state|stay|steer|stress|strike|struggle|study|submit|substitute|succeed|suffer|suggest|suit|summarize|supervise|supply|support|suppress|suppose|surface|surge|surprise|surround|survey|suspect|suspend|sustain|swallow|swell|swim|swing|switch|symbolize|sympathize|synthesize|systemize)\b/gi;

  const spanishMatches = (text.match(spanishKeywords) || []).length;
  const englishMatches = (text.match(englishKeywords) || []).length;

  // If Spanish keywords are significantly more prevalent, it's Spanish
  if (spanishMatches > englishMatches) {
    return 'Spanish';
  }

  return 'English';
}

/**
 * Query Ollama with a user message
 * @param {string} userMessage - The user's query
 * @returns {Promise<string>} - The model's response
 */
export async function query(userMessage) {
  try {
    const detectedLanguage = detectLanguage(userMessage);

    // Create enhanced system prompt with explicit language instruction at the top for maximum priority
    const enhancedSystemPrompt = `RESPOND ONLY IN: ${detectedLanguage.toUpperCase()}
Your response must be 100% in ${detectedLanguage}. Do not use any other language. Do not explain or apologize about language. Just respond in ${detectedLanguage}.

${SYSTEM_PROMPT}`;

    const response = await fetch(`${OLLAMA_API_URL}/api/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: MODEL,
        stream: false,
        messages: [
          {
            role: 'system',
            content: enhancedSystemPrompt,
          },
          {
            role: 'user',
            content: userMessage,
          },
        ],
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const data = await response.json();

    // Extract and return the text content verbatim
    return data.message?.content || '';
  } catch (error) {
    throw new Error(`Ollama Error: ${error.message}`);
  }
}
