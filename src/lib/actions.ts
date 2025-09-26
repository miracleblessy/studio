'use server';

import { verifyChoreCompletion } from '@/ai/flows/verify-chore-completion';
import { revalidatePath } from 'next/cache';

export async function verifyChore(
  choreDescription: string,
  photoDataUri: string
) {
  if (!photoDataUri.startsWith('data:image/')) {
    return {
      isCompleted: false,
      reason: 'Invalid file type. Please upload an image.',
    };
  }
  try {
    const result = await verifyChoreCompletion({
      choreDescription,
      photoDataUri,
    });
    revalidatePath('/');
    return result;
  } catch (error) {
    console.error('Error verifying chore:', error);
    return {
      isCompleted: false,
      reason: 'An unexpected error occurred during verification.',
    };
  }
}
