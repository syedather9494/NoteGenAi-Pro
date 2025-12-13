import { config } from 'dotenv';
config();

import '@/ai/flows/generate-flashcards-from-summary.ts';
import '@/ai/flows/summarize-pdf-content.ts';
import '@/ai/flows/generate-quiz.ts';
