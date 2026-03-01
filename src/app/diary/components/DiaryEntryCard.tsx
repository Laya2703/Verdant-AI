'use client';

import Image from 'next/image';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { DiaryEntry } from '@/lib/plantData';
import { Droplet, Leaf, Scissors, Sprout, Bug, Eye, CalendarDays, Trash2, Milestone } from 'lucide-react';
import { format, parseISO } from 'date-fns';

interface DiaryEntryCardProps {
  entry: DiaryEntry;
  onDelete: (id: string) => void;
}

const activityIcons: Record<DiaryEntry['activity'], React.ReactNode> = {
  Watering: <Droplet className="h-5 w-5 text-blue-500" />,
  Fertilizing: <Leaf className="h-5 w-5 text-green-500" />,
  Pruning: <Scissors className="h-5 w-5 text-yellow-500" />,
  Repotting: <Sprout className="h-5 w-5 text-lime-600" />,
  'Pest Control': <Bug className="h-5 w-5 text-red-500" />,
  Observation: <Eye className="h-5 w-5 text-purple-500" />,
  'New Plant': <Milestone className="h-5 w-5 text-teal-500" />,
};

export default function DiaryEntryCard({ entry, onDelete }: DiaryEntryCardProps) {
  return (
    <Card className="flex flex-col overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
      {entry.imageUrl && (
        <div className="relative w-full h-48">
          <Image 
            src={entry.imageUrl} 
            alt={entry.plantName} 
            layout="fill" 
            objectFit="cover" 
            data-ai-hint={entry.dataAiHint || 'plant image'}
          />
        </div>
      )}
      <CardHeader>
        <CardTitle className="font-headline text-xl text-primary">{entry.plantName}</CardTitle>
        <CardDescription className="flex items-center text-sm">
          <CalendarDays className="mr-2 h-4 w-4 text-muted-foreground" />
          {format(parseISO(entry.date), 'MMMM d, yyyy')}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow space-y-2">
        <div className="flex items-center">
          {activityIcons[entry.activity]}
          <p className="ml-2 font-semibold">{entry.activity}</p>
        </div>
        <p className="text-sm text-foreground/90 leading-relaxed">{entry.notes}</p>
      </CardContent>
      <CardFooter>
        <Button variant="ghost" size="sm" onClick={() => onDelete(entry.id)} className="text-destructive hover:text-destructive/80 hover:bg-destructive/10 w-full justify-start px-2">
          <Trash2 className="mr-2 h-4 w-4" /> Delete
        </Button>
      </CardFooter>
    </Card>
  );
}
