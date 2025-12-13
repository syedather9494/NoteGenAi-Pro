
"use client";

import * as React from "react";
import { useActionState } from "react";
import {
  BookCopy,
  FileText,
  Lightbulb,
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
import { Separator } from "@/components/ui/separator";
import AppLogo from "@/components/app-logo";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { getStudyNotesAction } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";
import { SubmitButton } from "@/components/submit-button";

const initialNotesState = {
  message: "",
  notes: null,
  error: null,
};

function AppContent() {
  const [notesState, formAction] = useActionState(
    getStudyNotesAction,
    initialNotesState
  );

  const { toast } = useToast();
  const notes = notesState.notes;

  React.useEffect(() => {
    if (notesState.message === "error") {
      toast({
        variant: "destructive",
        title: "Uh oh! Something went wrong.",
        description: notesState.error,
      });
    }
  }, [notesState, toast]);

  const handleNewNotes = () => {
    window.location.reload();
  };

  if (notes) {
    return (
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold">Your Study Notes</h1>
          <Button variant="outline" onClick={handleNewNotes}>
            <Plus className="mr-2 h-4 w-4" />
            New Notes
          </Button>
        </div>
        
        <Card>
          <CardHeader>
            <CardTitle className="flex justify-between items-center">
              <span>Notes</span>
              <div className="flex items-center gap-2">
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
            <div
                className="prose dark:prose-invert max-w-none text-muted-foreground"
                dangerouslySetInnerHTML={{ __html: notes.replace(/\n/g, '<br />') }}
              />
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center h-full">
      <div className="w-full max-w-2xl p-6">
        <Card className="shadow-lg">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Generate Study Notes</CardTitle>
            <CardDescription>
              Enter some text below to generate focused study notes.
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
              <div className="flex justify-end">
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


export default function StudyNotesPage() {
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
              <SidebarMenuButton href="/study-notes" isActive>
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
