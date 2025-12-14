
"use client";

import * as React from "react";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FlipHorizontal, Pencil, Trash2, X, Check } from "lucide-react";
import type { Flashcard as FlashcardType } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Textarea } from "./ui/textarea";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./ui/tooltip";

type FlashcardProps = {
  flashcard: FlashcardType;
  onDelete: (id: string) => void;
  onUpdate: (id: string, question: string, answer: string) => void;
};

export function Flashcard({ flashcard, onDelete, onUpdate }: FlashcardProps) {
  const [isFlipped, setIsFlipped] = React.useState(false);
  const [isEditing, setIsEditing] = React.useState(false);
  const [editedQuestion, setEditedQuestion] = React.useState(flashcard.question);
  const [editedAnswer, setEditedAnswer] = React.useState(flashcard.answer);

  const handleUpdate = () => {
    onUpdate(flashcard.id, editedQuestion, editedAnswer);
    setIsEditing(false);
  };
  
  const handleCancel = () => {
    setEditedQuestion(flashcard.question);
    setEditedAnswer(flashcard.answer);
    setIsEditing(false);
  }

  return (
    <Card className="h-full min-h-[250px] w-full flex flex-col relative shadow-md transition-shadow hover:shadow-xl">
      <div
        className="flex-grow w-full cursor-pointer"
        style={{ perspective: "1000px" }}
        onClick={() => !isEditing && setIsFlipped(!isFlipped)}
      >
        <div
          className={cn(
            "relative w-full h-full transition-transform duration-500",
            isFlipped ? "[transform:rotateY(180deg)]" : ""
          )}
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* Front of Card */}
          <div
            className="absolute w-full h-full p-6 flex flex-col justify-center items-center text-center bg-card rounded-lg"
            style={{ backfaceVisibility: "hidden" }}
          >
            <p className="text-sm font-semibold text-primary mb-2">QUESTION</p>
            <p className="text-foreground font-medium">{flashcard.question}</p>
          </div>

          {/* Back of Card */}
          <div
            className="absolute w-full h-full p-6 flex flex-col justify-center items-center text-center bg-card rounded-lg"
            style={{
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
            }}
          >
            <p className="text-sm font-semibold text-accent mb-2">ANSWER</p>
            <p className="text-foreground">{flashcard.answer}</p>
          </div>
        </div>
      </div>
      
      {isEditing && (
        <div className="absolute inset-0 bg-card/95 backdrop-blur-sm z-10 rounded-lg p-4 flex flex-col gap-2">
            <Textarea 
                value={editedQuestion} 
                onChange={(e) => setEditedQuestion(e.target.value)} 
                placeholder="Question"
                className="h-1/2"
            />
            <Textarea 
                value={editedAnswer} 
                onChange={(e) => setEditedAnswer(e.target.value)} 
                placeholder="Answer"
                className="h-1/2"
            />
            <div className="flex justify-end gap-2 mt-2">
                <Button variant="ghost" size="icon" onClick={handleCancel}><X className="h-4 w-4"/></Button>
                <Button variant="default" size="icon" onClick={handleUpdate}><Check className="h-4 w-4"/></Button>
            </div>
        </div>
      )}

      <TooltipProvider>
        <div className="flex items-center justify-end gap-1 p-2 border-t bg-muted/50 rounded-b-lg">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={() => setIsFlipped(!isFlipped)}
              >
                <FlipHorizontal className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Flip Card</p>
            </TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={() => setIsEditing(true)}
              >
                <Pencil className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Edit</p>
            </TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-destructive hover:text-destructive"
                onClick={() => onDelete(flashcard.id)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Delete</p>
            </TooltipContent>
          </Tooltip>
        </div>
      </TooltipProvider>
    </Card>
  );
}
