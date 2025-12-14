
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
  ChevronRight,
  Plus,
  UploadCloud,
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import AppLogo from "@/components/app-logo";
import { getQuizAction } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";
import { SubmitButton } from "@/components/submit-button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";

type QuizQuestion = {
  question: string;
  options: string[];
  answer: string;
};

const initialQuizState = {
  message: "",
  quiz: undefined,
  error: undefined,
};

function AppContent() {
  const [quizState, formAction] = useActionState(getQuizAction, initialQuizState);
  const { toast } = useToast();
  
  const [currentQuestionIndex, setCurrentQuestionIndex] = React.useState(0);
  const [userAnswers, setUserAnswers] = React.useState<string[]>([]);
  const [isSubmitted, setIsSubmitted] = React.useState(false);
  const [fileName, setFileName] = React.useState("");
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const quiz: QuizQuestion[] | undefined = quizState.quiz;

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setFileName(file.name);
    } else {
      setFileName("");
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  React.useEffect(() => {
    if (quizState.message === "error") {
      toast({
        variant: "destructive",
        title: "Uh oh! Something went wrong.",
        description: quizState.error,
      });
    }
  }, [quizState, toast]);

  const handleAnswerSelect = (answer: string) => {
    const newAnswers = [...userAnswers];
    newAnswers[currentQuestionIndex] = answer;
    setUserAnswers(newAnswers);
  };

  const handleNextQuestion = () => {
    if (quiz && currentQuestionIndex < quiz.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };
  
  const handleSubmitQuiz = () => {
    setIsSubmitted(true);
  };
  
  const handleNewQuiz = () => {
      window.location.reload();
  }

  const score = quiz?.reduce((acc, question, index) => {
    return acc + (userAnswers[index] === question.answer ? 1 : 0);
  }, 0) || 0;


  if (quiz) {
    if (isSubmitted) {
        return (
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
                <div className="flex justify-between items-center">
                    <h1 className="text-3xl font-headline">Quiz Results</h1>
                     <Button variant="outline" onClick={handleNewQuiz}>
                        <Plus className="mr-2 h-4 w-4" />
                        Create New Quiz
                    </Button>
                </div>
                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline">You scored {score} out of {quiz.length}!</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {quiz.map((q, index) => (
                            <div key={index} className="p-4 border rounded-lg">
                                <p className="font-semibold">{index + 1}. {q.question}</p>
                                <p className={cn("text-sm", userAnswers[index] === q.answer ? "text-green-600" : "text-red-600")}>
                                    Your answer: {userAnswers[index] || "Not answered"}
                                </p>
                                <p className="text-sm text-green-700">Correct answer: {q.answer}</p>
                            </div>
                        ))}
                    </CardContent>
                </Card>
            </div>
        )
    }

    const currentQuestion = quiz[currentQuestionIndex];
    return (
      <div className="flex-1 overflow-y-auto p-6 flex items-center justify-center">
        <Card className="w-full max-w-2xl">
            <CardHeader>
                <CardTitle className="font-headline">Question {currentQuestionIndex + 1} of {quiz.length}</CardTitle>
                <CardDescription>{currentQuestion.question}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <RadioGroup 
                    value={userAnswers[currentQuestionIndex]}
                    onValueChange={handleAnswerSelect}
                    className="space-y-2"
                >
                    {currentQuestion.options.map((option, i) => (
                        <div key={i} className="flex items-center space-x-2">
                             <RadioGroupItem value={option} id={`q${currentQuestionIndex}-o${i}`} />
                             <Label htmlFor={`q${currentQuestionIndex}-o${i}`}>{option}</Label>
                        </div>
                    ))}
                </RadioGroup>
            </CardContent>
            <CardContent className="flex justify-end">
                {currentQuestionIndex < quiz.length - 1 ? (
                    <Button onClick={handleNextQuestion} disabled={!userAnswers[currentQuestionIndex]}>
                        Next <ChevronRight className="h-4 w-4 ml-2"/>
                    </Button>
                ): (
                    <Button onClick={handleSubmitQuiz} disabled={!userAnswers[currentQuestionIndex]}>
                        Submit Quiz
                    </Button>
                )}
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
            <CardTitle className="text-2xl font-headline">Generate a Quiz</CardTitle>
            <CardDescription>
              Upload a PDF or paste text to generate a quiz.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form action={formAction} className="space-y-4">
                <div className="space-y-2">
                    <Label>Upload PDF</Label>
                    <div className="flex items-center gap-2">
                        <Input
                        id="pdfFile"
                        name="pdfFile"
                        type="file"
                        accept=".pdf"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        className="hidden"
                        />
                        <Button
                        type="button"
                        variant="outline"
                        onClick={handleUploadClick}
                        >
                        <UploadCloud className="mr-2 h-4 w-4" />
                        Upload
                        </Button>
                        {fileName && (
                        <p className="text-sm text-muted-foreground">{fileName}</p>
                        )}
                    </div>
                </div>
                
                 <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                        <span className="w-full border-t" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                        <span className="bg-background px-2 text-muted-foreground">
                        Or
                        </span>
                    </div>
                </div>
              <Textarea
                name="textContent"
                placeholder="Paste your text here to generate a quiz..."
                className="min-h-[200px] text-base"
              />
              <div className="flex flex-col sm:flex-row gap-4 justify-between">
                <Select name="numQuestions" defaultValue="5">
                  <SelectTrigger className="w-full sm:w-[180px]">
                    <SelectValue placeholder="Number of questions" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="5">5 Questions</SelectItem>
                    <SelectItem value="10">10 Questions</SelectItem>
                    <SelectItem value="15">15 Questions</SelectItem>
                    <SelectItem value="20">20 Questions</SelectItem>
                  </SelectContent>
                </Select>
                <SubmitButton>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Generate Quiz
                </SubmitButton>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


export default function QuizPage() {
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
              <SidebarMenuButton href="/summarizer">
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
              <SidebarMenuButton href="/quiz" isActive>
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

    