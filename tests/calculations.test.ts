/**
 * File: tests/calculations.test.ts
 * Description: Unit tests validating travel personality affinity matching.
 * Author: Staff UX & Architecture Engineer
 */

import { calculateAffinityScore } from '../utils/calculations';
import { TravelPersonalityScore, Destination } from '../types';

describe('calculateAffinityScore', () => {
    const mockScores: TravelPersonalityScore = {
        adventure: 0.9,
        culture: 0.2,
        nature: 0.8,
        culinary: 0.3,
        relaxation: 0.1,
        nightlife: 0.4,
        history: 0.1,
        wellness: 0.3
    };

    const adventureNatureDestination: Destination = {
        id: 'test-ad-nat',
        name: 'Adventure Paradise',
        tagline: 'Run with wolves',
        country: 'Norway',
        continent: 'Europe',
        imageUrl: '',
        imageAlt: '',
        description: 'Rugged fjords and glacier peak climbing.',
        categories: ['adventure', 'nature'],
        geoLocation: { latitude: 60, longitude: 10 },
        priceRange: 3,
        bestTimeToVisit: 'June',
        rating: 4.8,
        culturalStory: {
            title: 'Fjord mythology',
            narrative: 'Ancient tales of mountain trolls carving out valleys.'
        },
        hiddenGems: [],
        immersiveExperiences: []
    };

    const cultureHistoryDestination: Destination = {
        id: 'test-cul-his',
        name: 'Ancient Monument',
        tagline: 'Ancient stones',
        country: 'Greece',
        continent: 'Europe',
        imageUrl: '',
        imageAlt: '',
        description: 'Pristine ancient monuments and museums.',
        categories: ['culture', 'history'],
        geoLocation: { latitude: 37, longitude: 23 },
        priceRange: 2,
        bestTimeToVisit: 'May',
        rating: 4.7,
        culturalStory: {
            title: 'Oracle paths',
            narrative: 'Philosophers debating under marble arcades.'
        },
        hiddenGems: [],
        immersiveExperiences: []
    };

    it('should calculate higher affinity for destinations matching profile priorities', () => {
        const affinityHigh = calculateAffinityScore(mockScores, adventureNatureDestination);
        const affinityLow = calculateAffinityScore(mockScores, cultureHistoryDestination);

        expect(affinityHigh).toBeGreaterThan(affinityLow);
    });

    it('should return a score between 0 and 100', () => {
        const score = calculateAffinityScore(mockScores, adventureNatureDestination);
        expect(score).toBeGreaterThanOrEqual(0);
        expect(score).toBeLessThanOrEqual(100);
    });
});
