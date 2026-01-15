import { config } from 'dotenv';
config();

import '@/ai/flows/determine-benefit-eligibility.ts';
import '@/ai/flows/find-unclaimed-funds.ts';
import '@/ai/flows/summarize-policy-documents.ts';
import '@/ai/flows/personalized-policy-recommendations.ts';