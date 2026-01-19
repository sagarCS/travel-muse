'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import type { Testimonial } from '@/lib/contentstack';

interface TestimonialsProps {
  testimonials: Testimonial[];
}

export function Testimonials({ testimonials }: TestimonialsProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  // Auto-advance
  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const navigate = (newDirection: number) => {
    setDirection(newDirection);
    setActiveIndex((prev) => {
      if (newDirection === 1) {
        return (prev + 1) % testimonials.length;
      }
      return prev === 0 ? testimonials.length - 1 : prev - 1;
    });
  };

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 300 : -300,
      opacity: 0,
    }),
  };

  const currentTestimonial = testimonials[activeIndex];

  return (
    <section className="section-padding bg-gradient-to-br from-terracotta-50 via-sand-50 to-ocean-50 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-terracotta-200/30 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-ocean-200/30 rounded-full blur-3xl" />

      <div className="container-custom mx-auto relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="tag mb-4">Traveler Stories</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-sand-900 mb-4">
            What Our Travelers Say
          </h2>
          <p className="text-sand-600 max-w-2xl mx-auto">
            Real experiences from travelers who discovered their perfect journeys with TravelMuse.
          </p>
        </motion.div>

        {/* Testimonial Carousel */}
        <div className="max-w-4xl mx-auto">
          <div className="relative bg-white/70 backdrop-blur-xl rounded-3xl shadow-xl shadow-sand-200/50 
                         border border-sand-200/50 p-8 sm:p-12">
            {/* Quote icon */}
            <div className="absolute -top-6 left-8 sm:left-12">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-terracotta-500 to-terracotta-600 
                             flex items-center justify-center shadow-lg shadow-terracotta-500/30">
                <Quote className="w-6 h-6 text-white" fill="currentColor" />
              </div>
            </div>

            {/* Content */}
            <div className="relative min-h-[280px] overflow-hidden">
              <AnimatePresence initial={false} custom={direction} mode="wait">
                <motion.div
                  key={activeIndex}
                  custom={direction}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  className="absolute inset-0"
                >
                  {/* Stars */}
                  <div className="flex items-center gap-1 mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-5 h-5 ${
                          i < currentTestimonial.rating
                            ? 'text-yellow-400'
                            : 'text-sand-300'
                        }`}
                        fill={i < currentTestimonial.rating ? 'currentColor' : 'none'}
                      />
                    ))}
                  </div>

                  {/* Quote */}
                  <blockquote className="text-xl sm:text-2xl font-display text-sand-800 mb-8 leading-relaxed">
                    &ldquo;{currentTestimonial.quote}&rdquo;
                  </blockquote>

                  {/* Author */}
                  <div className="flex items-center gap-4">
                    <div className="relative w-14 h-14 rounded-full overflow-hidden">
                      <Image
                        src={currentTestimonial.avatar?.url || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200'}
                        alt={currentTestimonial.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="font-semibold text-sand-900">{currentTestimonial.name}</p>
                      <p className="text-sand-500 text-sm">{currentTestimonial.location}</p>
                    </div>
                    <div className="ml-auto hidden sm:block">
                      <p className="text-xs text-sand-500 mb-1">Trip Type</p>
                      <span className="tag-forest text-xs">{currentTestimonial.trip_type}</span>
                    </div>
                    <div className="ml-4 hidden sm:block">
                      <p className="text-xs text-sand-500 mb-1">Destination</p>
                      <span className="tag-ocean text-xs">{currentTestimonial.destination}</span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-sand-200">
              {/* Dots */}
              <div className="flex items-center gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setDirection(index > activeIndex ? 1 : -1);
                      setActiveIndex(index);
                    }}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === activeIndex
                        ? 'w-8 bg-terracotta-500'
                        : 'bg-sand-300 hover:bg-sand-400'
                    }`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>

              {/* Arrows */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => navigate(-1)}
                  className="w-10 h-10 rounded-xl bg-sand-100 flex items-center justify-center
                            text-sand-600 hover:bg-sand-200 hover:text-terracotta-600
                            transition-all duration-200"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={() => navigate(1)}
                  className="w-10 h-10 rounded-xl bg-sand-100 flex items-center justify-center
                            text-sand-600 hover:bg-sand-200 hover:text-terracotta-600
                            transition-all duration-200"
                  aria-label="Next testimonial"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
