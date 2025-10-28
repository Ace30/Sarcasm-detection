
import { GoogleGenAI, Type } from "@google/genai";
import { SarcasmResponse } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const sarcasmSchema = {
  type: Type.OBJECT,
  properties: {
    sentiment: {
      type: Type.STRING,
      description: "The overall sentiment of the text: 'positive', 'negative', or 'neutral'."
    },
    is_sarcastic: {
      type: Type.BOOLEAN,
      description: "A boolean value indicating if the text is sarcastic (true) or not (false)."
    },
    explanation: {
      type: Type.STRING,
      description: "A brief, clear explanation for why the text is or is not considered sarcastic, often using the sentiment as context."
    },
    confidence_score: {
      type: Type.NUMBER,
      description: "A confidence score between 0.0 and 1.0 indicating the model's certainty about the sarcasm detection."
    },
  },
  required: ['sentiment', 'is_sarcastic', 'explanation', 'confidence_score'],
};


export const detectSarcasm = async (text: string): Promise<SarcasmResponse> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-pro",
      contents: `Analyze the following text for its sentiment and then determine if it is sarcastic. The text might be in a code-mixed language (like Hinglish or Spanglish). Text: "${text}"`,
      config: {
        systemInstruction: `You are an expert in linguistics and sentiment analysis, specializing in detecting sarcasm in code-mixed text. First, determine the overall sentiment (positive, negative, or neutral). Then, using the sentiment as context, analyze the user's text to determine if it is sarcastic. Provide your complete analysis in a structured JSON format. Sarcasm often involves expressing a negative sentiment using positive words, or vice-versa.`,
        responseMimeType: "application/json",
        responseSchema: sarcasmSchema,
      }
    });

    const jsonString = response.text.trim();
    if (!jsonString) {
        throw new Error("Received an empty response from the API.");
    }
    
    const parsedResponse = JSON.parse(jsonString) as SarcasmResponse;
    return parsedResponse;
  } catch (error) {
    console.error("Error detecting sarcasm:", error);
    // Improve error message for common issues
    if (error instanceof SyntaxError) {
        throw new Error("Failed to parse the API response. The format might be incorrect.");
    }
    throw new Error("Failed to communicate with the Sarcasm Detection API.");
  }
};