#!/usr/bin/env node

/**
 * TravelMuse - Contentstack Content Seed Script
 * 
 * This script creates sample content in your Contentstack stack.
 * Make sure to set up your environment variables before running.
 * 
 * Usage: npm run seed
 * 
 * Required environment variables:
 * - CONTENTSTACK_API_KEY
 * - CONTENTSTACK_MANAGEMENT_TOKEN
 * - CONTENTSTACK_ENVIRONMENT
 */

import contentstackManagement from '@contentstack/management';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const {
  CONTENTSTACK_API_KEY,
  CONTENTSTACK_MANAGEMENT_TOKEN,
  CONTENTSTACK_ENVIRONMENT = 'development',
} = process.env;

if (!CONTENTSTACK_API_KEY || !CONTENTSTACK_MANAGEMENT_TOKEN) {
  console.error('❌ Missing required environment variables!');
  console.log('\nPlease set the following in your .env file:');
  console.log('  - CONTENTSTACK_API_KEY');
  console.log('  - CONTENTSTACK_MANAGEMENT_TOKEN');
  console.log('  - CONTENTSTACK_ENVIRONMENT (optional, defaults to "development")');
  process.exit(1);
}

// Initialize Contentstack Management SDK
const client = contentstackManagement.client();

const stack = client.stack({
  api_key: CONTENTSTACK_API_KEY,
  management_token: CONTENTSTACK_MANAGEMENT_TOKEN,
});

// Sample data for seeding
const destinations = [
  {
    title: 'Santorini',
    slug: 'santorini-greece',
    country: 'Greece',
    region: 'Cyclades Islands, Europe',
    description: 'A stunning island known for its dramatic views, stunning sunsets, white-washed buildings with blue domes, and crystal clear waters. Santorini offers a perfect blend of romance, history, and natural beauty that has captivated travelers for centuries.',
    short_description: 'Iconic white-washed villages perched on volcanic cliffs with breathtaking Aegean Sea views.',
    key_attributes: ['Romantic', 'Scenic Views', 'Historic', 'Beach', 'Wine Tasting'],
    travel_styles: ['romantic', 'luxury', 'relaxation', 'cultural'],
    best_time_to_visit: 'April to October',
    average_budget: '$150-300/day',
    currency: 'EUR',
    language: 'Greek',
    featured: true,
    rating: 4.9,
    reviews_count: 2847,
  },
  {
    title: 'Kyoto',
    slug: 'kyoto-japan',
    country: 'Japan',
    region: 'Kansai, Asia',
    description: 'The cultural heart of Japan, Kyoto is home to countless temples, stunning Japanese gardens, traditional geisha districts, and exquisite cuisine. Experience centuries of Japanese history and tradition in this enchanting city.',
    short_description: 'Ancient temples, serene gardens, and traditional Japanese culture in every corner.',
    key_attributes: ['Cultural', 'Historic', 'Temples', 'Gardens', 'Traditional'],
    travel_styles: ['cultural', 'solo', 'romantic', 'eco'],
    best_time_to_visit: 'March to May, October to November',
    average_budget: '$100-250/day',
    currency: 'JPY',
    language: 'Japanese',
    featured: true,
    rating: 4.8,
    reviews_count: 3156,
  },
  {
    title: 'Queenstown',
    slug: 'queenstown-new-zealand',
    country: 'New Zealand',
    region: 'South Island, Oceania',
    description: 'The adventure capital of the world! Surrounded by majestic mountains and pristine lakes, Queenstown offers everything from bungee jumping and skydiving to wine tasting and scenic cruises.',
    short_description: 'Adventure capital with stunning alpine scenery and endless outdoor activities.',
    key_attributes: ['Adventure', 'Mountains', 'Lakes', 'Outdoor', 'Extreme Sports'],
    travel_styles: ['adventure', 'eco', 'luxury', 'solo'],
    best_time_to_visit: 'December to February',
    average_budget: '$120-280/day',
    currency: 'NZD',
    language: 'English',
    featured: true,
    rating: 4.9,
    reviews_count: 1893,
  },
  {
    title: 'Marrakech',
    slug: 'marrakech-morocco',
    country: 'Morocco',
    region: 'Marrakech-Safi, Africa',
    description: 'A sensory overload of colors, sounds, and scents. Explore ancient medinas, stunning palaces, and vibrant souks in this magical North African city where tradition meets modernity.',
    short_description: 'Vibrant medinas, stunning palaces, and rich Moroccan culture await.',
    key_attributes: ['Cultural', 'Historic', 'Shopping', 'Food', 'Architecture'],
    travel_styles: ['cultural', 'budget', 'adventure', 'romantic'],
    best_time_to_visit: 'March to May, September to November',
    average_budget: '$50-150/day',
    currency: 'MAD',
    language: 'Arabic, French',
    featured: true,
    rating: 4.7,
    reviews_count: 2234,
  },
  {
    title: 'Bali',
    slug: 'bali-indonesia',
    country: 'Indonesia',
    region: 'Bali, Asia',
    description: 'The Island of the Gods offers spiritual temples, lush rice terraces, world-class surfing, and wellness retreats. Perfect for both adventure seekers and those looking for relaxation and spiritual renewal.',
    short_description: 'Tropical paradise blending spirituality, nature, and world-class beaches.',
    key_attributes: ['Beach', 'Spiritual', 'Nature', 'Wellness', 'Surfing'],
    travel_styles: ['relaxation', 'adventure', 'eco', 'solo', 'romantic'],
    best_time_to_visit: 'April to October',
    average_budget: '$40-120/day',
    currency: 'IDR',
    language: 'Indonesian',
    featured: true,
    rating: 4.8,
    reviews_count: 4521,
  },
  {
    title: 'Patagonia',
    slug: 'patagonia-argentina',
    country: 'Argentina',
    region: 'Patagonia, Americas',
    description: "One of Earth's last great wildernesses. Dramatic glaciers, towering peaks, and pristine lakes make this a paradise for nature lovers and trekkers seeking remote, untouched landscapes.",
    short_description: 'Untamed wilderness with glaciers, mountains, and extraordinary landscapes.',
    key_attributes: ['Adventure', 'Nature', 'Hiking', 'Wildlife', 'Remote'],
    travel_styles: ['adventure', 'eco', 'solo'],
    best_time_to_visit: 'November to March',
    average_budget: '$80-200/day',
    currency: 'ARS',
    language: 'Spanish',
    featured: true,
    rating: 4.9,
    reviews_count: 1567,
  },
];

