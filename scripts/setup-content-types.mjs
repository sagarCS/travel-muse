#!/usr/bin/env node

/**
 * TravelMuse - Contentstack Content Type Setup Script
 * 
 * This script creates the necessary content types in your Contentstack stack.
 * Run this BEFORE running the seed script.
 * 
 * Usage: npm run setup-contentstack
 * 
 * Required environment variables:
 * - CONTENTSTACK_API_KEY
 * - CONTENTSTACK_MANAGEMENT_TOKEN
 */

import contentstackManagement from '@contentstack/management';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const {
  CONTENTSTACK_API_KEY,
  CONTENTSTACK_MANAGEMENT_TOKEN,
} = process.env;

if (!CONTENTSTACK_API_KEY || !CONTENTSTACK_MANAGEMENT_TOKEN) {
  console.error('❌ Missing required environment variables!');
  console.log('\nPlease set the following in your .env file:');
  console.log('  - CONTENTSTACK_API_KEY');
  console.log('  - CONTENTSTACK_MANAGEMENT_TOKEN');
  process.exit(1);
}

// Initialize Contentstack Management SDK
const client = contentstackManagement.client();

const stack = client.stack({
  api_key: CONTENTSTACK_API_KEY,
  management_token: CONTENTSTACK_MANAGEMENT_TOKEN,
});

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
        { display_name: 'Gallery', uid: 'gallery', data_type: 'file', multiple: true },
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
      options: {
        title: 'title',
        singleton: false,
        sub_title: ['country'],
        url_pattern: '/destinations/:slug',
      },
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
        { display_name: 'Destination', uid: 'destination', data_type: 'reference', reference_to: ['destination'] },
        { display_name: 'Categories', uid: 'categories', data_type: 'text', multiple: true },
        { display_name: 'Travel Style', uid: 'travel_style', data_type: 'text' },
        { display_name: 'Difficulty Level', uid: 'difficulty_level', data_type: 'text' },
        { display_name: 'Duration', uid: 'duration', data_type: 'text' },
        { display_name: 'Reading Time', uid: 'reading_time', data_type: 'number' },
        { display_name: 'Featured', uid: 'featured', data_type: 'boolean' },
        { display_name: 'Published Date', uid: 'published_date', data_type: 'isodate' },
      ],
      options: {
        title: 'title',
        singleton: false,
        sub_title: ['subtitle'],
        url_pattern: '/guides/:slug',
      },
    },
  },
  {
    content_type: {
      title: 'Activity',
      uid: 'activity',
      schema: [
        { display_name: 'Title', uid: 'title', data_type: 'text', mandatory: true },
        { display_name: 'Slug', uid: 'slug', data_type: 'text', mandatory: true, unique: true },
        { display_name: 'Description', uid: 'description', data_type: 'text', field_metadata: { multiline: true } },
        { display_name: 'Short Description', uid: 'short_description', data_type: 'text' },
        { display_name: 'Image', uid: 'image', data_type: 'file' },
        { display_name: 'Destination', uid: 'destination', data_type: 'reference', reference_to: ['destination'] },
        { display_name: 'Category', uid: 'category', data_type: 'text' },
        { display_name: 'Price Range', uid: 'price_range', data_type: 'text' },
        { display_name: 'Duration', uid: 'duration', data_type: 'text' },
        { display_name: 'Difficulty', uid: 'difficulty', data_type: 'text' },
        { display_name: 'Best Time', uid: 'best_time', data_type: 'text' },
        { display_name: 'Included', uid: 'included', data_type: 'text', multiple: true },
        { display_name: 'Highlights', uid: 'highlights', data_type: 'text', multiple: true },
        { display_name: 'Rating', uid: 'rating', data_type: 'number' },
        { display_name: 'Reviews Count', uid: 'reviews_count', data_type: 'number' },
      ],
      options: {
        title: 'title',
        singleton: false,
        url_pattern: '/activities/:slug',
      },
    },
  },
  {
    content_type: {
      title: 'Accommodation',
      uid: 'accommodation',
      schema: [
        { display_name: 'Title', uid: 'title', data_type: 'text', mandatory: true },
        { display_name: 'Slug', uid: 'slug', data_type: 'text', mandatory: true, unique: true },
        { display_name: 'Description', uid: 'description', data_type: 'text', field_metadata: { multiline: true } },
        { display_name: 'Type', uid: 'type', data_type: 'text' },
        { display_name: 'Destination', uid: 'destination', data_type: 'reference', reference_to: ['destination'] },
        { display_name: 'Images', uid: 'images', data_type: 'file', multiple: true },
        { display_name: 'Amenities', uid: 'amenities', data_type: 'text', multiple: true },
        { display_name: 'Price Per Night', uid: 'price_per_night', data_type: 'number' },
        { display_name: 'Currency', uid: 'currency', data_type: 'text' },
        { display_name: 'Rating', uid: 'rating', data_type: 'number' },
        { display_name: 'Reviews Count', uid: 'reviews_count', data_type: 'number' },
        { display_name: 'Address', uid: 'address', data_type: 'text' },
      ],
      options: {
        title: 'title',
        singleton: false,
        url_pattern: '/accommodations/:slug',
      },
    },
  },
  {
    content_type: {
      title: 'Itinerary',
      uid: 'itinerary',
      schema: [
        { display_name: 'Title', uid: 'title', data_type: 'text', mandatory: true },
        { display_name: 'Slug', uid: 'slug', data_type: 'text', mandatory: true, unique: true },
        { display_name: 'Description', uid: 'description', data_type: 'text', field_metadata: { multiline: true } },
        { display_name: 'Hero Image', uid: 'hero_image', data_type: 'file' },
        { display_name: 'Destination', uid: 'destination', data_type: 'reference', reference_to: ['destination'] },
        { display_name: 'Duration Days', uid: 'duration_days', data_type: 'number' },
        { display_name: 'Travel Style', uid: 'travel_style', data_type: 'text' },
        { display_name: 'Budget Range', uid: 'budget_range', data_type: 'text' },
        { display_name: 'Best For', uid: 'best_for', data_type: 'text', multiple: true },
        { display_name: 'Included', uid: 'included', data_type: 'text', multiple: true },
        { display_name: 'Not Included', uid: 'not_included', data_type: 'text', multiple: true },
        { display_name: 'Tips', uid: 'tips', data_type: 'text', multiple: true },
      ],
      options: {
        title: 'title',
        singleton: false,
        url_pattern: '/itineraries/:slug',
      },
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
        { display_name: 'Destination', uid: 'destination', data_type: 'text' },
      ],
      options: {
        title: 'name',
        singleton: false,
      },
    },
  },
  {
    content_type: {
      title: 'Author',
      uid: 'author',
      schema: [
        { display_name: 'Name', uid: 'name', data_type: 'text', mandatory: true },
        { display_name: 'Bio', uid: 'bio', data_type: 'text', field_metadata: { multiline: true } },
        { display_name: 'Avatar', uid: 'avatar', data_type: 'file' },
        { display_name: 'Instagram', uid: 'instagram', data_type: 'text' },
        { display_name: 'Twitter', uid: 'twitter', data_type: 'text' },
        { display_name: 'Website', uid: 'website', data_type: 'text' },
      ],
      options: {
        title: 'name',
        singleton: false,
      },
    },
  },
];

// Helper function to create content type
async function createContentType(contentTypeData) {
  try {
    const contentType = await stack.contentType().create(contentTypeData);
    console.log(`  ✅ Created content type: ${contentTypeData.content_type.title}`);
    return contentType;
  } catch (error) {
    if (error.message?.includes('already exists') || error.error_code === 115) {
      console.log(`  ⏭️  Skipped: ${contentTypeData.content_type.title} (already exists)`);
    } else {
      console.error(`  ❌ Failed to create: ${contentTypeData.content_type.title}`);
      console.error(`     Error: ${error.message || error}`);
    }
    return null;
  }
}

// Main setup function
async function setupContentTypes() {
  console.log('\n🏗️  Setting up Contentstack content types...\n');

  for (const contentTypeData of contentTypes) {
    await createContentType(contentTypeData);
  }

  console.log('\n✨ Content type setup completed!\n');
  console.log('Next steps:');
  console.log('1. Review your content types in Contentstack');
  console.log('2. Set up Personalize project and create Experiences');
  console.log('3. Run "npm run seed" to populate sample content');
  console.log('4. Create Entry Variants for personalized content\n');
}

// Run the setup
setupContentTypes().catch(console.error);
