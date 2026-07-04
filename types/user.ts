/**
 * File: types/user.ts
 * Description: Strong type definitions for user profiles, swipe events, and travel personality analytics.
 * Author: Staff UX & Architecture Engineer
 */

import { TravelCategory } from './destination';

export type SwipeDirection = 'left' | 'right';

export interface SwipeEvent {
    destinationId: string;
    direction: SwipeDirection;
    timestamp: string; // ISO Date String
    timeSpentMs: number; // For measuring depth of interest
}

export type TravelPersonalityType =
    | 'Cultural Collector'
    | 'Hidden Explorer'
    | 'Food Nomad'
    | 'Adventure Seeker'
    | 'Balanced Wanderer';

export interface TravelPersonalityScore {
    adventure: number;  // 0.0 to 1.0
    culture: number;    // 0.0 to 1.0
    nature: number;     // 0.0 to 1.0
    culinary: number;   // 0.0 to 1.0
    relaxation: number; // 0.0 to 1.0
    nightlife: number;  // 0.0 to 1.0
    history: number;    // 0.0 to 1.0
    wellness: number;   // 0.0 to 1.0
}

export interface TravelPersonality {
    archetype: TravelPersonalityType;
    scores: TravelPersonalityScore;
    primaryCategory: TravelCategory;
    secondaryCategory: TravelCategory;
    summaryDescription: string;
    avatarAesthetic: string; // Describes visual theme for personalized icons
}

export interface UserPreferences {
    budgetTierPreference: 1 | 2 | 3 | 4 | 'any';
    tripDurationDays: number;
    companions: 'solo' | 'family' | 'friends' | 'partner';
}

export interface UserProfile {
    id: string;
    name: string;
    currentCity: string;
    personality?: TravelPersonality;
    swipeHistory: SwipeEvent[];
    preferences: UserPreferences;
    onboardingCompleted: boolean;
    createdAt: string;
}
