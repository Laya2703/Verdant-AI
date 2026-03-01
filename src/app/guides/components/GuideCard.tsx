'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { CareGuide } from '@/lib/plantData';
import { ArrowRight, Tag } from 'lucide-react';

interface GuideCardProps {
  guide: CareGuide;
}

export default function GuideCard({ guide }: GuideCardProps) {
  return (
    <Card className="flex flex-col overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 h-full">
      <Link href={`/guides/${guide.slug}`} className="block">
        <div className="relative w-full h-48">
          <Image 
            src={guide.imageUrl} 
            alt={guide.title} 
            layout="fill" 
            objectFit="cover"
            data-ai-hint={guide.dataAiHint || 'plant care'}
          />
        </div>
      </Link>
      <CardHeader className="flex-grow">
        <Link href={`/guides/${guide.slug}`} className="block hover:text-primary transition-colors">
          <CardTitle className="font-headline text-xl">{guide.title}</CardTitle>
        </Link>
        <CardDescription className="mt-1 text-sm text-muted-foreground flex items-center">
          <Tag className="h-3 w-3 mr-1.5" /> {guide.category}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-sm text-foreground/90 leading-relaxed">{guide.summary}</p>
      </CardContent>
      <CardFooter>
        <Button asChild variant="outline" className="w-full">
          <Link href={`/guides/${guide.slug}`}>
            Read Guide <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
