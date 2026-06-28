import { GoogleGenerativeAI } from "@google/generative-ai";
import type { StartupIdea, ValidationReport } from "../types";
const GEMINI_MODEL = "gemini-2.5-flash";
const getApiKey = (): string => {
  return (import.meta.env.VITE_GEMINI_API_KEY as string) || '';
};

export const isApiKeyAvailable = (): boolean => {
  return !!getApiKey();
};

const getGenAI = (): GoogleGenerativeAI => {
  const key = getApiKey();
  if (!key) {
    throw new Error("AI service is currently unavailable. Please try again later.");
  }
  return new GoogleGenerativeAI(key);
};

export const validateIdea = async (idea: StartupIdea): Promise<Omit<ValidationReport, 'id' | 'idea' | 'createdAt'>> => {
  const genAI = getGenAI();
  const model = genAI.getGenerativeModel({
    model: GEMINI_MODEL,
    generationConfig: {
      responseMimeType: "application/json",
    },
  });
  const prompt = `
Validate the following startup idea in detail:
Name: ${idea.name} 
Industry: ${idea.industry}
Target Audience: ${idea.targetAudience}
Problem: ${idea.problem}
Solution: ${idea.solution}
Estimated Budget/Scale: ${idea.budget}

Return a valid JSON object matching this TypeScript structure:
{
  "overallScore": number, // 0 to 100 representing feasibility, viability, and market-readiness
  "successProbability": number, // 0 to 100 representing likelihood of long-term success
  "marketSizeEstimation": string, // short text estimating the market size (e.g. TAM, SAM, or growth rate)
  "swot": {
    "strengths": string[], // 4 specific strengths
    "weaknesses": string[], // 4 specific weaknesses
    "opportunities": string[], // 4 specific opportunities
    "threats": string[] // 4 specific threats
  },
  "competitors": [
    {
      "name": string,
      "marketShare": string, // e.g. "Dominant Leader", "High", "Emerging", "Niche"
      "strengths": string[], // 2 key strengths
      "weaknesses": string[], // 2 key weaknesses
      "differentiation": string // tactical advice on how this startup can compete and win
    }
  ], // list 2-3 direct or indirect competitors
  "revenueModels": [
    {
      "name": string, // e.g. "Freemium SaaS", "Subscription License", "Transaction fee"
      "description": string,
      "potential": "High" | "Medium" | "Low",
      "suitability": number // 1 to 10 suitability score
    }
  ], // list 3 recommended monetization models
  "keyRisks": string[], // 3-4 primary risks or points of failure
  "actionItems": string[], // 4-5 concrete, actionable next steps for a MVP/launch
  "mentorSummary": string, // a 3-sentence expert mentor advice summary. This will initiate the AI Mentor Chat.
  
  // Phase 2 advanced fields
  "investorAnalysis": {
    "decision": "Invest" | "Maybe" | "Reject",
    "reasoning": string // 3-4 sentences in the voice of a professional venture capitalist explaining the decision
  },
  "pitchDeck": [
    {
      "title": string, // Slide title (e.g. "1. Problem & Gap", "2. Our Solution", "3. Market Opportunity (TAM/SAM)", "4. Product & Tech Architecture", "5. Business & Revenue Model", "6. Competitive Edge", "7. Go-To-Market & Growth Hack", "8. 30-Day Execution Roadmap", "9. Key Risks & Mitigations", "10. The Ask & Milestones")
      "bullets": string[] // 3-4 specific bullet points for this slide
    }
  ], // list exactly 10 slides representing a complete pitch deck outline
  "roadmap": [
    {
      "week": number, // 1, 2, 3, or 4
      "milestone": string, // milestone title for the week
      "tasks": string[] // 3-4 actionable tasks for the week
    }
  ], // list exactly 4 weeks (representing a 30-day action plan)
  "roast": string // a brutally honest, humorous, and highly critical roast of the startup's weaknesses, logic, and potential flaws (1-2 paragraphs). Sound like a cynical venture capitalist or TechCrunch editor.
}
`;

  const result = await model.generateContent(prompt);
  const text = result.response.text();
  if (!text) {
    throw new Error("Received empty response from Gemini AI.");
  }

  return JSON.parse(text);
};

