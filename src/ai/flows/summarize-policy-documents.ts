'use server';

/**
 * @fileOverview A flow that summarizes complex government policy documents into simplified summaries.
 *
 * - summarizePolicyDocument - A function that handles the policy document summarization process.
 * - SummarizePolicyDocumentInput - The input type for the summarizePolicyDocument function.
 * - SummarizePolicyDocumentOutput - The return type for the summarizePolicyDocument function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizePolicyDocumentInputSchema = z.object({
  policyDocument: z
    .string()
    .describe("A complex government policy document that needs to be summarized."),
});
export type SummarizePolicyDocumentInput = z.infer<typeof SummarizePolicyDocumentInputSchema>;

const SummarizePolicyDocumentOutputSchema = z.object({
  summary: z.string().describe('A simplified summary of the policy document.'),
});
export type SummarizePolicyDocumentOutput = z.infer<typeof SummarizePolicyDocumentOutputSchema>;

export async function summarizePolicyDocument(input: SummarizePolicyDocumentInput): Promise<SummarizePolicyDocumentOutput> {
  return summarizePolicyDocumentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizePolicyDocumentPrompt',
  input: {schema: SummarizePolicyDocumentInputSchema},
  output: {schema: SummarizePolicyDocumentOutputSchema},
  prompt: `You are an expert policy analyst. Your job is to summarize complex government policy documents into simple, easy-to-understand language for the average citizen.

Document: {{{policyDocument}}}`,
});

const summarizePolicyDocumentFlow = ai.defineFlow(
  {
    name: 'summarizePolicyDocumentFlow',
    inputSchema: SummarizePolicyDocumentInputSchema,
    outputSchema: SummarizePolicyDocumentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
