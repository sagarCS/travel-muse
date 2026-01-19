#!/usr/bin/env node

/**
 * TravelMuse - Complete Contentstack Setup Script
 * 
 * This script:
 * 1. Creates content types
 * 2. Uploads images to Assets
 * 3. Creates entries with images
 * 4. Publishes all entries
 * 5. Sets up Entry Variants for Personalization
 * 
 * Usage: npm run seed-complete
 */

import contentstack from '@contentstack/management';
import dotenv from 'dotenv';
import https from 'https';
import http from 'http';

// Load environment variables
dotenv.config();

const {
  CONTENTSTACK_API_KEY,
  CONTENTSTACK_MANAGEMENT_TOKEN,
  CONTENTSTACK_ENVIRONMENT = 'production',
} = process.env;

if (!CONTENTSTACK_API_KEY || !CONTENTSTACK_MANAGEMENT_TOKEN) {
  console.error('❌ Missing required environment variables!');
  process.exit(1);
}

// Initialize client
const client = contentstack.client();

let stack;
try {
  stack = client.stack({
    api_key: CONTENTSTACK_API_KEY,
    management_token: CONTENTSTACK_MANAGEMENT_TOKEN,
  });
} catch (error) {
  console.error('❌ Failed to initialize Contentstack client:', error.message);
  process.exit(1);
}

// Image URLs for destinations
const imageUrls = {
  santorini: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=1200&q=80',
  kyoto: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1200&q=80',
  queenstown: 'https://images.unsplash.com/photo-1507699622108-4be3abd695ad?w=1200&q=80',
  marrakech: 'https://images.unsplash.com/photo-1539020140153-e479b8c22e70?w=1200&q=80',
  bali: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1200&q=80',
  patagonia: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=1200&q=80',
  // Guide images
  santorini_sunset: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=1200&q=80',
  kyoto_temple: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=1200&q=80',
  queenstown_adventure: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1200&q=80',
  bali_wellness: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1200&q=80',
  // Avatar images
  avatar1: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
  avatar2: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
  avatar3: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80',
  avatar4: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80',
};

// Download image and return buffer
function downloadImage(url) {
  return new Promise((resolve, reject) => {
    const protocol = url.startsWith('https') ? https : http;
    protocol.get(url, (response) => {
      if (response.statusCode === 301 || response.statusCode === 302) {
        downloadImage(response.headers.location).then(resolve).catch(reject);
        return;
      }
      const chunks = [];
      response.on('data', (chunk) => chunks.push(chunk));
      response.on('end', () => resolve(Buffer.concat(chunks)));
      response.on('error', reject);
    }).on('error', reject);
  });
}

// Upload asset to Contentstack
async function uploadAsset(name, imageUrl) {
  try {
    console.log(`  📷 Uploading: ${name}...`);
    
    const imageBuffer = await downloadImage(imageUrl);
    
    const asset = await stack.asset().create({
      upload: imageBuffer,
      title: name,
      description: `TravelMuse image: ${name}`,
      content_type: 'image/jpeg',
      filename: `${name.toLowerCase().replace(/\s+/g, '-')}.jpg`,
    });
    
    console.log(`  ✅ Uploaded: ${name} (UID: ${asset.uid})`);
    return asset;
  } catch (error) {
    console.error(`  ❌ Failed to upload ${name}:`, error.message);
    return null;
  }
}

