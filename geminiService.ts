
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getBrandScoutRecommendations = async (userDescription: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `User business description: "${userDescription}". Based on this, recommend 3 branding or printing services that would help them most. Format your response as a JSON array of objects with 'service', 'reason', and 'impact' fields.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              service: { type: Type.STRING },
              reason: { type: Type.STRING },
              impact: { type: Type.STRING }
            },
            required: ["service", "reason", "impact"]
          }
        }
      }
    });

    const text = response.text;
    if (!text) return [];
    return JSON.parse(text);
  } catch (error) {
    console.error("Gemini Error:", error);
    return [];
  }
};
