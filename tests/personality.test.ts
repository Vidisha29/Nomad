/**
 * File: tests/personality.test.ts
 * Description: Unit tests validating the travel personality engine and archetype mappings.
 * Author: Staff UX & Architecture Engineer
 */

import { MockAIService } from '../services/ai';
import { SwipeEvent } from '../types';

describe('Travel Personality Engine', () => {
    let aiService: MockAIService;

    beforeEach(() => {
        aiService = new MockAIService();
    });

    it('should return Balanced Wanderer baseline for empty swipes history', async () => {
        const result = await aiService.evaluatePersonalityFromHistory([]);
        expect(result.archetype).toBe('Balanced Wanderer');
        expect(result.scores.adventure).toBe(0.5);
        expect(result.scores.culture).toBe(0.5);
    });

    it('should classify Adventure Seeker if reykjavik is swiped right', async () => {
        const swipes: SwipeEvent[] = [
            { destinationId: 'dest-reykjavik-iceland', direction: 'right', timestamp: new Date().toISOString(), timeSpentMs: 1200 }
        ];

        const result = await aiService.evaluatePersonalityFromHistory(swipes);
        expect(result.archetype).toBe('Adventure Seeker');
        expect(result.primaryCategory).toBe('adventure');
    });

    it('should classify Cultural Collector if kyoto is swiped right', async () => {
        const swipes: SwipeEvent[] = [
            { destinationId: 'dest-kyoto-japan', direction: 'right', timestamp: new Date().toISOString(), timeSpentMs: 1200 }
        ];

        const result = await aiService.evaluatePersonalityFromHistory(swipes);
        expect(result.archetype).toBe('Cultural Collector');
        expect(result.primaryCategory).toBe('culture');
    });
});
