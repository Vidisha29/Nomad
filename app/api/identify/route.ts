import { NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

export const runtime = 'nodejs';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { image, mimeType } = body;

        if (!image) {
            return NextResponse.json({ error: 'Image data is required.' }, { status: 400 });
        }

        const apiKey = process.env.GEMINI_API_KEY;

        if (!apiKey) {
            console.warn('GEMINI_API_KEY is not defined. Using mock vision parser fallback.');
            return NextResponse.json({
                name: 'Mock Identified Landmark',
                type: 'architecture',
                history: 'This monument stands as a testament to historical architectural styles, built centuries ago using locally sourced limestone.',
                meaning: 'Its structure symbolizes strength, resilience, and seasonal harmony, aligned with celestial geometry.',
                localSignificance: 'Locals pay respect during the solstice, and travelers are advised to dress modestly and speak softly.'
            });
        }

        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({
            model: 'gemini-2.5-flash',
            generationConfig: {
                responseMimeType: 'application/json',
            },
            systemInstruction: 'You are Echo Vision, an elite cultural anthropologist and art historian. Identify the monument, food, artwork, architecture, or cultural object in the provided image and generate an accurate explanation of its history, meaning, and local/etiquette significance as JSON.'
        });

        const prompt = `
      Identify the monument, food, artwork, architecture, or cultural object in the image.
      Provide structured factual details:
      - name: Exact name of the landmark/object
      - type: category (e.g. monument | food | artwork | architecture | cultural object)
      - history: History of when/why it was created
      - meaning: Symbolic details & artistic meanings
      - localSignificance: Cultural importance & local etiquette guidelines/tips for travelers
      
      Return raw JSON only matching this format:
      {
        "name": "Landmark / Object Name",
        "type": "monument",
        "history": "Long description of history...",
        "meaning": "Long description of meaning...",
        "localSignificance": "Long description of local customs and traveler tips..."
      }
    `;

        // Strip base64 headers if present
        const base64Data = image.replace(/^data:image\/\w+;base64,/, '');

        const result = await model.generateContent([
            prompt,
            {
                inlineData: {
                    data: base64Data,
                    mimeType: mimeType || 'image/jpeg'
                }
            }
        ]);

        const responseText = result.response.text() || '{}';
        const data = JSON.parse(responseText);
        return NextResponse.json(data);
    } catch (error) {
        console.error('Error in identify API route:', error);
        const errMsg = error instanceof Error ? error.message : String(error);
        return NextResponse.json({
            error: 'Failed to identify the image.',
            details: errMsg
        }, { status: 500 });
    }
}
