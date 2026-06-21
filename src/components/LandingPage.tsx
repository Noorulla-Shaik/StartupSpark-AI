import React from 'react';
import { Rocket, Target, Sparkles, TrendingUp, MessageSquare } from 'lucide-react';
import type { StartupIdea } from '../types';

interface LandingPageProps {
  onStart: () => void;
  onSelectSample: (idea: StartupIdea) => void;
}

const SAMPLE_IDEAS: (StartupIdea & { description: string })[] = [
  {
    name: "EcoBin AI",
    industry: "Environmental Tech",
    targetAudience: "Eco-conscious households, municipalities, and apartment complexes",
    problem: "People want to recycle properly but get confused by local rules, leading to high contamination rates and trash in landfills.",
    solution: "A smart bin attachment with a camera and lightweight AI that scans items and instantly shows which bin they belong to, paired with a rewarding mobile app.",
    budget: "Seed stage (approx. $50,000 for hardware prototypes and MVP app development)",
    description: "AI-powered smart recycling guide."
  },
  {
    name: "SkillSwap",
    industry: "EdTech & Community",
    targetAudience: "Freelancers, students, and professionals wanting to learn new skills without high course fees",
    problem: "Self-learning is lonely, and high-quality bootcamps/courses are extremely expensive, while many people have valuable skills they could trade.",
    solution: "A local, trust-verified barter platform that matches people for 1-on-1 skill exchange (e.g., learn French from a native speaker in exchange for teaching React).",
    budget: "Pre-seed ($15,000 for web platform development and marketing)",
    description: "Barter network for learning skills."
  },
  {
    name: "OptiShift",
    industry: "Logistics / Healthcare",
    targetAudience: "Hospital administrators and nurse shift managers",
    problem: "Manual shift scheduling leads to burnout, high turnover, and scheduling conflicts in hospitals.",
    solution: "An algorithmic, AI-driven rostering tool that automatically suggests schedules matching patient volume projections, nurse fatigue metrics, and personal preferences.",
    budget: "Early stage ($80,000 for enterprise security compliance, API integrations, and sales)",
    description: "Automated hospital shift optimizer."
  }
];

export const LandingPage: React.FC<LandingPageProps> = ({ onStart, onSelectSample }) => {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-4 overflow-hidden pt-20 pb-16">
      {/* Background Orbs */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-brand-purple/20 rounded-full blur-3xl animate-pulse-slow"></div>
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-brand-pink/15 rounded-full blur-3xl animate-pulse-slow"></div>
      <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-brand-cyan/10 rounded-full blur-3xl"></div>

      {/* Hero Header */}
      <div className="relative z-10 text-center max-w-4xl mx-auto space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-purple/10 border border-brand-purple/30 text-brand-purple text-xs font-semibold uppercase tracking-wider animate-bounce">
          <Sparkles className="w-4 h-4" />
          Hackathon Edition
        </div>
        
        <h1 className="font-display font-extrabold text-5xl md:text-7xl tracking-tight text-white leading-none">
          Ignite Your Idea With <br />
          <span className="bg-gradient-to-r from-brand-purple via-brand-pink to-brand-cyan bg-clip-text text-transparent glow-text">
            StartupSpark AI
          </span>
        </h1>
        
        <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto font-sans leading-relaxed">
          Instantly stress-test your startup concept. Get deep market insights, comprehensive SWOT analysis, competitor matrices, and custom coaching from AI experts.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-6">
          <button
            onClick={onStart}
            className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-brand-purple to-brand-pink hover:from-brand-purple/90 hover:to-brand-pink/90 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-brand-purple/20 hover:shadow-brand-purple/40 hover:-translate-y-0.5 glow-btn cursor-pointer font-display"
          >
            Launch Idea Analyzer
          </button>
        </div>
      </div>

      {/* Features Grid */}
      <div className="relative z-10 max-w-6xl w-full mx-auto mt-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass-panel p-6 rounded-2xl hover:border-brand-purple/30 transition-all duration-300 group">
          <div className="w-12 h-12 rounded-xl bg-brand-purple/10 border border-brand-purple/20 flex items-center justify-center text-brand-purple mb-4 group-hover:scale-110 transition-transform">
            <Rocket className="w-6 h-6" />
          </div>
          <h3 className="font-display font-bold text-lg text-white mb-2">Startup Score</h3>
          <p className="text-gray-400 text-sm font-sans leading-relaxed">
            Get an instant AI-powered startup score indicating feasibility, viability, and investor appeal.
          </p>
        </div>

        <div className="glass-panel p-6 rounded-2xl hover:border-brand-pink/30 transition-all duration-300 group">
          <div className="w-12 h-12 rounded-xl bg-brand-pink/10 border border-brand-pink/20 flex items-center justify-center text-brand-pink mb-4 group-hover:scale-110 transition-transform">
            <Target className="w-6 h-6" />
          </div>
          <h3 className="font-display font-bold text-lg text-white mb-2">SWOT & Competitors</h3>
          <p className="text-gray-400 text-sm font-sans leading-relaxed">
            Uncover key strengths, weaknesses, hidden threats, and detailed battlecards for direct competitors.
          </p>
        </div>

        <div className="glass-panel p-6 rounded-2xl hover:border-brand-cyan/30 transition-all duration-300 group">
          <div className="w-12 h-12 rounded-xl bg-brand-cyan/10 border border-brand-cyan/20 flex items-center justify-center text-brand-cyan mb-4 group-hover:scale-110 transition-transform">
            <TrendingUp className="w-6 h-6" />
          </div>
          <h3 className="font-display font-bold text-lg text-white mb-2">Revenue Modeling</h3>
          <p className="text-gray-400 text-sm font-sans leading-relaxed">
            Discover tailored monetization models matching your target audience and growth scale.
          </p>
        </div>

        <div className="glass-panel p-6 rounded-2xl hover:border-brand-purple/30 transition-all duration-300 group">
          <div className="w-12 h-12 rounded-xl bg-brand-purple/10 border border-brand-purple/20 flex items-center justify-center text-brand-purple mb-4 group-hover:scale-110 transition-transform">
            <MessageSquare className="w-6 h-6" />
          </div>
          <h3 className="font-display font-bold text-lg text-white mb-2">AI Mentor Chat</h3>
          <p className="text-gray-400 text-sm font-sans leading-relaxed">
            Chat 1-on-1 with customized AI advisors like a YC Partner, marketing guru, or engineering lead.
          </p>
        </div>
      </div>

      {/* Quick Test / Carousel Templates */}
      <div className="relative z-10 max-w-4xl w-full mx-auto mt-20 text-center">
        <h3 className="font-display font-bold text-xl text-white mb-6">Or try a pre-loaded startup template:</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {SAMPLE_IDEAS.map((sample, idx) => (
            <button
              key={idx}
              onClick={() => onSelectSample(sample)}
              className="text-left glass-panel p-5 rounded-xl border border-white/5 hover:border-brand-purple/30 hover:bg-brand-card/30 transition-all cursor-pointer group"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-brand-purple uppercase">{sample.industry}</span>
                <span className="text-xs text-gray-500 font-sans">{sample.name}</span>
              </div>
              <h4 className="font-display font-bold text-white group-hover:text-brand-purple transition-colors mb-1">
                {sample.name}
              </h4>
              <p className="text-xs text-gray-400 font-sans line-clamp-2">
                {sample.description}
              </p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
