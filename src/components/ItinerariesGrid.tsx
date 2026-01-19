'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Calendar, DollarSign, Users, ArrowRight, MapPin, Heart } from 'lucide-react';
import type { Itinerary } from '@/lib/contentstack';

interface ItinerariesGridProps {
  itineraries: Itinerary[];
}

export function ItinerariesGrid({ itineraries }: ItinerariesGridProps) {
  return (
    <section className="section-padding">
      <div className="container-custom mx-auto">
        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {itineraries.map((itinerary, index) => (
            <motion.div
              key={itinerary.uid}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Link href={`/itineraries/${itinerary.slug}`}>
                <article className="card-interactive group h-full">
                  {/* Image */}
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <Image
                      src={itinerary.hero_image?.url || 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1200'}
                      alt={itinerary.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-sand-900/70 via-sand-900/20 to-transparent" />

                    {/* Favorite */}
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                      }}
                      className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm
                                flex items-center justify-center opacity-0 group-hover:opacity-100
                                transition-all duration-300 hover:bg-white hover:scale-110"
                    >
                      <Heart className="w-5 h-5 text-terracotta-500" />
                    </button>

                    {/* Duration badge */}
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1.5 rounded-full text-sm font-medium 
                                      bg-white/90 backdrop-blur-sm text-sand-800 shadow-lg">
                        {itinerary.duration_days} Days
                      </span>
                    </div>

                    {/* Bottom info */}
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-xl sm:text-2xl font-display font-bold text-white mb-2 
                                    group-hover:text-terracotta-200 transition-colors">
                        {itinerary.title}
                      </h3>
                      <div className="flex items-center gap-2 text-white/80">
                        <MapPin className="w-4 h-4" />
                        <span>{itinerary.destination?.title || 'Multiple Destinations'}</span>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <p className="text-sand-600 mb-4 line-clamp-2">
                      {itinerary.description}
                    </p>

                    {/* Quick info */}
                    <div className="grid grid-cols-3 gap-4 mb-4 pb-4 border-b border-sand-200">
                      <div className="text-center">
                        <div className="w-10 h-10 rounded-xl bg-terracotta-100 flex items-center justify-center mx-auto mb-2">
                          <Calendar className="w-5 h-5 text-terracotta-600" />
                        </div>
                        <p className="text-xs text-sand-500">Duration</p>
                        <p className="font-medium text-sand-900 text-sm">{itinerary.duration_days} days</p>
                      </div>
                      <div className="text-center">
                        <div className="w-10 h-10 rounded-xl bg-ocean-100 flex items-center justify-center mx-auto mb-2">
                          <DollarSign className="w-5 h-5 text-ocean-600" />
                        </div>
                        <p className="text-xs text-sand-500">Budget</p>
                        <p className="font-medium text-sand-900 text-sm">{itinerary.budget_range}</p>
                      </div>
                      <div className="text-center">
                        <div className="w-10 h-10 rounded-xl bg-forest-100 flex items-center justify-center mx-auto mb-2">
                          <Users className="w-5 h-5 text-forest-600" />
                        </div>
                        <p className="text-xs text-sand-500">Style</p>
                        <p className="font-medium text-sand-900 text-sm capitalize">{itinerary.travel_style}</p>
                      </div>
                    </div>

                    {/* Best for tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {itinerary.best_for?.slice(0, 3).map((item) => (
                        <span key={item} className="tag-forest text-xs">
                          {item}
                        </span>
                      ))}
                    </div>

                    {/* Author & CTA */}
                    <div className="flex items-center justify-between">
                      {itinerary.author && (
                        <div className="flex items-center gap-2">
                          {itinerary.author.avatar && (
                            <div className="relative w-8 h-8 rounded-full overflow-hidden">
                              <Image
                                src={itinerary.author.avatar.url}
                                alt={itinerary.author.name}
                                fill
                                className="object-cover"
                              />
                            </div>
                          )}
                          <span className="text-sm text-sand-600">
                            by {itinerary.author.name}
                          </span>
                        </div>
                      )}
                      <span className="flex items-center gap-1 text-terracotta-600 font-medium text-sm
                                      group-hover:gap-2 transition-all">
                        View Itinerary
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </article>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Empty state */}
        {itineraries.length === 0 && (
          <div className="text-center py-16">
            <p className="text-sand-500 text-lg mb-4">No itineraries available yet.</p>
            <Link href="/personalize" className="btn-primary">
              Create Custom Itinerary
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
