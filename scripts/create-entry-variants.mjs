#!/usr/bin/env node

/**
 * TravelMuse - Create Entry Variants Script
 * 
 * This script creates entry variants for destinations and travel guides
 * to enable personalized content delivery.
 */

import dotenv from 'dotenv';
dotenv.config();

const {
  CONTENTSTACK_API_KEY,
  CONTENTSTACK_MANAGEMENT_TOKEN,
  CONTENTSTACK_ENVIRONMENT = 'development',
} = process.env;

if (!CONTENTSTACK_API_KEY || !CONTENTSTACK_MANAGEMENT_TOKEN) {
  console.error('❌ Missing required environment variables!');
  console.log('\nRequired:');
  console.log('  - CONTENTSTACK_API_KEY');
  console.log('  - CONTENTSTACK_MANAGEMENT_TOKEN');
  process.exit(1);
}

const API_BASE = 'https://api.contentstack.io/v3';

const headers = {
  'Content-Type': 'application/json',
  'api_key': CONTENTSTACK_API_KEY,
  'authorization': CONTENTSTACK_MANAGEMENT_TOKEN,
};

// Variant content modifications for each audience
const variantContent = {
  adventure: {
    emoji: '🏔️',
    prefix: 'Perfect for thrill-seekers! ',
    travel_styles: ['Adventure', 'Outdoor', 'Hiking', 'Extreme Sports'],
    guide_style: 'adventure',
  },
  relaxation: {
    emoji: '🧘',
    prefix: 'Unwind and rejuvenate at ',
    travel_styles: ['Relaxation', 'Wellness', 'Spa', 'Beach'],
    guide_style: 'relaxation',
  },
  cultural: {
    emoji: '🏛️',
    prefix: 'Immerse yourself in the rich culture of ',
    travel_styles: ['Cultural', 'Historical', 'Art', 'Heritage'],
    guide_style: 'cultural',
  },
  luxury: {
    emoji: '✨',
    prefix: 'Experience world-class luxury at ',
    travel_styles: ['Luxury', 'Premium', 'Five-Star', 'Exclusive'],
    guide_style: 'luxury',
  },
};

// Fetch all entries of a content type
async function fetchEntries(contentType) {
  try {
    const response = await fetch(
      `${API_BASE}/content_types/${contentType}/entries?environment=${CONTENTSTACK_ENVIRONMENT}`,
      { headers }
    );
    const data = await response.json();
    return data.entries || [];
  } catch (error) {
    console.error(`Error fetching ${contentType} entries:`, error.message);
    return [];
  }
}

// Get variant groups
async function getVariantGroups() {
  try {
    const response = await fetch(`${API_BASE}/variant_groups`, { headers });
    const data = await response.json();
    return data.variant_groups || [];
  } catch (error) {
    console.error('Error fetching variant groups:', error.message);
    return [];
  }
}

// Get variants within a variant group
async function getVariants(variantGroupUid) {
  try {
    const response = await fetch(
      `${API_BASE}/variant_groups/${variantGroupUid}/variants`,
      { headers }
    );
    const data = await response.json();
    return data.variants || [];
  } catch (error) {
    console.error('Error fetching variants:', error.message);
    return [];
  }
}

// Create an entry variant with correct format
async function createEntryVariant(contentType, entryUid, variantUid, variantData) {
  try {
    const response = await fetch(
      `${API_BASE}/content_types/${contentType}/entries/${entryUid}/variants/${variantUid}`,
      {
        method: 'PUT',
        headers,
        body: JSON.stringify({
          entry: {
            _variant: {
              _uid: variantUid,
            },
            ...variantData,
          },
        }),
      }
    );
    
    if (response.ok) {
      return { success: true };
    } else {
      const error = await response.json();
      return { success: false, error: error.error_message || JSON.stringify(error.errors) };
    }
  } catch (error) {
    return { success: false, error: error.message };
  }
}

// Publish entry variant
async function publishEntryVariant(contentType, entryUid, variantUid) {
  try {
    const response = await fetch(
      `${API_BASE}/content_types/${contentType}/entries/${entryUid}/variants/${variantUid}/publish`,
      {
        method: 'POST',
        headers,
        body: JSON.stringify({
          entry: {
            environments: [CONTENTSTACK_ENVIRONMENT],
            locales: ['en-us'],
          },
        }),
      }
    );
    return response.ok;
  } catch (error) {
    return false;
  }
}

// Generate variant data for a destination
function generateDestinationVariant(entry, variantType) {
  const variant = variantContent[variantType];
  if (!variant) return null;
  
  return {
    short_description: `${variant.emoji} ${variant.prefix}${entry.title}. ${entry.short_description || 'An amazing destination awaits!'}`,
    travel_styles: variant.travel_styles,
  };
}

