'use server';

/**
 * @fileOverview This file defines a Genkit flow to translate a French story to English.
 *
 * - translateFrenchStory - A function that translates a French story to English.
 * - TranslateFrenchStoryInput - The input type for the translateFrenchStory function.
 * - TranslateFrenchStoryOutput - The return type for the translateFrenchStory function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TranslateFrenchStoryInputSchema = z.object({
  frenchStory: z.string().describe('The French story to translate.'),
});
export type TranslateFrenchStoryInput = z.infer<typeof TranslateFrenchStoryInputSchema>;

const TranslateFrenchStoryOutputSchema = z.object({
  englishStory: z.string().describe('The translated English story.'),
});
export type TranslateFrenchStoryOutput = z.infer<typeof TranslateFrenchStoryOutputSchema>;

export async function translateFrenchStory(
  input: TranslateFrenchStoryInput
): Promise<TranslateFrenchStoryOutput> {
  return translateFrenchStoryFlow(input);
}

const translateFrenchStoryPrompt = ai.definePrompt({
  name: 'translateFrenchStoryPrompt',
  input: {schema: TranslateFrenchStoryInputSchema},
  output: {schema: TranslateFrenchStoryOutputSchema},
  prompt: `Translate the following French story to English:\n\n{{frenchStory}}`,
});

const translateFrenchStoryFlow = ai.defineFlow(
  {
    name: 'translateFrenchStoryFlow',
    inputSchema: TranslateFrenchStoryInputSchema,
    outputSchema: TranslateFrenchStoryOutputSchema,
  },
  async input => {
    const {output} = await translateFrenchStoryPrompt(input);
    return output!;
  }
);
