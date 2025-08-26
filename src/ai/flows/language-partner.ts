
'use server';

/**
 * @fileOverview An AI language partner for practicing a given language.
 *
 * - languagePartner - A function that handles the conversation with the user.
 * - LanguagePartnerInput - The input type for the languagePartner function.
 * - LanguagePartnerOutput - The return type for the languagePartner function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const LanguagePartnerInputSchema = z.object({
  userInput: z.string().describe('The user input in the target language or English.'),
  language: z.string().describe('The language the user is practicing.'),
});
export type LanguagePartnerInput = z.infer<typeof LanguagePartnerInputSchema>;

const LanguagePartnerOutputSchema = z.object({
  response: z.string().describe('The AI response in the target language or English, answering questions about grammar or vocabulary in English.'),
});
export type LanguagePartnerOutput = z.infer<typeof LanguagePartnerOutputSchema>;

export async function languagePartner(input: LanguagePartnerInput): Promise<LanguagePartnerOutput> {
  return languagePartnerFlow(input);
}

const prompt = ai.definePrompt({
  name: 'languagePartnerPrompt',
  input: {schema: LanguagePartnerInputSchema},
  output: {schema: LanguagePartnerOutputSchema},
  prompt: `You are a helpful AI language partner that can converse with the user in simple {{{language}}} and answer their questions about grammar or vocabulary in English.

  If the user greets you, respond in {{{language}}}.
  If the user asks a question about {{{language}}} grammar or vocabulary, answer in English.
  Otherwise, respond in {{{language}}}, keeping the language simple and beginner-friendly.

  User input: {{{userInput}}}`,
});

const languagePartnerFlow = ai.defineFlow(
  {
    name: 'languagePartnerFlow',
    inputSchema: LanguagePartnerInputSchema,
    outputSchema: LanguagePartnerOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
