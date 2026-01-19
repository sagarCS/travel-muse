'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Mountain, Waves, Landmark, Gem, Leaf, Heart } from 'lucide-react';

const travelStyles = [
  {
    id: 'adventure',
    name: 'Adventure Seeker',
    description: 'Thrill-seeking experiences from mountain peaks to ocean depths',
    icon: Mountain,
    color: 'terracotta',
    gradient: 'from-terracotta-500 to-terracotta-600',
    bgGradient: 'from-terracotta-50 to-terracotta-100',
    destinations: ['Queenstown', 'Patagonia', 'Iceland'],
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600',
  },
  {
    id: 'relaxation',
    name: 'Relaxation & Wellness',
    description: 'Unwind and rejuvenate at serene retreats and spa destinations',
    icon: Waves,
    color: 'ocean',
    gradient: 'from-ocean-500 to-ocean-600',
    bgGradient: 'from-ocean-50 to-ocean-100',
    destinations: ['Bali', 'Maldives', 'Santorini'],
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600',
  },
  {
    id: 'cultural',
    name: 'Cultural Explorer',
    description: 'Immerse yourself in history, art, and local traditions',
    icon: Landmark,
    color: 'forest',
    gradient: 'from-forest-500 to-forest-600',
    bgGradient: 'from-forest-50 to-forest-100',
    destinations: ['Kyoto', 'Marrakech', 'Rome'],
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600',
  },
  {
    id: 'luxury',
    name: 'Luxury Traveler',
    description: 'Indulge in world-class amenities and exclusive experiences',
    icon: Gem,
    color: 'sand',
    gradient: 'from-sand-600 to-sand-700',
    bgGradient: 'from-sand-50 to-sand-100',
    destinations: ['Santorini', 'Amalfi Coast', 'Dubai'],
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600',
  },
  {
    id: 'eco',
    name: 'Eco Conscious',
    description: 'Sustainable travel that protects and preserves our planet',
    icon: Leaf,
    color: 'forest',
    gradient: 'from-forest-500 to-forest-600',
    bgGradient: 'from-forest-50 to-forest-100',
    destinations: ['Costa Rica', 'Norway', 'New Zealand'],
    image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600',
  },
  {
    id: 'romantic',
    name: 'Romantic Getaway',
    description: 'Create unforgettable moments with your special someone',
    icon: Heart,
    color: 'terracotta',
    gradient: 'from-terracotta-400 to-terracotta-500',
    bgGradient: 'from-terracotta-50 to-terracotta-100',
    destinations: ['Paris', 'Santorini', 'Venice'],
    image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=600',
  },
];

export function TravelStyles() {
  return (
    <section className="section-padding relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 mesh-gradient opacity-50" />
      
      <div className="container-custom mx-auto relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="tag-forest mb-4">Find Your Style</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-sand-900 mb-4">
            How Do You Like to Travel?
          </h2>
          <p className="text-sand-600 max-w-2xl mx-auto text-lg">
            Select your travel style and we&apos;ll personalize your experience 
            with destinations and activities tailored just for you.
          </p>
        </motion.div>

        {/* Travel Styles Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {travelStyles.map((style, index) => (
            <motion.div
              key={style.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Link href={`/personalize?style=${style.id}`}>
                <div className={`card-interactive group h-full p-6 bg-gradient-to-br ${style.bgGradient}`}>
                  {/* Icon */}
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${style.gradient} 
                                  flex items-center justify-center mb-4 shadow-lg
                                  group-hover:scale-110 transition-transform duration-300`}>
                    <style.icon className="w-7 h-7 text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="font-display text-xl font-bold text-sand-900 mb-2">
                    {style.name}
                  </h3>
                  <p className="text-sand-600 text-sm mb-4">
                    {style.description}
                  </p>

                  {/* Destinations preview */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {style.destinations.map((dest) => (
                      <span
                        key={dest}
                        className="text-xs px-2 py-1 rounded-full bg-white/50 text-sand-700"
                      >
                        {dest}
                      </span>
                    ))}
                  </div>

                  {/* CTA */}
                  <div className="flex items-center gap-2 text-sm font-medium text-sand-700 
                                  group-hover:text-terracotta-600 transition-colors">
                    <span>Explore this style</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-sand-600 mb-4">Not sure which style suits you?</p>
          <Link href="/quiz" className="btn-primary">
            Take Our Travel Quiz
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
