import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function askFoundationAI(query: string, foundationInfo: any) {
  const model = "gemini-3-flash-preview";
  const systemInstruction = `
    You are the Wadee’Ah Foundation Assistant. 
    The foundation is represented by SMC Batch 30.
    You have access to the following foundation information:
    ${JSON.stringify(foundationInfo)}
    Answer queries related to the foundation's mission (supporting orphans at Khpal Kor Foundation), volunteers, financials, collaborations, and appeals.
    Keep answers helpful, modern, and inspiring.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: query,
      config: {
        systemInstruction,
      },
    });
    return response.text;
  } catch (error) {
    console.error("AI Query Error:", error);
    return "I'm sorry, I couldn't process your query at the moment. Please try again later.";
  }
}
