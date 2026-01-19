import { Hero } from '@/components/Hero';
import { FeaturedDestinations } from '@/components/FeaturedDestinations';
import { TravelStyles } from '@/components/TravelStyles';
import { AIRecommendations } from '@/components/AIRecommendations';
import { FeaturedGuides } from '@/components/FeaturedGuides';
import { Testimonials } from '@/components/Testimonials';
import { Newsletter } from '@/components/Newsletter';
import { getDestinations, getTravelGuides, getTestimonials } from '@/lib/contentstack';

export const dynamic = 'force-dynamic';
export const revalidate = 60; // Revalidate every 60 seconds

export default async function Home() {
  // Fetch all content from Contentstack
  const [destinations, guides, testimonials] = await Promise.all([
    getDestinations(10),
    getTravelGuides(10),
    getTestimonials(10),
  ]);

  // Get featured destinations for the hero section
  const featuredDestinations = destinations.filter(d => d.featured).slice(0, 4);
  const heroDestinations = featuredDestinations.length > 0 
    ? featuredDestinations 
    : destinations.slice(0, 4);

  return (
    <>
      <Hero destinations={heroDestinations} />
      <FeaturedDestinations destinations={destinations.slice(0, 6)} />
      <TravelStyles />
      <AIRecommendations />
      <FeaturedGuides guides={guides.slice(0, 4)} />
      {testimonials.length > 0 && <Testimonials testimonials={testimonials} />}
      <Newsletter />
    </>
  );
}