// Generate variant data for a travel guide
function generateGuideVariant(entry, variantType) {
  const variant = variantContent[variantType];
  if (!variant) return null;
  
  return {
    subtitle: `${variant.emoji} ${variant.prefix}${entry.title?.split(' ').slice(-1)[0] || 'this destination'}. ${entry.subtitle || 'Your ultimate guide'}`,
    travel_style: variant.guide_style,
  };
}

// Main function
async function main() {
  console.log('\n🎨 Creating Entry Variants for TravelMuse\n');
  console.log('═'.repeat(55));

  // Get variant groups
  console.log('\n📋 Fetching variant groups...');
  const variantGroups = await getVariantGroups();
  
  if (variantGroups.length === 0) {
    console.log('❌ No variant groups found.');
    return;
  }

  console.log(`   Found ${variantGroups.length} variant groups\n`);
  
  // Find the correct variant group for each content type
  let destinationVariants = [];
  let guideVariants = [];
  
  for (const group of variantGroups) {
    console.log(`   📂 ${group.name}`);
    
    const variants = await getVariants(group.uid);
    
    // Map variants to types based on name
    const mappedVariants = [];
    for (const variant of variants) {
      const name = variant.name.toLowerCase();
      let type = null;
      
      if (name.includes('adventure')) type = 'adventure';
      else if (name.includes('relaxation')) type = 'relaxation';
      else if (name.includes('cultural')) type = 'cultural';
      else if (name.includes('luxury')) type = 'luxury';
      
      if (type) {
        mappedVariants.push({ uid: variant.uid, type, name: variant.name });
        console.log(`      • ${variant.name} → ${type}`);
      }
    }
    
    // Assign variants to content types based on group name
    if (group.name.toLowerCase().includes('destination')) {
      destinationVariants = mappedVariants;
    } else if (group.name.toLowerCase().includes('guide')) {
      guideVariants = mappedVariants;
    }
    
    console.log();
  }

  let totalSuccess = 0;
  let totalFailed = 0;

  // Process destinations
  if (destinationVariants.length > 0) {
    console.log('\n📍 Creating Destination Variants...\n');
    const destinations = await fetchEntries('destination');
    console.log(`   Found ${destinations.length} destinations`);
    console.log(`   Using ${destinationVariants.length} variants\n`);

    for (const dest of destinations) {
      console.log(`   📌 ${dest.title}`);
      
      for (const variantInfo of destinationVariants) {
        const variantData = generateDestinationVariant(dest, variantInfo.type);
        if (!variantData) continue;
        
        const result = await createEntryVariant('destination', dest.uid, variantInfo.uid, variantData);
        
        if (result.success) {
          console.log(`      ✅ ${variantInfo.name}`);
          await publishEntryVariant('destination', dest.uid, variantInfo.uid);
          totalSuccess++;
        } else {
          console.log(`      ❌ ${variantInfo.name}: ${result.error?.substring(0, 40)}...`);
          totalFailed++;
        }
      }
    }
  } else {
    console.log('\n⚠️  No variant group found for destinations');
  }

  // Process travel guides
  if (guideVariants.length > 0) {
    console.log('\n\n📚 Creating Travel Guide Variants...\n');
    const guides = await fetchEntries('travel_guide');
    console.log(`   Found ${guides.length} travel guides`);
    console.log(`   Using ${guideVariants.length} variants\n`);

    for (const guide of guides) {
      console.log(`   📖 ${guide.title}`);
      
      for (const variantInfo of guideVariants) {
        const variantData = generateGuideVariant(guide, variantInfo.type);
        if (!variantData) continue;
        
        const result = await createEntryVariant('travel_guide', guide.uid, variantInfo.uid, variantData);
        
        if (result.success) {
          console.log(`      ✅ ${variantInfo.name}`);
          await publishEntryVariant('travel_guide', guide.uid, variantInfo.uid);
          totalSuccess++;
        } else {
          console.log(`      ❌ ${variantInfo.name}: ${result.error?.substring(0, 40)}...`);
          totalFailed++;
        }
      }
    }
  } else {
    console.log('\n⚠️  No variant group found for travel guides');
  }

  // Summary
  console.log('\n' + '═'.repeat(55));
  console.log('\n✨ Entry Variants Creation Complete!\n');
  console.log('📊 Summary:');
  console.log(`   ✅ ${totalSuccess} variants created and published`);
  console.log(`   ❌ ${totalFailed} failed\n`);
}

main().catch(console.error);
