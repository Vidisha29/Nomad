/**
 * File: types/destination.ts
 * Description: Strong type definitions for destination discovery cards, cultural metadata, and geospatial data.
 * Author: Staff UX & Architecture Engineer
 */

export interface GeoLocation {
    latitude: number;
    longitude: number;
}

export interface CulturalStory {
    title: string;
    narrative: string;
    historicalContext?: string;
    culturalEtiquetteHints?: string[];
}

export interface HiddenGem {
    name: string;
    description: string;
    locationDetails: string;
    accessibilityNotes?: string;
}

export interface ImmersiveExperience {
    title: string;
    description: string;
    durationEstimate: string; // e.g. "Half-day", "2 hours"
    localGuideRecommendation: boolean;
}

export type TravelCategory =
    | 'adventure'
    | 'culture'
    | 'nature'
    | 'culinary'
    | 'relaxation'
    | 'nightlife'
    | 'history'
    | 'wellness';

export interface Destination {
    id: string;
    name: string;
    tagline: string;
    country: string;
    continent: string;
    imageUrl: string;
    imageAlt: string;
    description: string;
    categories: TravelCategory[];
    geoLocation: GeoLocation;
    priceRange: 1 | 2 | 3 | 4; // $ to $$$$ representation
    bestTimeToVisit: string;
    culturalStory: CulturalStory;
    hiddenGems: HiddenGem[];
    immersiveExperiences: ImmersiveExperience[];
    rating: number; // 0.0 to 5.0
}
