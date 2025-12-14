
"use client";

import * as React from "react";
import { useActionState } from "react";
import {
  BookCopy,
  FileText,
  Settings,
  LayoutDashboard,
  History,
  ClipboardList,
  Sparkles,
  Download,
  Share2,
  Trash2,
  Pencil,
  RotateCcw,
  Plus,
  UploadCloud
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarProvider,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import AppLogo from "@/components/app-logo";
import { getStudyGuideAction, getFlashcardsAction } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";
import type { Flashcard as FlashcardType } from "@/lib/types";
import { Flashcard } from "@/components/flashcard";
import { SubmitButton } from "@/components/submit-button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";


const initialStudyGuideState = {
  message: "",
  studyGuide: null,
  error: null,
};

function AppContent() {
  const [studyGuideState, formAction] = useActionState(
    getStudyGuideAction,
    initialStudyGuideState
  );

  const { toast } = useToast();
  const [isGeneratingFlashcards, setIsGeneratingFlashcards] = React.useState(false);
  const [flashcards, setFlashcards] = React.useState<FlashcardType[]>([]);
  const [isEditingSummary, setIsEditingSummary] = React.useState(false);
  const [editedSummary, setEditedSummary] = React.useState("");

  const studyGuide = studyGuideState.studyGuide;
  
  React.useEffect(() => {
    if (studyGuideState.message === "error") {
      toast({
        variant: "destructive",
        title: "Uh oh! Something went wrong.",
        description: studyGuideState.error,
      });
    }
  }, [studyGuideState, toast]);
  
  React.useEffect(() => {
    if(studyGuide) {
        setEditedSummary(studyGuide);
    }
  }, [studyGuide]);

  const handleGenerateFlashcards = async () => {
    if (!studyGuide) return;
    setIsGeneratingFlashcards(true);
    setFlashcards([]);
    const result = await getFlashcardsAction(studyGuide);
    if (result.message === "success" && result.flashcards) {
      setFlashcards(result.flashcards.map(f => ({...f, id: crypto.randomUUID()})));
    } else {
      toast({
        variant: "destructive",
        title: "Flashcard Generation Failed",
        description: result.error,
      });
    }
    setIsGeneratingFlashcards(false);
  };
  
  const handleDeleteFlashcard = (id: string) => {
    setFlashcards(flashcards.filter(f => f.id !== id));
  }

  const handleUpdateFlashcard = (id: string, question: string, answer: string) => {
    setFlashcards(flashcards.map(f => f.id === id ? {...f, question, answer} : f));
  }

  const handleSaveSummary = () => {
    // In a real app, you would likely update the state on the server.
    // For now, we just update the local state.
    studyGuideState.studyGuide = editedSummary;
    setIsEditingSummary(false);
  };

  const handleNewSummary = () => {
    // Resetting the state to allow for a new summary generation
    window.location.reload();
  };

  if (studyGuide) {
    return (
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-headline">Your Study Guide</h1>
          <Button variant="outline" onClick={handleNewSummary}>
            <Plus className="mr-2 h-4 w-4" />
            New Study Guide
          </Button>
        </div>
        
        <Card>
          <CardHeader>
            <CardTitle className="flex justify-between items-center font-headline">
              <span>Study Guide</span>
              <TooltipProvider>
              <div className="flex items-center gap-2">
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon" onClick={() => setIsEditingSummary(!isEditingSummary)}>
                      <Pencil className="h-4 w-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Edit</p>
                  </TooltipContent>
                </Tooltip>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <Download className="h-4 w-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Download</p>
                  </TooltipContent>
                </Tooltip>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <Share2 className="h-4 w-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Share</p>
                  </TooltipContent>
                </Tooltip>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Delete</p>
                  </TooltipContent>
                </Tooltip>
              </div>
              </TooltipProvider>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isEditingSummary ? (
              <div className="space-y-4">
                <Textarea 
                    value={editedSummary} 
                    onChange={(e) => setEditedSummary(e.target.value)}
                    className="min-h-[300px] text-base"
                />
                <div className="flex justify-end gap-2">
                    <Button variant="outline" onClick={() => setIsEditingSummary(false)}>Cancel</Button>
                    <Button onClick={handleSaveSummary}>Save</Button>
                </div>
              </div>
            ) : (
                <div 
                    className="prose dark:prose-invert max-w-none text-muted-foreground" 
                    dangerouslySetInnerHTML={{ __html: studyGuide.replace(/\n/g, '<br />') }} 
                />
            )}
          </CardContent>
        </Card>
        
        <Separator />

        <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-headline">Flashcards</h2>
              <Button onClick={handleGenerateFlashcards} disabled={isGeneratingFlashcards}>
                {isGeneratingFlashcards ? (
                  <RotateCcw className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Sparkles className="mr-2 h-4 w-4" />
                )}
                Generate Flashcards
              </Button>
            </div>
            
            {isGeneratingFlashcards && flashcards.length === 0 && (
              <div className="text-center text-muted-foreground">
                <p>Generating flashcards... this may take a moment.</p>
              </div>
            )}
            
            {flashcards.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {flashcards.map((card) => (
                      <Flashcard 
                        key={card.id} 
                        flashcard={card} 
                        onDelete={handleDeleteFlashcard}
                        onUpdate={handleUpdateFlashcard}
                      />
                    ))}
                </div>
            )}
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center h-full">
      <div className="w-full max-w-2xl p-6">
        <Card className="shadow-lg">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-headline">Study Guide Generator</CardTitle>
            <CardDescription>
              Paste text to generate a study guide.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form action={formAction} className="space-y-4 pt-4">
              <Textarea
                name="textContent"
                placeholder="Paste your text here..."
                className="min-h-[200px] text-base"
              />
              <div className="flex justify-end">
                <SubmitButton>
                  <Sparkles className="mr-2 h-4 w-4" />
                  Generate Study Guide
                </SubmitButton>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


export default function SummarizerPage() {
  return (
    <SidebarProvider>
      <Sidebar side="left" variant="sidebar" collapsible="icon">
        <SidebarHeader>
          <AppLogo />
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton href="/dashboard">
                <LayoutDashboard className="h-4 w-4" />
                Dashboard
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton href="/summarizer" isActive>
                <FileText className="h-4 w-4" />
                Text Summarizer
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton href="/pdf-summarizer">
                <UploadCloud className="h-4 w-4" />
                PDF Summarizer
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton href="/flashcards">
                <BookCopy className="h-4 w-4" />
                Flashcards
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton href="/quiz">
                <ClipboardList className="h-4 w-4" />
                Quiz Generator
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton href="/history">
                <History className="h-4 w-4" />
                History
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
          <Separator className="mb-2" />
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton href="/settings">
                <Settings />
                Settings
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <AppContent />
      </SidebarInset>
    </SidebarProvider>
  );
}
