import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ScanSearch, NotebookText, BookOpenCheck, ArrowRight } from 'lucide-react';

export default function HomePage() {
  const features = [
    {
      title: "AI Plant Diagnosis",
      description: "Snap a photo of your plant and get an instant AI-powered diagnosis for diseases, pests, or nutrient deficiencies.",
      link: "/diagnosis",
      icon: <ScanSearch className="h-12 w-12 text-primary mb-4" />,
      cta: "Diagnose Plant"
    },
    {
      title: "Plant Diary",
      description: "Keep a digital journal of your plant's progress. Track watering, fertilizing, growth, and more.",
      link: "/diary",
      icon: <NotebookText className="h-12 w-12 text-primary mb-4" />,
      cta: "Open Diary"
    },
    {
      title: "Care Guide Library",
      description: "Access a comprehensive library of plant care guides, tips, and advice to help your plants thrive.",
      link: "/guides",
      icon: <BookOpenCheck className="h-12 w-12 text-primary mb-4" />,
      cta: "Browse Guides"
    }
  ];

  return (
    <div className="space-y-12">
      <section className="text-center py-12 bg-gradient-to-br from-primary/10 via-background to-accent/10 rounded-xl shadow-sm">
        <h1 className="font-headline text-4xl sm:text-5xl font-bold text-primary tracking-tight">
          Welcome to Verdant AI
        </h1>
        <p className="mt-4 text-lg text-foreground/80 max-w-2xl mx-auto">
          Your intelligent assistant for nurturing healthy, happy plants. Let's grow together!
        </p>
      </section>

      <section className="grid md:grid-cols-3 gap-8">
        {features.map((feature) => (
          <Card key={feature.title} className="flex flex-col hover:shadow-lg transition-shadow duration-300">
            <CardHeader className="items-center text-center">
              {feature.icon}
              <CardTitle className="font-headline text-2xl">{feature.title}</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow text-center">
              <CardDescription>{feature.description}</CardDescription>
            </CardContent>
            <div className="p-6 pt-0 mt-auto text-center">
              <Button asChild className="w-full sm:w-auto">
                <Link href={feature.link}>
                  {feature.cta}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </Card>
        ))}
      </section>
    </div>
  );
}
