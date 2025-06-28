'use server';

/**
 * @fileOverview Generates a short, simple story in French based on a topic.
 *
 * - generateFrenchStory - A function that generates a French story.
 * - GenerateFrenchStoryInput - The input type for the generateFrenchStory function.
 * - GenerateFrenchStoryOutput - The return type for the generateFrenchStory function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateFrenchStoryInputSchema = z.object({
  topic: z.string().describe('The topic of the story to generate in French.'),
});
export type GenerateFrenchStoryInput = z.infer<typeof GenerateFrenchStoryInputSchema>;

const GenerateFrenchStoryOutputSchema = z.object({
  frenchStory: z.string().describe('The generated story in French.'),
  englishTranslation: z
    .string()
    .describe('The English translation of the generated French story.'),
});
export type GenerateFrenchStoryOutput = z.infer<typeof GenerateFrenchStoryOutputSchema>;

export async function generateFrenchStory(input: GenerateFrenchStoryInput): Promise<GenerateFrenchStoryOutput> {
  return generateFrenchStoryFlow(input);
}

const generateFrenchStoryPrompt = ai.definePrompt({
  name: 'generateFrenchStoryPrompt',
  input: {schema: GenerateFrenchStoryInputSchema},
  output: {schema: GenerateFrenchStoryOutputSchema},
  prompt: `You are a helpful assistant specialized in creating simple, beginner-friendly stories in French.

  Please generate a short story in French based on the following topic: {{{topic}}}.

  The story should be easy to understand for beginners and should not contain complex grammar or vocabulary.

  Also provide an English translation of the story.

  Output the story and translation in JSON format.
  `,
});

const generateFrenchStoryFlow = ai.defineFlow(
  {
    name: 'generateFrenchStoryFlow',
    inputSchema: GenerateFrenchStoryInputSchema,
    outputSchema: GenerateFrenchStoryOutputSchema,
  },
  async input => {
    const {output} = await generateFrenchStoryPrompt(input);
    return output!;
  }
);

