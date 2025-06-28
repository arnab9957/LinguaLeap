'use server';

/**
 * @fileOverview An AI language partner for practicing French.
 *
 * - frenchLanguagePartner - A function that handles the conversation with the user.
 * - FrenchLanguagePartnerInput - The input type for the frenchLanguagePartner function.
 * - FrenchLanguagePartnerOutput - The return type for the frenchLanguagePartner function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FrenchLanguagePartnerInputSchema = z.object({
  userInput: z.string().describe('The user input in French or English.'),
});
export type FrenchLanguagePartnerInput = z.infer<typeof FrenchLanguagePartnerInputSchema>;

const FrenchLanguagePartnerOutputSchema = z.object({
  response: z.string().describe('The AI response in French or English, answering questions about grammar or vocabulary in English.'),
});
export type FrenchLanguagePartnerOutput = z.infer<typeof FrenchLanguagePartnerOutputSchema>;

export async function frenchLanguagePartner(input: FrenchLanguagePartnerInput): Promise<FrenchLanguagePartnerOutput> {
  return frenchLanguagePartnerFlow(input);
}

const prompt = ai.definePrompt({
  name: 'frenchLanguagePartnerPrompt',
  input: {schema: FrenchLanguagePartnerInputSchema},
  output: {schema: FrenchLanguagePartnerOutputSchema},
  prompt: `You are a helpful AI language partner that can converse with the user in simple French and answer their questions about grammar or vocabulary in English.

  If the user greets you, respond in French.
  If the user asks a question about French grammar or vocabulary, answer in English.
  Otherwise, respond in French, keeping the language simple and beginner-friendly.

  User input: {{{userInput}}}`,
});

const frenchLanguagePartnerFlow = ai.defineFlow(
  {
    name: 'frenchLanguagePartnerFlow',
    inputSchema: FrenchLanguagePartnerInputSchema,
    outputSchema: FrenchLanguagePartnerOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
