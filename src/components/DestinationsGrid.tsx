'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Star, Heart, ArrowRight } from 'lucide-react';
import type { Destination } from '@/lib/contentstack';

interface DestinationsGridProps {
  destinations: Destination[];
}

const regions = ['All', 'Europe', 'Asia', 'Americas', 'Africa', 'Oceania'];
const travelStyles = ['All', 'Adventure', 'Relaxation', 'Cultural', 'Luxury', 'Budget'];

export function DestinationsGrid({ destinations }: DestinationsGridProps) {
  const [selectedRegion, setSelectedRegion] = useState('All');
  const [selectedStyle, setSelectedStyle] = useState('All');

  const filteredDestinations = destinations.filter((dest) => {
    const regionMatch = selectedRegion === 'All' || dest.region?.toLowerCase().includes(selectedRegion.toLowerCase());
    const styleMatch = selectedStyle === 'All' || dest.travel_styles?.some(s => s.toLowerCase() === selectedStyle.toLowerCase());
    return regionMatch && styleMatch;
  });

  return (
    <section className="section-padding">
      <div className="container-custom mx-auto">
        {/* Filters */}
        <div className="mb-12">
          {/* Regions */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-sand-500 mb-3">Region</h3>
            <div className="flex flex-wrap gap-2">
              {regions.map((region) => (
                <button
                  key={region}
                  onClick={() => setSelectedRegion(region)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    selectedRegion === region
                      ? 'bg-terracotta-500 text-white shadow-lg shadow-terracotta-500/25'
                      : 'bg-white text-sand-600 hover:bg-sand-100 border border-sand-200'
                  }`}
                >
                  {region}
                </button>
              ))}
            </div>
          </div>

          {/* Travel Styles */}
          <div>
            <h3 className="text-sm font-medium text-sand-500 mb-3">Travel Style</h3>
            <div className="flex flex-wrap gap-2">
              {travelStyles.map((style) => (
                <button
                  key={style}
                  onClick={() => setSelectedStyle(style)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    selectedStyle === style
                      ? 'bg-ocean-500 text-white shadow-lg shadow-ocean-500/25'
                      : 'bg-white text-sand-600 hover:bg-sand-100 border border-sand-200'
                  }`}
                >
                  {style}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results count */}
        <p className="text-sand-500 mb-6">
          Showing <span className="font-semibold text-sand-900">{filteredDestinations.length}</span> destinations
        </p>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredDestinations.map((destination, index) => (
              <motion.div
                key={destination.uid}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: index * 0.05 }}
              >
                <Link href={`/destinations/${destination.slug}`}>
                  <article className="card-interactive group h-full">
                    {/* Image */}
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image
                        src={destination.hero_image?.url || 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800'}
                        alt={destination.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-sand-900/60 via-transparent to-transparent" />
                      
                      {/* Favorite */}
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                        }}
                        className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/80 backdrop-blur-sm
                                  flex items-center justify-center opacity-0 group-hover:opacity-100
                                  transition-all duration-300 hover:bg-white hover:scale-110"
                      >
                        <Heart className="w-4 h-4 text-terracotta-500" />
                      </button>

                      {/* Featured */}
                      {destination.featured && (
                        <div className="absolute top-3 left-3">
                          <span className="px-2 py-1 rounded-full text-xs font-medium 
                                          bg-gradient-to-r from-terracotta-500 to-terracotta-600 text-white">
                            Featured
                          </span>
                        </div>
                      )}

                      {/* Info overlay */}
                      <div className="absolute bottom-3 left-3 right-3">
                        <h3 className="font-display text-lg font-bold text-white mb-1">
                          {destination.title}
                        </h3>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1 text-white/80 text-sm">
                            <MapPin className="w-3.5 h-3.5" />
                            <span>{destination.country}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Star className="w-3.5 h-3.5 text-yellow-400" fill="currentColor" />
                            <span className="text-white text-sm font-medium">{destination.rating}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-4">
                      <p className="text-sand-600 text-sm line-clamp-2 mb-3">
                        {destination.short_description}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-terracotta-600 font-medium text-sm">
                          {destination.average_budget}
                        </span>
                        <span className="flex items-center gap-1 text-sand-500 text-sm 
                                        group-hover:text-terracotta-600 group-hover:gap-2 transition-all">
                          Explore
                          <ArrowRight className="w-4 h-4" />
                        </span>
                      </div>
                    </div>
                  </article>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty state */}
        {filteredDestinations.length === 0 && (
          <div className="text-center py-16">
            <p className="text-sand-500 text-lg">No destinations match your filters.</p>
            <button
              onClick={() => {
                setSelectedRegion('All');
                setSelectedStyle('All');
              }}
              className="mt-4 text-terracotta-600 font-medium hover:text-terracotta-700"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
