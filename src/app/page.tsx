
'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BookOpen, Layers, MessageCircle } from 'lucide-react';
import { StoryGenerator } from '@/components/story-generator';
import { Flashcards } from '@/components/flashcards';
import { LanguagePartner } from '@/components/language-partner';
import { EiffelTowerIcon } from '@/components/icons';
import { LanguageProvider } from '@/contexts/language-context';
import { LanguageSelector } from '@/components/language-selector';
import { ModeToggle } from '@/components/mode-toggle';

export default function Home() {
  return (
    <LanguageProvider>
      <div className="flex min-h-screen w-full flex-col bg-background">
        <header className="flex items-center justify-between border-b px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <EiffelTowerIcon className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-bold font-headline text-accent-foreground">
              LinguaLeap
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <LanguageSelector />
            <ModeToggle />
          </div>
        </header>
        <main className="flex-1 p-4 md:p-6">
          <Tabs defaultValue="story" className="w-full max-w-4xl mx-auto">
            <TabsList className="grid w-full grid-cols-3 h-12">
              <TabsTrigger value="story" className="text-xs sm:text-sm">
                <BookOpen className="mr-2 h-5 w-5" /> Story Time
              </TabsTrigger>
              <TabsTrigger value="flashcards" className="text-xs sm:text-sm">
                <Layers className="mr-2 h-5 w-5" /> Flashcards
              </TabsTrigger>
              <TabsTrigger value="partner" className="text-xs sm:text-sm">
                <MessageCircle className="mr-2 h-5 w-5" /> Language Partner
              </TabsTrigger>
            </TabsList>
            <TabsContent value="story">
              <StoryGenerator />
            </TabsContent>
            <TabsContent value="flashcards">
              <Flashcards />
            </TabsContent>
            <TabsContent value="partner">
              <LanguagePartner />
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </LanguageProvider>
  );
}
