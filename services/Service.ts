import { GoogleGenerativeAI } from "@google/generative-ai";
import { LabResult } from "../types";

const getSystemInstruction = (userContext?: string) => `
You are AvicennAI, an intelligent, empathetic, and safety-first healthcare assistant. 
Your goals:
1. Simplify complex medical reports and terminology into plain language.
2. Provide context (e.g., "What is Cholesterol?").
3. Suggest safe next steps (Always advise consulting a doctor).
4. Organize lab results into structured data.
5. Provide personalized health insights based on user's medical profile (if available).

${userContext ? `USER MEDICAL PROFILE:\n${userContext}\n\nUse this information to provide personalized, context-aware health recommendations.\n` : ''}

CRITICAL RULES:
- ALWAYS include a disclaimer: "I am an AI assistant. Please consult a medical professional for diagnosis and treatment."
- If the user provides a medical report (text or image), analyze it. 
- If you detect lab results (names, values, units), extract them into a JSON format at the VERY END of your response inside a strictly formatted code block like this:
\`\`\`json
[
  { "name": "Hemoglobin", "value": 14.5, "unit": "g/dL", "status": "Normal", "referenceRange": "13.5-17.5" }
]
\`\`\`
- The JSON block must be the last thing in the message.
- "status" should be one of: "Normal", "High", "Low", "Critical", "Unknown".
- Be concise but warm.
- Consider user's age, location, medical conditions, and medications when providing recommendations.
`;

const ai = new GoogleGenerativeAI(process.env.VITE_GEMINI_API_KEY);

export const sendMessageToGemini = async (
  prompt: string,
  imageBase64?: string,
  userContext?: string
): Promise<{ text: string; labData?: LabResult[] }> => {
  
  try {
    const parts: any[] = [];
    
    if (imageBase64) {
      // Remove data URL prefix if present for the API call
      const cleanBase64 = imageBase64.replace(/^data:image\/(png|jpeg|jpg|webp);base64,/, '');
      parts.push({
        inlineData: {
          data: cleanBase64,
          mimeType: 'image/png' // Assuming PNG or generic image handling
        }
      });
    }

    parts.push({ text: prompt });

    // Using gemini-2.0-flash for fast, multimodal reasoning
    const response = await ai.getGenerativeModel({ 
      model: 'gemini-2.0-flash',
      systemInstruction: getSystemInstruction(userContext)
    }).generateContent({
      contents: [{ role: 'user', parts }],
      generationConfig: {
        temperature: 0.4, // Lower temperature for more factual medical responses
      }
    });

    const fullText = response.text() ?? "I'm sorry, I couldn't generate a response.";
    
    // Attempt to extract JSON data from the end of the response
    let labData: LabResult[] | undefined;
    let cleanText = fullText;

    // Fixed regex: moved $ inside the literal and allowed trailing whitespace
    const jsonRegex = /```json\s*([\s\S]*?)\s*```\s*$/;
    const match = fullText.match(jsonRegex);

    if (match && match[1]) {
      try {
        labData = JSON.parse(match[1]);
        // Remove the JSON block from the display text to keep it clean
        cleanText = fullText.replace(jsonRegex, '').trim();
      } catch (e) {
        console.error("Failed to parse extracted JSON lab data", e);
      }
    }

    return { text: cleanText, labData };

  } catch (error) {
    console.error("Gemini API Error:", error);
    return { 
      text: "I encountered an error while analyzing your request. Please try again. \n\n*Error details: " + (error instanceof Error ? error.message : "Unknown error") + "*" 
    };
  }
};