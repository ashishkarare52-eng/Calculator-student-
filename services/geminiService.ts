
import { GoogleGenAI, Type } from "@google/genai";

export const getMathExplanation = async (expression: string, result: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const prompt = `Explain the mathematical logic behind this calculation: ${expression} = ${result}. 
  Provide a simple, clear explanation and break it down into logical steps. 
  If the expression is complex, explain the concepts used (like order of operations, trigonometry, or calculus).`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction: "You are a friendly and world-class math tutor. You provide clear, concise, and encouraging explanations.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            explanation: {
              type: Type.STRING,
              description: "A high-level explanation of the math concept."
            },
            steps: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Step-by-step breakdown of the calculation."
            }
          },
          required: ["explanation", "steps"]
        }
      }
    });

    const data = JSON.parse(response.text || '{}');
    return data;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return {
      explanation: "I couldn't generate an explanation right now. Please check your connection or try a different calculation.",
      steps: []
    };
  }
};
