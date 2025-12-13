
"use client";

import * as React from "react";
import { useActionState } from "react";
import {
  BookCopy,
  FileText,
  LogOut,
  Settings,
  LayoutDashboard,
  History,
  ClipboardList,
  GraduationCap,
  Sparkles,
  Download,
  Share2,
  Trash2,
  Pencil,
  RotateCcw,
  Plus,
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
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import AppLogo from "@/components/app-logo";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { getSummaryAction, getFlashcardsAction } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";
import type { Flashcard as FlashcardType } from "@/lib/types";
import { Flashcard } from "@/components/flashcard";
import { SubmitButton } from "@/components/submit-button";

const initialSummaryState = {
  message: "",
  summary: null,
  error: null,
};

function AppContent() {
  const [summaryState, formAction] = useActionState(
    getSummaryAction,
    initialSummaryState
  );

  const { toast } = useToast();
  const [isGeneratingFlashcards, setIsGeneratingFlashcards] = React.useState(false);
  const [flashcards, setFlashcards] = React.useState<FlashcardType[]>([]);
  const [isEditingSummary, setIsEditingSummary] = React.useState(false);
  const [editedSummary, setEditedSummary] = React.useState("");

  const summary = summaryState.summary;

  React.useEffect(() => {
    if (summaryState.message === "error") {
      toast({
        variant: "destructive",
        title: "Uh oh! Something went wrong.",
        description: summaryState.error,
      });
    }
  }, [summaryState, toast]);
  
  React.useEffect(() => {
    if(summary) {
        setEditedSummary(summary);
    }
  }, [summary]);

  const handleGenerateFlashcards = async () => {
    if (!summary) return;
    setIsGeneratingFlashcards(true);
    setFlashcards([]);
    const result = await getFlashcardsAction(summary);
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
    summaryState.summary = editedSummary;
    setIsEditingSummary(false);
  };

  const handleNewSummary = () => {
    // Resetting the state to allow for a new summary generation
    window.location.reload();
  };

  if (summary) {
    return (
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold">Your Summary</h1>
          <Button variant="outline" onClick={handleNewSummary}>
            <Plus className="mr-2 h-4 w-4" />
            New Summary
          </Button>
        </div>
        
        <Card>
          <CardHeader>
            <CardTitle className="flex justify-between items-center">
              <span>Summary</span>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" onClick={() => setIsEditingSummary(!isEditingSummary)}>
                  <Pencil className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon">
                  <Download className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon">
                  <Share2 className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isEditingSummary ? (
              <div className="space-y-4">
                <Textarea 
                    value={editedSummary} 
                    onChange={(e) => setEditedSummary(e.target.value)}
                    className="min-h-[200px] text-base"
                />
                <div className="flex justify-end gap-2">
                    <Button variant="outline" onClick={() => setIsEditingSummary(false)}>Cancel</Button>
                    <Button onClick={handleSaveSummary}>Save</Button>
                </div>
              </div>
            ) : (
                <p className="text-muted-foreground">{summary}</p>
            )}
          </CardContent>
        </Card>
        
        <Separator />

        <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold">Flashcards</h2>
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
            <CardTitle className="text-2xl">Get Started</CardTitle>
            <CardDescription>
              Enter some text below to generate your study notes.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form action={formAction} className="space-y-4">
              <Textarea
                name="textContent"
                placeholder="Paste your text here..."
                className="min-h-[200px] text-base"
                required
              />
              <div className="flex flex-col sm:flex-row gap-4 justify-between">
                <Select name="mood" defaultValue="Super Simple">
                  <SelectTrigger className="w-full sm:w-[180px]">
                    <SelectValue placeholder="Select mood" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Funny">Funny</SelectItem>
                    <SelectItem value="Super Simple">Super Simple</SelectItem>
                    <SelectItem value="Ultra Serious">Ultra Serious</SelectItem>
                  </SelectContent>
                </Select>
                <SubmitButton>
                  <Sparkles className="mr-2 h-4 w-4" />
                  Generate Notes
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
  const userAvatar = PlaceHolderImages.find((img) => img.id === "user-avatar");

  return (
    <SidebarProvider>
      <Sidebar side="left" variant="sidebar" collapsible="icon">
        <SidebarHeader>
          <AppLogo />
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton href="/">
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
              <SidebarMenuButton href="/study-notes">
                <GraduationCap className="h-4 w-4" />
                Study Notes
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
          <Separator className="my-2" />
          <div className="flex items-center gap-3 px-2 py-1">
            <Avatar className="h-9 w-9">
              {userAvatar && (
                <AvatarImage
                  src={userAvatar.imageUrl}
                  alt="User Avatar"
                  data-ai-hint={userAvatar.imageHint}
                />
              )}
              <AvatarFallback>U</AvatarFallback>
            </Avatar>
            <div className="flex-1 overflow-hidden group-data-[collapsible=icon]:hidden">
              <p className="font-medium text-sm truncate">Alex Doe</p>
              <p className="text-xs text-muted-foreground truncate">
                alex@school.edu
              </p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 group-data-[collapsible=icon]:hidden"
            >
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <AppContent />
      </SidebarInset>
    </SidebarProvider>
  );
}
