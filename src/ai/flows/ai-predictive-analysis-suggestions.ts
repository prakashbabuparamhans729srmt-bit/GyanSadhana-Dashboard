'use server';
/**
 * @fileOverview This file implements a Genkit flow for AI-driven predictive analysis and suggestions.
 * It analyzes comprehensive institutional data from the "Gyan Sadhana" dashboard
 * to predict potential issues and propose proactive solutions.
 *
 * - aiPredictiveAnalysisAndSuggestions - A function that initiates the AI analysis process.
 * - AiPredictiveAnalysisAndSuggestionsInput - The input type for the analysis.
 * - AiPredictiveAnalysisAndSuggestionsOutput - The return type after the analysis.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AiPredictiveAnalysisAndSuggestionsInputSchema = z.object({
  dashboardData: z
    .string()
    .describe(
      'A JSON string representing the current state of the GyanSadhana dashboard data, including metrics, institution details, and reports.'
    ),
});
export type AiPredictiveAnalysisAndSuggestionsInput = z.infer<
  typeof AiPredictiveAnalysisAndSuggestionsInputSchema
>;

const AiPredictiveAnalysisAndSuggestionsOutputSchema = z.object({
  analysis: z.object({
    overallSummary:
      z.string().describe('An overall summary of the key findings and trends.'),
    potentialIssues: z
      .array(
        z.object({
          issue:
            z.string().describe('A description of the potential issue identified.'),
          predictionConfidence:
            z.enum(['LOW', 'MEDIUM', 'HIGH']).describe('The confidence level of the prediction.'),
          affectedEntities: z
            .array(z.string())
            .describe(
              'List of institutions, regions, or categories affected by this issue.'
            ),
          suggestedProactiveSolutions: z
            .array(z.string())
            .describe('A list of proactive solutions to address the potential issue.'),
          references: z
            .array(z.string())
            .describe(
              'Optional: References to specific data points from the dashboard that support the analysis.'
            ),
        })
      )
      .describe(
        'A list of potential issues identified with predictions and suggested solutions.'
      ),
    generalRecommendations: z
      .array(z.string())
      .describe('General recommendations for improving educational outcomes.'),
  }),
});
export type AiPredictiveAnalysisAndSuggestionsOutput = z.infer<
  typeof AiPredictiveAnalysisAndSuggestionsOutputSchema
>;

export async function aiPredictiveAnalysisAndSuggestions(
  input: AiPredictiveAnalysisAndSuggestionsInput
): Promise<AiPredictiveAnalysisAndSuggestionsOutput> {
  return aiPredictiveAnalysisAndSuggestionsFlow(input);
}

const aiPredictiveAnalysisAndSuggestionsPrompt = ai.definePrompt({
  name: 'aiPredictiveAnalysisAndSuggestionsPrompt',
  input: { schema: AiPredictiveAnalysisAndSuggestionsInputSchema },
  output: { schema: AiPredictiveAnalysisAndSuggestionsOutputSchema },
  prompt: `You are an expert AI assistant for the "Gyan Sadhana" educational monitoring dashboard. Your task is to analyze the provided dashboard data, identify current trends, predict potential issues in the education sector (especially focusing on institutions at risk of accreditation loss and regions with declining Gross Enrollment Ratio (GER)), and propose proactive solutions to improve educational outcomes.

The following is a JSON string representing the current state of the GyanSadhana dashboard. Please parse and analyze this data thoroughly:

Dashboard Data:
{{{dashboardData}}}

Based on this data, provide a comprehensive analysis structured exactly according to the output schema. Pay special attention to:
- Identifying any institutions that show signs of risk (e.g., low placement rates, high vacant seats, low NIRF rank trends, regulatory warnings, or critical alerts).
- Identifying regions or states with below-average or declining GER.
- Analyzing R&D trends, placement trends, and regulatory compliance data.
- Providing concrete, actionable, and proactive solutions for each identified issue.
- Summarize the overall health and key takeaways from the dashboard.`,
});

const aiPredictiveAnalysisAndSuggestionsFlow = ai.defineFlow(
  {
    name: 'aiPredictiveAnalysisAndSuggestionsFlow',
    inputSchema: AiPredictiveAnalysisAndSuggestionsInputSchema,
    outputSchema: AiPredictiveAnalysisAndSuggestionsOutputSchema,
  },
  async (input) => {
    const { output } = await aiPredictiveAnalysisAndSuggestionsPrompt(input);
    return output!;
  }
);
