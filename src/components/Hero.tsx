'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, MapPin, Calendar, Users, Sparkles, ArrowRight, Play } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import type { Destination } from '@/lib/contentstack';

interface HeroProps {
  destinations?: Destination[];
}

// Default positions for floating destination tags
const floatingPositions = [
  { x: '15%', y: '25%' },
  { x: '78%', y: '35%' },
  { x: '25%', y: '70%' },
  { x: '70%', y: '75%' },
];

export function Hero({ destinations = [] }: HeroProps) {
  const [searchQuery, setSearchQuery] = useState('');

  // Use destination data for floating tags
  const floatingDestinations = destinations.slice(0, 4).map((dest, index) => ({
    name: dest.title,
    slug: dest.slug,
    ...floatingPositions[index],
  }));

  // Get hero image from first destination or use default
  const heroImage = destinations[0]?.hero_image?.url || 
    'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1600';

  // Get a featured destination name for the card
  const featuredDestination = destinations[0]?.title || 'Swiss Alps Adventure';
  const featuredCountry = destinations[0]?.country || 'Featured Destination';

  return (
    <section className="relative min-h-screen overflow-hidden pt-20">
      {/* Background with mesh gradient */}
      <div className="absolute inset-0 mesh-gradient" />
      
      {/* Animated background shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ 
            rotate: 360,
            scale: [1, 1.1, 1],
          }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          className="absolute -top-1/4 -right-1/4 w-1/2 h-1/2 
                     bg-gradient-to-br from-terracotta-200/30 to-transparent rounded-full blur-3xl"
        />
        <motion.div
          animate={{ 
            rotate: -360,
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          className="absolute -bottom-1/4 -left-1/4 w-1/2 h-1/2 
                     bg-gradient-to-tr from-ocean-200/30 to-transparent rounded-full blur-3xl"
        />
      </div>

      {/* Floating destination tags */}
      {floatingDestinations.map((dest, index) => (
        <motion.div
          key={dest.name}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1 + index * 0.2, duration: 0.5 }}
          className="hidden lg:block absolute z-10"
          style={{ left: dest.x, top: dest.y }}
        >
          <Link href={`/destinations/${dest.slug}`}>
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3 + index, repeat: Infinity, ease: 'easeInOut' }}
              className="px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm shadow-lg shadow-sand-200/50
                         border border-sand-200/50 text-sm font-medium text-sand-800
                         hover:bg-white hover:shadow-xl cursor-pointer transition-all"
            >
              <span className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-terracotta-500" />
                {dest.name}
              </span>
            </motion.div>
          </Link>
        </motion.div>
      ))}

      <div className="relative container-custom mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24 lg:pt-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-center lg:text-left"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full 
                         bg-gradient-to-r from-terracotta-100 to-ocean-100 
                         text-terracotta-700 text-sm font-medium mb-6"
            >
              <Sparkles className="w-4 h-4" />
              <span>AI-Powered Travel Discovery</span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-display font-bold 
                         text-sand-900 leading-tight mb-6"
            >
              Discover Your{' '}
              <span className="relative">
                <span className="gradient-text">Perfect</span>
                <motion.svg
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 1, duration: 1 }}
                  className="absolute -bottom-2 left-0 w-full h-3"
                  viewBox="0 0 200 12"
                  fill="none"
                >
                  <path
                    d="M2 8 Q 50 2, 100 8 T 198 6"
                    stroke="url(#underline-gradient)"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="underline-gradient" x1="0" y1="0" x2="200" y2="0">
                      <stop stopColor="#e86f47" />
                      <stop offset="1" stopColor="#0c9feb" />
                    </linearGradient>
                  </defs>
                </motion.svg>
              </span>
              <br />
              Journey
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg sm:text-xl text-sand-600 mb-8 max-w-xl mx-auto lg:mx-0"
            >
              Let our AI craft personalized travel experiences tailored to your dreams. 
              From hidden gems to iconic destinations, your adventure starts here.
            </motion.p>

            {/* Search Bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-white/70 backdrop-blur-xl rounded-2xl p-2 shadow-xl shadow-sand-200/50 
                         border border-sand-200/50 mb-8"
            >
              <div className="flex flex-col sm:flex-row gap-2">
                <div className="flex-1 flex items-center gap-3 px-4 py-3">
                  <Search className="w-5 h-5 text-sand-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Where do you want to explore?"
                    className="flex-1 bg-transparent text-sand-900 placeholder:text-sand-400 
                               focus:outline-none text-lg"
                  />
                </div>
                <Link href={`/destinations${searchQuery ? `?search=${searchQuery}` : ''}`} className="btn-primary px-8 py-3.5 text-lg">
                  <span>Explore</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </motion.div>

            {/* Quick filters - now linked to personalize page */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap justify-center lg:justify-start gap-3"
            >
              {[
                { label: 'Beach Escapes', style: 'relaxation' },
                { label: 'Mountain Adventures', style: 'adventure' },
                { label: 'Cultural Tours', style: 'cultural' },
                { label: 'Luxury Getaways', style: 'luxury' },
              ].map((filter) => (
                <Link
                  key={filter.label}
                  href={`/personalize?style=${filter.style}`}
                  className="px-4 py-2 rounded-full bg-white/60 backdrop-blur-sm border border-sand-200
                             text-sand-700 text-sm font-medium hover:bg-white hover:border-terracotta-300
                             hover:text-terracotta-700 transition-all duration-200"
                >
                  {filter.label}
                </Link>
              ))}
            </motion.div>
          </motion.div>

          {/* Right content - Image showcase */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
            className="relative"
          >
            {/* Main image */}
            <div className="relative aspect-[4/5] max-w-md mx-auto">
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="relative h-full rounded-3xl overflow-hidden shadow-2xl shadow-terracotta-200/50"
              >
                <Image
                  src={heroImage}
                  alt="Travel destination"
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-sand-900/40 via-transparent to-transparent" />
                
                {/* Play button overlay */}
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                             w-20 h-20 rounded-full bg-white/90 backdrop-blur-sm
                             flex items-center justify-center shadow-xl
                             hover:bg-white transition-colors"
                >
                  <Play className="w-8 h-8 text-terracotta-600 ml-1" fill="currentColor" />
                </motion.button>

                {/* Bottom info card - now dynamic */}
                <motion.div
                  initial={{ y: 100, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl 
                             bg-white/90 backdrop-blur-md"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-sand-500 mb-1">Popular this season</p>
                      <p className="font-display font-semibold text-sand-900">{featuredDestination}</p>
                      <p className="text-xs text-sand-500">{featuredCountry}</p>
                    </div>
                    <div className="flex -space-x-2">
                      {[1, 2, 3].map((i) => (
                        <div
                          key={i}
                          className="w-8 h-8 rounded-full border-2 border-white bg-gradient-to-br 
                                     from-terracotta-400 to-ocean-400"
                        />
                      ))}
                      <div className="w-8 h-8 rounded-full border-2 border-white bg-sand-100 
                                      flex items-center justify-center text-xs font-medium text-sand-600">
                        +5k
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>

              {/* Floating cards */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1 }}
                className="absolute -left-8 top-1/4 hidden lg:block"
              >
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="p-4 rounded-2xl bg-white/90 backdrop-blur-md shadow-xl"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-ocean-100 flex items-center justify-center">
                      <Calendar className="w-5 h-5 text-ocean-600" />
                    </div>
                    <div>
                      <p className="text-xs text-sand-500">Best time to visit</p>
                      <p className="font-semibold text-sand-900">
                        {destinations[0]?.best_time_to_visit || 'Year Round'}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.2 }}
                className="absolute -right-8 top-2/3 hidden lg:block"
              >
                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                  className="p-4 rounded-2xl bg-white/90 backdrop-blur-md shadow-xl"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-forest-100 flex items-center justify-center">
                      <Users className="w-5 h-5 text-forest-600" />
                    </div>
                    <div>
                      <p className="text-xs text-sand-500">Travelers exploring</p>
                      <p className="font-semibold text-sand-900">
                        {destinations[0]?.reviews_count ? `${(destinations[0].reviews_count * 10).toLocaleString()}+` : '12,847+'}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Stats section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-20 pb-12"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: `${destinations.length || 6}+`, label: 'Destinations', icon: MapPin },
              { value: '50k+', label: 'Happy Travelers', icon: Users },
              { value: '1000+', label: 'Travel Guides', icon: Calendar },
              { value: '98%', label: 'Satisfaction', icon: Sparkles },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 + index * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl 
                               bg-gradient-to-br from-terracotta-100 to-sand-100 mb-3">
                  <stat.icon className="w-6 h-6 text-terracotta-600" />
                </div>
                <p className="text-3xl font-display font-bold text-sand-900 mb-1">{stat.value}</p>
                <p className="text-sand-500 text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