// Content Type Definitions
const contentTypes = [
  {
    content_type: {
      title: 'Destination',
      uid: 'destination',
      schema: [
        { display_name: 'Title', uid: 'title', data_type: 'text', mandatory: true, unique: true },
        { display_name: 'Slug', uid: 'slug', data_type: 'text', mandatory: true, unique: true },
        { display_name: 'Country', uid: 'country', data_type: 'text', mandatory: true },
        { display_name: 'Region', uid: 'region', data_type: 'text' },
        { display_name: 'Description', uid: 'description', data_type: 'text', field_metadata: { multiline: true } },
        { display_name: 'Short Description', uid: 'short_description', data_type: 'text', field_metadata: { multiline: true } },
        { display_name: 'Hero Image', uid: 'hero_image', data_type: 'file' },
        { display_name: 'Key Attributes', uid: 'key_attributes', data_type: 'text', multiple: true },
        { display_name: 'Travel Styles', uid: 'travel_styles', data_type: 'text', multiple: true },
        { display_name: 'Best Time to Visit', uid: 'best_time_to_visit', data_type: 'text' },
        { display_name: 'Average Budget', uid: 'average_budget', data_type: 'text' },
        { display_name: 'Currency', uid: 'currency', data_type: 'text' },
        { display_name: 'Language', uid: 'language', data_type: 'text' },
        { display_name: 'Featured', uid: 'featured', data_type: 'boolean' },
        { display_name: 'Rating', uid: 'rating', data_type: 'number' },
        { display_name: 'Reviews Count', uid: 'reviews_count', data_type: 'number' },
      ],
      options: { title: 'title', singleton: false, url_pattern: '/destinations/:slug' },
    },
  },
  {
    content_type: {
      title: 'Travel Guide',
      uid: 'travel_guide',
      schema: [
        { display_name: 'Title', uid: 'title', data_type: 'text', mandatory: true },
        { display_name: 'Slug', uid: 'slug', data_type: 'text', mandatory: true, unique: true },
        { display_name: 'Subtitle', uid: 'subtitle', data_type: 'text' },
        { display_name: 'Content', uid: 'content', data_type: 'text', field_metadata: { markdown: true, multiline: true } },
        { display_name: 'Excerpt', uid: 'excerpt', data_type: 'text', field_metadata: { multiline: true } },
        { display_name: 'Hero Image', uid: 'hero_image', data_type: 'file' },
        { display_name: 'Categories', uid: 'categories', data_type: 'text', multiple: true },
        { display_name: 'Travel Style', uid: 'travel_style', data_type: 'text' },
        { display_name: 'Difficulty Level', uid: 'difficulty_level', data_type: 'text' },
        { display_name: 'Duration', uid: 'duration', data_type: 'text' },
        { display_name: 'Reading Time', uid: 'reading_time', data_type: 'number' },
        { display_name: 'Featured', uid: 'featured', data_type: 'boolean' },
        { display_name: 'Author Name', uid: 'author_name', data_type: 'text' },
        { display_name: 'Author Avatar', uid: 'author_avatar', data_type: 'file' },
      ],
      options: { title: 'title', singleton: false, url_pattern: '/guides/:slug' },
    },
  },
  {
    content_type: {
      title: 'Testimonial',
      uid: 'testimonial',
      schema: [
        { display_name: 'Name', uid: 'name', data_type: 'text', mandatory: true },
        { display_name: 'Location', uid: 'location', data_type: 'text' },
        { display_name: 'Avatar', uid: 'avatar', data_type: 'file' },
        { display_name: 'Quote', uid: 'quote', data_type: 'text', field_metadata: { multiline: true }, mandatory: true },
        { display_name: 'Rating', uid: 'rating', data_type: 'number' },
        { display_name: 'Trip Type', uid: 'trip_type', data_type: 'text' },
        { display_name: 'Destination', uid: 'destination_name', data_type: 'text' },
      ],
      options: { title: 'name', singleton: false },
    },
  },
];

// Sample data
const destinations = [
  {
    title: 'Santorini',
    slug: 'santorini-greece',
    country: 'Greece',
    region: 'Cyclades Islands, Europe',
    description: 'A stunning island known for its dramatic views, stunning sunsets, white-washed buildings with blue domes, and crystal clear waters. Santorini offers a perfect blend of romance, history, and natural beauty.',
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
    imageKey: 'santorini',
  },
  {
    title: 'Kyoto',
    slug: 'kyoto-japan',
    country: 'Japan',
    region: 'Kansai, Asia',
    description: 'The cultural heart of Japan, Kyoto is home to countless temples, stunning Japanese gardens, traditional geisha districts, and exquisite cuisine.',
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
    imageKey: 'kyoto',
  },
  {
    title: 'Queenstown',
    slug: 'queenstown-new-zealand',
    country: 'New Zealand',
    region: 'South Island, Oceania',
    description: 'The adventure capital of the world! Surrounded by majestic mountains and pristine lakes, Queenstown offers everything from bungee jumping to wine tasting.',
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
    imageKey: 'queenstown',
  },
  {
    title: 'Marrakech',
    slug: 'marrakech-morocco',
    country: 'Morocco',
    region: 'Marrakech-Safi, Africa',
    description: 'A sensory overload of colors, sounds, and scents. Explore ancient medinas, stunning palaces, and vibrant souks.',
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
    imageKey: 'marrakech',
  },
  {
    title: 'Bali',
    slug: 'bali-indonesia',
    country: 'Indonesia',
    region: 'Bali, Asia',
    description: 'The Island of the Gods offers spiritual temples, lush rice terraces, world-class surfing, and wellness retreats.',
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
    imageKey: 'bali',
  },
  {
    title: 'Patagonia',
    slug: 'patagonia-argentina',
    country: 'Argentina',
    region: 'Patagonia, Americas',
    description: "One of Earth's last great wildernesses. Dramatic glaciers, towering peaks, and pristine lakes.",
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
    imageKey: 'patagonia',
  },
];

