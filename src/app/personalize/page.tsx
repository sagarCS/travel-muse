'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, ArrowRight, ArrowLeft, Mountain, Waves, Landmark, Gem, Leaf, Heart, 
  Users, DollarSign, Calendar, MapPin, Check, Loader2
} from 'lucide-react';
import Image from 'next/image';
import type { TravelStyle, BudgetRange, TripDuration, Interest, CompanionType } from '@/lib/personalize';

const steps = [
  { id: 1, title: 'Travel Style', description: 'How do you like to travel?' },
  { id: 2, title: 'Budget', description: 'What\'s your comfort zone?' },
  { id: 3, title: 'Duration', description: 'How long is your trip?' },
  { id: 4, title: 'Interests', description: 'What excites you?' },
  { id: 5, title: 'Companions', description: 'Who\'s coming along?' },
];

const travelStyleOptions: { id: TravelStyle; name: string; icon: React.ElementType; description: string }[] = [
  { id: 'adventure', name: 'Adventure', icon: Mountain, description: 'Thrills and exploration' },
  { id: 'relaxation', name: 'Relaxation', icon: Waves, description: 'Rest and rejuvenation' },
  { id: 'cultural', name: 'Cultural', icon: Landmark, description: 'History and traditions' },
  { id: 'luxury', name: 'Luxury', icon: Gem, description: 'Premium experiences' },
  { id: 'eco', name: 'Eco-Friendly', icon: Leaf, description: 'Sustainable travel' },
  { id: 'romantic', name: 'Romantic', icon: Heart, description: 'Couples getaway' },
];

const budgetOptions: { id: BudgetRange; name: string; description: string; range: string }[] = [
  { id: 'budget', name: 'Budget', description: 'Smart spending', range: '$50-100/day' },
  { id: 'mid-range', name: 'Mid-Range', description: 'Balanced comfort', range: '$100-250/day' },
  { id: 'luxury', name: 'Luxury', description: 'Premium comfort', range: '$250-500/day' },
  { id: 'ultra-luxury', name: 'Ultra Luxury', description: 'No limits', range: '$500+/day' },
];

const durationOptions: { id: TripDuration; name: string; days: string }[] = [
  { id: 'weekend', name: 'Weekend Escape', days: '2-4 days' },
  { id: 'week', name: 'Week Trip', days: '5-7 days' },
  { id: 'two-weeks', name: 'Two Weeks', days: '10-14 days' },
  { id: 'month-plus', name: 'Extended Journey', days: '30+ days' },
];

const interestOptions: { id: Interest; name: string; emoji: string }[] = [
  { id: 'beaches', name: 'Beaches', emoji: '🏖️' },
  { id: 'mountains', name: 'Mountains', emoji: '🏔️' },
  { id: 'cities', name: 'Cities', emoji: '🌆' },
  { id: 'nature', name: 'Nature', emoji: '🌿' },
  { id: 'history', name: 'History', emoji: '🏛️' },
  { id: 'food', name: 'Food & Drink', emoji: '🍜' },
  { id: 'nightlife', name: 'Nightlife', emoji: '🎉' },
  { id: 'sports', name: 'Sports', emoji: '⚽' },
  { id: 'wellness', name: 'Wellness', emoji: '🧘' },
  { id: 'photography', name: 'Photography', emoji: '📸' },
  { id: 'art', name: 'Art & Culture', emoji: '🎨' },
  { id: 'wildlife', name: 'Wildlife', emoji: '🦁' },
];

const companionOptions: { id: CompanionType; name: string; icon: React.ElementType }[] = [
  { id: 'solo', name: 'Solo', icon: Users },
  { id: 'couple', name: 'Couple', icon: Heart },
  { id: 'family', name: 'Family', icon: Users },
  { id: 'friends', name: 'Friends', icon: Users },
  { id: 'group', name: 'Group', icon: Users },
];

