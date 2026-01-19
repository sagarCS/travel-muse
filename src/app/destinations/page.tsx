import { Suspense } from 'react';
import { DestinationsGrid } from '@/components/DestinationsGrid';
import { DestinationsHero } from '@/components/DestinationsHero';
import { getDestinations } from '@/lib/contentstack';

export const metadata = {
  title: 'Destinations | TravelMuse',
  description: 'Explore our curated collection of stunning destinations around the world.',
};

export const dynamic = 'force-dynamic';
export const revalidate = 60;

export default async function DestinationsPage() {
  const destinations = await getDestinations(50);

  return (
    <>
      <DestinationsHero totalDestinations={destinations.length} />
      <Suspense fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-terracotta-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-sand-600">Loading destinations...</p>
          </div>
        </div>
      }>
        <DestinationsGrid destinations={destinations} />
      </Suspense>
    </>
  );
}
