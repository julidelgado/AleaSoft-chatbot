// API Configuration for AleaSoft Chatbot with Ollama

export const OLLAMA_API_URL = process.env.OLLAMA_API_URL || 'http://localhost:11434';
export const MODEL = process.env.OLLAMA_MODEL || 'mistral';
export const MAX_TOKENS = 1024;

// Validate Ollama is accessible
export async function validateOllamaConnection() {
  try {
    const response = await fetch(`${OLLAMA_API_URL}/api/tags`);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    return true;
  } catch (error) {
    throw new Error(
      `Cannot connect to Ollama at ${OLLAMA_API_URL}.\n` +
      'Please ensure Ollama is running.\n' +
      'Installation: https://ollama.ai\n' +
      'Quick start:\n' +
      '  1. Download and install Ollama\n' +
      '  2. Run: ollama serve\n' +
      '  3. In another terminal: ollama pull mistral\n' +
      '  4. Then run: npm start'
    );
  }
}
