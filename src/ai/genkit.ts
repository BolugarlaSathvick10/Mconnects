import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';

let aiInstance: ReturnType<typeof genkit> | null = null;

export function getGeminiApiKey(): string | undefined {
  return process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
}

export function getAi() {
  const apiKey = getGeminiApiKey();
  if (!apiKey) {
    throw new Error(
      'GEMINI_API_KEY or GOOGLE_API_KEY is required for AI features. ' +
        'Get a key at https://aistudio.google.com/apikey and add it to .env.local'
    );
  }

  if (!aiInstance) {
    aiInstance = genkit({
      plugins: [googleAI({apiKey})],
      model: 'googleai/gemini-2.5-flash',
    });
  }

  return aiInstance;
}
