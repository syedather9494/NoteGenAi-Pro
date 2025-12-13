"use client";

import * as React from "react";
import { useFormStatus } from "react-dom";
import { useActionState } from "react";
import {
  BookCopy,
  FileText,
  Lightbulb,
  Loader2,
  LogOut,
  Pencil,
  Plus,
  Settings,
  Trash2,
  UploadCloud,
  User,
  Wand2,
  X,
  Type,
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
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarGroup,
  SidebarGroupLabel
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import AppLogo from "@/components/app-logo";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getSummaryAction, getFlashcardsAction } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";
import type { Flashcard as FlashcardType } from "@/lib/types";
import { Flashcard } from "@/components/flashcard";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const initialSummaryState = {
  message: "",
  summary: null,
  error: null,
};

function AppContent() {
  const [document, setDocument] = React.useState<{ name: string; } | null>(null);
  const [uploadProgress, setUploadProgress] = React.useState(0);
  const [isUploading, setIsUploading] = React.useState(false);
  const [summaryState, formAction] = useActionState(getSummaryAction, initialSummaryState);
  const [isGeneratingFlashcards, setIsGeneratingFlashcards] = React.useState(false);
  const [flashcards, setFlashcards] = React.useState<FlashcardType[]>([]);
  const [isEditingSummary, setIsEditingSummary] = React.useState(false);
  const [editableSummary, setEditableSummary] = React.useState("");
  const [textContent, setTextContent] = React.useState("");

  const { toast } = useToast();

  React.useEffect(() => {
    if (summaryState.message === 'success' && summaryState.summary) {
      setEditableSummary(summaryState.summary);
      if(!document){
        setDocument({ name: "Your Text Summary" });
      }
      toast({
        title: "Summary Generated!",
        description: "Your notes are ready to be reviewed.",
      });
    } else if (summaryState.message === 'error') {
      toast({
        variant: "destructive",
        title: "Uh oh! Something went wrong.",
        description: summaryState.error,
      });
    }
  }, [summaryState, toast, document]);

  const handleFileUpload = () => {
    setIsUploading(true);
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsUploading(false);
          setDocument({ name: "Introduction to Biology.pdf" });
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const handleGenerateFlashcards = async () => {
    if (!summaryState.summary) return;
    setIsGeneratingFlashcards(true);
    try {
      const result = await getFlashcardsAction(summaryState.summary);
      if (result.message === 'success' && result.flashcards) {
        setFlashcards(result.flashcards.map((f, i) => ({ ...f, id: `fc-${i}` })));
        toast({
          title: "Flashcards Created!",
          description: "Your new study set is ready.",
        });
      } else {
        throw new Error(result.error || "Unknown error");
      }
    } catch (e: any) {
      toast({
        variant: "destructive",
        title: "Flashcard Generation Failed",
        description: e.message,
      });
    } finally {
      setIsGeneratingFlashcards(false);
    }
  };

  const resetState = () => {
    setDocument(null);
    setUploadProgress(0);
    summaryState.summary = null;
    summaryState.error = null;
    summaryState.message = "";
    setFlashcards([]);
    setEditableSummary("");
    setIsEditingSummary(false);
    setTextContent("");
  };
  
  const handleSummaryEdit = () => {
    if(summaryState.summary) {
        summaryState.summary = editableSummary;
    }
    setIsEditingSummary(false);
    toast({
        title: "Summary Updated",
        description: "Your changes have been saved.",
    });
  }
  
  const handleDeleteFlashcard = (id: string) => {
    setFlashcards(flashcards.filter(fc => fc.id !== id));
  }

  const handleUpdateFlashcard = (id: string, question: string, answer: string) => {
    setFlashcards(flashcards.map(fc => fc.id === id ? {...fc, question, answer} : fc));
  }
  
  const handleTextSubmit = (formData: FormData) => {
    formData.set('textContent', textContent);
    formAction(formData);
  };

  return (
    <div className="flex flex-col h-full">
      <header className="flex items-center justify-between p-4 border-b">
        <h1 className="text-xl font-semibold">
          {document ? document.name : "Dashboard"}
        </h1>
        {document && (
          <Button variant="ghost" size="sm" onClick={resetState}>
            <Plus className="mr-2 h-4 w-4 rotate-45" />
            New Document
          </Button>
        )}
      </header>
      <main className="flex-1 overflow-y-auto p-4 md:p-8">
        {!document ? (
          <div className="flex items-center justify-center h-full">
            <Card className="w-full max-w-lg shadow-lg">
              <CardHeader className="text-center">
                 <div className="mx-auto bg-secondary p-3 rounded-full w-fit">
                  <FileText className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="mt-4">Get Started</CardTitle>
                <CardDescription>
                  Choose an option below to generate your study notes.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="upload" className="w-full">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="upload">
                      <UploadCloud className="mr-2 h-4 w-4" />
                      Upload
                    </TabsTrigger>
                    <TabsTrigger value="text">
                      <Type className="mr-2 h-4 w-4" />
                      Text
                    </TabsTrigger>
                  </TabsList>
                  <TabsContent value="upload">
                    <div className="text-center py-8">
                      {isUploading ? (
                        <div className="space-y-2">
                          <Progress value={uploadProgress} />
                          <p className="text-sm text-muted-foreground">Processing your document...</p>
                        </div>
                      ) : (
                         <div className="border-2 border-dashed border-muted-foreground/30 rounded-lg p-12 flex flex-col items-center gap-4">
                            <p className="text-sm text-muted-foreground">Upload your course notes to get started.</p>
                            <Button onClick={handleFileUpload}>Upload Document</Button>
                         </div>
                      )}
                    </div>
                  </TabsContent>
                  <TabsContent value="text">
                    <form action={handleTextSubmit} className="space-y-4 pt-4">
                        <Textarea
                          name="textContent"
                          value={textContent}
                          onChange={(e) => setTextContent(e.target.value)}
                          placeholder="Paste your text here to generate a summary..."
                          className="min-h-[150px] text-base"
                          required
                        />
                        <div className="flex flex-col sm:flex-row items-center gap-4">
                            <Select name="mood" defaultValue="Super Simple" required>
                                <SelectTrigger className="w-full sm:w-[200px]">
                                <SelectValue placeholder="Select a mood" />
                                </SelectTrigger>
                                <SelectContent>
                                <SelectItem value="Funny">Funny</SelectItem>
                                <SelectItem value="Super Simple">Super Simple</SelectItem>
                                <SelectItem value="Ultra Serious">Ultra Serious</SelectItem>
                                </SelectContent>
                            </Select>
                            <SubmitButton />
                        </div>
                    </form>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
        ) : (
          <div className="space-y-8">
            <Card className="shadow-lg">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <FileText className="w-6 h-6 text-primary" />
                  <CardTitle>Generated Summary</CardTitle>
                </div>
                <CardDescription>
                  Choose a style for your notes and let our AI do the work.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {!summaryState.summary ? (
                  <form action={formAction} className="flex flex-col sm:flex-row items-center gap-4">
                    <div className="w-full sm:w-auto flex-grow">
                      <Select name="mood" defaultValue="Super Simple" required>
                        <SelectTrigger className="w-full sm:w-[200px]">
                          <SelectValue placeholder="Select a mood" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Funny">Funny</SelectItem>
                          <SelectItem value="Super Simple">Super Simple</SelectItem>
                          <SelectItem value="Ultra Serious">Ultra Serious</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <SubmitButton />
                  </form>
                ) : (
                    <div className="space-y-4">
                      {isEditingSummary ? (
                        <Textarea 
                            value={editableSummary}
                            onChange={(e) => setEditableSummary(e.target.value)}
                            className="min-h-[200px] text-base"
                        />
                      ) : (
                        <div className="prose prose-blue max-w-none text-foreground text-base leading-relaxed">
                            {summaryState.summary.split('\n').map((line, index) => (
                                <p key={index}>{line}</p>
                            ))}
                        </div>
                      )}
                      <div className="flex items-center gap-2">
                        {isEditingSummary ? (
                            <Button onClick={handleSummaryEdit}>Save Changes</Button>
                        ) : (
                            <Button variant="outline" size="sm" onClick={() => setIsEditingSummary(true)}>
                                <Pencil className="mr-2 h-4 w-4" /> Edit
                            </Button>
                        )}
                        <Button variant="destructive" size="sm" onClick={() => {
                            summaryState.summary = null;
                            setFlashcards([]);
                        }}>
                           <Trash2 className="mr-2 h-4 w-4" /> Delete
                        </Button>
                      </div>
                    </div>
                )}
              </CardContent>
              {summaryState.summary && (
                  <CardFooter className="border-t pt-6">
                      <Button onClick={handleGenerateFlashcards} disabled={isGeneratingFlashcards}>
                          {isGeneratingFlashcards ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : <Wand2 className="mr-2 h-4 w-4"/>}
                          Generate Flashcards
                      </Button>
                  </CardFooter>
              )}
            </Card>
            
            {flashcards.length > 0 && (
                <Card className="shadow-lg">
                    <CardHeader>
                        <div className="flex items-center gap-4">
                            <BookCopy className="w-6 h-6 text-primary"/>
                            <CardTitle>Your Flashcards</CardTitle>
                        </div>
                        <CardDescription>Review your generated flashcards. Click to flip.</CardDescription>
                    </CardHeader>
                    <CardContent>
                       <Carousel 
                          opts={{ align: "start" }} 
                          className="w-full"
                        >
                        <CarouselContent>
                          {flashcards.map((fc) => (
                            <CarouselItem key={fc.id} className="md:basis-1/2 lg:basis-1/3">
                              <div className="p-1 h-full">
                                <Flashcard 
                                  flashcard={fc}
                                  onDelete={handleDeleteFlashcard}
                                  onUpdate={handleUpdateFlashcard}
                                />
                              </div>
                            </CarouselItem>
                          ))}
                        </CarouselContent>
                        <CarouselPrevious className="hidden sm:flex" />
                        <CarouselNext className="hidden sm:flex" />
                      </Carousel>
                    </CardContent>
                </Card>
            )}

          </div>
        )}
      </main>
    </div>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto">
      {pending ? (
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
      ) : (
        <Lightbulb className="mr-2 h-4 w-4" />
      )}
      Generate Notes
    </Button>
  );
}

export default function StudyWisePage() {
  const userAvatar = PlaceHolderImages.find(img => img.id === 'user-avatar');

  return (
    <SidebarProvider>
      <Sidebar side="left" variant="sidebar" collapsible="icon">
        <SidebarHeader>
          <AppLogo />
        </SidebarHeader>
        <SidebarContent>
           <SidebarGroup>
                <SidebarGroupLabel>Subjects</SidebarGroupLabel>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton isActive>
                            <FileText />
                            Biology 101
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                        <SidebarMenuButton>
                            <FileText />
                            History of Art
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                        <SidebarMenuButton>
                            <FileText />
                            Calculus II
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
           </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <Separator className="mb-2" />
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton>
                <User />
                Profile
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton>
                <Settings />
                Settings
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
          <Separator className="my-2" />
          <div className="flex items-center gap-3 px-2 py-1">
            <Avatar className="h-9 w-9">
               {userAvatar && <AvatarImage src={userAvatar.imageUrl} alt="User Avatar" data-ai-hint={userAvatar.imageHint} />}
              <AvatarFallback>U</AvatarFallback>
            </Avatar>
            <div className="flex-1 overflow-hidden group-data-[collapsible=icon]:hidden">
                <p className="font-medium text-sm truncate">Alex Doe</p>
                <p className="text-xs text-muted-foreground truncate">alex@school.edu</p>
            </div>
            <Button variant="ghost" size="icon" className="h-8 w-8 group-data-[collapsible=icon]:hidden">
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
