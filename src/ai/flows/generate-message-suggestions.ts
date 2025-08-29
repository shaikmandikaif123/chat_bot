'use server';

/**
 * @fileOverview Provides message suggestions for the chat window.
 *
 * - generateMessageSuggestions - A function that generates message suggestions based on the current input.
 * - GenerateMessageSuggestionsInput - The input type for the generateMessageSuggestions function.
 * - GenerateMessageSuggestionsOutput - The return type for the generateMessageSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateMessageSuggestionsInputSchema = z.object({
  currentInput: z
    .string()
    .describe('The current input in the chat window.'),
});
export type GenerateMessageSuggestionsInput = z.infer<typeof GenerateMessageSuggestionsInputSchema>;

const GenerateMessageSuggestionsOutputSchema = z.object({
  suggestions: z.array(
    z.string().describe('A suggested phrase or word.')
  ).describe('Suggested phrases or words based on the current input.')
});
export type GenerateMessageSuggestionsOutput = z.infer<typeof GenerateMessageSuggestionsOutputSchema>;

export async function generateMessageSuggestions(input: GenerateMessageSuggestionsInput): Promise<GenerateMessageSuggestionsOutput> {
  return generateMessageSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateMessageSuggestionsPrompt',
  input: {schema: GenerateMessageSuggestionsInputSchema},
  output: {schema: GenerateMessageSuggestionsOutputSchema},
  prompt: `You are a chat assistant that helps users compose messages quickly. Given the current input in the chat window, suggest relevant phrases or words that the user might want to use next.  Provide 3-5 suggestions.

Current input: {{{currentInput}}}

Suggestions:`, 
});

const generateMessageSuggestionsFlow = ai.defineFlow(
  {
    name: 'generateMessageSuggestionsFlow',
    inputSchema: GenerateMessageSuggestionsInputSchema,
    outputSchema: GenerateMessageSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
