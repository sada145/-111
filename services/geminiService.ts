import { GoogleGenAI } from "@google/genai";
import { GeneratedGreeting } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateLuxuryGreeting = async (customPrompt?: string): Promise<GeneratedGreeting> => {
  if (!apiKey) {
    return {
      text: "Experience the brilliance of the season. (API Key missing)",
      tone: "Default"
    };
  }

  try {
    const prompt = customPrompt || "Write a single sentence, extremely luxurious and poetic Christmas wish involving gold and emerald themes.";
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: "You are a copywriter for a super-luxury brand like Cartier or Rolex. Your tone is elegant, timeless, and sophisticated.",
        temperature: 0.8,
      }
    });

    const text = response.text || "May your holidays sparkle with eternal brilliance.";
    
    return {
      text: text.trim(),
      tone: "Luxury"
    };
  } catch (error) {
    console.error("Gemini API Error:", error);
    return {
      text: "May the golden glow of the season illuminate your path.",
      tone: "Fallback"
    };
  }
};
