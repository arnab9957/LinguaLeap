
'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { flashcards, type Flashcard } from '@/lib/flashcard-data';
import { ArrowLeft, ArrowRight, RefreshCw } from 'lucide-react';

export function Flashcards() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const currentCard: Flashcard = flashcards[currentIndex];

  const handleNext = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % flashcards.length);
    }, 150);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === 0 ? flashcards.length - 1 : prevIndex - 1
      );
    }, 150);
  };

  return (
    <Card className="w-full">
      <div className="p-6 flex flex-col items-center gap-6">
        <div
          className="w-full h-64 rounded-lg [perspective:1000px] group"
          onClick={() => setIsFlipped(!isFlipped)}
        >
          <div
            className={`relative h-full w-full rounded-lg shadow-md transition-transform duration-500 [transform-style:preserve-3d] ${
              isFlipped ? '[transform:rotateY(180deg)]' : ''
            }`}
          >
            <div className="absolute inset-0 [backface-visibility:hidden]">
              <div className="flex h-full w-full items-center justify-center rounded-lg bg-secondary p-4 cursor-pointer">
                <p className="text-4xl font-bold text-center text-secondary-foreground">
                  {currentCard.french}
                </p>
              </div>
            </div>
            <div className="absolute inset-0 [transform:rotateY(180deg)] [backface-visibility:hidden]">
              <div className="flex h-full w-full items-center justify-center rounded-lg bg-primary p-4 cursor-pointer">
                <p className="text-3xl font-semibold text-center text-primary-foreground">
                  {currentCard.english}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center text-muted-foreground">
          Card {currentIndex + 1} of {flashcards.length}
        </div>

        <div className="flex items-center justify-center gap-4 w-full">
          <Button variant="outline" size="lg" onClick={handlePrev}>
            <ArrowLeft className="mr-2" /> Prev
          </Button>
          <Button size="lg" onClick={() => setIsFlipped(!isFlipped)}>
            <RefreshCw className="mr-2" /> Flip Card
          </Button>
          <Button variant="outline" size="lg" onClick={handleNext}>
            Next <ArrowRight className="ml-2" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
