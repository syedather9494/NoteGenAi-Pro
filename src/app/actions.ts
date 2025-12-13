
"use server";

import { summarizePdfContent } from "@/ai/flows/summarize-pdf-content";
import { generateFlashcards } from "@/ai/flows/generate-flashcards-from-summary";
import { generateStudyNotes } from "@/ai/flows/generate-study-notes";
import { generateQuiz } from "@/ai/flows/generate-quiz";

// Mock content since client-side PDF parsing is not implemented
const MOCK_PDF_CONTENT = `
Cell Theory:
The cell theory is a fundamental principle of biology. It states that:
1. All living organisms are composed of one or more cells.
2. The cell is the basic unit of structure and organization in organisms.
3. Cells arise from pre-existing cells.
This theory was developed over centuries, with key contributions from scientists like Robert Hooke, who first observed cells in cork, and Antonie van Leeuwenhoek, who discovered bacteria and protozoa. Later, Matthias Schleiden and Theodor Schwann formalized the first two points, and Rudolf Virchow added the third.

Types of Cells:
There are two primary types of cells: prokaryotic and eukaryotic.
Prokaryotic cells are simpler and smaller, lacking a nucleus and other membrane-bound organelles. Their genetic material is located in a region called the nucleoid. Bacteria and Archaea are prokaryotes.
Eukaryotic cells are more complex, containing a true nucleus that houses their genetic material, as well as various membrane-bound organelles like mitochondria, endoplasmic reticulum, and Golgi apparatus. Animals, plants, fungi, and protists are eukaryotes.

Cell Organelles (Eukaryotic):
- Nucleus: Contains the cell's genetic material (DNA) and controls cell activities.
- Mitochondria: The "powerhouses" of the cell, responsible for generating ATP through cellular respiration.
- Ribosomes: Synthesize proteins. They can be free in the cytoplasm or attached to the endoplasmic reticulum.
- Endoplasmic Reticulum (ER): A network of membranes involved in protein and lipid synthesis. Rough ER is studded with ribosomes, while Smooth ER is not.
- Golgi Apparatus: Modifies, sorts, and packages proteins and lipids for secretion or delivery to other organelles.
- Lysosomes: Contain digestive enzymes to break down waste materials and cellular debris.
`;

export async function getSummaryAction(
  prevState: any,
  formData: FormData
): Promise<{ message: string; summary?: string | null; error?: string }> {
  const mood = formData.get("mood") as "Funny" | "Super Simple" | "Ultra Serious";
  if (!mood) {
    return { message: "error", error: "Mood is required." };
  }
  
  const textContent = formData.get("textContent") as string;
  const contentToSummarize = textContent || MOCK_PDF_CONTENT;

  if (!contentToSummarize) {
    return { message: "error", error: "No content to summarize." };
  }

  try {
    const result = await summarizePdfContent({
      textContent: contentToSummarize,
      mood: mood,
    });
    if (!result || !result.summary) {
        throw new Error("The AI returned an empty summary.");
    }
    return { message: "success", summary: result.summary };
  } catch (e: any) {
    console.error(e);
    return { message: "error", error: e.message || "Failed to generate summary." };
  }
}

export async function getFlashcardsAction(
  text: string
): Promise<{
  message: string;
  flashcards?: { question: string; answer: string }[];
  error?: string;
}> {
  if (!text) {
    return {
      message: "error",
      error: "Text is required to generate flashcards.",
    };
  }
  try {
    const result = await generateFlashcards({ summary: text });
    if (!result || !result.flashcards || result.flashcards.length === 0) {
        throw new Error("The AI failed to generate any flashcards.");
    }
    return { message: "success", flashcards: result.flashcards };
  } catch (e: any) {
    console.error(e);
    return { message: "error", error: e.message || "Failed to generate flashcards." };
  }
}

export async function getStudyNotesAction(
  prevState: any,
  formData: FormData
): Promise<{ message: string; notes?: string | null; error?: string }> {
  const textContent = formData.get("textContent") as string;
  const contentToSummarize = textContent || MOCK_PDF_CONTENT;

  if (!contentToSummarize) {
    return { message: "error", error: "No content to generate notes from." };
  }

  try {
    const result = await generateStudyNotes({
      textContent: contentToSummarize,
    });
    if (!result || !result.notes) {
        throw new Error("The AI returned empty notes.");
    }
    return { message: "success", notes: result.notes };
  } catch (e: any) {
    console.error(e);
    return { message: "error", error: e.message || "Failed to generate study notes." };
  }
}

export async function getQuizAction(
  prevState: any,
  formData: FormData
): Promise<{
  message: string;
  quiz?: { question: string; options: string[]; answer: string }[];
  error?: string;
}> {
  const textContent = (formData.get("textContent") as string) || MOCK_PDF_CONTENT;
  const numQuestions = parseInt(formData.get("numQuestions") as string, 10);

  if (!textContent) {
    return { message: "error", error: "No content to generate quiz from." };
  }
  if (isNaN(numQuestions)) {
    return { message: "error", error: "Number of questions is invalid." };
  }

  try {
    const result = await generateQuiz({ textContent, numQuestions });
    if (!result || !result.quiz) {
      throw new Error("The AI returned an empty quiz.");
    }
    return { message: "success", quiz: result.quiz };
  } catch (e: any) {
    console.error(e);
    return { message: "error", error: e.message || "Failed to generate quiz." };
  }
}