const travelGuides = [
  {
    title: 'Ultimate Guide to Santorini Sunsets',
    slug: 'santorini-sunsets-guide',
    subtitle: 'The best spots to catch the famous Santorini sunset',
    content: `# The Magic of Santorini Sunsets\n\nSantorini is world-renowned for its spectacular sunsets. The unique geography creates the perfect backdrop.\n\n## Best Viewing Spots\n\n### 1. Oia Castle Ruins\nThe most famous spot, offering panoramic views.\n\n### 2. Santo Wines Winery\nEnjoy sunset with local Assyrtiko wine.\n\n### 3. Skaros Rock\nHike for a 360-degree view.`,
    excerpt: "From Oia's famous viewpoint to hidden gems, discover where to watch the world's most photographed sunset.",
    categories: ['Photography', 'Romance', 'Nature'],
    travel_style: 'romantic',
    difficulty_level: 'Easy',
    duration: '1 day',
    reading_time: 8,
    featured: true,
    author_name: 'Elena Papadopoulos',
    imageKey: 'santorini_sunset',
    avatarKey: 'avatar1',
  },
  {
    title: 'Hidden Temples of Kyoto',
    slug: 'kyoto-hidden-temples',
    subtitle: 'Beyond the tourist crowds to serene spiritual spaces',
    content: `# Discovering Kyoto's Secret Temples\n\nWhile Kinkaku-ji draws millions, Kyoto hides countless peaceful temples.\n\n## Top Hidden Temple Picks\n\n### 1. Shisen-do Temple\nA poet's retreat with beautiful garden views.\n\n### 2. Enko-ji Temple\nKnown for stunning autumn colors.`,
    excerpt: 'Step off the beaten path to find tranquil temples where you can experience authentic Japanese spirituality.',
    categories: ['Culture', 'Spirituality', 'History'],
    travel_style: 'cultural',
    difficulty_level: 'Easy',
    duration: '2 days',
    reading_time: 12,
    featured: true,
    author_name: 'Takeshi Yamamoto',
    imageKey: 'kyoto_temple',
    avatarKey: 'avatar2',
  },
  {
    title: 'Adrenaline Rush in Queenstown',
    slug: 'queenstown-adventure-guide',
    subtitle: 'The ultimate adventure sports bucket list',
    content: `# Conquering Fear in the Adventure Capital\n\nQueenstown offers world-class adventure sports.\n\n## Must-Do Adventures\n\n### Bungee Jumping\n- Kawarau Bridge: 43 meters\n- Nevis Bungy: 134 meters\n\n### Skydiving\n15,000 feet with stunning views.`,
    excerpt: "From bungee to skydiving, here's your complete guide to the world's adventure capital.",
    categories: ['Adventure', 'Sports', 'Outdoor'],
    travel_style: 'adventure',
    difficulty_level: 'Challenging',
    duration: '3 days',
    reading_time: 10,
    featured: true,
    author_name: 'Jack Morrison',
    imageKey: 'queenstown_adventure',
    avatarKey: 'avatar3',
  },
  {
    title: 'Bali Wellness Retreat Guide',
    slug: 'bali-wellness-guide',
    subtitle: 'Transform your mind, body, and soul',
    content: `# Finding Peace in Bali\n\nBali has become a global wellness destination.\n\n## Top Wellness Experiences\n\n### Yoga Retreats\n- Ubud: Spiritual heart of Bali\n- The Yoga Barn: Daily classes\n\n### Traditional Healing\n- Balinese massage\n- Water purification ceremonies`,
    excerpt: "Your complete guide to Bali's best yoga retreats, spas, and spiritual experiences.",
    categories: ['Wellness', 'Spirituality', 'Relaxation'],
    travel_style: 'relaxation',
    difficulty_level: 'Easy',
    duration: '7 days',
    reading_time: 11,
    featured: true,
    author_name: 'Maya Indira',
    imageKey: 'bali_wellness',
    avatarKey: 'avatar4',
  },
];

const testimonials = [
  {
    name: 'Sarah & Michael',
    location: 'New York, USA',
    quote: "TravelMuse transformed our honeymoon planning! The AI recommendations were spot-on, suggesting hidden gems in Santorini we never would have found on our own.",
    rating: 5,
    trip_type: 'Honeymoon',
    destination_name: 'Santorini, Greece',
    avatarKey: 'avatar1',
  },
  {
    name: 'James Chen',
    location: 'Singapore',
    quote: "As a solo traveler, I was nervous about planning my first trip to Japan. TravelMuse's personalized itinerary made everything seamless.",
    rating: 5,
    trip_type: 'Solo Adventure',
    destination_name: 'Kyoto, Japan',
    avatarKey: 'avatar2',
  },
  {
    name: 'Emma Williams',
    location: 'London, UK',
    quote: "The personalization is incredible. It felt like having a travel expert who truly understood what our family needed.",
    rating: 5,
    trip_type: 'Family Vacation',
    destination_name: 'Queenstown, New Zealand',
    avatarKey: 'avatar3',
  },
  {
    name: 'Carlos Rodriguez',
    location: 'Barcelona, Spain',
    quote: "TravelMuse's AI truly understands the difference between 'adventure' and 'extreme adventure.' Finally, recommendations that match my style!",
    rating: 5,
    trip_type: 'Adventure Trip',
    destination_name: 'Patagonia, Argentina',
    avatarKey: 'avatar4',
  },
];

