
'use server';

/**
 * @fileOverview Generates a short, simple story in a given language based on a topic.
 *
 * - generateStory - A function that generates a story.
 * - GenerateStoryInput - The input type for the generateStory function.
 * - GenerateStoryOutput - The return type for the generateStory function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateStoryInputSchema = z.object({
  topic: z.string().describe('The topic of the story to generate.'),
  language: z.string().describe('The language to generate the story in.'),
});
export type GenerateStoryInput = z.infer<typeof GenerateStoryInputSchema>;

const GenerateStoryOutputSchema = z.object({
  story: z.string().describe('The generated story in the specified language.'),
  englishTranslation: z
    .string()
    .describe('The English translation of the generated story.'),
});
export type GenerateStoryOutput = z.infer<typeof GenerateStoryOutputSchema>;

export async function generateStory(input: GenerateStoryInput): Promise<GenerateStoryOutput> {
  return generateStoryFlow(input);
}

const generateStoryPrompt = ai.definePrompt({
  name: 'generateStoryPrompt',
  input: {schema: GenerateStoryInputSchema},
  output: {schema: GenerateStoryOutputSchema},
  prompt: `You are a helpful assistant specialized in creating simple, beginner-friendly stories in a given language.

  Please generate a short story in {{{language}}} based on the following topic: {{{topic}}}.

  The story should be easy to understand for beginners and should not contain complex grammar or vocabulary.

  Also provide an English translation of the story.

  Output the story and translation in JSON format, with the story in the 'story' field.
  `,
});

const generateStoryFlow = ai.defineFlow(
  {
    name: 'generateStoryFlow',
    inputSchema: GenerateStoryInputSchema,
    outputSchema: GenerateStoryOutputSchema,
  },
  async input => {
    const {output} = await generateStoryPrompt(input);
    return output!;
  }
);
