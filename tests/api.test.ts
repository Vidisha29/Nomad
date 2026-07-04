/**
 * File: tests/api.test.ts
 * Description: Unit tests validating Next.js API routes and fallback handlers.
 * Author: Staff UX & Architecture Engineer
 */

jest.mock('next/server', () => {
    return {
        NextResponse: {
            json: (data: any, init?: any) => {
                return {
                    status: init?.status || 200,
                    json: async () => data,
                };
            }
        }
    };
});

import { POST as identifyPOST } from '../app/api/identify/route';
import { POST as recommendPOST } from '../app/api/recommendations/route';

describe('API Route Handlers', () => {

    describe('POST /api/identify', () => {
        it('should return 400 if image is missing', async () => {
            const mockRequest = {
                json: async () => ({})
            } as unknown as Request;

            const response = await identifyPOST(mockRequest);
            expect(response.status).toBe(400);

            const data = await response.json();
            expect(data.error).toContain('Image data is required');
        });

        it('should return mock identification if GEMINI_API_KEY is not defined', async () => {
            const originalKey = process.env.GEMINI_API_KEY;
            delete process.env.GEMINI_API_KEY;

            const mockRequest = {
                json: async () => ({ image: 'base64sample', mimeType: 'image/jpeg' })
            } as unknown as Request;

            const response = await identifyPOST(mockRequest);
            expect(response.status).toBe(200);

            const data = await response.json();
            expect(data.name).toBe('Mock Identified Landmark');

            // Restore key
            process.env.GEMINI_API_KEY = originalKey;
        });
    });

    describe('POST /api/recommendations', () => {
        it('should return 400 if personality is missing', async () => {
            const mockRequest = {
                json: async () => ({})
            } as unknown as Request;

            const response = await recommendPOST(mockRequest);
            expect(response.status).toBe(400);

            const data = await response.json();
            expect(data.error).toContain('personality profile is required');
        });

        it('should trigger MockAIService if GEMINI_API_KEY is missing', async () => {
            const originalKey = process.env.GEMINI_API_KEY;
            delete process.env.GEMINI_API_KEY;

            const mockRequest = {
                json: async () => ({
                    personality: {
                        archetype: 'Adventure Seeker',
                        primaryCategory: 'adventure',
                        secondaryCategory: 'nature',
                        scores: { adventure: 0.9, culture: 0.3 }
                    }
                })
            } as unknown as Request;

            const response = await recommendPOST(mockRequest);
            expect(response.status).toBe(200);

            const data = await response.json();
            expect(data.insights.travelStyleDescription).toContain('Adventure Seeker');

            // Restore key
            process.env.GEMINI_API_KEY = originalKey;
        });
    });
});
