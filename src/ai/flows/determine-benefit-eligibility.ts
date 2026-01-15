'use server';

/**
 * @fileOverview Determines a user's eligibility for government benefits based on their provided information.
 *
 * - determineBenefitEligibility - A function that takes user information and returns a list of potentially eligible benefits.
 * - DetermineBenefitEligibilityInput - The input type for the determineBenefitEligibility function.
 * - DetermineBenefitEligibilityOutput - The return type for the determineBenefitEligibility function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetermineBenefitEligibilityInputSchema = z.object({
  age: z.number().describe('The age of the user.'),
  income: z.number().describe('The annual income of the user.'),
  familySize: z.number().describe('The number of people in the user’s family.'),
  location: z.string().describe('The location of the user.'),
  employmentStatus: z.string().describe('The employment status of the user (e.g., employed, unemployed, retired).'),
  housingStatus: z.string().describe('The housing status of the user (e.g., homeowner, renter, living with family).'),
});
export type DetermineBenefitEligibilityInput = z.infer<typeof DetermineBenefitEligibilityInputSchema>;

const DetermineBenefitEligibilityOutputSchema = z.object({
  eligibleBenefits: z.array(
    z.object({
      name: z.string().describe('The name of the benefit.'),
      description: z.string().describe('A brief description of the benefit.'),
      eligibilityRequirements: z.string().describe('The eligibility requirements for the benefit.'),
    })
  ).describe('A list of government benefits the user may be eligible for.'),
});
export type DetermineBenefitEligibilityOutput = z.infer<typeof DetermineBenefitEligibilityOutputSchema>;

export async function determineBenefitEligibility(input: DetermineBenefitEligibilityInput): Promise<DetermineBenefitEligibilityOutput> {
  return determineBenefitEligibilityFlow(input);
}

const prompt = ai.definePrompt({
  name: 'determineBenefitEligibilityPrompt',
  input: {schema: DetermineBenefitEligibilityInputSchema},
  output: {schema: DetermineBenefitEligibilityOutputSchema},
  prompt: `You are an AI assistant that determines a user's eligibility for government benefits based on their personal circumstances.

  Based on the following information about the user:
  - Age: {{{age}}}
  - Income: {{{income}}}
  - Family Size: {{{familySize}}}
  - Location: {{{location}}}
  - Employment Status: {{{employmentStatus}}}
  - Housing Status: {{{housingStatus}}}

  Determine which government benefits the user may be eligible for. Provide the name of the benefit, a brief description, and the specific eligibility requirements.

  Format your response as a JSON object with an array of eligibleBenefits. Each benefit object should include the name, description, and eligibilityRequirements.
  `,
});

const determineBenefitEligibilityFlow = ai.defineFlow(
  {
    name: 'determineBenefitEligibilityFlow',
    inputSchema: DetermineBenefitEligibilityInputSchema,
    outputSchema: DetermineBenefitEligibilityOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
