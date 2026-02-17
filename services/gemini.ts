
import { GoogleGenAI, Type } from "@google/genai";
import { GenerationResult, VlogScript } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateVlogScript(topic: string): Promise<GenerationResult> {
  const model = "gemini-3-flash-preview";
  const prompt = `Generate a detailed vlog script and social media metadata for the topic: "${topic}". 
  Use Google Search to find the most up-to-date and trending information related to this topic.
  
  Format the output strictly as JSON with the following structure:
  {
    "title": "A catchy vlog title",
    "hook": "An attention-grabbing opening sentence",
    "mainPoints": [
      {
        "point": "Short point title",
        "description": "Details for the host to speak about",
        "visualSuggestion": "Ideas for b-roll or visuals"
      }
    ],
    "callToAction": "A prompt for the viewers to engage",
    "suggestedCaption": "A Facebook-optimized caption (max 300 words)",
    "suggestedHashtags": ["hashtag1", "hashtag2"]
  }`;

  const response = await ai.models.generateContent({
    model,
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    config: {
      tools: [{ googleSearch: {} }],
      responseMimeType: "application/json",
      // We don't use responseSchema here because googleSearch tool doesn't support it 
      // with responseMimeType in some versions, so we rely on the prompt instructions.
    },
  });

  const text = response.text || "";
  let script: VlogScript;
  
  try {
    script = JSON.parse(text.replace(/```json|```/g, ''));
  } catch (e) {
    console.error("Failed to parse script JSON", e);
    throw new Error("Failed to generate a valid script structure.");
  }

  // Extract grounding sources
  const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
  const sources = groundingChunks
    .map(chunk => chunk.web)
    .filter(web => web && web.uri && web.title) as { title: string; uri: string }[];

  return { script, sources };
}
