import { Suspense } from 'react';
import { ItinerariesHero } from '@/components/ItinerariesHero';
import { ItinerariesGrid } from '@/components/ItinerariesGrid';
import { getItineraries } from '@/lib/contentstack';

export const metadata = {
  title: 'Travel Itineraries | TravelMuse',
  description: 'Ready-to-use travel itineraries crafted by experts for your perfect trip.',
};

export const dynamic = 'force-dynamic';
export const revalidate = 60;

export default async function ItinerariesPage() {
  const itineraries = await getItineraries(50);

  return (
    <>
      <ItinerariesHero totalItineraries={itineraries.length} />
      <Suspense fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-forest-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-sand-600">Loading itineraries...</p>
          </div>
        </div>
      }>
        <ItinerariesGrid itineraries={itineraries} />
      </Suspense>
    </>
  );
}