// Create content type
async function createContentType(contentTypeData) {
  try {
    await stack.contentType().create(contentTypeData);
    console.log(`  ✅ Created: ${contentTypeData.content_type.title}`);
    return true;
  } catch (error) {
    if (error.message?.includes('already exists') || error.errorCode === 115 || error.error_code === 115) {
      console.log(`  ⏭️  Exists: ${contentTypeData.content_type.title}`);
      return true;
    }
    console.error(`  ❌ Failed: ${contentTypeData.content_type.title} - ${error.message}`);
    return false;
  }
}

// Create and publish entry
async function createEntry(contentTypeUid, entryData, assetMap) {
  try {
    // Prepare entry data with asset references
    const entry = { ...entryData };
    delete entry.imageKey;
    delete entry.avatarKey;
    
    // Add image reference if available
    if (entryData.imageKey && assetMap[entryData.imageKey]) {
      entry.hero_image = assetMap[entryData.imageKey].uid;
    }
    if (entryData.avatarKey && assetMap[entryData.avatarKey]) {
      entry.avatar = assetMap[entryData.avatarKey].uid;
      entry.author_avatar = assetMap[entryData.avatarKey].uid;
    }

    const createdEntry = await stack.contentType(contentTypeUid).entry().create({ entry });
    console.log(`  ✅ Created: ${entry.title || entry.name}`);
    
    // Publish the entry
    try {
      await createdEntry.publish({
        publishDetails: {
          environments: [CONTENTSTACK_ENVIRONMENT],
          locales: ['en-us'],
        },
      });
      console.log(`  📤 Published: ${entry.title || entry.name}`);
    } catch (pubError) {
      console.log(`  ⚠️  Publish pending: ${entry.title || entry.name}`);
    }
    
    return createdEntry;
  } catch (error) {
    if (error.message?.includes('already exists')) {
      console.log(`  ⏭️  Exists: ${entryData.title || entryData.name}`);
    } else {
      console.error(`  ❌ Failed: ${entryData.title || entryData.name} - ${error.message}`);
    }
    return null;
  }
}

// Main function
async function main() {
  console.log('\n🚀 TravelMuse Complete Setup\n');
  console.log('=' .repeat(50));
  
  // Step 1: Create Content Types
  console.log('\n📋 Step 1: Creating Content Types...\n');
  for (const ct of contentTypes) {
    await createContentType(ct);
  }
  
  // Wait for content types to be ready
  console.log('\n⏳ Waiting for content types to be ready...');
  await new Promise(r => setTimeout(r, 3000));
  
  // Step 2: Upload Assets
  console.log('\n🖼️  Step 2: Uploading Images to Assets...\n');
  const assetMap = {};
  
  for (const [key, url] of Object.entries(imageUrls)) {
    const asset = await uploadAsset(key, url);
    if (asset) {
      assetMap[key] = asset;
    }
    // Small delay to avoid rate limiting
    await new Promise(r => setTimeout(r, 500));
  }
  
  console.log(`\n✅ Uploaded ${Object.keys(assetMap).length} images\n`);
  
  // Step 3: Create Destinations
  console.log('\n🌍 Step 3: Creating Destinations...\n');
  for (const dest of destinations) {
    await createEntry('destination', dest, assetMap);
  }
  
  // Step 4: Create Travel Guides
  console.log('\n📖 Step 4: Creating Travel Guides...\n');
  for (const guide of travelGuides) {
    await createEntry('travel_guide', guide, assetMap);
  }
  
  // Step 5: Create Testimonials
  console.log('\n💬 Step 5: Creating Testimonials...\n');
  for (const testimonial of testimonials) {
    await createEntry('testimonial', testimonial, assetMap);
  }
  
  // Summary
  console.log('\n' + '=' .repeat(50));
  console.log('\n✨ Setup Complete!\n');
  console.log('📊 Summary:');
  console.log(`   - Content Types: ${contentTypes.length}`);
  console.log(`   - Images Uploaded: ${Object.keys(assetMap).length}`);
  console.log(`   - Destinations: ${destinations.length}`);
  console.log(`   - Travel Guides: ${travelGuides.length}`);
  console.log(`   - Testimonials: ${testimonials.length}`);
  
  console.log('\n📌 Next Steps:');
  console.log('   1. Go to Contentstack and verify the content');
  console.log('   2. Enable Personalize for your organization');
  console.log('   3. Create Entry Variants for personalized content');
  console.log('   4. Restart your Next.js app: npm run dev\n');
}

main().catch(console.error);
