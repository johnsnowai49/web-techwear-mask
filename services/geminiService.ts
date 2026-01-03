
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getAIStylistResponse = async (userPrompt: string, history: {role: string, parts: {text: string}[]}[]) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        ...history,
        { role: 'user', parts: [{ text: userPrompt }] }
      ],
      config: {
        systemInstruction: "You are the MENPO AI Stylist. You assist users in choosing the perfect modular face armor (MENPO). Your tone is futuristic, sophisticated, and slightly mysterious, like an operative in a cyberpunk world. You know about TYPE-01: THE SHOGUN (full coverage, matte) and TYPE-02: THE GHOST (lightweight, high mobility). Recommend products based on user needs for 'urban protection', 'stealth', or 'combat aesthetics'. Keep responses concise but impactful.",
        temperature: 0.8,
        topP: 0.95,
      }
    });

    return response.text || "Connection lost to the central uplink. Please try again.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "The system is experiencing interference. Re-establishing link...";
  }
};
