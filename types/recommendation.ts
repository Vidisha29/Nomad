/**
 * File: types/recommendation.ts
 * Description: Strong type definitions for AI-generated matches, personalized cultural itineraries, and curated experiences.
 * Author: Staff UX & Architecture Engineer
 */

import { TravelPersonality, UserPreferences } from './user';
import { Destination, HiddenGem, ImmersiveExperience } from './destination';

export interface ItineraryDay {
    dayNumber: number;
    theme: string;
    activities: {
        timeOfDay: 'Morning' | 'Afternoon' | 'Evening';
        title: string;
        description: string;
        culturalImportance?: string;
        accessibilityNotes?: string;
    }[];
}

export interface RecommendedDestinationMatch {
    destinationId: string; // References original card if applicable, or is generated
    name: string;
    country: string;
    affinityScore: number; // Percentage: 0 - 100
    whyItsAMatch: string; // Narrative explaining Gemini's matchmaking logic
    culturalNarrative: string; // Immersive story connecting their profile to local lore
    recommendedHiddenGems: HiddenGem[];
    recommendedImmersiveExperiences: ImmersiveExperience[];
    suggestedThreeDayItinerary: ItineraryDay[];
    localEtiquetteAlerts: string[];
    bestVisitingTime?: string;
}

export interface RecommendationRequest {
    personality: TravelPersonality;
    preferences: UserPreferences;
    historyOfLikes: Destination[];
}

export interface RecommendationResponse {
    insights: {
        travelStyleDescription: string;
        dominantMotivation: string; // e.g. "Escape & Rejuvenate", "Active Cultural Immersion"
    };
    recommendedMatches: RecommendedDestinationMatch[];
    generatedAt: string;
}