const travelGuides = [
  {
    title: 'Ultimate Guide to Santorini Sunsets',
    slug: 'santorini-sunsets-guide',
    subtitle: 'The best spots to catch the famous Santorini sunset',
    content: `# The Magic of Santorini Sunsets

Santorini is world-renowned for its spectacular sunsets. The unique geography of the island, with its caldera views and white-washed buildings, creates the perfect backdrop for nature's nightly show.

## Best Viewing Spots

### 1. Oia Castle Ruins
The most famous spot, offering panoramic views of the sun sinking into the Aegean Sea. Arrive early as it gets crowded!

### 2. Santo Wines Winery
Enjoy your sunset with a glass of local Assyrtiko wine. The terraced seating provides unobstructed views.

### 3. Skaros Rock
For a more adventurous option, hike to this ancient fortress for a 360-degree view.

## Tips for the Perfect Experience
- Arrive at least 1 hour before sunset
- Bring a jacket - it can get windy
- Book sunset dinner reservations weeks in advance
- Consider a catamaran cruise for a unique perspective`,
    excerpt: "From Oia's famous viewpoint to hidden gems, discover where to watch the world's most photographed sunset.",
    categories: ['Photography', 'Romance', 'Nature'],
    travel_style: 'romantic',
    difficulty_level: 'Easy',
    duration: '1 day',
    reading_time: 8,
    featured: true,
  },
  {
    title: 'Hidden Temples of Kyoto',
    slug: 'kyoto-hidden-temples',
    subtitle: 'Beyond the tourist crowds to serene spiritual spaces',
    content: `# Discovering Kyoto's Secret Temples

While Kinkaku-ji and Fushimi Inari draw millions, Kyoto hides countless peaceful temples where you can experience authentic Japanese spirituality.

## Our Top Hidden Temple Picks

### 1. Shisen-do Temple
A poet's retreat with one of Kyoto's most beautiful garden views. The sound of the shishi-odoshi (deer scarer) creates a meditative atmosphere.

### 2. Enko-ji Temple
Known for its stunning autumn colors and raked gravel gardens. The view from the tatami room is unforgettable.

### 3. Tofuku-ji's Sub-temples
While the main temple is popular, the surrounding sub-temples offer peaceful zen gardens without the crowds.

## Best Time to Visit
- Early morning (7-8 AM) before tour groups arrive
- Weekdays during shoulder season (October, November)
- During rainy days when crowds thin out`,
    excerpt: 'Step off the beaten path to find tranquil temples where you can experience authentic Japanese spirituality.',
    categories: ['Culture', 'Spirituality', 'History'],
    travel_style: 'cultural',
    difficulty_level: 'Easy',
    duration: '2 days',
    reading_time: 12,
    featured: true,
  },
  {
    title: 'Adrenaline Rush in Queenstown',
    slug: 'queenstown-adventure-guide',
    subtitle: 'The ultimate adventure sports bucket list',
    content: `# Conquering Fear in the Adventure Capital

Queenstown isn't called the adventure capital of the world for nothing. This comprehensive guide covers everything from bungee jumping to jet boating.

## Must-Do Adventures

### Bungee Jumping
- **Kawarau Bridge**: The birthplace of commercial bungee. 43 meters of pure adrenaline.
- **Nevis Bungy**: For the truly brave - 134 meters, New Zealand's highest bungy.

### Skydiving
Fall from 15,000 feet with views of The Remarkables, Lake Wakatipu, and beyond. Tandem jumps available for beginners.

### Jet Boating
Experience the Shotover Jet - spinning at high speed just inches from canyon walls.

## Safety First
All operators are certified and have impeccable safety records. Follow all instructions carefully.`,
    excerpt: "From bungee to skydiving, here's your complete guide to the world's adventure capital.",
    categories: ['Adventure', 'Sports', 'Outdoor'],
    travel_style: 'adventure',
    difficulty_level: 'Challenging',
    duration: '3 days',
    reading_time: 10,
    featured: true,
  },
  {
    title: 'Bali Wellness Retreat Guide',
    slug: 'bali-wellness-guide',
    subtitle: 'Transform your mind, body, and soul',
    content: `# Finding Peace in Bali

Bali has become a global wellness destination, offering everything from yoga retreats to traditional healing ceremonies.

## Top Wellness Experiences

### Yoga Retreats
- **Ubud**: The spiritual heart of Bali with countless yoga studios
- **The Yoga Barn**: Daily classes for all levels
- **Fivelements**: Luxury wellness resort with Balinese healing

### Traditional Healing
- Balinese massage and spa treatments
- Melukat water purification ceremonies
- Energy healing with local Balian (traditional healers)

### Wellness Activities
- Sunrise yoga at rice terraces
- Sound healing sessions
- Meditation at ancient temples

## Best Areas for Wellness
- **Ubud**: Spiritual and cultural heart
- **Canggu**: Modern wellness with beach vibes
- **Sidemen**: Rural tranquility`,
    excerpt: "Your complete guide to Bali's best yoga retreats, spas, and spiritual experiences.",
    categories: ['Wellness', 'Spirituality', 'Relaxation'],
    travel_style: 'relaxation',
    difficulty_level: 'Easy',
    duration: '7 days',
    reading_time: 11,
    featured: true,
  },
];

