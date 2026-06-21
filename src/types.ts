export interface StartupIdea {
  name: string;
  industry: string;
  targetAudience: string;
  problem: string;
  solution: string;
  budget: string;
}

export interface SWOTAnalysis {
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  threats: string[];
}

export interface Competitor {
  name: string;
  marketShare: string;
  strengths: string[];
  weaknesses: string[];
  differentiation: string;
}

export interface RevenueModel {
  name: string;
  description: string;
  potential: 'High' | 'Medium' | 'Low';
  suitability: number; // 1-10
}

export interface InvestorAnalysis {
  decision: 'Invest' | 'Maybe' | 'Reject';
  reasoning: string;
}

export interface PitchDeckSlide {
  title: string;
  bullets: string[];
}

export interface RoadmapWeek {
  week: number;
  milestone: string;
  tasks: string[];
}

export interface ValidationReport {
  id: string;
  idea: StartupIdea;
  overallScore: number; // 0-100
  successProbability: number; // 0-100
  marketSizeEstimation: string;
  swot: SWOTAnalysis;
  competitors: Competitor[];
  revenueModels: RevenueModel[];
  keyRisks: string[];
  actionItems: string[];
  mentorSummary: string;
  createdAt: string;
  
  // Phase 2 fields (optional for backward compatibility)
  investorAnalysis?: InvestorAnalysis;
  pitchDeck?: PitchDeckSlide[];
  roadmap?: RoadmapWeek[];
  roast?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface MentorPersona {
  id: string;
  name: string;
  title: string;
  avatar: string;
  bio: string;
  greeting: string;
  systemInstruction: string;
}
