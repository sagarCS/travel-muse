'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, MapPin } from 'lucide-react';

interface DestinationsHeroProps {
  totalDestinations?: number;
}

export function DestinationsHero({ totalDestinations = 0 }: DestinationsHeroProps) {
  const [searchQuery, setSearchQuery] = useState('');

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
                         bg-gradient-to-r from-terracotta-100 to-ocean-100 
                         text-terracotta-700 text-sm font-medium mb-6">
            <MapPin className="w-4 h-4" />
            <span>{totalDestinations > 0 ? `${totalDestinations} Destinations` : 'Explore Destinations'}</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-sand-900 mb-6">
            Explore the World&apos;s Most{' '}
            <span className="gradient-text">Amazing Places</span>
          </h1>

          <p className="text-lg text-sand-600 mb-8">
            From pristine beaches to ancient cities, discover destinations that will 
            ignite your wanderlust and create unforgettable memories.
          </p>

          {/* Search Bar */}
          <div className="bg-white/70 backdrop-blur-xl rounded-2xl p-2 shadow-xl shadow-sand-200/50 
                         border border-sand-200/50 max-w-2xl mx-auto">
            <div className="flex flex-col sm:flex-row gap-2">
              <div className="flex-1 flex items-center gap-3 px-4 py-3">
                <Search className="w-5 h-5 text-sand-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search destinations..."
                  className="flex-1 bg-transparent text-sand-900 placeholder:text-sand-400 
                             focus:outline-none text-lg"
                />
              </div>
              <button className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl
                                bg-sand-100 text-sand-700 font-medium hover:bg-sand-200
                                transition-colors">
                <Filter className="w-5 h-5" />
                <span>Filters</span>
              </button>
              <button className="btn-primary px-8">
                Search
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
