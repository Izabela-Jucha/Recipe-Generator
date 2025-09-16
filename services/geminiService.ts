import { GoogleGenAI, Type } from "@google/genai";
import type { Recipe } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

const getPrompt = (ingredients: string[], language: 'en' | 'pl'): string => {
    const ingredientsString = ingredients.join(', ');

    if (language === 'pl') {
        return `
        Na podstawie następujących składników, wygeneruj 3 kreatywne i pyszne przepisy.
        Składniki: ${ingredientsString}.
        
        Dla każdego przepisu podaj nazwę (recipeName), krótki opis (description), czas przygotowania (prepTime), czas gotowania (cookTime), liczbę porcji (servings), listę wymaganych składników z ilościami (ingredients) oraz instrukcje krok po kroku (instructions).
        Odpowiedź musi być w języku polskim. Upewnij się, że odpowiedź jest prawidłową tablicą JSON.
      `;
    }

    return `
      Based on the following ingredients, generate 3 creative and delicious recipes.
      Ingredients: ${ingredientsString}.
      
      For each recipe, provide a name, a short description, preparation time, cooking time, servings, a list of required ingredients (including the ones provided and any others needed), and step-by-step instructions.
      Ensure your response is a valid JSON array.
    `;
};


export async function generateRecipes(ingredients: string[], language: 'en' | 'pl'): Promise<Recipe[] | null> {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set.");
  }

  const prompt = getPrompt(ingredients, language);

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              recipeName: { type: Type.STRING, description: "The name of the recipe." },
              description: { type: Type.STRING, description: "A brief, appealing description of the dish." },
              prepTime: { type: Type.STRING, description: "Time to prepare ingredients (e.g., '15 minutes')." },
              cookTime: { type: Type.STRING, description: "Time for cooking (e.g., '30 minutes')." },
              servings: { type: Type.STRING, description: "How many people the recipe serves (e.g., '4 servings')." },
              ingredients: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "A list of all ingredients with quantities."
              },
              instructions: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "Step-by-step cooking instructions."
              }
            },
            required: ["recipeName", "description", "prepTime", "cookTime", "servings", "ingredients", "instructions"]
          }
        },
      },
    });

    const jsonText = response.text.trim();
    if (!jsonText) {
      console.error("Gemini API returned an empty response.");
      return null;
    }

    const recipes: Recipe[] = JSON.parse(jsonText);
    return recipes;

  } catch (error) {
    console.error("Error generating recipes:", error);
    if (error instanceof Error) {
        throw new Error(`Failed to generate recipes from Gemini API: ${error.message}`);
    }
    throw new Error("An unknown error occurred while communicating with the Gemini API.");
  }
}
