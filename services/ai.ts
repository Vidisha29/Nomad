/**
 * File: services/ai.ts
 * Description: Core AI interfaces, mock fallbacks, and Gemini API client implementing Clean Architecture.
 * Author: Staff UX & Architecture Engineer
 */

import { GoogleGenerativeAI } from '@google/generative-ai';
import {
    RecommendationRequest,
    RecommendationResponse,
    TravelPersonality,
    SwipeEvent,
    TravelPersonalityType,
    TravelPersonalityScore,
    TravelCategory
} from '../types';
import { PERSONALITY_ARCHETYPES } from '../constants/personalities';
import { INITIAL_SWIPE_DESTINATIONS } from '../constants/destinations';

export interface IAIService {
    /**
     * Generates tailored destination suggestions, cultural narratives, and custom itineraries.
     */
    generateMatchRecommendations(request: RecommendationRequest): Promise<RecommendationResponse>;

    /**
     * Translates swipe profiles into a TravelPersonality archetype and vector.
     */
    evaluatePersonalityFromHistory(swipes: SwipeEvent[]): Promise<TravelPersonality>;
}

/**
 * Mock AIService providing deterministic, zero-network fallback operations.
 * High fidelity mock which meets strict type requirements and allows full UI flow iteration.
 */
export class MockAIService implements IAIService {
    async generateMatchRecommendations(request: RecommendationRequest): Promise<RecommendationResponse> {
        // Artificial latency for premium UX transitions
        await new Promise((resolve) => setTimeout(resolve, 1500));

        const coreArchetypeName = request.personality.archetype;
        const coreCategory = request.personality.primaryCategory;

        // Filter or create responses aligned with the matched personality
        return {
            insights: {
                travelStyleDescription: `A style oriented toward custom ${coreCategory} experiences, matching your profile as ${coreArchetypeName}.`,
                dominantMotivation: coreCategory === 'adventure' ? 'Active Exploration' : 'Relaxation & Cultural Growth'
            },
            recommendedMatches: [
                {
                    destinationId: 'dest-kyoto-japan',
                    name: 'Kyoto',
                    country: 'Japan',
                    affinityScore: Math.round(85 + Math.random() * 14),
                    whyItsAMatch: `Your appreciation for ${request.personality.secondaryCategory} and culture makes Kyoto's historic temple gardens a perfect fit.`,
                    culturalNarrative: 'The tea gardens of Kyoto offer a sanctuary where time dissolves, aligning with your current travel spirit.',
                    recommendedHiddenGems: [
                        {
                            name: 'Gio-ji Hermitage moss garden',
                            description: 'A tiny, quiet forest temple famous for its deep green moss cover and quiet writing rooms.',
                            locationDetails: 'Off the beaten path in Saga-Toriimoto.',
                            accessibilityNotes: 'Gravel pathways and natural wood steps.'
                        }
                    ],
                    recommendedImmersiveExperiences: [
                        {
                            title: 'Private Kintsugi Pottery Repair Workshop',
                            description: 'Learn the ancient philosophy of finding beauty in brokenness by repairing ceramics with gold lacquer.',
                            durationEstimate: '2.5 hours',
                            localGuideRecommendation: true
                        }
                    ],
                    suggestedThreeDayItinerary: [
                        {
                            dayNumber: 1,
                            theme: 'Geisha District & Temple Gardens',
                            activities: [
                                {
                                    timeOfDay: 'Morning',
                                    title: 'Dawn walk in Kennin-ji',
                                    description: 'Watch the sunrise reflect on the Zen rock gardens in Kyoto\'s oldest temple.',
                                    culturalImportance: 'Key cradle of Zen culture in Japan.'
                                }
                            ]
                        }
                    ],
                    localEtiquetteAlerts: [
                        'Do not initiate photography with licensed Geiko/Maiko walking on active paths in Gion.'
                    ]
                }
            ],
            generatedAt: new Date().toISOString()
        };
    }

