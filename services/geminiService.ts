
import { GoogleGenAI } from "@google/genai";

// Ensure the API_KEY is available in the environment variables
if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const diagnoseError = async (robotName: string, errorLog: string): Promise<string> => {
  const prompt = `
    A manufacturing robot named "${robotName}" has reported an error.
    Error Log: "${errorLog}"
    
    As an expert in robotics engineering, provide a concise diagnosis and a numbered list of recommended actions.
    Format your response clearly. Start with "AI Diagnosis:", then "Recommended Actions:".
  `;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-preview-04-17',
        contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error diagnosing with Gemini:", error);
    return "An error occurred while communicating with the AI. Please check the console for details.";
  }
};

export const generateTaskDescription = async (taskName: string): Promise<string> => {
    const prompt = `
        Generate a concise, single-sentence operational description for a manufacturing robot task named: "${taskName}".
        The description should be clear, direct, and suitable for a task log.
        Example: For "Weld Chassis Frame", the output could be "Execute welding sequence on the main vehicle chassis frame."
    `;
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-preview-04-17',
            contents: prompt,
        });
        return response.text.replace(/\"/g, ""); // Remove quotes from response
    } catch (error) {
        console.error("Error generating task description with Gemini:", error);
        return "Failed to generate AI description.";
    }
}
