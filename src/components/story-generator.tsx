
'use client';

import { useState, useEffect } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { generateStoryAction } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Loader2, Book, Volume2, Languages } from 'lucide-react';
import { Skeleton } from './ui/skeleton';
import { useLanguage } from '@/contexts/language-context';
import { languages } from '@/lib/languages';

const FormSchema = z.object({
  topic: z.string().min(2, {
    message: 'Topic must be at least 2 characters.',
  }),
});

type FormValues = z.infer<typeof FormSchema>;

type StoryResult = {
  story: string;
  englishTranslation: string;
};

export function StoryGenerator() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<StoryResult | null>(null);
  const [showTranslation, setShowTranslation] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const { toast } = useToast();
  const { language } = useLanguage();

  useEffect(() => {
    setIsClient(true);
  }, []);

  const form = useForm<FormValues>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      topic: `a cat in Paris`,
    },
  });

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    setIsLoading(true);
    setResult(null);
    setShowTranslation(false);
    const actionResult = await generateStoryAction({ topic: data.topic, language });
    if (actionResult.success) {
      setResult(actionResult.data);
    } else {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: actionResult.error,
      });
    }
    setIsLoading(false);
  };

  const handleSpeak = () => {
    if (result && 'speechSynthesis' in window) {
      const langCode = languages.find(l => l.name === language)?.code || 'en-US';
      const utterance = new SpeechSynthesisUtterance(result.story);
      utterance.lang = langCode;
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utterance);
    } else {
      toast({
        variant: 'destructive',
        title: 'Unsupported Feature',
        description: 'Your browser does not support text-to-speech.',
      });
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Create a {language} Story</CardTitle>
          <CardDescription>Enter a topic, and our AI will write a short story for you in simple {language}.</CardDescription>
        </CardHeader>
        <CardContent>
          {isClient ? (
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="topic"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Story Topic</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., a friendly ghost, a trip to the market" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={isLoading} className="w-full sm:w-auto">
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Book className="mr-2 h-4 w-4" />
                      Generate Story
                    </>
                  )}
                </Button>
              </form>
            </Form>
          ) : (
             <div className="space-y-4">
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-32" />
              </div>
          )}
        </CardContent>
      </Card>

      {isLoading && (
        <Card>
          <CardHeader>
            <Skeleton className="h-6 w-1/2" />
          </CardHeader>
          <CardContent className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </CardContent>
        </Card>
      )}

      {result && (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Your Story</CardTitle>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => setShowTranslation(!showTranslation)}>
                <Languages className="mr-2 h-4 w-4" />
                {showTranslation ? 'Hide' : 'Show'} Translation
              </Button>
              <Button variant="outline" size="icon" onClick={handleSpeak}>
                <Volume2 className="h-4 w-4" />
                <span className="sr-only">Read aloud</span>
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-lg leading-relaxed text-foreground/90">{result.story}</p>
          </CardContent>
          {showTranslation && (
             <CardFooter className="flex-col items-start gap-2 border-t pt-4">
               <h4 className="font-semibold text-muted-foreground">English Translation</h4>
               <p className="text-base leading-relaxed text-muted-foreground/90">{result.englishTranslation}</p>
             </CardFooter>
          )}
        </Card>
      )}
    </div>
  );
}
