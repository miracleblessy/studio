'use server';

/**
 * @fileOverview A chore completion verification AI agent.
 *
 * - verifyChoreCompletion - A function that handles the chore completion verification process.
 * - VerifyChoreCompletionInput - The input type for the verifyChoreCompletion function.
 * - VerifyChoreCompletionOutput - The return type for the verifyChoreCompletion function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const VerifyChoreCompletionInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      'A photo of the completed chore, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' // keep the backslashes, they are needed to escape the single quote
    ),
  choreDescription: z.string().describe('The description of the chore.'),
});
export type VerifyChoreCompletionInput = z.infer<
  typeof VerifyChoreCompletionInputSchema
>;

const VerifyChoreCompletionOutputSchema = z.object({
  isCompleted: z
    .boolean()
    .describe(
      'Whether or not the chore is completed based on the provided photo.'
    ),
  reason: z
    .string()
    .describe('The reason for the completion determination.'),
});
export type VerifyChoreCompletionOutput = z.infer<
  typeof VerifyChoreCompletionOutputSchema
>;

export async function verifyChoreCompletion(
  input: VerifyChoreCompletionInput
): Promise<VerifyChoreCompletionOutput> {
  return verifyChoreCompletionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'verifyChoreCompletionPrompt',
  input: {schema: VerifyChoreCompletionInputSchema},
  output: {schema: VerifyChoreCompletionOutputSchema},
  prompt: `You are an expert in verifying chore completion.

You will use the following information to determine if the chore is completed, and set the isCompleted output field appropriately.

Description of the chore: {{{choreDescription}}}
Photo: {{media url=photoDataUri}}

Explain your reasoning in the reason field.`,
});

const verifyChoreCompletionFlow = ai.defineFlow(
  {
    name: 'verifyChoreCompletionFlow',
    inputSchema: VerifyChoreCompletionInputSchema,
    outputSchema: VerifyChoreCompletionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
