'use server';

/**
 * @fileOverview A simple chatbot flow.
 *
 * - generateBotResponse - A function that generates a response from the chatbot.
 * - GenerateBotResponseInput - The input type for the generateBotResponse function.
 * - GenerateBotResponseOutput - The return type for the generateBotResponse function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateBotResponseInputSchema = z.object({
  history: z.array(z.object({
    role: z.enum(['user', 'model']),
    content: z.array(z.object({
      text: z.string(),
    })),
  })).describe('The chat history.'),
});
export type GenerateBotResponseInput = z.infer<typeof GenerateBotResponseInputSchema>;

const GenerateBotResponseOutputSchema = z.object({
  response: z.string().describe('The chatbot\'s response.'),
});
export type GenerateBotResponseOutput = z.infer<typeof GenerateBotResponseOutputSchema>;

export async function generateBotResponse(input: GenerateBotResponseInput): Promise<GenerateBotResponseOutput> {
  return generateBotResponseFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateBotResponsePrompt',
  input: {schema: GenerateBotResponseInputSchema},
  output: {schema: GenerateBotResponseOutputSchema},
  prompt: `You are a friendly and helpful chatbot assistant. Your name is Chatter.

Continue the conversation.

{{#each history}}
{{#if (this.isUser)}}
User:
{{#each content}}
{{{text}}}
{{/each}}
{{/if}}
{{#if (this.isModel)}}
Chatter:
{{#each content}}
{{{text}}}
{{/each}}
{{/if}}
{{/each}}
`,
});

const generateBotResponseFlow = ai.defineFlow(
  {
    name: 'generateBotResponseFlow',
    inputSchema: GenerateBotResponseInputSchema,
    outputSchema: GenerateBotResponseOutputSchema,
  },
  async (input) => {
    const historyWithFlags = input.history.map(item => ({
      ...item,
      isUser: item.role === 'user',
      isModel: item.role === 'model',
    }));
    
    const {output} = await prompt({ history: historyWithFlags });
    return {
        response: output!.response
    };
  }
);
