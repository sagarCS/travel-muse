'use client';

import { motion } from 'framer-motion';
import { BookOpen } from 'lucide-react';
import Link from 'next/link';

interface GuidesHeroProps {
  totalGuides?: number;
}

export function GuidesHero({ totalGuides = 0 }: GuidesHeroProps) {
  const categories = [
    { label: 'All Guides', style: '' },
    { label: 'Adventure', style: 'adventure' },
    { label: 'Cultural', style: 'cultural' },
    { label: 'Relaxation', style: 'relaxation' },
    { label: 'Luxury', style: 'luxury' },
  ];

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
                         bg-gradient-to-r from-ocean-100 to-forest-100 
                         text-ocean-700 text-sm font-medium mb-6">
            <BookOpen className="w-4 h-4" />
            <span>{totalGuides > 0 ? `${totalGuides} Expert Guides` : 'Expert Insights & Local Tips'}</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-sand-900 mb-6">
            Travel{' '}
            <span className="gradient-text">Guides</span>
          </h1>

          <p className="text-lg text-sand-600 mb-8">
            Dive deep into destinations with our comprehensive guides written by local experts 
            and seasoned travelers. Get insider tips, hidden gems, and everything you need to know.
          </p>

          {/* Quick filters */}
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((filter) => (
              <Link
                key={filter.label}
                href={filter.style ? `/guides?style=${filter.style}` : '/guides'}
                className="px-4 py-2 rounded-full bg-white/60 backdrop-blur-sm border border-sand-200
                          text-sand-700 text-sm font-medium hover:bg-white hover:border-ocean-300
                          hover:text-ocean-700 transition-all duration-200"
              >
                {filter.label}
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
