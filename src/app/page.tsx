
"use client";

import * as React from "react";
import {
  BookCopy,
  FileText,
  Lightbulb,
  LogOut,
  Settings,
  LayoutDashboard,
  History,
  ClipboardList,
  GraduationCap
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
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import AppLogo from "@/components/app-logo";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Link from "next/link";


function DashboardCard({ icon, title, description, href }: { icon: React.ReactNode, title: string, description: string, href: string }) {
  return (
    <Link href={href} className="block hover:bg-card/95 rounded-lg">
      <Card className="h-full shadow-lg transition-shadow hover:shadow-xl">
        <CardHeader className="flex flex-col items-center text-center">
          <div className="mb-4 bg-secondary p-4 rounded-full">
            {icon}
          </div>
          <CardTitle>{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
      </Card>
    </Link>
  );
}

function AppContent() {
  const cards = [
    {
      icon: <FileText className="w-8 h-8 text-primary" />,
      title: "Text Summarizer",
      description: "Condense any text into a concise summary.",
      href: "/summarizer"
    },
    {
      icon: <GraduationCap className="w-8 h-8 text-primary" />,
      title: "Study Notes Generator",
      description: "Create study notes from a PDF.",
      href: "/study-notes"
    },
    {
      icon: <BookCopy className="w-8 h-8 text-primary" />,
      title: "Flashcard Generator",
      description: "Create study flashcards from your notes.",
      href: "/flashcards"
    },
    {
      icon: <Lightbulb className="w-8 h-8 text-primary" />,
      title: "Quiz Generator",
      description: "Test your knowledge with AI-generated quizzes.",
      href: "/quiz"
    }
  ];

  return (
    <div className="flex flex-col h-full">
      <header className="p-6 border-b">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground mt-1">Welcome back! Here are your AI-powered study tools.</p>
      </header>
      <main className="flex-1 overflow-y-auto p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
          {cards.map((card) => (
            <DashboardCard key={card.title} {...card} />
          ))}
        </div>
      </main>
    </div>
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
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton href="/" isActive>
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
