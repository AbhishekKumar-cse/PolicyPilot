'use server';

/**
 * @fileOverview A flow for providing personalized policy recommendations to users.
 *
 * - personalizedPolicyRecommendations - A function that generates personalized policy recommendations.
 * - PersonalizedPolicyRecommendationsInput - The input type for the personalizedPolicyRecommendations function.
 * - PersonalizedPolicyRecommendationsOutput - The return type for the personalizedPolicyRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedPolicyRecommendationsInputSchema = z.object({
  userSituation: z.string().describe('A detailed description of the user\'s current situation and needs.'),
});

export type PersonalizedPolicyRecommendationsInput = z.infer<typeof PersonalizedPolicyRecommendationsInputSchema>;

const PersonalizedPolicyRecommendationsOutputSchema = z.object({
  recommendations: z.array(
    z.object({
      policyName: z.string().describe('The name of the recommended government policy.'),
      policyDescription: z.string().describe('A brief description of the policy and its benefits.'),
      eligibilityCriteria: z.string().describe('The eligibility criteria for the policy.'),
      applicationLink: z.string().url().describe('A link to the policy application or more information.'),
    })
  ).describe('A list of personalized policy recommendations for the user.'),
});

export type PersonalizedPolicyRecommendationsOutput = z.infer<typeof PersonalizedPolicyRecommendationsOutputSchema>;

export async function personalizedPolicyRecommendations(input: PersonalizedPolicyRecommendationsInput): Promise<PersonalizedPolicyRecommendationsOutput> {
  return personalizedPolicyRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedPolicyRecommendationsPrompt',
  input: {schema: PersonalizedPolicyRecommendationsInputSchema},
  output: {schema: PersonalizedPolicyRecommendationsOutputSchema},
  prompt: `You are an AI assistant that provides personalized recommendations for relevant government policies based on a user's current situation and needs.

  Analyze the following user situation and identify relevant government policies that could provide support and resources.

  User Situation: {{{userSituation}}}

  Provide a list of personalized policy recommendations, including the policy name, a brief description of the policy and its benefits, the eligibility criteria, and a link to the policy application or more information.

  Format the output as a JSON object with a 'recommendations' array. Each object in the array should include 'policyName', 'policyDescription', 'eligibilityCriteria', and 'applicationLink'.`,
});

const personalizedPolicyRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedPolicyRecommendationsFlow',
    inputSchema: PersonalizedPolicyRecommendationsInputSchema,
    outputSchema: PersonalizedPolicyRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
