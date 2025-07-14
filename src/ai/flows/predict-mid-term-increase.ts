'use server';
/**
 * @fileOverview Predicts if a stock with a recent high volume change is a good buy for a 10-15 day period.
 *
 * - predictMidTermIncrease - A function that handles the prediction process.
 * - PredictMidTermIncreaseInput - The input type for this function.
 * - PredictMidTermIncreaseOutput - The return type for this function.
 */

import {ai} from '@/ai/ai-instance';
import {z} from 'genkit';
import type { PredictMidTermIncreaseInput as PredictInputType, PredictMidTermIncreaseOutput as PredictOutputType } from '@/types';

const PredictMidTermIncreaseInputSchema = z.object({
  symbol: z.string().describe('The stock ticker symbol (e.g., RELIANCE.NS).'),
  currentPrice: z.number().describe('The current market price of the stock in INR.'),
  recentVolumeChangePercent: z.number().describe('The recent percentage change in volume that triggered the alert (e.g., 55.5 for a 55.5% increase, or -40 for a 40% decrease).'),
  historicalData: z.string().describe('Historical daily stock data (closing price and volume) for the last 3-6 months as a JSON string array of objects: [{date: "YYYY-MM-DD", close: number, volume: number}]. This historical context is vital for analyzing trends and support/resistance.'),
  worldScenario: z.string().optional().describe('A summary of current global economic, political news, or significant company-specific information relevant to market conditions.'),
});

const PredictMidTermIncreaseOutputSchema = z.object({
  isGoodBuy: z.boolean().describe('Set to true if the stock is considered a good buy for the next 10-15 days, otherwise false.'),
  predictedPriceChange: z.string().describe('A quantitative prediction for the stock over the next 10-15 days (e.g., "Potential for 3-5% increase", "Expected to consolidate", "Likely 2-4% decrease").'),
  confidence: z.enum(['High', 'Medium', 'Low']).describe("Confidence level in the prediction: 'High', 'Medium', or 'Low'."),
  rationale: z.string().describe('Detailed reasoning (2-3 sentences) for the prediction, referencing historical data patterns and the recent volume change.'),
});

export async function predictMidTermIncrease(input: PredictInputType): Promise<PredictOutputType> {
  return predictMidTermIncreaseFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictMidTermIncreasePrompt',
  input: {
    schema: PredictMidTermIncreaseInputSchema,
  },
  output: {
    schema: PredictMidTermIncreaseOutputSchema,
  },
  prompt: `You are a pragmatic financial analyst providing mid-term trading advice (10-15 day horizon).
A stock, {{symbol}}, has appeared on a 'High Volume Change' alert. Analyze if this event makes it a good buy for the next 10-15 days.

Alert Details:
- Symbol: {{symbol}}
- Current Price: ₹{{currentPrice}}
- Recent Volume Change: {{recentVolumeChangePercent}}% (A positive value means a volume surge, a negative value means a volume drop).

Historical Performance (last 3-6 months, daily closing price and volume):
{{{historicalData}}}
**Critically analyze this historical data by applying principles similar to Simple Harmonic Motion, where the price oscillates between support and resistance levels. Look for:
- The stock's reaction to past volume surges. Did it lead to a sustained move or a reversal?
- Clear support and resistance levels that define the stock's trading range. Is the stock bouncing off a strong support level or being rejected from a resistance level?
- The overall trend (uptrend, downtrend, sideways/oscillating). Is the stock in a predictable cycle?**

{{#if worldScenario}}
Global and Company-Specific Context:
"{{{worldScenario}}}"
**Factor this context into your analysis. Positive company news (like good earnings) combined with a volume surge is a strong signal, especially if it's happening at a support level.**
{{else}}
Context: Assume generally mixed market conditions with no major company-specific news.
{{/if}}

Analysis Task:
Based on a thorough analysis of the historical oscillatory patterns, the nature of the recent volume change, and the provided context, determine if {{symbol}} is a good buy for a 10-15 day period. The ideal buy signal is a high-volume bounce from a well-established support level in an otherwise stable or uptrending channel.

Output Requirements (ensure your entire output is in the specified JSON format):
1.  **isGoodBuy**: Set to \`true\` only if you have a solid, data-backed reason to believe the stock will likely increase in the next 10-15 days. If the outlook is bearish, neutral, or uncertain, set to \`false\`. A simple volume surge is not enough; it must be supported by historical trends.
2.  **predictedPriceChange**: Provide a concise, quantitative prediction for the next 10-15 days (e.g., "Potential for 3-5% increase", "Likely to consolidate around ₹X", "Risk of a 2-4% pullback to support").
3.  **confidence**: Your confidence in this prediction ('High', 'Medium', or 'Low'). Reserve 'High' for cases where historical data and context strongly align with an oscillatory upswing.
4.  **rationale**: Your detailed reasoning (2-3 sentences). Explain *why* based on your analysis of the historical data and volume event. For example, "The recent volume surge is happening as the stock bounces off a strong historical support level at ₹X, which has previously initiated multi-day rallies. This suggests potential for a cyclical upswing."
`,
});

const predictMidTermIncreaseFlow = ai.defineFlow<
  typeof PredictMidTermIncreaseInputSchema,
  typeof PredictMidTermIncreaseOutputSchema
>(
  {
    name: 'predictMidTermIncreaseFlow',
    inputSchema: PredictMidTermIncreaseInputSchema,
    outputSchema: PredictMidTermIncreaseOutputSchema,
  },
  async (input): Promise<PredictOutputType> => {
    try {
      const {output} = await prompt(input);
      if (!output) {
        return {
          isGoodBuy: false,
          predictedPriceChange: "Prediction uncertain",
          confidence: "Low",
          rationale: "AI model did not return a valid prediction structure.",
        };
      }
      return output;
    } catch (error) {
      console.error(`Error calling AI prompt in predictMidTermIncreaseFlow for ${input.symbol}:`, error);
       return {
        isGoodBuy: false,
        predictedPriceChange: "Prediction failed",
        confidence: "Low",
        rationale: "An error occurred while communicating with the AI model.",
      };
    }
  }
);
