'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Star, ArrowRight, Heart } from 'lucide-react';
import type { Destination } from '@/lib/contentstack';

interface FeaturedDestinationsProps {
  destinations: Destination[];
}

export function FeaturedDestinations({ destinations }: FeaturedDestinationsProps) {
  return (
    <section className="section-padding bg-gradient-to-b from-transparent via-white/50 to-transparent">
      <div className="container-custom mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="tag mb-4">Trending Now</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-sand-900 mb-4">
            Featured Destinations
          </h2>
          <p className="text-sand-600 max-w-2xl mx-auto text-lg">
            Discover handpicked destinations loved by travelers worldwide. 
            From hidden gems to iconic landmarks.
          </p>
        </motion.div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {destinations.map((destination, index) => (
            <motion.div
              key={destination.uid}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Link href={`/destinations/${destination.slug}`}>
                <article className="card-interactive group h-full">
                  {/* Image Container */}
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={destination.hero_image?.url || 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800'}
                      alt={destination.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    
                    {/* Overlay gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-sand-900/60 via-sand-900/20 to-transparent" />
                    
                    {/* Favorite button */}
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        // Handle favorite toggle
                      }}
                      className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm
                                 flex items-center justify-center opacity-0 group-hover:opacity-100
                                 transform translate-y-2 group-hover:translate-y-0
                                 transition-all duration-300 hover:bg-white hover:scale-110"
                    >
                      <Heart className="w-5 h-5 text-terracotta-500" />
                    </button>

                    {/* Featured badge */}
                    {destination.featured && (
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 rounded-full text-xs font-medium 
                                        bg-gradient-to-r from-terracotta-500 to-terracotta-600 text-white
                                        shadow-lg shadow-terracotta-500/30">
                          Featured
                        </span>
                      </div>
                    )}

                    {/* Location & Rating */}
                    <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                      <div>
                        <h3 className="font-display text-xl sm:text-2xl font-bold text-white mb-1">
                          {destination.title}
                        </h3>
                        <div className="flex items-center gap-1 text-white/80">
                          <MapPin className="w-4 h-4" />
                          <span className="text-sm">{destination.country}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-white/20 backdrop-blur-sm">
                        <Star className="w-4 h-4 text-yellow-400" fill="currentColor" />
                        <span className="text-white text-sm font-medium">{destination.rating}</span>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <p className="text-sand-600 text-sm mb-4 line-clamp-2">
                      {destination.short_description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {destination.key_attributes?.slice(0, 3).map((attr) => (
                        <span key={attr} className="tag-ocean text-xs">
                          {attr}
                        </span>
                      ))}
                    </div>

                    {/* Bottom info */}
                    <div className="flex items-center justify-between pt-4 border-t border-sand-200">
                      <div>
                        <span className="text-xs text-sand-500">From</span>
                        <p className="text-terracotta-600 font-semibold">{destination.average_budget}</p>
                      </div>
                      <span className="flex items-center gap-1 text-terracotta-600 font-medium text-sm
                                      group-hover:gap-2 transition-all">
                        Explore
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </article>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link href="/destinations" className="btn-secondary">
            View All Destinations
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
