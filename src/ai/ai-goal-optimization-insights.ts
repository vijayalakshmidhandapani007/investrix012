'use server';

/**
 * @fileOverview This file defines a Genkit flow for providing insights and recommendations to optimize savings and investment strategies for users setting financial goals.
 *
 * - `getGoalOptimizationInsights` -  A function that takes a user's financial goal and provides insights to achieve it.
 * - `GoalOptimizationInput` - The input type for the `getGoalOptimizationInsights` function.
 * - `GoalOptimizationOutput` - The return type for the `getGoalOptimizationInsights` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GoalOptimizationInputSchema = z.object({
  goalDescription: z
    .string()
    .describe('A description of the financial goal, including the target amount and timeframe.'),
  currentSavings: z.number().describe('The user\'s current savings amount.'),
  monthlyIncome: z.number().describe('The user\'s monthly income.'),
  monthlyExpenses: z.number().describe('The user\'s monthly expenses.'),
  riskTolerance: z
    .string()
    .describe(
      'The user\'s risk tolerance (e.g., low, medium, high). This influences investment recommendations.'
    ),
});
export type GoalOptimizationInput = z.infer<typeof GoalOptimizationInputSchema>;

const GoalOptimizationOutputSchema = z.object({
  insights: z.string().describe('AI-driven insights and recommendations to optimize savings and investment strategies.'),
});
export type GoalOptimizationOutput = z.infer<typeof GoalOptimizationOutputSchema>;

export async function getGoalOptimizationInsights(
  input: GoalOptimizationInput
): Promise<GoalOptimizationOutput> {
  return goalOptimizationInsightsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'goalOptimizationInsightsPrompt',
  input: {schema: GoalOptimizationInputSchema},
  output: {schema: GoalOptimizationOutputSchema},
  prompt: `You are a financial advisor providing personalized advice to help users achieve their financial goals.

  Based on the following information, provide actionable insights and recommendations to optimize their savings and investment strategies.

  Goal Description: {{{goalDescription}}}
  Current Savings: {{{currentSavings}}}
  Monthly Income: {{{monthlyIncome}}}
  Monthly Expenses: {{{monthlyExpenses}}}
  Risk Tolerance: {{{riskTolerance}}}

  Provide specific recommendations on how the user can adjust their savings, spending, or investment strategies to better reach their goal.`,
});

const goalOptimizationInsightsFlow = ai.defineFlow(
  {
    name: 'goalOptimizationInsightsFlow',
    inputSchema: GoalOptimizationInputSchema,
    outputSchema: GoalOptimizationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
