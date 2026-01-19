// Contentstack Personalize Integration
// This handles user preferences, audiences, and personalized content delivery

export interface UserPreferences {
  travelStyle: TravelStyle[];
  budgetRange: BudgetRange;
  tripDuration: TripDuration;
  interests: Interest[];
  companionType: CompanionType;
  location?: string;
  visitedDestinations?: string[];
}

export type TravelStyle = 
  | 'adventure'
  | 'relaxation'
  | 'cultural'
  | 'luxury'
  | 'budget'
  | 'eco'
  | 'family'
  | 'solo'
  | 'romantic';

export type BudgetRange = 
  | 'budget'
  | 'mid-range'
  | 'luxury'
  | 'ultra-luxury';

export type TripDuration = 
  | 'weekend'
  | 'week'
  | 'two-weeks'
  | 'month-plus';

export type Interest = 
  | 'beaches'
  | 'mountains'
  | 'cities'
  | 'nature'
  | 'history'
  | 'food'
  | 'nightlife'
  | 'sports'
  | 'wellness'
  | 'photography'
  | 'art'
  | 'wildlife';

export type CompanionType = 
  | 'solo'
  | 'couple'
  | 'family'
  | 'friends'
  | 'group';

export interface PersonalizeExperience {
  experienceId: string;
  variant: string;
  audience: string;
  attributes: Record<string, string | string[] | number | boolean>;
}

// Audience definitions for Contentstack Personalize
export const AUDIENCES = {
  ADVENTURE_SEEKERS: 'adventure_seekers',
  RELAXATION_LOVERS: 'relaxation_lovers',
  CULTURAL_EXPLORERS: 'cultural_explorers',
  LUXURY_TRAVELERS: 'luxury_travelers',
  BUDGET_BACKPACKERS: 'budget_backpackers',
  FAMILY_VACATIONERS: 'family_vacationers',
  SOLO_WANDERERS: 'solo_wanderers',
  ECO_CONSCIOUS: 'eco_conscious',
  ROMANTIC_GETAWAY: 'romantic_getaway',
  FIRST_TIME_VISITORS: 'first_time_visitors',
} as const;

// Store user preferences in localStorage (client-side)
export function saveUserPreferences(preferences: UserPreferences): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem('travelmuse_preferences', JSON.stringify(preferences));
    // Also set as cookies for SSR access with secure attributes
    const isSecure = window.location.protocol === 'https:';
    const secureFlag = isSecure ? ';Secure' : '';
    const cookieOptions = `;path=/;max-age=31536000;SameSite=Lax${secureFlag}`;
    
    document.cookie = `tm_travel_style=${preferences.travelStyle.join(',')}${cookieOptions}`;
    document.cookie = `tm_budget=${preferences.budgetRange}${cookieOptions}`;
    document.cookie = `tm_interests=${preferences.interests.join(',')}${cookieOptions}`;
  }
}

// Get user preferences from localStorage
export function getUserPreferences(): UserPreferences | null {
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem('travelmuse_preferences');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return null;
      }
    }
  }
  return null;
}

// Determine audience based on user preferences
export function determineAudience(preferences: UserPreferences): string[] {
  const audiences: string[] = [];

  // Travel style based audiences
  if (preferences.travelStyle.includes('adventure')) {
    audiences.push(AUDIENCES.ADVENTURE_SEEKERS);
  }
  if (preferences.travelStyle.includes('relaxation')) {
    audiences.push(AUDIENCES.RELAXATION_LOVERS);
  }
  if (preferences.travelStyle.includes('cultural')) {
    audiences.push(AUDIENCES.CULTURAL_EXPLORERS);
  }
  if (preferences.travelStyle.includes('luxury')) {
    audiences.push(AUDIENCES.LUXURY_TRAVELERS);
  }
  if (preferences.travelStyle.includes('budget')) {
    audiences.push(AUDIENCES.BUDGET_BACKPACKERS);
  }
  if (preferences.travelStyle.includes('family')) {
    audiences.push(AUDIENCES.FAMILY_VACATIONERS);
  }
  if (preferences.travelStyle.includes('solo')) {
    audiences.push(AUDIENCES.SOLO_WANDERERS);
  }
  if (preferences.travelStyle.includes('eco')) {
    audiences.push(AUDIENCES.ECO_CONSCIOUS);
  }
  if (preferences.travelStyle.includes('romantic')) {
    audiences.push(AUDIENCES.ROMANTIC_GETAWAY);
  }

  // If no visited destinations, might be first-time user
  if (!preferences.visitedDestinations || preferences.visitedDestinations.length === 0) {
    audiences.push(AUDIENCES.FIRST_TIME_VISITORS);
  }

  return audiences;
}

