'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Clock, User, ArrowRight, Bookmark, MapPin } from 'lucide-react';
import type { TravelGuide } from '@/lib/contentstack';

interface GuidesGridProps {
  guides: TravelGuide[];
}

export function GuidesGrid({ guides }: GuidesGridProps) {
  return (
    <section className="section-padding">
      <div className="container-custom mx-auto">
        {/* Featured Guide */}
        {guides[0] && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <Link href={`/guides/${guides[0].slug}`}>
              <article className="card-interactive group relative overflow-hidden">
                <div className="grid md:grid-cols-2 gap-0">
                  {/* Image */}
                  <div className="relative aspect-[16/10] md:aspect-auto md:min-h-[400px]">
                    <Image
                      src={guides[0].hero_image?.url || 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1200'}
                      alt={guides[0].title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-sand-900/20 md:hidden" />
                  </div>

                  {/* Content */}
                  <div className="p-6 md:p-10 flex flex-col justify-center">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="tag-ocean">Featured Guide</span>
                      {guides[0].categories?.[0] && (
                        <span className="tag">{guides[0].categories[0]}</span>
                      )}
                    </div>

                    <h2 className="text-2xl md:text-3xl font-display font-bold text-sand-900 mb-3 
                                  group-hover:text-terracotta-600 transition-colors">
                      {guides[0].title}
                    </h2>

                    {guides[0].subtitle && (
                      <p className="text-sand-500 mb-3">{guides[0].subtitle}</p>
                    )}

                    <p className="text-sand-600 mb-6 line-clamp-3">
                      {guides[0].excerpt}
                    </p>

                    {/* Meta */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        {guides[0].author?.avatar && (
                          <div className="relative w-10 h-10 rounded-full overflow-hidden">
                            <Image
                              src={guides[0].author.avatar.url}
                              alt={guides[0].author.name}
                              fill
                              className="object-cover"
                            />
                          </div>
                        )}
                        <div>
                          <p className="text-sm font-medium text-sand-900">
                            {guides[0].author?.name || 'TravelMuse Team'}
                          </p>
                          <div className="flex items-center gap-2 text-xs text-sand-500">
                            <Clock className="w-3.5 h-3.5" />
                            <span>{guides[0].reading_time || 10} min read</span>
                          </div>
                        </div>
                      </div>

                      <span className="flex items-center gap-2 text-terracotta-600 font-medium
                                      group-hover:gap-3 transition-all">
                        Read Guide
                        <ArrowRight className="w-5 h-5" />
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            </Link>
          </motion.div>
        )}

        {/* Grid of guides */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {guides.slice(1).map((guide, index) => (
            <motion.div
              key={guide.uid}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Link href={`/guides/${guide.slug}`}>
                <article className="card-interactive group h-full flex flex-col">
                  {/* Image */}
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={guide.hero_image?.url || 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800'}
                      alt={guide.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-sand-900/60 via-transparent to-transparent" />

                    {/* Bookmark */}
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                      }}
                      className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/80 backdrop-blur-sm
                                flex items-center justify-center opacity-0 group-hover:opacity-100
                                transition-all duration-300 hover:bg-white"
                    >
                      <Bookmark className="w-4 h-4 text-sand-700" />
                    </button>

                    {/* Categories */}
                    <div className="absolute bottom-3 left-3 right-3 flex flex-wrap gap-2">
                      {guide.categories?.slice(0, 2).map((cat) => (
                        <span
                          key={cat}
                          className="px-2 py-1 rounded-full text-xs font-medium bg-white/20 
                                    backdrop-blur-sm text-white"
                        >
                          {cat}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 p-5 flex flex-col">
                    {/* Destination */}
                    {guide.destination && (
                      <div className="flex items-center gap-1 text-ocean-600 text-xs font-medium mb-2">
                        <MapPin className="w-3.5 h-3.5" />
                        <span>{guide.destination.title}</span>
                      </div>
                    )}

                    <h3 className="font-display text-lg font-bold text-sand-900 mb-2 
                                  group-hover:text-terracotta-600 transition-colors line-clamp-2">
                      {guide.title}
                    </h3>

                    <p className="text-sand-600 text-sm line-clamp-2 flex-1 mb-4">
                      {guide.excerpt}
                    </p>

                    {/* Meta */}
                    <div className="flex items-center justify-between pt-4 border-t border-sand-200">
                      <div className="flex items-center gap-2">
                        {guide.author?.avatar && (
                          <div className="relative w-7 h-7 rounded-full overflow-hidden">
                            <Image
                              src={guide.author.avatar.url}
                              alt={guide.author.name}
                              fill
                              className="object-cover"
                            />
                          </div>
                        )}
                        <span className="text-xs text-sand-500">
                          {guide.author?.name || 'TravelMuse'}
                        </span>
                      </div>
                      <div className="flex items-center gap-1 text-sand-500 text-xs">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{guide.reading_time || 5} min</span>
                      </div>
                    </div>
                  </div>
                </article>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
