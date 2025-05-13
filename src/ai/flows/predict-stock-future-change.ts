
'use server';
/**
 * @fileOverview Predicts the likely future price direction (increase/decrease) of a stock.
 *
 * - predictStockFutureChange - A function that handles the stock future price change prediction.
 * - PredictStockFutureChangeInput - The input type for the predictStockFutureChange function.
 * - PredictStockFutureChangeOutput - The return type for the predictStockFutureChange function.
 */

import {ai} from '@/ai/ai-instance';
import {z} from 'genkit';
import { getHistoricalStockData } from '@/services/trading-view';
import type { HistoricalStockDataPoint, StockFutureChangePrediction as PredictStockFutureChangeOutputTypeFromTypes } from '@/types';

const PredictStockFutureChangeInputSchema = z.object({
  symbol: z.string().describe('The stock ticker symbol (e.g., RELIANCE.NS).'),
});
export type PredictStockFutureChangeInput = z.infer<typeof PredictStockFutureChangeInputSchema>;

const PredictStockFutureChangeOutputSchema = z.object({
  symbol: z.string().describe('The stock ticker symbol for which the prediction was made.'),
  direction: z.string().describe("Predicted direction of stock price: 'Likely Increase', 'Likely Decrease', or 'Uncertain'."),
  rationale: z.string().describe('A brief rationale for the prediction (1-2 sentences).'),
});
export type PredictStockFutureChangeOutput = z.infer<typeof PredictStockFutureChangeOutputSchema>;

export async function predictStockFutureChange(input: PredictStockFutureChangeInput): Promise<PredictStockFutureChangeOutput> {
  return predictStockFutureChangeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictStockFutureChangePrompt',
  input: {
    schema: z.object({
      symbol: z.string().describe('The stock ticker symbol.'),
      historicalData: z.string().describe('Historical daily closing stock prices (INR) over the last two years as a JSON string array of objects: [{date: "YYYY-MM-DD", close: number}].'),
      latestPrice: z.number().describe('The latest known closing price of the stock in INR.'),
    }),
  },
  output: {
    schema: PredictStockFutureChangeOutputSchema,
  },
  prompt: `You are a financial analyst. Based on the provided historical daily closing stock data and the latest price for {{symbol}}, predict whether the stock price is likely to increase or decrease over the next two months.

  Latest Closing Price: ₹{{{latestPrice}}}
  Historical Daily Closing Prices (Last 2 Years, INR):
  {{{historicalData}}}

  Your prediction should:
  1. State the likely direction as 'Likely Increase', 'Likely Decrease', or 'Uncertain'.
  2. Provide a brief (1-2 sentences) rationale for your prediction, considering trends, volatility, and key support/resistance levels from the data.
  3. Ensure the output is in the specified JSON format.
  `,
});

const predictStockFutureChangeFlow = ai.defineFlow<
  typeof PredictStockFutureChangeInputSchema,
  typeof PredictStockFutureChangeOutputSchema
>(
  {
    name: 'predictStockFutureChangeFlow',
    inputSchema: PredictStockFutureChangeInputSchema,
    outputSchema: PredictStockFutureChangeOutputSchema,
  },
  async (input): Promise<PredictStockFutureChangeOutput> => {
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(today.getDate() - 1);
    const twoYearsAgo = new Date(today.getFullYear() - 2, today.getMonth(), today.getDate());

    const historicalStockDataPoints: HistoricalStockDataPoint[] = await getHistoricalStockData(input.symbol, twoYearsAgo, yesterday);

    const promptHistoricalData = historicalStockDataPoints.map(d => ({
        date: d.date.toISOString().split('T')[0],
        close: d.close,
    }));

    const historicalDataString = JSON.stringify(promptHistoricalData);
    const latestPrice = promptHistoricalData.length > 0 ? promptHistoricalData[promptHistoricalData.length - 1].close : 0;

    const {output} = await prompt({
      symbol: input.symbol,
      historicalData: historicalDataString,
      latestPrice: latestPrice,
    });

    if (!output) {
        return {
            symbol: input.symbol,
            direction: "Uncertain",
            rationale: "AI model failed to return a prediction.",
        };
    }
    
    return {
        symbol: input.symbol,
        direction: output.direction,
        rationale: output.rationale,
    };
  }
);
