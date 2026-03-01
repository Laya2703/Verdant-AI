'use client';

import Link from 'next/link';
import { careGuides, type CareGuide } from '@/lib/plantData';
import GuideCard from './GuideCard';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import React from 'react'; // Import React for JSX

interface GuidesFilterableListProps {
  searchQuery?: string;
  categoryQuery?: string;
}

export default function GuidesFilterableList({ searchQuery, categoryQuery }: GuidesFilterableListProps) {
  let filteredGuides = careGuides;

  if (searchQuery) {
    filteredGuides = filteredGuides.filter(guide => 
      guide.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      guide.summary.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }

  if (categoryQuery) {
    filteredGuides = filteredGuides.filter(guide => guide.category === categoryQuery);
  }
  
  const categories = [...new Set(careGuides.map(guide => guide.category))];

  return (
    <div className="space-y-8">
       <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative flex-grow">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <form action="/guides" method="GET">
            <Input 
              type="search" 
              name="search"
              placeholder="Search guides..." 
              className="pl-10 w-full"
              defaultValue={searchQuery}
            />
            {categoryQuery && <input type="hidden" name="category" value={categoryQuery} />}
          </form>
        </div>
        <form action="/guides" method="GET" className="flex items-center gap-2">
           {searchQuery && <input type="hidden" name="search" value={searchQuery} />}
           <select 
            name="category" 
            defaultValue={categoryQuery || ""}
            onChange={(e) => e.currentTarget.form?.submit()}
            className="border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 rounded-md px-3 text-sm w-full md:w-auto"
          >
            <option value="">All Categories</option>
            {categories.map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </form>
      </div>

      {filteredGuides.length === 0 ? (
        <p className="text-center text-muted-foreground text-lg py-10">No guides found matching your criteria.</p>
      ) : (
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredGuides.map((guide: CareGuide) => (
            <GuideCard key={guide.slug} guide={guide} />
          ))}
        </div>
      )}
    </div>
  );
}
