#!/usr/bin/env node

/**
 * TravelMuse - Contentstack Personalize Setup Script
 * 
 * This script sets up Personalize with:
 * 1. Custom Attributes for user segmentation
 * 2. Segmented Experiences for personalized content
 * 3. Custom Events for tracking
 * 
 * NOTE: Audiences need to be created manually in the dashboard due to complex API format.
 * 
 * Reference: https://www.contentstack.com/docs/developers/apis/personalize-management-api
 */

import dotenv from 'dotenv';
dotenv.config();

const {
  CONTENTSTACK_USER_AUTHTOKEN,
  PERSONALIZE_PROJECT_UID,
  CONTENTSTACK_REGION = 'us',
} = process.env;

if (!CONTENTSTACK_USER_AUTHTOKEN || !PERSONALIZE_PROJECT_UID) {
  console.error('❌ Missing required environment variables!');
  console.log('\nRequired:');
  console.log('  - CONTENTSTACK_USER_AUTHTOKEN');
  console.log('  - PERSONALIZE_PROJECT_UID');
  process.exit(1);
}

// Personalize API base URL based on region
const PERSONALIZE_API_BASE = CONTENTSTACK_REGION === 'eu' 
  ? 'https://eu-personalize-api.contentstack.com'
  : 'https://personalize-api.contentstack.com';

// Common headers for Personalize API
const headers = {
  'Content-Type': 'application/json',
  'authtoken': CONTENTSTACK_USER_AUTHTOKEN,
  'x-project-uid': PERSONALIZE_PROJECT_UID,
};

// Helper function for API requests
async function personalizeRequest(method, endpoint, body = null) {
  const url = `${PERSONALIZE_API_BASE}${endpoint}`;
  const options = { method, headers };
  
  if (body) {
    options.body = JSON.stringify(body);
  }

  const response = await fetch(url, options);
  const text = await response.text();
  
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    data = { message: text };
  }
  
  return { ok: response.ok, status: response.status, data };
}

// ==========================================
// ATTRIBUTES
// ==========================================

const attributes = [
  { key: 'travel_style', name: 'Travel Style', description: 'The preferred travel style of the visitor' },
  { key: 'budget_range', name: 'Budget Range', description: 'The budget preference of the visitor' },
  { key: 'trip_duration', name: 'Trip Duration', description: 'Preferred trip length' },
  { key: 'interests', name: 'Interests', description: 'Travel interests like beaches, mountains, culture' },
  { key: 'companion_type', name: 'Companion Type', description: 'Who the visitor travels with' },
];

async function createAttributes() {
  console.log('📊 Step 1: Creating Attributes...\n');
  let created = 0, existing = 0;
  
  for (const attr of attributes) {
    const { ok, data } = await personalizeRequest('POST', '/attributes', attr);
    if (ok) {
      console.log(`  ✅ Created: ${attr.name}`);
      created++;
    } else if (data?.message?.includes('key') || data?.errors?.key) {
      console.log(`  ⏭️  Exists: ${attr.name}`);
      existing++;
    } else {
      console.log(`  ❌ Failed: ${attr.name}`);
    }
  }
  
  return { created, existing };
}

// ==========================================
// EXPERIENCES
// ==========================================

const experiences = [
  {
    name: 'Homepage Hero Personalization',
    description: 'Personalized hero section based on travel preferences',
    __type: 'SEGMENTED',
  },
  {
    name: 'Destination Recommendations',
    description: 'Show personalized destination recommendations based on travel style',
    __type: 'SEGMENTED',
  },
  {
    name: 'Guide Recommendations',
    description: 'Personalized travel guide recommendations',
    __type: 'SEGMENTED',
  },
];

async function createExperiences() {
  console.log('\n🎨 Step 2: Creating Experiences...\n');
  let created = 0, existing = 0;
  
  for (const exp of experiences) {
    const { ok, data } = await personalizeRequest('POST', '/experiences', exp);
    if (ok) {
      console.log(`  ✅ Created: ${exp.name} (shortUid: ${data.shortUid})`);
      created++;
    } else if (data?.message?.includes('name') || data?.errors?.name) {
      console.log(`  ⏭️  Exists: ${exp.name}`);
      existing++;
    } else {
      console.log(`  ❌ Failed: ${exp.name}`);
    }
  }
  
  return { created, existing };
}

// ==========================================
// EVENTS
// ==========================================

const events = [
  { key: 'destination_view', description: 'User viewed a destination page' },
  { key: 'guide_read', description: 'User read a travel guide' },
  { key: 'itinerary_saved', description: 'User saved an itinerary' },
  { key: 'preference_set', description: 'User set their travel preferences' },
  { key: 'cta_click', description: 'User clicked a call-to-action' },
];

