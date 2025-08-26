
'use server';

import {
  generateStory,
  GenerateStoryInput,
  GenerateStoryOutput,
} from '@/ai/flows/generate-story';
import {
  languagePartner,
  LanguagePartnerInput,
  LanguagePartnerOutput,
} from '@/ai/flows/language-partner';

export async function generateStoryAction(
  input: GenerateStoryInput
): Promise<{ success: true; data: GenerateStoryOutput } | { success: false; error: string }> {
  try {
    const result = await generateStory(input);
    return { success: true, data: result };
  } catch (error) {
    console.error('Error generating story:', error);
    return { success: false, error: 'An error occurred while generating the story. Please try again.' };
  }
}

export async function languagePartnerAction(
  input: LanguagePartnerInput
): Promise<{ success: true; data: LanguagePartnerOutput } | { success: false; error: string }> {
  try {
    const result = await languagePartner(input);
    return { success: true, data: result };
  } catch (error) {
    console.error('Error with language partner:', error);
    return { success: false, error: 'An error occurred with the AI partner. Please try again.' };
  }
}