    async evaluatePersonalityFromHistory(swipes: SwipeEvent[]): Promise<TravelPersonality> {
        // If no swipes, return the balanced placeholder
        if (swipes.length === 0) {
            const balanced = PERSONALITY_ARCHETYPES['Balanced Wanderer'];
            return {
                archetype: balanced.archetype,
                scores: balanced.baselineScores,
                primaryCategory: balanced.primaryCategory,
                secondaryCategory: balanced.secondaryCategory,
                summaryDescription: balanced.description,
                avatarAesthetic: balanced.textAestheticColor
            };
        }

        // Mathematical aggregation of swipe card vectors
        const rightSwipes = swipes.filter(s => s.direction === 'right');
        const totals: TravelPersonalityScore = {
            adventure: 0, culture: 0, nature: 0, culinary: 0, relaxation: 0, nightlife: 0, history: 0, wellness: 0
        };

        // Calculate dynamic scores from history
        rightSwipes.forEach(swipe => {
            const matchCard = INITIAL_SWIPE_DESTINATIONS.find(d => d.id === swipe.destinationId);
            if (matchCard) {
                matchCard.categories.forEach(cat => {
                    if (cat in totals) {
                        totals[cat as keyof TravelPersonalityScore] += 1;
                    }
                });
            }
        });

        // Normalize scores
        const count = rightSwipes.length || 1;
        const normalizedScores: TravelPersonalityScore = {
            adventure: Math.min(1.0, (totals.adventure / count) + 0.1),
            culture: Math.min(1.0, (totals.culture / count) + 0.1),
            nature: Math.min(1.0, (totals.nature / count) + 0.1),
            culinary: Math.min(1.0, (totals.culinary / count) + 0.1),
            relaxation: Math.min(1.0, (totals.relaxation / count) + 0.1),
            nightlife: Math.min(1.0, (totals.nightlife / count) + 0.1),
            history: Math.min(1.0, (totals.history / count) + 0.1),
            wellness: Math.min(1.0, (totals.wellness / count) + 0.1)
        };

        // Determine highest score categories
        const categoriesSorted = (Object.keys(normalizedScores) as Array<keyof TravelPersonalityScore>).sort(
            (a, b) => normalizedScores[b] - normalizedScores[a]
        );

        const primary = categoriesSorted[0] as TravelCategory;
        const secondary = categoriesSorted[1] as TravelCategory;

        // Mapping vectors to defined archetypes
        let chosenArchetype: TravelPersonalityType = 'Balanced Wanderer';
        if (primary === 'adventure') {
            chosenArchetype = 'Adventure Seeker';
        } else if (primary === 'nature') {
            chosenArchetype = 'Hidden Explorer';
        } else if (primary === 'culture' || primary === 'history') {
            chosenArchetype = 'Cultural Collector';
        } else if (primary === 'culinary') {
            chosenArchetype = 'Food Nomad';
        } else {
            if (normalizedScores.nature > normalizedScores.culture) {
                chosenArchetype = 'Hidden Explorer';
            } else {
                chosenArchetype = 'Balanced Wanderer';
            }
        }

        const matchedTemplate = PERSONALITY_ARCHETYPES[chosenArchetype];

        return {
            archetype: chosenArchetype,
            scores: normalizedScores,
            primaryCategory: primary,
            secondaryCategory: secondary,
            summaryDescription: matchedTemplate.description,
            avatarAesthetic: matchedTemplate.textAestheticColor
        };
    }
}

/**
 * Concrete implementation of IAIService communicating with Google Gemini API models.
 */
export class GeminiAIService implements IAIService {
    private ai: GoogleGenerativeAI | null = null;
    private fallback: MockAIService;

    constructor() {
        const apiKey = process.env.GEMINI_API_KEY || process.env.NEXT_PUBLIC_GEMINI_API_KEY;
        this.fallback = new MockAIService();
        if (apiKey) {
            this.ai = new GoogleGenerativeAI(apiKey);
        }
    }

    async generateMatchRecommendations(request: RecommendationRequest): Promise<RecommendationResponse> {
        if (!this.ai) {
            console.warn('Gemini API key missing. Falling back to high-fidelity Mock Service.');
            return this.fallback.generateMatchRecommendations(request);
        }

        try {
            const model = this.ai.getGenerativeModel({
                model: 'gemini-2.5-flash',
                generationConfig: {
                    responseMimeType: 'application/json',
                },
                systemInstruction: "You are Echo, the elite AI Travel Matchmaker. Your goal is to analyze travel personality structures and generate deep cultural recommendations as JSON. Always structure responses fitting the requested JSON schema faithfully."
            });

            const prompt = `
        Analyze the following travel personality profile and swiped favorites:
        Personality: ${JSON.stringify(request.personality)}
        Preferences: ${JSON.stringify(request.preferences)}
        Liked Cards: ${JSON.stringify(request.historyOfLikes.map(d => ({ name: d.name, country: d.country, categories: d.categories })))}
        
        Generate the travel matches. Provide 2 distinct destination recommendations (either existing or newly generated) with a custom 3-day itinerary, hidden gems description, and deep local cultural narratives.
        Return raw JSON only matching this format:
        {
          "insights": {
            "travelStyleDescription": "String describing style...",
            "dominantMotivation": "Short phrase..."
          },
          "recommendedMatches": [
            {
              "destinationId": "unique-id",
              "name": "City Name",
              "country": "Country Name",
              "affinityScore": 95,
              "whyItsAMatch": "Reasoning...",
              "culturalNarrative": "A historical/cultural explanation...",
              "recommendedHiddenGems": [
                {
                  "name": "Gem Name",
                  "description": "Why it is beautiful...",
                  "locationDetails": "How to reach...",
                  "accessibilityNotes": "Walkways status..."
                }
              ],
              "recommendedImmersiveExperiences": [
                {
                  "title": "Title",
                  "description": "Details...",
                  "durationEstimate": "Estimated duration...",
                  "localGuideRecommendation": true
                }
              ],
              "suggestedThreeDayItinerary": [
                {
                  "dayNumber": 1,
                  "theme": "Theme...",
                  "activities": [
                    {
                      "timeOfDay": "Morning",
                      "title": "Activity title",
                      "description": "Details...",
                      "culturalImportance": "Cultural aspect...",
                      "accessibilityNotes": "Access note..."
                    }
                  ]
                }
              ],
              "localEtiquetteAlerts": ["Rule 1", "Rule 2"]
            }
          ]
        }
      `;

            const result = await model.generateContent(prompt);
            const responseText = result.response.text() || '';
            const data = JSON.parse(responseText) as RecommendationResponse;
            data.generatedAt = new Date().toISOString();
            return data;
        } catch (error) {
            console.error('Failed to communicate with Gemini API. Reverting to mock.', error);
            return this.fallback.generateMatchRecommendations(request);
        }
    }

    async evaluatePersonalityFromHistory(swipes: SwipeEvent[]): Promise<TravelPersonality> {
        // Dynamic vectors calculations can be computed locally inside client logic accurately
        return this.fallback.evaluatePersonalityFromHistory(swipes);
    }
}
