'use server';

/**
 * @fileOverview Summarizes PDF content based on a selected mood (Funny, Super Simple, Ultra Serious).
 *
 * - summarizePdfContent - A function that takes PDF content and a mood, returning a summarized text.
 * - SummarizePdfContentInput - The input type for the summarizePdfContent function.
 * - SummarizePdfContentOutput - The return type for the summarizePdfContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizePdfContentInputSchema = z.object({
  textContent: z
    .string()
    .describe('The content of the PDF document to summarize.'),
  mood: z.enum(['Funny', 'Super Simple', 'Ultra Serious']).describe('The summarization mood.'),
});
export type SummarizePdfContentInput = z.infer<typeof SummarizePdfContentInputSchema>;

const SummarizePdfContentOutputSchema = z.object({
  summary: z.string().describe('The summarized content of the PDF document.'),
});
export type SummarizePdfContentOutput = z.infer<typeof SummarizePdfContentOutputSchema>;

export async function summarizePdfContent(input: SummarizePdfContentInput): Promise<SummarizePdfContentOutput> {
  return summarizePdfContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizePdfContentPrompt',
  input: {schema: SummarizePdfContentInputSchema},
  output: {schema: SummarizePdfContentOutputSchema},
  prompt: `You are an AI assistant that summarizes text content based on the selected mood.

  Text Content: {{{textContent}}}

  Mood: {{{mood}}}

  Summary:
  `,
});

const summarizePdfContentFlow = ai.defineFlow(
  {
    name: 'summarizePdfContentFlow',
    inputSchema: SummarizePdfContentInputSchema,
    outputSchema: SummarizePdfContentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
