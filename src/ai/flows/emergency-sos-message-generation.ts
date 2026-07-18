'use server';

/**
 * @fileOverview Generates an emergency SOS message with user and location data.
 *
 * - generateSosMessage - A function that generates the SOS message.
 * - SosMessageInput - The input type for the generateSosMessage function.
 * - SosMessageOutput - The return type for the generateSosMessage function.
 */

import {z} from 'genkit';

const SosMessageInputSchema = z.object({
  userName: z.string().describe('The name of the user.'),
  location: z.string().describe('The current location of the user.'),
  reason: z.string().describe('The reason for the SOS request.'),
});
export type SosMessageInput = z.infer<typeof SosMessageInputSchema>;

const SosMessageOutputSchema = z.object({
  message: z.string().describe('The generated SOS message.'),
});
export type SosMessageOutput = z.infer<typeof SosMessageOutputSchema>;

function getGeminiApiKey(): string | undefined {
  return process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
}

function buildFallbackMessage(input: SosMessageInput): SosMessageOutput {
  return {
    message:
      `Emergency SOS! User: ${input.userName}, Location: ${input.location}, ` +
      `Reason: ${input.reason}. Please send help immediately! ` +
      'This message was automatically generated from MCONNECTS app.',
  };
}

type SosMessageFlow = (input: SosMessageInput) => Promise<SosMessageOutput>;

let generateSosMessageFlow: SosMessageFlow | null = null;

async function getGenerateSosMessageFlow(): Promise<SosMessageFlow> {
  if (!generateSosMessageFlow) {
    const {getAi} = await import('@/ai/genkit');
    const ai = getAi();

    const prompt = ai.definePrompt({
      name: 'sosMessagePrompt',
      input: {schema: SosMessageInputSchema},
      output: {schema: SosMessageOutputSchema},
      prompt: `Emergency SOS! User: {{{userName}}}, Location: {{{location}}}, Reason: {{{reason}}}. Please send help immediately! This message was automatically generated from MCONNECTS app.`,
    });

    generateSosMessageFlow = ai.defineFlow(
      {
        name: 'generateSosMessageFlow',
        inputSchema: SosMessageInputSchema,
        outputSchema: SosMessageOutputSchema,
      },
      async input => {
        console.log(`SOS Triggered: ${JSON.stringify(input)}`);
        const {output} = await prompt(input);
        return output!;
      }
    );
  }

  return generateSosMessageFlow;
}

export async function generateSosMessage(input: SosMessageInput): Promise<SosMessageOutput> {
  if (!getGeminiApiKey()) {
    console.log(`SOS Triggered (template fallback): ${JSON.stringify(input)}`);
    return buildFallbackMessage(input);
  }

  const flow = await getGenerateSosMessageFlow();
  return flow(input);
}
