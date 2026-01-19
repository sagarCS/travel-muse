'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Clock, User, ArrowRight, Bookmark, Tag } from 'lucide-react';
import type { TravelGuide } from '@/lib/contentstack';

interface FeaturedGuidesProps {
  guides: TravelGuide[];
}

export function FeaturedGuides({ guides }: FeaturedGuidesProps) {
  return (
    <section className="section-padding">
      <div className="container-custom mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12"
        >
          <div>
            <span className="tag-ocean mb-4">Expert Insights</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-sand-900">
              Travel Guides
            </h2>
            <p className="text-sand-600 mt-2 max-w-xl">
              In-depth guides written by local experts and seasoned travelers.
            </p>
          </div>
          <Link
            href="/guides"
            className="btn-ghost text-terracotta-600 hover:text-terracotta-700 shrink-0"
          >
            View all guides
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

        {/* Guides Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Featured Guide (Large) */}
          {guides[0] && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="md:row-span-2"
            >
              <Link href={`/guides/${guides[0].slug}`}>
                <article className="card-interactive group h-full flex flex-col">
                  {/* Image */}
                  <div className="relative aspect-[4/3] overflow-hidden rounded-t-3xl">
                    <Image
                      src={guides[0].hero_image?.url || 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1200'}
                      alt={guides[0].title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-sand-900/60 via-transparent to-transparent" />
                    
                    {/* Bookmark */}
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        // Handle bookmark
                      }}
                      className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm
                                flex items-center justify-center opacity-0 group-hover:opacity-100
                                transition-all duration-300 hover:bg-white"
                    >
                      <Bookmark className="w-5 h-5 text-sand-700" />
                    </button>

                    {/* Featured badge */}
                    {guides[0].featured && (
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 rounded-full text-xs font-medium 
                                        bg-gradient-to-r from-ocean-500 to-ocean-600 text-white">
                          Featured
                        </span>
                      </div>
                    )}

                    {/* Category tags */}
                    <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2">
                      {guides[0].categories?.slice(0, 3).map((cat) => (
                        <span
                          key={cat}
                          className="px-3 py-1 rounded-full text-xs font-medium bg-white/20 
                                    backdrop-blur-sm text-white"
                        >
                          {cat}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 p-6">
                    <h3 className="font-display text-2xl font-bold text-sand-900 mb-2 
                                  group-hover:text-terracotta-600 transition-colors">
                      {guides[0].title}
                    </h3>
                    {guides[0].subtitle && (
                      <p className="text-sand-500 text-sm mb-3">{guides[0].subtitle}</p>
                    )}
                    <p className="text-sand-600 line-clamp-3 mb-4">
                      {guides[0].excerpt}
                    </p>

                    {/* Meta */}
                    <div className="flex items-center justify-between pt-4 border-t border-sand-200">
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
                          <p className="text-xs text-sand-500">
                            {guides[0].published_date || 'Recently published'}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 text-sand-500 text-sm">
                        <Clock className="w-4 h-4" />
                        <span>{guides[0].reading_time || 8} min read</span>
                      </div>
                    </div>
                  </div>
                </article>
              </Link>
            </motion.div>
          )}

          {/* Other guides (Smaller) */}
          <div className="space-y-6">
            {guides.slice(1, 4).map((guide, index) => (
              <motion.div
                key={guide.uid}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link href={`/guides/${guide.slug}`}>
                  <article className="card-interactive group flex gap-4 p-4">
                    {/* Image */}
                    <div className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-xl overflow-hidden shrink-0">
                      <Image
                        src={guide.hero_image?.url || 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400'}
                        alt={guide.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0 flex flex-col justify-between py-1">
                      <div>
                        {/* Category */}
                        <div className="flex items-center gap-2 mb-2">
                          <Tag className="w-3.5 h-3.5 text-ocean-500" />
                          <span className="text-xs font-medium text-ocean-600">
                            {guide.categories?.[0] || 'Travel'}
                          </span>
                        </div>

                        <h3 className="font-semibold text-sand-900 line-clamp-2 
                                      group-hover:text-terracotta-600 transition-colors mb-1">
                          {guide.title}
                        </h3>
                        <p className="text-sand-500 text-sm line-clamp-2 hidden sm:block">
                          {guide.excerpt}
                        </p>
                      </div>

                      {/* Meta */}
                      <div className="flex items-center gap-4 mt-2">
                        <div className="flex items-center gap-1 text-sand-500 text-xs">
                          <User className="w-3.5 h-3.5" />
                          <span>{guide.author?.name || 'TravelMuse'}</span>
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
      </div>
    </section>
  );
}
