'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { Sparkles, Brain, Zap, Target, ChevronRight, Loader2 } from 'lucide-react';

const mockRecommendations = [
  {
    id: 1,
    title: 'Cultural Immersion in Kyoto',
    description: 'Based on your interest in history and traditional experiences, explore ancient temples and tea ceremonies.',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800',
    match: 98,
    tags: ['Culture', 'History', 'Temples'],
  },
  {
    id: 2,
    title: 'Santorini Sunset Romance',
    description: 'Perfect for your upcoming anniversary trip. Stunning views, boutique hotels, and world-class dining.',
    image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800',
    match: 95,
    tags: ['Romance', 'Scenic', 'Luxury'],
  },
  {
    id: 3,
    title: 'Patagonia Adventure',
    description: 'Match your adventurous spirit with glacier hikes, wildlife encounters, and dramatic landscapes.',
    image: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=800',
    match: 92,
    tags: ['Adventure', 'Nature', 'Hiking'],
  },
];

const features = [
  {
    icon: Brain,
    title: 'Smart Learning',
    description: 'Our AI learns from your preferences and travel history',
  },
  {
    icon: Target,
    title: 'Precise Matching',
    description: 'Get recommendations that truly match your travel style',
  },
  {
    icon: Zap,
    title: 'Real-time Updates',
    description: 'Suggestions evolve as your preferences change',
  },
];

export function AIRecommendations() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [showRecommendations, setShowRecommendations] = useState(true);

  const handleGenerate = () => {
    setIsGenerating(true);
    setShowRecommendations(false);
    setTimeout(() => {
      setIsGenerating(false);
      setShowRecommendations(true);
    }, 2000);
  };

  return (
    <section className="section-padding bg-gradient-to-br from-sand-900 via-sand-800 to-sand-900 text-white relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-terracotta-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-ocean-500/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] 
                       bg-gradient-to-r from-terracotta-500/10 to-ocean-500/10 rounded-full blur-3xl" />
      </div>

      {/* Animated grid pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="container-custom mx-auto relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full 
                           bg-gradient-to-r from-terracotta-500/20 to-ocean-500/20 
                           border border-white/10 mb-6">
              <Sparkles className="w-4 h-4 text-terracotta-400" />
              <span className="text-sm font-medium text-sand-200">Powered by AI</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mb-6">
              Your Personal{' '}
              <span className="bg-gradient-to-r from-terracotta-400 to-ocean-400 bg-clip-text text-transparent">
                Travel AI
              </span>
            </h2>

            <p className="text-lg text-sand-300 mb-8">
              Experience the future of travel planning. Our AI analyzes your preferences, 
              past trips, and travel style to craft perfectly personalized recommendations 
              that feel like they were made just for you.
            </p>

            {/* Features */}
            <div className="space-y-4 mb-8">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-terracotta-500/20 to-ocean-500/20 
                                 border border-white/10 flex items-center justify-center shrink-0">
                    <feature.icon className="w-6 h-6 text-terracotta-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">{feature.title}</h4>
                    <p className="text-sand-400 text-sm">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <button
              onClick={handleGenerate}
              disabled={isGenerating}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full
                        bg-gradient-to-r from-terracotta-500 to-terracotta-600
                        text-white font-medium shadow-lg shadow-terracotta-500/30
                        hover:from-terracotta-600 hover:to-terracotta-700
                        transform hover:scale-105 transition-all duration-200
                        disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Generating...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  <span>Generate My Recommendations</span>
                </>
              )}
            </button>
          </motion.div>

          {/* Right Content - Recommendations */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <AnimatePresence mode="wait">
              {isGenerating ? (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center justify-center h-96"
                >
                  <div className="text-center">
                    <div className="relative w-24 h-24 mx-auto mb-6">
                      <div className="absolute inset-0 rounded-full border-2 border-terracotta-500/20 animate-ping" />
                      <div className="absolute inset-2 rounded-full border-2 border-ocean-500/20 animate-ping animation-delay-200" />
                      <div className="absolute inset-4 rounded-full border-2 border-terracotta-500/20 animate-ping animation-delay-400" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Sparkles className="w-8 h-8 text-terracotta-400 animate-pulse" />
                      </div>
                    </div>
                    <p className="text-sand-300 animate-pulse">Analyzing your preferences...</p>
                  </div>
                </motion.div>
              ) : showRecommendations ? (
                <motion.div
                  key="recommendations"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-4"
                >
                  {mockRecommendations.map((rec, index) => (
                    <motion.div
                      key={rec.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="group relative rounded-2xl overflow-hidden bg-white/5 backdrop-blur-sm 
                                border border-white/10 hover:border-terracotta-500/50
                                hover:bg-white/10 transition-all duration-300 cursor-pointer"
                    >
                      <div className="flex gap-4 p-4">
                        {/* Image */}
                        <div className="relative w-24 h-24 rounded-xl overflow-hidden shrink-0">
                          <Image
                            src={rec.image}
                            alt={rec.title}
                            fill
                            className="object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2 mb-1">
                            <h4 className="font-semibold text-white truncate">{rec.title}</h4>
                            <span className="shrink-0 px-2 py-0.5 rounded-full text-xs font-medium
                                           bg-gradient-to-r from-terracotta-500 to-ocean-500 text-white">
                              {rec.match}% match
                            </span>
                          </div>
                          <p className="text-sand-400 text-sm line-clamp-2 mb-2">
                            {rec.description}
                          </p>
                          <div className="flex items-center gap-2">
                            {rec.tags.map((tag) => (
                              <span
                                key={tag}
                                className="text-xs px-2 py-0.5 rounded-full bg-white/10 text-sand-300"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Arrow */}
                        <div className="self-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <ChevronRight className="w-5 h-5 text-terracotta-400" />
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              ) : null}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
