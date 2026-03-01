import Link from 'next/link';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { Suspense } from 'react';
import GuidesFilterableList from './components/GuidesFilterableList';

export default function GuidesPage({ searchParams }: { searchParams?: { search?: string, category?: string }}) {
  const searchQuery = searchParams?.search;
  const categoryQuery = searchParams?.category;

  return (
    <div className="space-y-8">
      <header className="text-center">
        <h1 className="font-headline text-3xl sm:text-4xl font-bold text-primary">Plant Care Guides</h1>
        <p className="mt-2 text-lg text-foreground/80 max-w-xl mx-auto">
          Explore our library of articles to help you become a plant care expert.
        </p>
      </header>
      <Suspense fallback={<div className="text-center py-10">Loading guides...</div>}>
        <GuidesFilterableList searchQuery={searchQuery} categoryQuery={categoryQuery} />
      </Suspense>
    </div>
  );
}
