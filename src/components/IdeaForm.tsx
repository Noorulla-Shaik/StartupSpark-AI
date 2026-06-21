import React, { useState, useEffect } from 'react';
import { Rocket, Sparkles, ShieldAlert } from 'lucide-react';
import type { StartupIdea } from '../types';

interface IdeaFormProps {
  onSubmit: (idea: StartupIdea) => void;
  isLoading: boolean;
  initialData: StartupIdea | null;
}

const INDUSTRIES = [
  "SaaS & Software",
  "Artificial Intelligence",
  "Fintech",
  "Healthtech",
  "Edtech",
  "E-commerce & Retail",
  "Cleantech & Energy",
  "Logistics & Supply Chain",
  "EdTech & Community",
  "Proptech & Real Estate",
  "Other"
];

const BUDGET_OPTIONS = [
  "Bootstrapped / Self-funded (Under $10k)",
  "Pre-Seed (approx. $10k - $50k)",
  "Seed Stage (approx. $50k - $250k)",
  "Series A & Beyond ($250k+)"
];

export const IdeaForm: React.FC<IdeaFormProps> = ({ onSubmit, isLoading, initialData }) => {
  const [name, setName] = useState('');
  const [industry, setIndustry] = useState('');
  const [targetAudience, setTargetAudience] = useState('');
  const [problem, setProblem] = useState('');
  const [solution, setSolution] = useState('');
  const [budget, setBudget] = useState('');
  const [error, setError] = useState('');

  // Auto-fill when initialData changes (like selecting a template from Landing Page)
  useEffect(() => {
    if (initialData) {
      setName(initialData.name);
      setIndustry(initialData.industry);
      setTargetAudience(initialData.targetAudience);
      setProblem(initialData.problem);
      setSolution(initialData.solution);
      setBudget(initialData.budget);
    }
  }, [initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name || !industry || !targetAudience || !problem || !solution || !budget) {
      setError("Please fill out all fields before submitting.");
      return;
    }

    onSubmit({
      name,
      industry,
      targetAudience,
      problem,
      solution,
      budget
    });
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 relative">
      <div className="glass-panel p-8 md:p-10 rounded-3xl border border-white/5 shadow-2xl relative z-10 overflow-hidden">
        {/* Glow header bar */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-brand-purple via-brand-pink to-brand-cyan"></div>
        
        <div className="text-center mb-8">
          <h2 className="font-display font-extrabold text-3xl text-white flex items-center justify-center gap-2">
            <Rocket className="w-8 h-8 text-brand-purple" />
            Pitch Your Startup Idea
          </h2>
          <p className="text-gray-400 mt-2 text-sm font-sans">
            Our AI engine will analyze your pitch against market dynamics, competitor landscapes, and revenue optimization vectors.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl text-sm flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Grid Layout for name/industry */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400">
                Startup / Project Name
              </label>
              <input
                type="text"
                placeholder="e.g. EcoBin AI"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-brand-dark border border-brand-border rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-purple transition-all font-sans"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400">
                Industry Sector
              </label>
              <select
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                className="w-full bg-brand-dark border border-brand-border rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-purple transition-all font-sans cursor-pointer"
              >
                <option value="" disabled>Select industry...</option>
                {INDUSTRIES.map((ind, i) => (
                  <option key={i} value={ind}>{ind}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Target Audience */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400">
              Target Customer / Audience
            </label>
            <textarea
              rows={2}
              placeholder="Who are your primary buyers? (e.g. Busy freelance designers, small clinic managers)"
              value={targetAudience}
              onChange={(e) => setTargetAudience(e.target.value)}
              className="w-full bg-brand-dark border border-brand-border rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-purple transition-all font-sans resize-none"
            />
          </div>

          {/* Problem Statement */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400">
              The Problem You're Solving
            </label>
            <textarea
              rows={3}
              placeholder="What core frustration or gap exists in the market? Be specific."
              value={problem}
              onChange={(e) => setProblem(e.target.value)}
              className="w-full bg-brand-dark border border-brand-border rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-purple transition-all font-sans resize-none"
            />
          </div>

          {/* Proposed Solution */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400">
              Your Solution (Product/Service)
            </label>
            <textarea
              rows={3}
              placeholder="How does your product solve the problem? What is the core value proposition?"
              value={solution}
              onChange={(e) => setSolution(e.target.value)}
              className="w-full bg-brand-dark border border-brand-border rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-purple transition-all font-sans resize-none"
            />
          </div>

          {/* Budget / Scale */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400">
              Target Scale & Funding Needs
            </label>
            <select
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className="w-full bg-brand-dark border border-brand-border rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-purple transition-all font-sans cursor-pointer"
            >
              <option value="" disabled>Select expected scale...</option>
              {BUDGET_OPTIONS.map((opt, i) => (
                <option key={i} value={opt}>{opt}</option>
              ))}
            </select>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-brand-purple to-brand-pink hover:from-brand-purple/90 hover:to-brand-pink/90 text-white font-semibold py-4 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed glow-btn font-display text-lg"
          >
            {isLoading ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Processing validation algorithms...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                Analyze Idea Now
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};
