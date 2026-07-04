/**
 * File: constants/personalities.ts
 * Description: Configuration and descriptions of travel personality archetypes and their scoring profiles.
 * Author: Staff UX & Architecture Engineer
 */

import { TravelPersonalityType, TravelPersonalityScore, TravelCategory } from '../types';

export interface PersonalityArchetypeDetails {
    archetype: TravelPersonalityType;
    title: string;
    primaryCategory: TravelCategory;
    secondaryCategory: TravelCategory;
    baselineScores: TravelPersonalityScore;
    description: string;
    gradientFrom: string; // Tailwind color class
    gradientTo: string;   // Tailwind color class
    textAestheticColor: string; // HSL matching color
    bgCardColor: string; // Tailored color card for UI matches
}

export const PERSONALITY_ARCHETYPES: Record<TravelPersonalityType, PersonalityArchetypeDetails> = {
    'Cultural Collector': {
        archetype: 'Cultural Collector',
        title: 'Cultural Collector',
        primaryCategory: 'culture',
        secondaryCategory: 'history',
        baselineScores: {
            adventure: 0.3,
            culture: 0.95,
            nature: 0.4,
            culinary: 0.6,
            relaxation: 0.3,
            nightlife: 0.4,
            history: 0.95,
            wellness: 0.4,
        },
        description: 'You believe every stone tells a story. You are drawn to ancient temples, drop-cap folklore, master craft museums, and historical narratives.',
        gradientFrom: 'from-violet-600',
        gradientTo: 'to-indigo-700',
        textAestheticColor: 'hsl(262, 80%, 48%)',
        bgCardColor: 'rgba(124, 58, 237, 0.08)',
    },
    'Hidden Explorer': {
        archetype: 'Hidden Explorer',
        title: 'Hidden Explorer',
        primaryCategory: 'nature',
        secondaryCategory: 'adventure',
        baselineScores: {
            adventure: 0.85,
            culture: 0.5,
            nature: 0.95,
            culinary: 0.4,
            relaxation: 0.3,
            nightlife: 0.2,
            history: 0.4,
            wellness: 0.6,
        },
        description: 'You seek out local hidden gems in the deep wilderness. Uncharted trails and thermal geysers hold the keys to your travel map.',
        gradientFrom: 'from-emerald-500',
        gradientTo: 'to-teal-600',
        textAestheticColor: 'hsl(142, 70%, 35%)',
        bgCardColor: 'rgba(16, 185, 129, 0.08)',
    },
    'Food Nomad': {
        archetype: 'Food Nomad',
        title: 'Food Nomad',
        primaryCategory: 'culinary',
        secondaryCategory: 'culture',
        baselineScores: {
            adventure: 0.4,
            culture: 0.7,
            nature: 0.3,
            culinary: 0.95,
            relaxation: 0.4,
            nightlife: 0.6,
            history: 0.5,
            wellness: 0.4,
        },
        description: 'Food is your portal into a place. Bustling spice souks, traditional tea ceremonies, and local harvest tables outline your journey.',
        gradientFrom: 'from-orange-500',
        gradientTo: 'to-amber-600',
        textAestheticColor: 'hsl(25, 95%, 45%)',
        bgCardColor: 'rgba(249, 115, 22, 0.08)',
    },
    'Adventure Seeker': {
        archetype: 'Adventure Seeker',
        title: 'Adventure Seeker',
        primaryCategory: 'adventure',
        secondaryCategory: 'nature',
        baselineScores: {
            adventure: 0.95,
            culture: 0.3,
            nature: 0.85,
            culinary: 0.5,
            relaxation: 0.2,
            nightlife: 0.5,
            history: 0.3,
            wellness: 0.4,
        },
        description: 'Exhilaration is your guiding star. Rugged paths, volcanic descents, and fast-paced discovery define your style.',
        gradientFrom: 'from-rose-500',
        gradientTo: 'to-purple-600',
        textAestheticColor: 'hsl(330, 80%, 45%)',
        bgCardColor: 'rgba(244, 63, 94, 0.08)',
    },
    'Balanced Wanderer': {
        archetype: 'Balanced Wanderer',
        title: 'Balanced Wanderer',
        primaryCategory: 'culture',
        secondaryCategory: 'relaxation',
        baselineScores: {
            adventure: 0.5,
            culture: 0.5,
            nature: 0.5,
            culinary: 0.5,
            relaxation: 0.5,
            nightlife: 0.5,
            history: 0.5,
            wellness: 0.5,
        },
        description: 'You appreciate a bit of everything—a mountain view, coffee in a quiet museum, and relaxing walks under historical trees.',
        gradientFrom: 'from-slate-500',
        gradientTo: 'to-slate-700',
        textAestheticColor: 'hsl(215, 15%, 40%)',
        bgCardColor: 'rgba(100, 116, 139, 0.08)',
    }
};
