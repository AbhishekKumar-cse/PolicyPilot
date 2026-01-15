'use server';
/**
 * @fileOverview A flow to find unclaimed funds for a citizen.
 *
 * - findUnclaimedFunds - A function that searches databases for unclaimed funds.
 * - FindUnclaimedFundsInput - The input type for the findUnclaimedFunds function.
 * - FindUnclaimedFundsOutput - The return type for the findUnclaimedFunds function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FindUnclaimedFundsInputSchema = z.object({
  firstName: z.string().describe('The first name of the citizen.'),
  lastName: z.string().describe('The last name of the citizen.'),
  dateOfBirth: z.string().describe('The date of birth of the citizen (YYYY-MM-DD).'),
  nationalId: z.string().describe('The national ID of the citizen.'),
  deceasedRelativeFirstName: z.string().optional().describe('The first name of the deceased relative, if applicable.'),
  deceasedRelativeLastName: z.string().optional().describe('The last name of the deceased relative, if applicable.'),
  deceasedRelativeDateOfBirth: z.string().optional().describe('The date of birth of the deceased relative (YYYY-MM-DD), if applicable.'),
});
export type FindUnclaimedFundsInput = z.infer<typeof FindUnclaimedFundsInputSchema>;

const FindUnclaimedFundsOutputSchema = z.object({
  hasUnclaimedFunds: z.boolean().describe('Whether or not the citizen or their deceased relative has unclaimed funds.'),
  unclaimedFundsDetails: z.string().optional().describe('Details about the unclaimed funds, if any.'),
});
export type FindUnclaimedFundsOutput = z.infer<typeof FindUnclaimedFundsOutputSchema>;

export async function findUnclaimedFunds(input: FindUnclaimedFundsInput): Promise<FindUnclaimedFundsOutput> {
  return findUnclaimedFundsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'findUnclaimedFundsPrompt',
  input: {schema: FindUnclaimedFundsInputSchema},
  output: {schema: FindUnclaimedFundsOutputSchema},
  prompt: `You are an expert at finding unclaimed funds for citizens and their deceased relatives.

  Based on the following information, search for any unclaimed funds that may belong to the citizen or their deceased relatives.

  Citizen First Name: {{{firstName}}}
  Citizen Last Name: {{{lastName}}}
  Citizen Date of Birth: {{{dateOfBirth}}}
  Citizen National ID: {{{nationalId}}}

  {{#if deceasedRelativeFirstName}}
  Deceased Relative First Name: {{{deceasedRelativeFirstName}}}
  {{/if}}
  {{#if deceasedRelativeLastName}}
  Deceased Relative Last Name: {{{deceasedRelativeLastName}}}
  {{/if}}
  {{#if deceasedRelativeDateOfBirth}}
  Deceased Relative Date of Birth: {{{deceasedRelativeDateOfBirth}}}
  {{/if}}

  Determine if there are any unclaimed funds. If there are, provide details about the unclaimed funds.
  Be concise and to the point.
  `,
});

const findUnclaimedFundsFlow = ai.defineFlow(
  {
    name: 'findUnclaimedFundsFlow',
    inputSchema: FindUnclaimedFundsInputSchema,
    outputSchema: FindUnclaimedFundsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
