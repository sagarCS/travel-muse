import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Star, Clock, DollarSign, Globe, Calendar, ArrowLeft, Heart, Share2 } from 'lucide-react';
import { getDestinationBySlug, getTravelGuides, getActivities } from '@/lib/contentstack';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamic = 'force-dynamic';
export const revalidate = 60;

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const destination = await getDestinationBySlug(slug);
  
  return {
    title: destination ? `${destination.title} | TravelMuse` : 'Destination | TravelMuse',
    description: destination?.short_description || 'Explore this amazing destination with TravelMuse.',
  };
}

export default async function DestinationPage({ params }: PageProps) {
  const { slug } = await params;
  
  // Fetch from Contentstack
  const [destination, guides, activities] = await Promise.all([
    getDestinationBySlug(slug),
    getTravelGuides(4),
    getActivities(undefined, 6),
  ]);

  if (!destination) {
    notFound();
  }

  return (
    <main className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative h-[70vh] min-h-[500px]">
        <Image
          src={destination.hero_image?.url || 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1600'}
          alt={destination.title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-sand-900/80 via-sand-900/40 to-transparent" />
        
        {/* Back button */}
        <div className="absolute top-8 left-8 z-10">
          <Link
            href="/destinations"
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm
                      text-white hover:bg-white/30 transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </Link>
        </div>

        {/* Actions */}
        <div className="absolute top-8 right-8 z-10 flex items-center gap-3">
          <button className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center
                            text-white hover:bg-white/30 transition-all">
            <Heart className="w-5 h-5" />
          </button>
          <button className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center
                            text-white hover:bg-white/30 transition-all">
            <Share2 className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-8 sm:p-12">
          <div className="container-custom mx-auto">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2 mb-4">
                {destination.region && (
                  <span className="px-3 py-1 rounded-full text-sm font-medium bg-terracotta-500 text-white">
                    {destination.region}
                  </span>
                )}
                <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm">
                  <Star className="w-4 h-4 text-yellow-400" fill="currentColor" />
                  <span className="text-white text-sm font-medium">{destination.rating || 4.8}</span>
                  <span className="text-white/70 text-sm">({destination.reviews_count || 0} reviews)</span>
                </div>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-white mb-4">
                {destination.title}
              </h1>
              
              <div className="flex items-center gap-2 text-white/80">
                <MapPin className="w-5 h-5" />
                <span className="text-lg">{destination.country}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Info */}
      <section className="bg-white border-b border-sand-200">
        <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-terracotta-100 flex items-center justify-center">
                <Calendar className="w-6 h-6 text-terracotta-600" />
              </div>
              <div>
                <p className="text-xs text-sand-500">Best Time</p>
                <p className="font-medium text-sand-900">{destination.best_time_to_visit || 'Year Round'}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-ocean-100 flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-ocean-600" />
              </div>
              <div>
                <p className="text-xs text-sand-500">Budget</p>
                <p className="font-medium text-sand-900">{destination.average_budget || 'Varies'}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-forest-100 flex items-center justify-center">
                <Globe className="w-6 h-6 text-forest-600" />
              </div>
              <div>
                <p className="text-xs text-sand-500">Language</p>
                <p className="font-medium text-sand-900">{destination.language || 'English'}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-sand-100 flex items-center justify-center">
                <Clock className="w-6 h-6 text-sand-600" />
              </div>
              <div>
                <p className="text-xs text-sand-500">Currency</p>
                <p className="font-medium text-sand-900">{destination.currency || 'USD'}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-padding">
        <div className="container-custom mx-auto">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main Column */}
            <div className="lg:col-span-2">
              {/* Description */}
              <div className="mb-12">
                <h2 className="text-2xl font-display font-bold text-sand-900 mb-4">About {destination.title}</h2>
                <p className="text-sand-600 leading-relaxed text-lg">
                  {destination.description || destination.short_description}
                </p>
              </div>

              {/* Key Attributes */}
              {destination.key_attributes && destination.key_attributes.length > 0 && (
                <div className="mb-12">
                  <h2 className="text-2xl font-display font-bold text-sand-900 mb-4">What Makes It Special</h2>
                  <div className="flex flex-wrap gap-3">
                    {destination.key_attributes.map((attr) => (
                      <span key={attr} className="tag text-sm">
                        {attr}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Travel Styles */}
              {destination.travel_styles && destination.travel_styles.length > 0 && (
                <div className="mb-12">
                  <h2 className="text-2xl font-display font-bold text-sand-900 mb-4">Perfect For</h2>
                  <div className="flex flex-wrap gap-3">
                    {destination.travel_styles.map((style) => (
                      <span key={style} className="tag-ocean text-sm capitalize">
                        {style} travelers
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Activities */}
              {activities.length > 0 && (
                <div>
                  <h2 className="text-2xl font-display font-bold text-sand-900 mb-6">Things to Do</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {activities.slice(0, 4).map((activity) => (
                      <div key={activity.uid} className="card p-4">
                        <div className="flex gap-4">
                          <div className="relative w-24 h-24 rounded-xl overflow-hidden shrink-0">
                            <Image
                              src={activity.image?.url || 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400'}
                              alt={activity.title}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div>
                            <h3 className="font-semibold text-sand-900 mb-1">{activity.title}</h3>
                            <p className="text-sand-500 text-sm mb-2">{activity.short_description}</p>
                            <div className="flex items-center gap-2">
                              <span className="text-xs text-terracotta-600 font-medium">{activity.price_range}</span>
                              <span className="text-sand-300">•</span>
                              <span className="text-xs text-sand-500">{activity.duration}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              {/* CTA Card */}
              <div className="card p-6 mb-6 sticky top-24">
                <h3 className="text-xl font-display font-bold text-sand-900 mb-4">
                  Plan Your Trip
                </h3>
                <p className="text-sand-600 text-sm mb-6">
                  Let our AI create a personalized itinerary for your {destination.title} adventure.
                </p>
                <Link
                  href={`/personalize?destination=${destination.slug}`}
                  className="btn-primary w-full justify-center mb-3"
                >
                  Get AI Recommendations
                </Link>
                <Link
                  href={`/itineraries?destination=${destination.slug}`}
                  className="btn-secondary w-full justify-center"
                >
                  Browse Itineraries
                </Link>
              </div>

              {/* Related Guides */}
              {guides.length > 0 && (
                <div className="card p-6">
                  <h3 className="text-lg font-display font-bold text-sand-900 mb-4">
                    Travel Guides
                  </h3>
                  <div className="space-y-4">
                    {guides.slice(0, 3).map((guide) => (
                      <Link
                        key={guide.uid}
                        href={`/guides/${guide.slug}`}
                        className="block group"
                      >
                        <div className="flex gap-3">
                          <div className="relative w-16 h-16 rounded-lg overflow-hidden shrink-0">
                            <Image
                              src={guide.hero_image?.url || 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=200'}
                              alt={guide.title}
                              fill
                              className="object-cover group-hover:scale-110 transition-transform"
                            />
                          </div>
                          <div>
                            <h4 className="font-medium text-sand-900 text-sm group-hover:text-terracotta-600 
                                          transition-colors line-clamp-2">
                              {guide.title}
                            </h4>
                            <p className="text-xs text-sand-500 mt-1">{guide.reading_time || 5} min read</p>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
