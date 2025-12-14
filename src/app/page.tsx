
import { Button } from "@/components/ui/button";
import AppLogo from "@/components/app-logo";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="p-4 flex justify-between items-center">
        <AppLogo />
      </header>
      <main className="flex-1 flex flex-col items-center justify-center text-center p-6">
        <div className="max-w-3xl">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-headline text-foreground">
            Welcome to NoteGenAi PRO
          </h1>
          <p className="mt-4 text-lg sm:text-xl text-muted-foreground">
            Your AI-powered assistant to instantly turn long documents and PDFs into clean notes, flashcards, and quizzes.
          </p>
          <div className="mt-8">
            <Button asChild size="lg">
              <Link href="/dashboard">
                Get Started <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </main>
      <footer className="p-4 text-center text-muted-foreground text-sm">
        © {new Date().getFullYear()} NoteGenAi PRO. All rights reserved.
      </footer>
    </div>
  );
}
