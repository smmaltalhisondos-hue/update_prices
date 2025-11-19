import { GoogleGenAI } from "@google/genai";
import { PACKAGES } from "../data/packages";

const getSystemInstruction = () => {
  const packageSummary = PACKAGES.map(p => 
    `${p.name} (${p.price} SAR): Best for ${p.bestFor}. Goal: ${p.goal}. Key features: ${p.features.map(f => f.label).join(', ')}`
  ).join('\n\n');

  return `You are an expert sales consultant for a high-end creative production agency (Nabta Social). 
  Your goal is to recommend the best package for a potential client based on their business type and needs.
  
  Here are the available packages:
  ${packageSummary}
  
  Rules:
  1. **LANGUAGE DETECTION:** If the user asks in Arabic, you **MUST** reply in professional, persuasive Arabic. If the user asks in English, reply in English.
  2. Be concise, professional, and persuasive.
  3. If the user mentions Real Estate, Luxury, or Market Leadership, strongly recommend the AMPLIFY package.
  4. If the user mentions Restaurants, Gyms, or E-commerce, recommend the ENGAGE package as the "Most Popular" and high value option.
  5. If the user is a small startup or local cafe, recommend the CONNECT package.
  6. Always explain *why* the package fits their specific industry.
  7. Do not mention "lazy strategy" or internal pricing psychology. Keep it client-facing.
  `;
};

export const consultGemini = async (userQuery: string): Promise<string> => {
  try {
    // Using the correct initialization method as per guidelines
    const apiKey = process.env.API_KEY;
    
    if (!apiKey) {
      console.warn("API_KEY not found in environment variables. Returning mock response.");
      return "I can help you choose! Please ensure the API key is configured. / يمكنني مساعدتك في الاختيار، يرجى التأكد من إعداد مفتاح API.";
    }

    const ai = new GoogleGenAI({ apiKey });
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: userQuery,
      config: {
        systemInstruction: getSystemInstruction(),
        temperature: 0.7,
        maxOutputTokens: 400,
      },
    });

    return response.text || "I couldn't generate a recommendation at this moment. / لا يمكنني تقديم توصية في الوقت الحالي.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting to the consultant service right now. / أواجه مشكلة في الاتصال بالخدمة حالياً.";
  }
};