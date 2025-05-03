'use server';

/**
 * @fileOverview Summarizes news articles related to a specific stock.
 *
 * - summarizeStockNews - A function that summarizes news articles related to a stock.
 * - SummarizeStockNewsInput - The input type for the summarizeStockNews function.
 * - SummarizeStockNewsOutput - The return type for the summarizeStockNews function.
 */

import {ai} from '@/ai/ai-instance';
import {z} from 'genkit';

const SummarizeStockNewsInputSchema = z.object({
  ticker: z.string().describe('The stock ticker symbol.'),
  newsArticles: z.array(z.string()).describe('An array of news articles related to the stock.'),
});
export type SummarizeStockNewsInput = z.infer<typeof SummarizeStockNewsInputSchema>;

const SummarizeStockNewsOutputSchema = z.object({
  summary: z.string().describe('A summary of the news articles.'),
});
export type SummarizeStockNewsOutput = z.infer<typeof SummarizeStockNewsOutputSchema>;

export async function summarizeStockNews(input: SummarizeStockNewsInput): Promise<SummarizeStockNewsOutput> {
  return summarizeStockNewsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeStockNewsPrompt',
  input: {
    schema: z.object({
      ticker: z.string().describe('The stock ticker symbol.'),
      newsArticles: z.array(z.string()).describe('An array of news articles related to the stock.'),
    }),
  },
  output: {
    schema: z.object({
      summary: z.string().describe('A summary of the news articles.'),
    }),
  },
  prompt: `Summarize the following news articles related to {{ticker}}:\n\n{{#each newsArticles}}\nArticle: {{{this}}}\n\n{{/each}}\n\nSummary:`,
});

const summarizeStockNewsFlow = ai.defineFlow<
  typeof SummarizeStockNewsInputSchema,
  typeof SummarizeStockNewsOutputSchema
>({
  name: 'summarizeStockNewsFlow',
  inputSchema: SummarizeStockNewsInputSchema,
  outputSchema: SummarizeStockNewsOutputSchema,
}, async input => {
  const {output} = await prompt(input);
  return output!;
});
