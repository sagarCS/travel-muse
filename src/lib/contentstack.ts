import Contentstack from 'contentstack';

// Check if Contentstack is properly configured
const isContentstackConfigured = !!(
  process.env.CONTENTSTACK_API_KEY && 
  process.env.CONTENTSTACK_DELIVERY_TOKEN
);

// Initialize Contentstack SDK only if configured
const Stack = isContentstackConfigured 
  ? Contentstack.Stack({
      api_key: process.env.CONTENTSTACK_API_KEY!,
      delivery_token: process.env.CONTENTSTACK_DELIVERY_TOKEN!,
      environment: process.env.CONTENTSTACK_ENVIRONMENT || 'development',
      region: (process.env.CONTENTSTACK_REGION as Contentstack.Region) || Contentstack.Region.US,
    })
  : null;

// Type definitions
export interface Destination {
  uid: string;
  title: string;
  slug: string;
  country: string;
  region: string;
  description: string;
  short_description: string;
  hero_image: Asset;
  gallery: Asset[];
  key_attributes: string[];
  travel_styles: string[];
  best_time_to_visit: string;
  average_budget: string;
  currency: string;
  language: string;
  featured: boolean;
  rating: number;
  reviews_count: number;
}

export interface TravelGuide {
  uid: string;
  title: string;
  slug: string;
  subtitle: string;
  content: string;
  excerpt: string;
  hero_image: Asset;
  destination: Destination;
  categories: string[];
  travel_style: string;
  difficulty_level: string;
  duration: string;
  author: Author;
  published_date: string;
  featured: boolean;
  reading_time: number;
}

export interface Activity {
  uid: string;
  title: string;
  slug: string;
  description: string;
  short_description: string;
  image: Asset;
  destination: Destination;
  category: string;
  price_range: string;
  duration: string;
  difficulty: string;
  best_time: string;
  included: string[];
  highlights: string[];
  rating: number;
  reviews_count: number;
}

export interface Accommodation {
  uid: string;
  title: string;
  slug: string;
  description: string;
  type: string;
  destination: Destination;
  images: Asset[];
  amenities: string[];
  price_per_night: number;
  currency: string;
  rating: number;
  reviews_count: number;
  location: {
    latitude: number;
    longitude: number;
    address: string;
  };
}

export interface Itinerary {
  uid: string;
  title: string;
  slug: string;
  description: string;
  hero_image: Asset;
  destination: Destination;
  duration_days: number;
  travel_style: string;
  budget_range: string;
  best_for: string[];
  days: ItineraryDay[];
  included: string[];
  not_included: string[];
  tips: string[];
  author: Author;
}

export interface ItineraryDay {
  day_number: number;
  title: string;
  description: string;
  activities: Activity[];
  accommodation: Accommodation;
  meals: string[];
  tips: string;
}

export interface Author {
  uid: string;
  name: string;
  bio: string;
  avatar: Asset;
  social_links: {
    instagram?: string;
    twitter?: string;
    website?: string;
  };
}

export interface Testimonial {
  uid: string;
  name: string;
  location: string;
  avatar: Asset;
  quote: string;
  rating: number;
  trip_type: string;
  destination: string;
}

export interface Asset {
  uid: string;
  url: string;
  filename: string;
  title?: string;
  description?: string;
}

// Personalization options for fetching content
export interface PersonalizeOptions {
  variantAlias?: string; // e.g., "cs_personalize_0_adventure_hero"
  travelStyle?: string;  // e.g., "adventure", "relaxation", "cultural", "luxury"
}

// Helper to add variant header to queries
function addVariantHeader<T>(query: T, options?: PersonalizeOptions): T {
  if (options?.variantAlias && query && typeof query === 'object' && 'addParam' in query) {
    (query as { addParam: (key: string, value: string) => unknown }).addParam('x-cs-variant-uid', options.variantAlias);
  }
  return query;
}

// Content fetching functions with personalization support
export async function getDestinations(limit = 20, options?: PersonalizeOptions): Promise<Destination[]> {
  if (!Stack) return [];
  try {
    let query = Stack.ContentType('destination').Query();
    query = addVariantHeader(query, options);
    
    const result = await query
      .limit(limit)
      .includeReference(['hero_image', 'gallery'])
      .toJSON()
      .find();
      console.log(result, "result:::");
    return (result[0] as Destination[]) || [];
  } catch (error) {
    console.error('Error fetching destinations:', error);
    return [];
  }
}

export async function getFeaturedDestinations(limit = 6, options?: PersonalizeOptions): Promise<Destination[]> {
  if (!Stack) return [];
  try {
    let query = Stack.ContentType('destination').Query();
    query = addVariantHeader(query, options);
    
    const result = await query
      .where('featured', true)
      .limit(limit)
      .includeReference(['hero_image'])
      .toJSON()
      .find();
    return (result[0] as Destination[]) || [];
  } catch (error) {
    console.error('Error fetching featured destinations:', error);
    return [];
  }
}

export async function getDestinationBySlug(slug: string, options?: PersonalizeOptions): Promise<Destination | null> {
  if (!Stack) return null;
  try {
    let query = Stack.ContentType('destination').Query();
    query = addVariantHeader(query, options);
    
    const result = await query
      .where('slug', slug)
      .includeReference(['hero_image', 'gallery'])
      .toJSON()
      .find();
    return (result[0] as Destination[])?.[0] || null;
  } catch (error) {
    console.error('Error fetching destination:', error);
    return null;
  }
}

