import { NextResponse } from 'next/server';
import { MockAIService } from '@/services/ai';
import { RecommendationResponse, Destination } from '@/types';
import { GoogleGenerativeAI } from '@google/generative-ai';

export const runtime = 'nodejs';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { personality, preferences, historyOfLikes, currentCity } = body;

        if (!personality) {
            return NextResponse.json({ error: 'Travel personality profile is required.' }, { status: 400 });
        }

        const apiKey = process.env.GEMINI_API_KEY;

        if (!apiKey) {
            console.warn('GEMINI_API_KEY is not defined in environment variables. Utilizing Mock fallback service.');
            const mock = new MockAIService();
            const mockRes = await mock.generateMatchRecommendations({
                personality,
                preferences,
                historyOfLikes
            });
            // Add currentCity matching properties in fallback if needed
            return NextResponse.json(mockRes);
        }

        const genAI = new GoogleGenerativeAI(apiKey);

        // Customize Prompt with currentCity info to generate personalized distance and routes
        const model = genAI.getGenerativeModel({
            model: 'gemini-2.5-flash',
            generationConfig: {
                responseMimeType: 'application/json',
            },
            systemInstruction: "You are Echo, the elite AI Travel Matchmaker. Your goal is to analyze travel personality structures, previous swiped likes, and user current locations to generate deep cultural matches as JSON. Always structure responses fitting the requested JSON schema faithfully."
        });

        const prompt = `
      Analyze the following traveler configuration:
      Current City Location: "${currentCity || 'New York'}"
      Travel Personality Archetype: "${personality.archetype}"
      Archetype Motivation Categories: Primary "${personality.primaryCategory}", Secondary "${personality.secondaryCategory}"
      Preferences Structure: Budget tier "${preferences.budgetTierPreference}", Duration days "${preferences.tripDurationDays}", Companions info "${preferences.companions}"
      Swiped Favorites History: ${JSON.stringify((historyOfLikes || []).map((d: Destination) => ({ name: d.name, country: d.country, categories: d.categories })))}
      
      Generate 2 distinct tailored destination matches that highly align with this profile. Set custom affinity scores, unique cultural stories (narratives), local etiquette guidelines, hidden gems, and best traveling seasons.
      
      For each match, you MUST return:
      - Name (Place name)
      - AffinityScore (Match score between 0 and 100 based on vector categorization similarity)
      - CulturalNarrative (Immersive story connecting their personality style to local legend/lore)
      - RecommendedHiddenGems (List of name, description, location details)
      - LocalEtiquetteAlerts (List of actionable local tips / cultural guidelines)
      - BestVisitingTime (Optimal time of year/season to visit)
      
      Return raw JSON only matching this exactly:
      {
        "insights": {
          "travelStyleDescription": "A summary of why this traveler prefers these categories...",
          "dominantMotivation": "Motivation tag"
        },
        "recommendedMatches": [
          {
            "destinationId": "unique-slug-id",
            "name": "City name",
            "country": "Country name",
            "affinityScore": 96,
            "whyItsAMatch": "Why this specific place aligns with their travel personality...",
            "culturalNarrative": "A beautiful historical narrative connecting the traveler's mindset to the location's cultural origin.",
            "bestVisitingTime": "BestVisitingTime...",
            "recommendedHiddenGems": [
              {
                "name": "Gem name",
                "description": "Short review...",
                "locationDetails": "Directions..."
              }
            ],
            "recommendedImmersiveExperiences": [
              {
                "title": "Experience title",
                "description": "Details...",
                "durationEstimate": "3 hours",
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
                    "title": "Title...",
                    "description": "Details..."
                  }
                ]
              }
            ],
            "localEtiquetteAlerts": [
              "Always remove walking shoes when crossing boundaries...",
              "Local Tip..."
            ]
          }
        ]
      }
    `;

        const result = await model.generateContent(prompt);
        const responseText = result.response.text() || '';
        const data = JSON.parse(responseText) as RecommendationResponse;
        data.generatedAt = new Date().toISOString();

        return NextResponse.json(data);
    } catch (error) {
        console.error('Error generating recommendations in API route:', error);
        const errMsg = error instanceof Error ? error.message : String(error);
        return NextResponse.json({
            error: 'Failed to process AI recommendations.',
            details: errMsg
        }, { status: 500 });
    }
}