async function createEvents() {
  console.log('\n📈 Step 3: Creating Events...\n');
  let created = 0, existing = 0;
  
  for (const event of events) {
    const { ok, data } = await personalizeRequest('POST', '/events', event);
    if (ok) {
      console.log(`  ✅ Created: ${event.key}`);
      created++;
    } else if (data?.message?.includes('key') || data?.errors?.key) {
      console.log(`  ⏭️  Exists: ${event.key}`);
      existing++;
    } else {
      console.log(`  ❌ Failed: ${event.key}`);
    }
  }
  
  return { created, existing };
}

// ==========================================
// SUMMARY
// ==========================================

async function fetchSummary() {
  const [attrsRes, audsRes, expsRes, eventsRes] = await Promise.all([
    personalizeRequest('GET', '/attributes'),
    personalizeRequest('GET', '/audiences'),
    personalizeRequest('GET', '/experiences'),
    personalizeRequest('GET', '/events'),
  ]);
  
  const customAttrs = (attrsRes.data || []).filter(a => a.__type === 'CUSTOM');
  const audiences = audsRes.data || [];
  const exps = expsRes.data || [];
  const evts = eventsRes.data || [];
  
  return { customAttrs, audiences, exps, evts };
}

// ==========================================
// MAIN
// ==========================================

async function main() {
  console.log('\n🎯 TravelMuse - Contentstack Personalize Setup\n');
  console.log('═'.repeat(55));
  console.log(`\n  Project UID: ${PERSONALIZE_PROJECT_UID}`);
  console.log(`  API Base:    ${PERSONALIZE_API_BASE}\n`);
  console.log('═'.repeat(55));

  // Create resources
  await createAttributes();
  await createExperiences();
  await createEvents();

  // Fetch final summary
  console.log('\n🔍 Fetching final summary...\n');
  const { customAttrs, audiences, exps, evts } = await fetchSummary();

  // Print summary
  console.log('═'.repeat(55));
  console.log('\n✨ SETUP COMPLETE!\n');
  console.log('═'.repeat(55));
  
  console.log('\n📊 Attributes (Custom):', customAttrs.length);
  customAttrs.forEach(a => console.log(`   • ${a.name} (key: ${a.key})`));
  
  console.log('\n👥 Audiences:', audiences.length);
  if (audiences.length > 0) {
    audiences.forEach(a => console.log(`   • ${a.name}`));
  } else {
    console.log('   ⚠️  No audiences - create manually in dashboard');
  }
  
  console.log('\n🎨 Experiences:', exps.length);
  exps.forEach(e => console.log(`   • ${e.name} (shortUid: ${e.shortUid}, status: ${e.status})`));
  
  console.log('\n📈 Events:', evts.length);
  evts.forEach(e => console.log(`   • ${e.key}`));

  // Next steps
  console.log('\n' + '═'.repeat(55));
  console.log('\n📌 NEXT STEPS:\n');
  
  if (audiences.length === 0) {
    console.log('1️⃣  CREATE AUDIENCES (Required for variants)\n');
    console.log('   Go to: Personalize → Audiences → Create Audience');
    console.log('   Create these audiences using the custom attributes:\n');
    console.log('   • Adventure Seekers: travel_style = "adventure"');
    console.log('   • Relaxation Lovers: travel_style = "relaxation"');
    console.log('   • Cultural Explorers: travel_style = "cultural"');
    console.log('   • Luxury Travelers: travel_style = "luxury"');
    console.log('   • Budget Backpackers: budget_range = "budget"');
    console.log('   • Family Vacationers: companion_type = "family"');
    console.log('   • Solo Wanderers: companion_type = "solo"');
    console.log();
  }
  
  console.log('2️⃣  ADD VARIANTS TO EXPERIENCES\n');
  console.log('   Go to: Personalize → Experiences → Select Experience');
  console.log('   Click "Add Variant" and assign audiences\n');
  
  console.log('3️⃣  CREATE ENTRY VARIANTS IN CMS\n');
  console.log('   Go to: Entries → Select Entry → Variants dropdown');
  console.log('   Create content variations for each variant\n');
  
  console.log('4️⃣  ACTIVATE EXPERIENCES\n');
  console.log('   Click "Activate" on each experience when ready\n');

  console.log('═'.repeat(55));
  console.log('\n🔗 Personalize Dashboard:');
  console.log('   https://app.contentstack.com/personalize\n');
}

main().catch(console.error);
