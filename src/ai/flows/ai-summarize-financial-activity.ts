'use server';

/**
 * @fileOverview AI-driven financial activity summarization flow.
 *
 * - summarizeFinancialActivity - A function that summarizes financial activity.
 * - SummarizeFinancialActivityInput - The input type for the summarizeFinancialActivity function.
 * - SummarizeFinancialActivityOutput - The return type for the summarizeFinancialActivity function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeFinancialActivityInputSchema = z.object({
  financialData: z.string().describe('A detailed record of income and expenses, including dates, amounts, and categories.'),
  period: z.string().describe('The time period for which to summarize the financial activity (e.g., "last month", "this year").'),
});
export type SummarizeFinancialActivityInput = z.infer<typeof SummarizeFinancialActivityInputSchema>;

const SummarizeFinancialActivityOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the financial activity over the specified period, highlighting key spending patterns and trends.'),
  keySpendingPatterns: z.string().describe('A list of key spending patterns.'),
  trends: z.string().describe('Observed trends in the financial activity.'),
  recommendations: z.string().describe('Personalized, actionable recommendations based on the user behavior to identify savings opportunities.'),
});
export type SummarizeFinancialActivityOutput = z.infer<typeof SummarizeFinancialActivityOutputSchema>;

export async function summarizeFinancialActivity(input: SummarizeFinancialActivityInput): Promise<SummarizeFinancialActivityOutput> {
  return summarizeFinancialActivityFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeFinancialActivityPrompt',
  input: {schema: SummarizeFinancialActivityInputSchema},
  output: {schema: SummarizeFinancialActivityOutputSchema},
  prompt: `You are a personal finance advisor. Please analyze the following financial data for the given period and provide a summary, highlight key spending patterns and trends, and give personalized, actionable recommendations to save money.

Financial Data: {{{financialData}}}
Period: {{{period}}}

Summary:
Key Spending Patterns:
Trends:
Recommendations:`,
});

const summarizeFinancialActivityFlow = ai.defineFlow(
  {
    name: 'summarizeFinancialActivityFlow',
    inputSchema: SummarizeFinancialActivityInputSchema,
    outputSchema: SummarizeFinancialActivityOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
