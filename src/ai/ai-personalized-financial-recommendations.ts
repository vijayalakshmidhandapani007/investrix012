'use server';

/**
 * @fileOverview Provides personalized financial recommendations based on user's income, expenses, and financial goals.
 *
 * - getPersonalizedFinancialRecommendations - A function that retrieves personalized financial recommendations.
 * - PersonalizedFinancialRecommendationsInput - The input type for the getPersonalizedFinancialRecommendations function.
 * - PersonalizedFinancialRecommendationsOutput - The return type for the getPersonalizedFinancialRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedFinancialRecommendationsInputSchema = z.object({
  income: z.number().describe('The user s total income.'),
  expenses: z.array(z.object({
    category: z.string().describe('The category of the expense.'),
    amount: z.number().describe('The amount spent on the expense.'),
  })).describe('A list of expenses with categories and amounts.'),
  financialGoals: z.array(z.object({
    goalName: z.string().describe('The name of the financial goal.'),
    targetAmount: z.number().describe('The target amount for the financial goal.'),
    currentSavings: z.number().describe('The current savings towards the financial goal.'),
  })).describe('A list of financial goals with target amounts and current savings.'),
});
export type PersonalizedFinancialRecommendationsInput = z.infer<typeof PersonalizedFinancialRecommendationsInputSchema>;

const PersonalizedFinancialRecommendationsOutputSchema = z.object({
  recommendations: z.array(z.string()).describe('A list of personalized financial recommendations.'),
  summary: z.string().describe('A summary of the financial situation and key recommendations.'),
});
export type PersonalizedFinancialRecommendationsOutput = z.infer<typeof PersonalizedFinancialRecommendationsOutputSchema>;

export async function getPersonalizedFinancialRecommendations(input: PersonalizedFinancialRecommendationsInput): Promise<PersonalizedFinancialRecommendationsOutput> {
  return personalizedFinancialRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedFinancialRecommendationsPrompt',
  input: {schema: PersonalizedFinancialRecommendationsInputSchema},
  output: {schema: PersonalizedFinancialRecommendationsOutputSchema},
  prompt: `You are a financial advisor providing personalized recommendations based on the user's financial situation.

  Analyze the user's income, expenses, and financial goals to provide actionable recommendations for saving and investing.
  Provide a summary of the user's financial situation and the key recommendations.

  Income: {{{income}}}
  Expenses:
  {{#each expenses}}
  - Category: {{{category}}}, Amount: {{{amount}}}
  {{/each}}
  Financial Goals:
  {{#each financialGoals}}
  - Goal Name: {{{goalName}}}, Target Amount: {{{targetAmount}}}, Current Savings: {{{currentSavings}}}
  {{/each}}

  Provide specific recommendations tailored to their situation, such as reducing spending in certain categories, increasing savings contributions, or exploring investment options aligned with their goals.
  Ensure that the output adheres to the schema descriptions, especially providing an array of recommendations and a concise summary.
`,
});

const personalizedFinancialRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedFinancialRecommendationsFlow',
    inputSchema: PersonalizedFinancialRecommendationsInputSchema,
    outputSchema: PersonalizedFinancialRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
