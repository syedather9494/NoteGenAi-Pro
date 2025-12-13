'use server';
/**
 * @fileOverview Generates a structured study guide from text content.
 *
 * - generateStudyGuide - A function that takes text content and returns a study guide.
 * - GenerateStudyGuideInput - The input type for the generateStudyGuide function.
 * - GenerateStudyGuideOutput - The return type for the generateStudyGuide function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateStudyGuideInputSchema = z.object({
  textContent: z
    .string()
    .describe('The content of the document to summarize.'),
});
export type GenerateStudyGuideInput = z.infer<typeof GenerateStudyGuideInputSchema>;

const GenerateStudyGuideOutputSchema = z.object({
  studyGuide: z.string().describe('The generated study guide in Markdown format.'),
});
export type GenerateStudyGuideOutput = z.infer<typeof GenerateStudyGuideOutputSchema>;

export async function generateStudyGuide(input: GenerateStudyGuideInput): Promise<GenerateStudyGuideOutput> {
  return generateStudyGuideFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateStudyGuidePrompt',
  input: {schema: GenerateStudyGuideInputSchema},
  output: {schema: GenerateStudyGuideOutputSchema},
  prompt: `You are an expert academic document summarizer, specializing in distilling dense academic or technical PDFs into highly focused study guides.

### INSTRUCTIONS:
1.  **Analyze the Entire Document:** Scan and analyze the entire provided document content.
2.  **Focus on Main Points:** Your summary must be extractive and abstractive, but focus only on the most critical concepts, theories, and factual information.
3.  **Structure and Format:**
    *   Start with a single, concise **"Executive Summary"** paragraph (no more than 5 sentences).
    *   Follow the summary with a section of **"Key Topics and Main Concepts"** structured using Markdown headings and bullet points.
4.  **Highlighting:** Use **bold text** to highlight all core vocabulary, main variables, key concepts, or names within your output.
5.  **Length:** The total output should be detailed but concise, appropriate for a comprehensive study guide.

### USER REQUEST:
Generate an easy-to-read summary of the attached content, making sure to highlight the main concepts and focus on key points and topics.

---

### ATTACHED FILE CONTEXT:
{{{textContent}}}
`,
});

const generateStudyGuideFlow = ai.defineFlow(
  {
    name: 'generateStudyGuideFlow',
    inputSchema: GenerateStudyGuideInputSchema,
    outputSchema: GenerateStudyGuideOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