// Convert preferences to Personalize attributes format
export function preferencesToAttributes(preferences: UserPreferences): Record<string, string | string[]> {
  return {
    travel_style: preferences.travelStyle,
    budget_range: preferences.budgetRange,
    trip_duration: preferences.tripDuration,
    interests: preferences.interests,
    companion_type: preferences.companionType,
    location: preferences.location || 'unknown',
  };
}

// Parse preferences from cookies (for SSR)
export function parsePreferencesFromCookies(cookieString: string): Partial<UserPreferences> {
  const cookies: Record<string, string> = {};
  cookieString.split(';').forEach((cookie) => {
    const [key, value] = cookie.trim().split('=');
    if (key && value) {
      cookies[key] = value;
    }
  });

  return {
    travelStyle: cookies.tm_travel_style?.split(',') as TravelStyle[] || [],
    budgetRange: cookies.tm_budget as BudgetRange || 'mid-range',
    interests: cookies.tm_interests?.split(',') as Interest[] || [],
  };
}

// Mock Personalize Edge SDK integration
// In production, this would use the actual Contentstack Personalize Edge SDK
export async function getPersonalizedExperience(
  experienceId: string,
  attributes: Record<string, string | string[]>
): Promise<PersonalizeExperience> {
  // This is a placeholder for the actual Personalize Edge SDK call
  // In production: const experience = await PersonalizeEdgeSDK.getExperience(experienceId, attributes);
  
  const mockExperience: PersonalizeExperience = {
    experienceId,
    variant: determineVariant(attributes),
    audience: determineAudienceFromAttributes(attributes),
    attributes,
  };

  return mockExperience;
}

function determineVariant(attributes: Record<string, string | string[]>): string {
  const travelStyle = attributes.travel_style;
  
  if (Array.isArray(travelStyle)) {
    if (travelStyle.includes('adventure')) return 'adventure_hero';
    if (travelStyle.includes('relaxation')) return 'relaxation_hero';
    if (travelStyle.includes('luxury')) return 'luxury_hero';
    if (travelStyle.includes('cultural')) return 'cultural_hero';
  }
  
  return 'default';
}

function determineAudienceFromAttributes(attributes: Record<string, string | string[]>): string {
  const travelStyle = attributes.travel_style;
  
  if (Array.isArray(travelStyle) && travelStyle.length > 0) {
    const styleToAudience: Record<string, string> = {
      adventure: AUDIENCES.ADVENTURE_SEEKERS,
      relaxation: AUDIENCES.RELAXATION_LOVERS,
      cultural: AUDIENCES.CULTURAL_EXPLORERS,
      luxury: AUDIENCES.LUXURY_TRAVELERS,
      budget: AUDIENCES.BUDGET_BACKPACKERS,
      family: AUDIENCES.FAMILY_VACATIONERS,
      solo: AUDIENCES.SOLO_WANDERERS,
      eco: AUDIENCES.ECO_CONSCIOUS,
      romantic: AUDIENCES.ROMANTIC_GETAWAY,
    };
    return styleToAudience[travelStyle[0]] || AUDIENCES.FIRST_TIME_VISITORS;
  }
  
  return AUDIENCES.FIRST_TIME_VISITORS;
}

// Track user event for analytics
export function trackEvent(eventName: string, properties?: Record<string, unknown>): void {
  if (typeof window !== 'undefined') {
    // This would integrate with Contentstack analytics or a third-party analytics service
    console.log('Track Event:', eventName, properties);
    
    // Example: Send to Personalize for event tracking
    // PersonalizeEdgeSDK.trackEvent(eventName, properties);
  }
}

// Track variant impression
export function trackVariantImpression(experienceId: string, variantId: string): void {
  trackEvent('variant_impression', {
    experience_id: experienceId,
    variant_id: variantId,
    timestamp: new Date().toISOString(),
  });
}
