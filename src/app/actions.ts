
'use server';

import {
  generateFrenchStory,
  GenerateFrenchStoryInput,
  GenerateFrenchStoryOutput,
} from '@/ai/flows/generate-french-story';
import {
  frenchLanguagePartner,
  FrenchLanguagePartnerInput,
  FrenchLanguagePartnerOutput,
} from '@/ai/flows/french-language-partner';

export async function generateStoryAction(
  input: GenerateFrenchStoryInput
): Promise<{ success: true; data: GenerateFrenchStoryOutput } | { success: false; error: string }> {
  try {
    const result = await generateFrenchStory(input);
    return { success: true, data: result };
  } catch (error) {
    console.error('Error generating story:', error);
    return { success: false, error: 'An error occurred while generating the story. Please try again.' };
  }
}

export async function languagePartnerAction(
  input: FrenchLanguagePartnerInput
): Promise<{ success: true; data: FrenchLanguagePartnerOutput } | { success: false; error: string }> {
  try {
    const result = await frenchLanguagePartner(input);
    return { success: true, data: result };
  } catch (error) {
    console.error('Error with language partner:', error);
    return { success: false, error: 'An error occurred with the AI partner. Please try again.' };
  }
}
