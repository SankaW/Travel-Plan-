import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { ChatMessage } from "../types";

let client: GoogleGenAI | null = null;

export const initializeGemini = () => {
  const apiKey = process.env.API_KEY;
  if (apiKey) {
    client = new GoogleGenAI({ apiKey });
  }
};

export const sendMessageToGemini = async (
  history: ChatMessage[],
  newMessage: string,
  context: string
): Promise<ChatMessage> => {
  if (!client) {
    initializeGemini();
    if (!client) {
      return {
        role: 'model',
        text: 'API Key is missing. Please check your configuration.',
      };
    }
  }

  try {
    const model = 'gemini-2.5-flash';
    
    // Construct the prompt with context
    const fullPrompt = `
      Context: ${context}
      
      User Question: ${newMessage}
      
      Instructions:
      You are a helpful travel guide for Mexico City. 
      The user is asking about the specific itinerary provided in the context.
      If they ask for a location, use the googleMaps tool to find it.
      Keep answers concise and helpful.
    `;

    const response: GenerateContentResponse = await client.models.generateContent({
      model: model,
      contents: fullPrompt,
      config: {
        tools: [{ googleMaps: {} }],
      }
    });

    const text = response.text || "I found some info for you.";
    
    // Extract grounding chunks if available
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];

    return {
      role: 'model',
      text,
      groundingChunks: groundingChunks as any // Cast to match our interface
    };

  } catch (error) {
    console.error("Gemini API Error:", error);
    return {
      role: 'model',
      text: "Sorry, I encountered an error checking the map. Please try again."
    };
  }
};