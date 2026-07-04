/**
 * File: utils/calculations.ts
 * Description: Mathematical calculations for travel profile vector matching and classification.
 * Author: Staff UX & Architecture Engineer
 */

import { TravelPersonalityScore, Destination } from '../types';

/**
 * Computes cosine similarity between two travel personality vectors.
 * Returns a percentage value from 0 to 100.
 */
export function calculateAffinityScore(
    scores: TravelPersonalityScore,
    destination: Destination
): number {
    // Convert destination categories into a target vector where categories are valued at 1.0, others at 0.1
    const destVector: Record<keyof TravelPersonalityScore, number> = {
        adventure: 0.1,
        culture: 0.1,
        nature: 0.1,
        culinary: 0.1,
        relaxation: 0.1,
        nightlife: 0.1,
        history: 0.1,
        wellness: 0.1
    };

    destination.categories.forEach((cat) => {
        const key = cat as keyof TravelPersonalityScore;
        if (key in destVector) {
            destVector[key] = 1.0;
        }
    });

    let dotProduct = 0;
    let normUserSq = 0;
    let normDestSq = 0;

    const keys = Object.keys(scores) as Array<keyof TravelPersonalityScore>;

    keys.forEach((key) => {
        const uVal = scores[key];
        const dVal = destVector[key];
        dotProduct += uVal * dVal;
        normUserSq += uVal * uVal;
        normDestSq += dVal * dVal;
    });

    const normUser = Math.sqrt(normUserSq);
    const normDest = Math.sqrt(normDestSq);

    if (normUser === 0 || normDest === 0) return 50;

    const similarity = dotProduct / (normUser * normDest);

    // Normalize similarity (-1 to 1) into a 0 to 100 affinity score range
    return Math.round(((similarity + 1) / 2) * 100);
}

/**
 * Normalizes an arbitrary score between min and max bounds.
 */
export function clamp(value: number, min: number, max: number): number {
    return Math.max(min, Math.min(max, value));
}
