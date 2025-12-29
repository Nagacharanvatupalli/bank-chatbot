
import { SYSTEM_INSTRUCTIONS } from "../constants";
import { Language, UserRole } from "../types";

export const getAIResponse = async (
  message: string, 
  role: 'client' | 'staff', 
  lang: Language
): Promise<string> => {
  try {
    const apiKey = process.env.PERPLEXITY_API_KEY || '';
    
    if (!apiKey) {
      console.error("Perplexity API Key is missing");
      return "Error: API key not configured. Please try again later.";
    }

    const requestBody = {
      model: 'sonar-pro',
      messages: [
        {
          role: 'system',
          content: SYSTEM_INSTRUCTIONS(role, lang),
        },
        {
          role: 'user',
          content: message,
        },
      ],
      temperature: 0.7,
      max_tokens: 1024,
    };

    console.log("Sending request to Perplexity API...");
    const response = await fetch('https://api.perplexity.ai/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Perplexity API Error Status:", response.status);
      console.error("Perplexity API Error Response:", errorText);
      return "Error: Unable to connect to the banking assistant. Please try again later.";
    }

    const data = await response.json();
    console.log("Perplexity Response received successfully");
    return data.choices[0].message.content || "I apologize, but I am unable to process that request right now.";
  } catch (error) {
    console.error("Perplexity Request Error:", error);
    return "Error: Unable to connect to the banking assistant. Please try again later.";
  }
};
