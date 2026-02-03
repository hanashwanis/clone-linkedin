
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getCareerAdvice = async (query: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Act as a senior career coach and recruiter. Provide professional advice for the following query: ${query}. Keep it concise and actionable for LinkedIn users.`,
      config: {
        temperature: 0.7,
      }
    });
    return response.text || "I'm sorry, I couldn't generate advice right now.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error connecting to Career Assistant. Please try again later.";
  }
};

export const generatePostDraft = async (topic: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Write a professional LinkedIn post about: ${topic}. Include 3 relevant hashtags. Ensure the tone is engaging and professional.`,
      config: {
        temperature: 0.8,
      }
    });
    return response.text || "";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Failed to generate draft.";
  }
};

export const generateNetworkingMessage = async (targetRole: string, targetCompany: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Draft a short, professional LinkedIn connection request message to a recruiter for a ${targetRole} position at ${targetCompany}. Keep it under 300 characters.`,
      config: {
        temperature: 0.7,
      }
    });
    return response.text || "";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Failed to generate networking message.";
  }
};
