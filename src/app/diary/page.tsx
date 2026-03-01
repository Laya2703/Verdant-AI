
'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import PlantDiaryForm from './components/PlantDiaryForm';
import DiaryEntryCard from './components/DiaryEntryCard';
import type { DiaryEntry } from '@/lib/plantData';
import { initialDiaryEntries } from '@/lib/plantData';
import { PlusCircle, BookHeart, BellRing } from 'lucide-react';
import { format, parseISO } from 'date-fns';

export default function DiaryPage() {
  const [entries, setEntries] = useState<DiaryEntry[]>([]);
  const [upcomingWaterings, setUpcomingWaterings] = useState<(DiaryEntry & { nextWateringDate: string })[]>([]);
  const [isClient, setIsClient] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const storedEntries = localStorage.getItem('plantDiaryEntries');
    if (storedEntries) {
      setEntries(JSON.parse(storedEntries));
    } else {
      // For initial load, also set the default reminders if any
      setEntries(initialDiaryEntries);
    }
  }, []);

  useEffect(() => {
    if(isClient) {
      localStorage.setItem('plantDiaryEntries', JSON.stringify(entries));

      const todayStr = format(new Date(), "yyyy-MM-dd");
      
      // Create a map to store the latest watering entry with a reminder for each plant
      const latestWateringReminders = entries.reduce<Record<string, DiaryEntry & { nextWateringDate: string }>>((acc, entry) => {
        if (entry.activity === 'Watering' && entry.nextWateringDate) {
          const typedEntry = entry as DiaryEntry & { nextWateringDate: string };
          // If this plant is not in acc, or this entry is more recent than the one in acc
          if (!acc[typedEntry.plantName] || parseISO(typedEntry.date) > parseISO(acc[typedEntry.plantName].date)) {
            acc[typedEntry.plantName] = typedEntry;
          }
        }
        return acc;
      }, {});

      const dueWaterings = Object.values(latestWateringReminders)
        .filter(entry => entry.nextWateringDate <= todayStr) // Compare as strings (yyyy-MM-dd format)
        .sort((a, b) => parseISO(a.nextWateringDate).getTime() - parseISO(b.nextWateringDate).getTime());
      
      setUpcomingWaterings(dueWaterings);
    }
  }, [entries, isClient]);

  const addEntry = (newEntry: Omit<DiaryEntry, 'id'>) => {
    setEntries(prevEntries => [{ ...newEntry, id: Date.now().toString() }, ...prevEntries]);
    setIsDialogOpen(false); 
  };

  const deleteEntry = (id: string) => {
    setEntries(prevEntries => prevEntries.filter(entry => entry.id !== id));
  };

  if (!isClient) {
    return (
      <div className="flex justify-center items-center h-64">
        <BookHeart className="h-12 w-12 text-primary animate-pulse" />
        <p className="ml-4 text-xl text-muted-foreground">Loading your plant diary...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <header className="flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="text-center sm:text-left">
          <h1 className="font-headline text-3xl sm:text-4xl font-bold text-primary">My Plant Diary</h1>
          <p className="mt-1 text-lg text-foreground/80">Track your plant care journey.</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <PlusCircle className="mr-2 h-5 w-5" /> Add New Entry
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[480px]">
            <DialogHeader>
              <DialogTitle className="font-headline text-xl">Add New Plant Diary Entry</DialogTitle>
            </DialogHeader>
            <PlantDiaryForm onSubmit={addEntry} />
          </DialogContent>
        </Dialog>
      </header>

      {upcomingWaterings.length > 0 && (
        <section className="mb-8 p-4 sm:p-6 bg-primary/10 rounded-lg shadow-md">
          <h2 className="font-headline text-xl sm:text-2xl font-bold text-primary mb-4 flex items-center">
            <BellRing className="mr-2 h-5 w-5 sm:h-6 sm:w-6" /> Watering Reminders Due
          </h2>
          <div className="space-y-3">
            {upcomingWaterings.map(entry => (
              <Card key={`reminder-${entry.id}-${entry.plantName}`} className="bg-card border-primary/50">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg text-primary-dark">{entry.plantName}</CardTitle>
                  <CardDescription className="text-sm">
                    Next watering was scheduled for: <span className="font-semibold">{format(parseISO(entry.nextWateringDate), 'MMMM d, yyyy')}</span>
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-xs text-muted-foreground">
                    (From entry on {format(parseISO(entry.date), 'MMM d, yyyy')}: "{entry.notes.length > 50 ? entry.notes.substring(0, 47) + '...' : entry.notes}")
                  </p>
                </CardContent>
                {/* Optional: Add a button to mark as watered/dismiss in a future iteration */}
              </Card>
            ))}
          </div>
        </section>
      )}

      {entries.length === 0 ? (
        <div className="text-center py-12">
          <BookHeart className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
          <p className="text-xl text-muted-foreground">Your plant diary is empty.</p>
          <p className="text-sm text-muted-foreground mt-1">Start by adding a new entry!</p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {entries.map(entry => (
            <DiaryEntryCard key={entry.id} entry={entry} onDelete={deleteEntry} />
          ))}
        </div>
      )}
    </div>
  );
}
