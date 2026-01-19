import { Suspense } from 'react';
import { GuidesHero } from '@/components/GuidesHero';
import { GuidesGrid } from '@/components/GuidesGrid';
import { getTravelGuides } from '@/lib/contentstack';

export const metadata = {
  title: 'Travel Guides | TravelMuse',
  description: 'Expert travel guides and tips from local insiders and seasoned travelers.',
};

export const dynamic = 'force-dynamic';
export const revalidate = 60;

export default async function GuidesPage() {
  const guides = await getTravelGuides(50);

  return (
    <>
      <GuidesHero totalGuides={guides.length} />
      <Suspense fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-ocean-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-sand-600">Loading guides...</p>
          </div>
        </div>
      }>
        <GuidesGrid guides={guides} />
      </Suspense>
    </>
  );
}
