
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateMarketingCampaign = async (packageName: string, price: number) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Create a high-converting SMS and Social Media post for an ISP selling a package named "${packageName}" for ${price} KSH. Keep it short, local to Kenya, and exciting.`,
    config: {
      temperature: 0.7,
    }
  });
  return response.text;
};

export const analyzeUsageData = async (usageJson: any) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: `Analyze this ISP usage data and suggest optimization or new packages: ${JSON.stringify(usageJson)}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          insight: { type: Type.STRING },
          recommendedAction: { type: Type.STRING },
          trend: { type: Type.STRING }
        },
        required: ["insight", "recommendedAction", "trend"]
      }
    }
  });
  return JSON.parse(response.text);
};
