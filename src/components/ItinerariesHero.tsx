'use client';

import { motion } from 'framer-motion';
import { Route, Calendar, Sparkles } from 'lucide-react';
import Link from 'next/link';

interface ItinerariesHeroProps {
  totalItineraries?: number;
}

export function ItinerariesHero({ totalItineraries = 0 }: ItinerariesHeroProps) {
  return (
    <section className="relative pt-32 pb-16 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 mesh-gradient" />
      
      <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-3xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full 
                         bg-gradient-to-r from-forest-100 to-ocean-100 
                         text-forest-700 text-sm font-medium mb-6">
            <Route className="w-4 h-4" />
            <span>{totalItineraries > 0 ? `${totalItineraries} Curated Trip Plans` : 'Curated Trip Plans'}</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-sand-900 mb-6">
            Ready-to-Go{' '}
            <span className="gradient-text">Itineraries</span>
          </h1>

          <p className="text-lg text-sand-600 mb-8">
            Skip the planning stress. Our expertly crafted itineraries give you day-by-day 
            guides for unforgettable trips, complete with activities, accommodations, and insider tips.
          </p>

          {/* Quick filters */}
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {['Weekend', '1 Week', '2 Weeks', 'Month+'].map((duration) => (
              <Link
                key={duration}
                href={`/itineraries?duration=${duration.toLowerCase().replace(' ', '-').replace('+', 'plus')}`}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 backdrop-blur-sm 
                          border border-sand-200 text-sand-700 text-sm font-medium 
                          hover:bg-white hover:border-forest-300 hover:text-forest-700 transition-all duration-200"
              >
                <Calendar className="w-4 h-4" />
                {duration}
              </Link>
            ))}
          </div>

          {/* AI CTA */}
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-white/70 backdrop-blur-sm 
                         border border-sand-200 shadow-lg">
            <Sparkles className="w-5 h-5 text-terracotta-500" />
            <span className="text-sand-700">Want a custom itinerary?</span>
            <Link href="/personalize" className="text-terracotta-600 font-medium hover:text-terracotta-700 transition-colors">
              Let AI create one for you →
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