const testimonials = [
  {
    name: 'Sarah & Michael',
    location: 'New York, USA',
    quote: "TravelMuse transformed our honeymoon planning! The AI recommendations were spot-on, suggesting hidden gems in Santorini we never would have found on our own.",
    rating: 5,
    trip_type: 'Honeymoon',
    destination: 'Santorini, Greece',
  },
  {
    name: 'James Chen',
    location: 'Singapore',
    quote: "As a solo traveler, I was nervous about planning my first trip to Japan. TravelMuse's personalized itinerary made everything seamless and introduced me to experiences I'll treasure forever.",
    rating: 5,
    trip_type: 'Solo Adventure',
    destination: 'Kyoto, Japan',
  },
  {
    name: 'Emma Williams',
    location: 'London, UK',
    quote: "The personalization is incredible. It felt like having a travel expert who truly understood what our family needed. Our kids still talk about the Queenstown adventures!",
    rating: 5,
    trip_type: 'Family Vacation',
    destination: 'Queenstown, New Zealand',
  },
  {
    name: 'Carlos Rodriguez',
    location: 'Barcelona, Spain',
    quote: 'I\'ve used many travel platforms, but TravelMuse\'s AI truly understands the difference between "adventure" and "extreme adventure." Finally, recommendations that match my style!',
    rating: 5,
    trip_type: 'Adventure Trip',
    destination: 'Patagonia, Argentina',
  },
];

// Helper function to create entries
async function createEntry(contentTypeUid, entryData) {
  try {
    const entry = await stack
      .contentType(contentTypeUid)
      .entry()
      .create({ entry: entryData });
    
    console.log(`  ✅ Created ${contentTypeUid}: ${entryData.title || entryData.name}`);
    return entry;
  } catch (error) {
    if (error.message?.includes('already exists')) {
      console.log(`  ⏭️  Skipped ${contentTypeUid}: ${entryData.title || entryData.name} (already exists)`);
    } else {
      console.error(`  ❌ Failed to create ${contentTypeUid}: ${entryData.title || entryData.name}`);
      console.error(`     Error: ${error.message}`);
    }
    return null;
  }
}

// Main seed function
async function seedContent() {
  console.log('\n🌱 Starting content seeding...\n');

  // Seed Destinations
  console.log('📍 Creating destinations...');
  for (const destination of destinations) {
    await createEntry('destination', destination);
  }

  // Seed Travel Guides
  console.log('\n📖 Creating travel guides...');
  for (const guide of travelGuides) {
    await createEntry('travel_guide', guide);
  }

  // Seed Testimonials
  console.log('\n💬 Creating testimonials...');
  for (const testimonial of testimonials) {
    await createEntry('testimonial', testimonial);
  }

  console.log('\n✨ Content seeding completed!\n');
  console.log('Next steps:');
  console.log('1. Review your content in Contentstack');
  console.log('2. Add images to your entries using the asset manager');
  console.log('3. Publish your entries to make them live');
  console.log('4. Set up Entry Variants for Personalization\n');
}

// Run the seed
seedContent().catch(console.error);
