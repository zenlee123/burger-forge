import { GoogleGenAI, Type } from "@google/genai";
import { MENU_ITEMS } from "../constants";
import { AIRecommendation } from "../types";

// Initialize client only if key exists to prevent crashes in development without env
const apiKey = process.env.API_KEY || '';
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const getMenuRecommendation = async (userQuery: string): Promise<AIRecommendation> => {
  if (!ai) {
    // Simulation for demo purposes if no API key is present
    console.warn("No API Key found. Returning mock data.");
    return new Promise(resolve => setTimeout(() => resolve({
      recommendedItemIds: ['b1', 's1', 'd1'],
      reasoning: "Since you didn't provide an API Key, here is our classic combo! (Mock Response)"
    }), 1500));
  }

  const menuContext = MENU_ITEMS.map(item => 
    `ID: ${item.id}, Name: ${item.name}, Desc: ${item.description}, Category: ${item.category}, Spicy: ${item.spicy}, Veg: ${item.vegetarian}`
  ).join('\n');

  const systemInstruction = `
    You are an expert gourmet burger chef and waiter at 'BurgerForge'. 
    Your goal is to recommend a meal combo (Burger + Side + Drink is common, but follow user intent) based on the user's craving.
    
    Here is the menu:
    ${menuContext}

    Rules:
    1. Select items that best match the user's description.
    2. If the user is vague (e.g., "I'm hungry"), recommend a popular combo.
    3. Return the IDs of the recommended items and a short, appetizing reasoning for the choice.
    4. Keep the reasoning under 2 sentences, enthusiastic and polite.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: userQuery,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            recommendedItemIds: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of Item IDs from the menu that are recommended."
            },
            reasoning: {
              type: Type.STRING,
              description: "A short explanation of why these items were chosen."
            }
          },
          required: ["recommendedItemIds", "reasoning"]
        }
      }
    });

    if (response.text) {
      const result = JSON.parse(response.text) as AIRecommendation;
      return result;
    } else {
      throw new Error("No response text from Gemini");
    }
  } catch (error) {
    console.error("Gemini API Error:", error);
    // Fallback
    return {
      recommendedItemIds: ['b1'],
      reasoning: "We're having trouble connecting to our AI Chef, but you can never go wrong with The Classic Forge!"
    };
  }
};