// Filter destinations by travel style for personalization
export async function getDestinationsByTravelStyle(travelStyle: string, limit = 6): Promise<Destination[]> {
  if (!Stack) return [];
  try {
    const query = Stack.ContentType('destination').Query();
    const result = await query
      .containedIn('travel_styles', [travelStyle])
      .limit(limit)
      .includeReference(['hero_image'])
      .toJSON()
      .find();
    return (result[0] as Destination[]) || [];
  } catch (error) {
    console.error('Error fetching destinations by travel style:', error);
    return [];
  }
}

export async function getTravelGuides(limit = 20, options?: PersonalizeOptions): Promise<TravelGuide[]> {
  if (!Stack) return [];
  try {
    let query = Stack.ContentType('travel_guide').Query();
    query = addVariantHeader(query, options);
    
    const result = await query
      .limit(limit)
      .includeReference(['hero_image', 'destination', 'author'])
      .toJSON()
      .find();
    return (result[0] as TravelGuide[]) || [];
  } catch (error) {
    console.error('Error fetching travel guides:', error);
    return [];
  }
}

// Filter guides by travel style for personalization
export async function getTravelGuidesByStyle(travelStyle: string, limit = 6): Promise<TravelGuide[]> {
  if (!Stack) return [];
  try {
    const query = Stack.ContentType('travel_guide').Query();
    const result = await query
      .where('travel_style', travelStyle)
      .limit(limit)
      .includeReference(['hero_image', 'destination', 'author'])
      .toJSON()
      .find();
    return (result[0] as TravelGuide[]) || [];
  } catch (error) {
    console.error('Error fetching travel guides by style:', error);
    return [];
  }
}

export async function getTravelGuideBySlug(slug: string, options?: PersonalizeOptions): Promise<TravelGuide | null> {
  if (!Stack) return null;
  try {
    let query = Stack.ContentType('travel_guide').Query();
    query = addVariantHeader(query, options);
    
    const result = await query
      .where('slug', slug)
      .includeReference(['hero_image', 'destination', 'author'])
      .toJSON()
      .find();
    return (result[0] as TravelGuide[])?.[0] || null;
  } catch (error) {
    console.error('Error fetching travel guide:', error);
    return null;
  }
}

export async function getActivities(destinationUid?: string, limit = 20): Promise<Activity[]> {
  if (!Stack) return [];
  try {
    const query = Stack.ContentType('activity').Query();
    if (destinationUid) {
      query.where('destination', destinationUid);
    }
    const result = await query
      .limit(limit)
      .includeReference(['image', 'destination'])
      .toJSON()
      .find();
    return (result[0] as Activity[]) || [];
  } catch (error) {
    console.error('Error fetching activities:', error);
    return [];
  }
}

export async function getAccommodations(destinationUid?: string, limit = 20): Promise<Accommodation[]> {
  if (!Stack) return [];
  try {
    const query = Stack.ContentType('accommodation').Query();
    if (destinationUid) {
      query.where('destination', destinationUid);
    }
    const result = await query
      .limit(limit)
      .includeReference(['images', 'destination'])
      .toJSON()
      .find();
    return (result[0] as Accommodation[]) || [];
  } catch (error) {
    console.error('Error fetching accommodations:', error);
    return [];
  }
}

export async function getItineraries(limit = 20): Promise<Itinerary[]> {
  if (!Stack) return [];
  try {
    const query = Stack.ContentType('itinerary').Query();
    const result = await query
      .limit(limit)
      .includeReference(['hero_image', 'destination', 'author', 'days.activities', 'days.accommodation'])
      .toJSON()
      .find();
    return (result[0] as Itinerary[]) || [];
  } catch (error) {
    console.error('Error fetching itineraries:', error);
    return [];
  }
}

export async function getItineraryBySlug(slug: string): Promise<Itinerary | null> {
  if (!Stack) return null;
  try {
    const query = Stack.ContentType('itinerary').Query();
    const result = await query
      .where('slug', slug)
      .includeReference(['hero_image', 'destination', 'author', 'days.activities', 'days.accommodation'])
      .toJSON()
      .find();
    return (result[0] as Itinerary[])?.[0] || null;
  } catch (error) {
    console.error('Error fetching itinerary:', error);
    return null;
  }
}

export async function getTestimonials(limit = 10): Promise<Testimonial[]> {
  if (!Stack) return [];
  try {
    const query = Stack.ContentType('testimonial').Query();
    const result = await query
      .limit(limit)
      .includeReference(['avatar'])
      .toJSON()
      .find();
    return (result[0] as Testimonial[]) || [];
  } catch (error) {
    console.error('Error fetching testimonials:', error);
    return [];
  }
}

// Search function
export async function searchContent(searchTerm: string, contentType?: string): Promise<(Destination | TravelGuide | Activity)[]> {
  if (!Stack) return [];
  try {
    const types = contentType ? [contentType] : ['destination', 'travel_guide', 'activity'];
    const results = await Promise.all(
      types.map(async (type) => {
        const query = Stack.ContentType(type).Query();
        const result = await query
          .regex('title', searchTerm, 'i')
          .limit(10)
          .toJSON()
          .find();
        return result[0] || [];
      })
    );
    return results.flat() as (Destination | TravelGuide | Activity)[];
  } catch (error) {
    console.error('Error searching content:', error);
    return [];
  }
}

// Export helper to check if Contentstack is configured
export function isContentstackReady(): boolean {
  return isContentstackConfigured;
}
