import { careGuides, type CareGuide } from '@/lib/plantData';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Tag } from 'lucide-react';
import { notFound } from 'next/navigation';

interface GuidePageParams {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return careGuides.map((guide) => ({
    slug: guide.slug,
  }));
}

const getGuide = (slug: string): CareGuide | undefined => {
  return careGuides.find(guide => guide.slug === slug);
};

export default function GuidePage({ params }: GuidePageParams) {
  const guide = getGuide(params.slug);

  if (!guide) {
    notFound();
  }

  return (
    <article className="max-w-3xl mx-auto space-y-8">
      <header className="space-y-4">
        <div>
          <Button asChild variant="outline" size="sm" className="mb-6">
            <Link href="/guides">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Guides
            </Link>
          </Button>
        </div>
        <h1 className="font-headline text-3xl sm:text-4xl font-bold text-primary">{guide.title}</h1>
        <p className="text-sm text-muted-foreground flex items-center">
          <Tag className="h-4 w-4 mr-1.5" /> Category: {guide.category}
        </p>
        {guide.imageUrl && (
          <div className="relative w-full h-72 rounded-lg overflow-hidden shadow-md">
            <Image 
              src={guide.imageUrl} 
              alt={guide.title} 
              layout="fill" 
              objectFit="cover" 
              data-ai-hint={guide.dataAiHint || 'plant guide image'}
            />
          </div>
        )}
        <p className="text-lg text-foreground/80 leading-relaxed">{guide.summary}</p>
      </header>
      
      <div 
        className="prose prose-lg dark:prose-invert max-w-none 
                   prose-headings:font-headline prose-headings:text-primary 
                   prose-p:text-foreground/90 prose-li:text-foreground/90
                   prose-a:text-accent hover:prose-a:text-accent/80"
        dangerouslySetInnerHTML={{ __html: guide.content }} 
      />

      <div className="pt-8 border-t">
        <Button asChild variant="default">
          <Link href="/guides">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Explore More Guides
          </Link>
        </Button>
      </div>
    </article>
  );
}