export default function PersonalizePage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isGenerating, setIsGenerating] = useState(false);
  const [showResults, setShowResults] = useState(false);
  
  const [preferences, setPreferences] = useState({
    travelStyles: [] as TravelStyle[],
    budget: '' as BudgetRange,
    duration: '' as TripDuration,
    interests: [] as Interest[],
    companion: '' as CompanionType,
  });

  const toggleTravelStyle = (style: TravelStyle) => {
    setPreferences(prev => ({
      ...prev,
      travelStyles: prev.travelStyles.includes(style)
        ? prev.travelStyles.filter(s => s !== style)
        : [...prev.travelStyles, style]
    }));
  };

  const toggleInterest = (interest: Interest) => {
    setPreferences(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1: return preferences.travelStyles.length > 0;
      case 2: return !!preferences.budget;
      case 3: return !!preferences.duration;
      case 4: return preferences.interests.length > 0;
      case 5: return !!preferences.companion;
      default: return false;
    }
  };

  const handleNext = () => {
    if (currentStep < 5) {
      setCurrentStep(prev => prev + 1);
    } else {
      handleGenerate();
    }
  };

  const handleGenerate = async () => {
    setIsGenerating(true);
    // Simulate AI processing
    await new Promise(resolve => setTimeout(resolve, 3000));
    setIsGenerating(false);
    setShowResults(true);
  };

  if (isGenerating) {
    return (
      <main className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            className="w-20 h-20 mx-auto mb-6"
          >
            <div className="w-full h-full rounded-full border-4 border-terracotta-200 border-t-terracotta-500" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <h2 className="text-2xl font-display font-bold text-sand-900 mb-2">
              Creating Your Perfect Trip
            </h2>
            <p className="text-sand-600">Our AI is crafting personalized recommendations...</p>
          </motion.div>
        </div>
      </main>
    );
  }

  if (showResults) {
    return (
      <main className="min-h-screen pt-20">
        <section className="section-padding">
          <div className="container-custom mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-12"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full 
                             bg-gradient-to-r from-terracotta-100 to-ocean-100 
                             text-terracotta-700 text-sm font-medium mb-4">
                <Sparkles className="w-4 h-4" />
                <span>AI-Powered Recommendations</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-display font-bold text-sand-900 mb-4">
                Your Personalized Journey
              </h1>
              <p className="text-sand-600">
                Based on your preferences, here are our top picks for you.
              </p>
            </motion.div>

            {/* Results Grid */}
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              {[
                {
                  title: 'Kyoto, Japan',
                  match: 98,
                  image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800',
                  description: 'Ancient temples and serene gardens for cultural immersion.',
                },
                {
                  title: 'Santorini, Greece',
                  match: 95,
                  image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800',
                  description: 'Stunning sunsets and romantic white-washed villages.',
                },
                {
                  title: 'Bali, Indonesia',
                  match: 92,
                  image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800',
                  description: 'Perfect blend of wellness, culture, and tropical beauty.',
                },
              ].map((dest, index) => (
                <motion.div
                  key={dest.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="card-interactive group"
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-t-3xl">
                    <Image
                      src={dest.image}
                      alt={dest.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-sand-900/60 to-transparent" />
                    <div className="absolute top-4 right-4">
                      <span className="px-3 py-1 rounded-full text-sm font-medium 
                                      bg-gradient-to-r from-terracotta-500 to-ocean-500 text-white">
                        {dest.match}% match
                      </span>
                    </div>
                    <div className="absolute bottom-4 left-4">
                      <h3 className="text-xl font-display font-bold text-white">{dest.title}</h3>
                    </div>
                  </div>
                  <div className="p-5">
                    <p className="text-sand-600 text-sm mb-4">{dest.description}</p>
                    <button className="btn-primary w-full justify-center text-sm">
                      Explore Destination
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="text-center">
              <button
                onClick={() => {
                  setShowResults(false);
                  setCurrentStep(1);
                  setPreferences({
                    travelStyles: [],
                    budget: '' as BudgetRange,
                    duration: '' as TripDuration,
                    interests: [],
                    companion: '' as CompanionType,
                  });
                }}
                className="btn-secondary"
              >
                <ArrowLeft className="w-4 h-4" />
                Start Over
              </button>
            </div>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen pt-20">
      <section className="section-padding">
        <div className="container-custom mx-auto max-w-4xl">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full 
                           bg-gradient-to-r from-terracotta-100 to-ocean-100 
                           text-terracotta-700 text-sm font-medium mb-4">
              <Sparkles className="w-4 h-4" />
              <span>Personalization Wizard</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-display font-bold text-sand-900 mb-4">
              Let&apos;s Find Your Perfect Trip
            </h1>
            <p className="text-sand-600">
              Answer a few questions and our AI will create personalized recommendations just for you.
            </p>
          </motion.div>

          {/* Progress */}
          <div className="mb-12">
            <div className="flex items-center justify-between mb-4">
              {steps.map((step, index) => (
                <div key={step.id} className="flex items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-medium text-sm
                                  transition-colors ${
                                    currentStep > step.id
                                      ? 'bg-terracotta-500 text-white'
                                      : currentStep === step.id
                                        ? 'bg-terracotta-500 text-white'
                                        : 'bg-sand-200 text-sand-500'
                                  }`}>
                    {currentStep > step.id ? <Check className="w-5 h-5" /> : step.id}
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`h-1 w-12 sm:w-20 mx-2 rounded-full transition-colors ${
                      currentStep > step.id ? 'bg-terracotta-500' : 'bg-sand-200'
                    }`} />
                  )}
                </div>
              ))}
            </div>
            <div className="text-center">
              <h2 className="text-lg font-semibold text-sand-900">{steps[currentStep - 1].title}</h2>
              <p className="text-sm text-sand-500">{steps[currentStep - 1].description}</p>
            </div>
          </div>

          {/* Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {/* Step 1: Travel Style */}
              {currentStep === 1 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {travelStyleOptions.map((style) => (
                    <button
                      key={style.id}
                      onClick={() => toggleTravelStyle(style.id)}
                      className={`p-6 rounded-2xl border-2 transition-all ${
                        preferences.travelStyles.includes(style.id)
                          ? 'border-terracotta-500 bg-terracotta-50'
                          : 'border-sand-200 bg-white hover:border-terracotta-300'
                      }`}
                    >
                      <style.icon className={`w-8 h-8 mx-auto mb-3 ${
                        preferences.travelStyles.includes(style.id)
                          ? 'text-terracotta-500'
                          : 'text-sand-400'
                      }`} />
                      <h3 className="font-semibold text-sand-900 mb-1">{style.name}</h3>
                      <p className="text-xs text-sand-500">{style.description}</p>
                    </button>
                  ))}
                </div>
              )}

              {/* Step 2: Budget */}
              {currentStep === 2 && (
                <div className="grid sm:grid-cols-2 gap-4">
                  {budgetOptions.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => setPreferences(prev => ({ ...prev, budget: option.id }))}
                      className={`p-6 rounded-2xl border-2 text-left transition-all ${
                        preferences.budget === option.id
                          ? 'border-terracotta-500 bg-terracotta-50'
                          : 'border-sand-200 bg-white hover:border-terracotta-300'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-sand-900">{option.name}</h3>
                        <DollarSign className={`w-5 h-5 ${
                          preferences.budget === option.id ? 'text-terracotta-500' : 'text-sand-400'
                        }`} />
                      </div>
                      <p className="text-sm text-sand-500 mb-1">{option.description}</p>
                      <p className="text-sm font-medium text-terracotta-600">{option.range}</p>
                    </button>
                  ))}
                </div>
              )}

              {/* Step 3: Duration */}
              {currentStep === 3 && (
                <div className="grid sm:grid-cols-2 gap-4">
                  {durationOptions.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => setPreferences(prev => ({ ...prev, duration: option.id }))}
                      className={`p-6 rounded-2xl border-2 text-left transition-all ${
                        preferences.duration === option.id
                          ? 'border-terracotta-500 bg-terracotta-50'
                          : 'border-sand-200 bg-white hover:border-terracotta-300'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-sand-900">{option.name}</h3>
                        <Calendar className={`w-5 h-5 ${
                          preferences.duration === option.id ? 'text-terracotta-500' : 'text-sand-400'
                        }`} />
                      </div>
                      <p className="text-sm text-terracotta-600 font-medium">{option.days}</p>
                    </button>
                  ))}
                </div>
              )}

              {/* Step 4: Interests */}
              {currentStep === 4 && (
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                  {interestOptions.map((interest) => (
                    <button
                      key={interest.id}
                      onClick={() => toggleInterest(interest.id)}
                      className={`p-4 rounded-2xl border-2 text-center transition-all ${
                        preferences.interests.includes(interest.id)
                          ? 'border-terracotta-500 bg-terracotta-50'
                          : 'border-sand-200 bg-white hover:border-terracotta-300'
                      }`}
                    >
                      <span className="text-2xl mb-2 block">{interest.emoji}</span>
                      <span className="text-sm font-medium text-sand-900">{interest.name}</span>
                    </button>
                  ))}
                </div>
              )}

              {/* Step 5: Companions */}
              {currentStep === 5 && (
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
                  {companionOptions.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => setPreferences(prev => ({ ...prev, companion: option.id }))}
                      className={`p-6 rounded-2xl border-2 text-center transition-all ${
                        preferences.companion === option.id
                          ? 'border-terracotta-500 bg-terracotta-50'
                          : 'border-sand-200 bg-white hover:border-terracotta-300'
                      }`}
                    >
                      <option.icon className={`w-8 h-8 mx-auto mb-2 ${
                        preferences.companion === option.id ? 'text-terracotta-500' : 'text-sand-400'
                      }`} />
                      <span className="font-medium text-sand-900">{option.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-12">
            <button
              onClick={() => setCurrentStep(prev => prev - 1)}
              disabled={currentStep === 1}
              className="btn-ghost text-sand-600 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>
            <button
              onClick={handleNext}
              disabled={!canProceed()}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {currentStep === 5 ? (
                <>
                  Generate Recommendations
                  <Sparkles className="w-4 h-4" />
                </>
              ) : (
                <>
                  Next
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
