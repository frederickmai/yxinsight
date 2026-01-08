import { GoogleGenAI, Type } from "@google/genai";

export interface InsightResponse {
    question: string;
    dataPoints: string[];
    note: string;
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateInsight = async (
    inputText: string, 
    role: string, 
    lang: string
): Promise<InsightResponse | null> => {
    
    const prompt = `
        Act as Yuzhu Xia, an empathetic education researcher and data expert. 
        The user is a ${role} (Parent or Educator). They are facing this challenge: "${inputText}".
        Language: ${lang} (Reply in this language).
        1. Reframe their concern into a clear, research-based question (simple, actionable).
        2. Suggest 2-3 specific pieces of 'data' or observations they should look for (quantitative or qualitative).
        3. Provide a brief, encouraging note (1 sentence).
        Output JSON matching this schema: { question: string, dataPoints: string[], note: string }
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash-preview-09-2025",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        question: { type: Type.STRING },
                        dataPoints: { 
                            type: Type.ARRAY, 
                            items: { type: Type.STRING } 
                        },
                        note: { type: Type.STRING }
                    }
                }
            }
        });

        if (response.text) {
            return JSON.parse(response.text) as InsightResponse;
        }
        return null;
    } catch (error) {
        console.error("Gemini API Error:", error);
        return null;
    }
};
