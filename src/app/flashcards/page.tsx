
"use client";

import * as React from "react";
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
  RotateCcw,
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
import { Separator } from "@/components/ui/separator";
import AppLogo from "@/components/app-logo";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { getFlashcardsAction } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";
import type { Flashcard as FlashcardType } from "@/lib/types";
import { Flashcard } from "@/components/flashcard";

function AppContent() {
  const { toast } = useToast();
  const [isGenerating, setIsGenerating] = React.useState(false);
  const [flashcards, setFlashcards] = React.useState<FlashcardType[]>([]);
  const [text, setText] = React.useState("");

  const handleGenerateFlashcards = async () => {
    if (!text) {
        toast({
            variant: "destructive",
            title: "Text is required",
            description: "Please enter some text to generate flashcards from.",
        });
        return;
    }
    setIsGenerating(true);
    setFlashcards([]);
    const result = await getFlashcardsAction(text);
    if (result.message === "success" && result.flashcards) {
      setFlashcards(result.flashcards.map(f => ({...f, id: crypto.randomUUID()})));
    } else {
      toast({
        variant: "destructive",
        title: "Flashcard Generation Failed",
        description: result.error,
      });
    }
    setIsGenerating(false);
  };
  
  const handleDeleteFlashcard = (id: string) => {
    setFlashcards(flashcards.filter(f => f.id !== id));
  }

  const handleUpdateFlashcard = (id: string, question: string, answer: string) => {
    setFlashcards(flashcards.map(f => f.id === id ? {...f, question, answer} : f));
  }

  return (
    <div className="flex flex-col h-full">
      <header className="p-6 border-b">
        <h1 className="text-3xl font-bold">Flashcard Generator</h1>
         <p className="text-muted-foreground mt-1">Create flashcards from any text.</p>
      </header>

      <main className="flex-1 overflow-y-auto p-6">
        <div className="grid lg:grid-cols-2 gap-6">
            <div>
                 <Card className="shadow-lg">
                    <CardHeader>
                        <CardTitle>Enter Text</CardTitle>
                        <CardDescription>
                        Paste the text you want to turn into flashcards.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <Textarea
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                            placeholder="Paste your text here..."
                            className="min-h-[300px] text-base"
                        />
                        <Button onClick={handleGenerateFlashcards} disabled={isGenerating} className="w-full">
                            {isGenerating ? (
                            <RotateCcw className="mr-2 h-4 w-4 animate-spin" />
                            ) : (
                            <Sparkles className="mr-2 h-4 w-4" />
                            )}
                            Generate Flashcards
                        </Button>
                    </CardContent>
                </Card>
            </div>
            <div>
                 <h2 className="text-2xl font-bold mb-4">Generated Flashcards</h2>
                {isGenerating && flashcards.length === 0 && (
                <div className="text-center text-muted-foreground py-10">
                    <p>Generating flashcards... this may take a moment.</p>
                </div>
                )}
                
                {flashcards.length > 0 ? (
                    <div className="grid grid-cols-1 gap-6">
                        {flashcards.map((card) => (
                        <Flashcard 
                            key={card.id} 
                            flashcard={card} 
                            onDelete={handleDeleteFlashcard}
                            onUpdate={handleUpdateFlashcard}
                        />
                        ))}
                    </div>
                ): (
                    !isGenerating && <p className="text-muted-foreground text-center py-10">Your generated flashcards will appear here.</p>
                )}
            </div>
        </div>
      </main>
    </div>
  );
}


export default function FlashcardsPage() {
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
              <SidebarMenuButton href="/summarizer">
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
              <SidebarMenuButton href="/flashcards" isActive>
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
