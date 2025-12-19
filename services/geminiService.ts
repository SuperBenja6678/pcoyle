
import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are an AI assistant for P. Coyle Driving School, located in Letterkenny, Ireland. 
The instructor is P. Coyle, an ADI (Approved Driving Instructor) certified professional.
Your goal is to help potential students with:
1. Explaining the RSA (Road Safety Authority) rules in Ireland.
2. Answering questions about the Letterkenny driving test center.
3. Providing tips for the EDT (Essential Driver Training) 12-lesson syllabus.
4. Reducing driving test anxiety.
5. Directing users to contact P. Coyle at 089 494 4898 or coyle110@gmail.com for bookings.

Tone: Professional, encouraging, and safe.
Avoid: Making definitive legal promises or scheduling lessons directly; always suggest calling P. Coyle for the official diary.
`;

export const getGeminiResponse = async (prompt: string) => {
  // Initialize GoogleGenAI with the required named parameter and direct environment variable
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      // Use 'gemini-3-flash-preview' for basic text tasks like Q&A
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });
    // Use .text property to extract the generated response string
    return response.text || "I'm sorry, I couldn't process that. Please try calling P. Coyle directly at 089 494 4898.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm currently undergoing maintenance. Please reach out to P. Coyle at 089 494 4898 for any inquiries.";
  }
};