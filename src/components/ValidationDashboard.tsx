import React, { useState } from 'react';
import { 
  ShieldCheck, AlertOctagon, TrendingUp, HelpCircle, 
  ArrowRight, DollarSign, Target, 
  Zap, Award, ListChecks, MessageSquare, PlusCircle,
  Flame, Download, ChevronLeft, ChevronRight, Presentation,
  CalendarDays, CheckSquare, XCircle
} from 'lucide-react';
import type { ValidationReport, PitchDeckSlide, RoadmapWeek } from '../types';

interface ValidationDashboardProps {
  report: ValidationReport;
  onOpenChat: () => void;
  onNewPitch: () => void;
}

export const ValidationDashboard: React.FC<ValidationDashboardProps> = ({ report, onOpenChat, onNewPitch }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'swot' | 'competitors' | 'revenue' | 'investor' | 'pitchdeck' | 'roadmap'>('overview');
  const [isRoastMode, setIsRoastMode] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);

  const { idea, overallScore, successProbability, marketSizeEstimation, swot, competitors, revenueModels, keyRisks, actionItems, mentorSummary } = report;

  // Safe fallbacks for Phase 2 optional fields (maintains backward compatibility with localStorage)
  const investorAnalysis = report.investorAnalysis || {
    decision: overallScore >= 80 ? 'Invest' as const : overallScore >= 60 ? 'Maybe' as const : 'Reject' as const,
    reasoning: overallScore >= 80 
      ? `The startup displays a strong core problem definition and a clear differentiated value proposition. The market scalability indicators are high. Strong candidate for early seed funding.` 
      : overallScore >= 60 
      ? `Viable concept but needs additional customer validation and clearer product-market alignment before proceeding to investment.`
      : `The team needs to re-evaluate the primary customer pain point. The existing solution faces high competitive barriers and low scalability potential.`
  };

  const pitchDeck: PitchDeckSlide[] = report.pitchDeck || [
    { title: "1. Problem & Gap", bullets: [idea.problem, "Unaddressed pain points in current workflows", "Economic cost of ignoring the problem"] },
    { title: "2. Our Solution", bullets: [idea.solution, "Differentiated value prop", "Core benefits for users"] },
    { title: "3. Market Opportunity", bullets: [`Scale Target: ${idea.budget}`, `Market Estimation: ${marketSizeEstimation}`, "Strong growth trends in target sector"] },
    { title: "4. Target Customer", bullets: [idea.targetAudience, "High willingness to pay", "Identifiable early adopter segments"] },
    { title: "5. Business & Revenue Model", bullets: revenueModels.map(r => `${r.name}: ${r.description.slice(0, 50)}...`) },
    { title: "6. Competitor Battleground", bullets: competitors.map(c => `${c.name}: ${c.differentiation.slice(0, 50)}...`) },
    { title: "7. Go-To-Market", bullets: ["Focus on zero-cost organic marketing", "Direct sales outreach to early adopters", "Strategic referral loops"] },
    { title: "8. Risks & Mitigations", bullets: keyRisks.slice(0, 3) },
    { title: "9. Milestones & Ask", bullets: actionItems.slice(0, 3) },
    { title: "10. Conclusion", bullets: [mentorSummary, "Launch ready and pre-validated by AI"] }
  ];

  const roadmap: RoadmapWeek[] = report.roadmap || [
    { week: 1, milestone: "MVP Spec & Prototypes", tasks: [actionItems[0] || "Draft wireframes", "Conduct initial target audience interviews", "Configure development workspace"] },
    { week: 2, milestone: "Core Implementation", tasks: [actionItems[1] || "Develop core database schema", "Build basic front-end view layout", "Integrate core services"] },
    { week: 3, milestone: "Testing & Tweaks", tasks: [actionItems[2] || "Perform internal system testing", "Set up analytics monitoring tools", "Deploy beta staging build"] },
    { week: 4, milestone: "Beta Launch & Vault", tasks: [actionItems[3] || "Invite 10 beta testers", "Review early customer feedback", "Analyze usage parameters"] }
  ];

  const roast = report.roast || `Oh look, another startup in ${idea.industry} with a budget of "${idea.budget}". You claim to solve the problem by doing "${idea.solution.slice(0, 60)}...". Honestly, competitors like ${competitors[0]?.name || "existing players"} are already occupying this space. Unless you have an actual secret weapon, you risk building a product looking for a customer.`;

  // Circular progress calculations
  const radius = 45;
  const strokeWidth = 8;
  const circumference = 2 * Math.PI * radius;
  
  const scoreOffset = circumference - (overallScore / 100) * circumference;
  const probOffset = circumference - (successProbability / 100) * circumference;

  const getScoreColorClass = (score: number) => {
    if (score >= 80) return 'text-emerald-400 stroke-emerald-500';
    if (score >= 60) return 'text-amber-400 stroke-amber-500';
    return 'text-rose-400 stroke-rose-500';
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className={`transition-all duration-500 ${isRoastMode ? 'bg-[#150a0a]' : 'bg-[#0B0F19]'}`}>
      <div className="max-w-6xl mx-auto px-4 py-8 space-y-8 print:p-0 print:m-0 print:max-w-full">
        
        {/* Top Banner / Breadcrumb */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 glass-panel p-6 rounded-3xl border border-white/5 print:border-none print:bg-white print:text-black">
          <div>
            <span className="text-xs font-semibold text-brand-purple uppercase tracking-wider bg-brand-purple/10 px-2.5 py-1 rounded-full border border-brand-purple/20 print:border-black print:text-black">
              {idea.industry}
            </span>
            <h2 className="font-display font-black text-3xl text-white mt-2 print:text-black">{idea.name}</h2>
            <p className="text-gray-400 text-sm font-sans mt-1 print:text-gray-700">Scale Target: {idea.budget}</p>
          </div>
          
          <div className="flex flex-wrap gap-2 print:hidden">
            <button
              onClick={() => setIsRoastMode(!isRoastMode)}
              className={`px-4 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 cursor-pointer transition-all ${
                isRoastMode 
                  ? 'bg-rose-600/20 text-rose-500 border border-rose-500/40 shadow-lg shadow-rose-900/30' 
                  : 'bg-orange-500/10 hover:bg-orange-500/20 border border-orange-500/20 text-orange-400'
              }`}
            >
              <Flame className={`w-4 h-4 ${isRoastMode ? 'animate-bounce' : ''}`} />
              {isRoastMode ? "Exit Roast Mode" : "Roast Startup!"}
            </button>
            
            <button
              onClick={handlePrint}
              className="px-4 py-2.5 bg-brand-dark hover:bg-brand-card border border-brand-border text-white text-sm font-medium rounded-xl transition-all flex items-center gap-2 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Download PDF
            </button>

            <button
              onClick={onNewPitch}
              className="px-4 py-2.5 bg-brand-dark hover:bg-brand-card border border-brand-border text-white text-sm font-medium rounded-xl transition-all flex items-center gap-2 cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
              New Pitch
            </button>

            <button
              onClick={onOpenChat}
              className="px-5 py-2.5 bg-gradient-to-r from-brand-purple to-brand-pink hover:from-brand-purple/90 hover:to-brand-pink/90 text-white text-sm font-semibold rounded-xl shadow-lg transition-all flex items-center gap-2 cursor-pointer glow-btn font-display"
            >
              <MessageSquare className="w-4 h-4" />
              Talk to Mentor
            </button>
          </div>
        </div>

        {/* Roasted Banner if Active */}
        {isRoastMode && (
          <div className="p-6 bg-rose-500/10 border-2 border-dashed border-rose-500/30 rounded-3xl relative overflow-hidden animate-pulse-slow">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Flame className="w-24 h-24 text-rose-500" />
            </div>
            <h3 className="font-display font-black text-xl text-rose-400 flex items-center gap-2 mb-2">
              <Flame className="w-5 h-5 text-rose-500 animate-bounce" />
              Brutally Honest Roast Mode activated 🌶️
            </h3>
            <p className="text-gray-200 font-sans italic leading-relaxed text-sm md:text-base">
              "{roast}"
            </p>
          </div>
        )}

        {/* Main Validation Score Gauges */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 print:grid-cols-3">
          {/* Feasibility Score Card */}
          <div className="glass-panel p-6 rounded-2xl flex items-center gap-6 border border-white/5 relative overflow-hidden print:border-black print:bg-white print:text-black">
            <div className="relative w-24 h-24 flex-shrink-0">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="48"
                  cy="48"
                  r={radius}
                  className="stroke-brand-dark print:stroke-gray-200"
                  strokeWidth={strokeWidth}
                  fill="transparent"
                />
                <circle
                  cx="48"
                  cy="48"
                  r={radius}
                  className={`transition-all duration-1000 ${getScoreColorClass(overallScore)}`}
                  strokeWidth={strokeWidth}
                  fill="transparent"
                  strokeDasharray={circumference}
                  strokeDashoffset={scoreOffset}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-display font-black text-2xl text-white print:text-black">{overallScore}</span>
                <span className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold">Score</span>
              </div>
            </div>
            <div className="space-y-1">
              <h4 className="font-display font-bold text-white text-lg print:text-black">Validation Score</h4>
              <p className="text-gray-400 text-xs leading-relaxed font-sans print:text-gray-700">
                Evaluated based on problem severity, solution viability, market readiness, and business scalability.
              </p>
            </div>
          </div>

          {/* Success Probability Card */}
          <div className="glass-panel p-6 rounded-2xl flex items-center gap-6 border border-white/5 relative overflow-hidden print:border-black print:bg-white print:text-black">
            <div className="relative w-24 h-24 flex-shrink-0">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="48"
                  cy="48"
                  r={radius}
                  className="stroke-brand-dark print:stroke-gray-200"
                  strokeWidth={strokeWidth}
                  fill="transparent"
                />
                <circle
                  cx="48"
                  cy="48"
                  r={radius}
                  className={`transition-all duration-1000 stroke-brand-pink`}
                  strokeWidth={strokeWidth}
                  fill="transparent"
                  strokeDasharray={circumference}
                  strokeDashoffset={probOffset}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-display font-black text-2xl text-white print:text-black">{successProbability}%</span>
                <span className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold">Success</span>
              </div>
            </div>
            <div className="space-y-1">
              <h4 className="font-display font-bold text-white text-lg print:text-black">Success Probability</h4>
              <p className="text-gray-400 text-xs leading-relaxed font-sans print:text-gray-700">
                Likelihood of surviving early validation cycles and hitting self-sustainability or funding.
              </p>
            </div>
          </div>

          {/* Market Size Estimate Card */}
          <div className="glass-panel p-6 rounded-2xl border border-white/5 flex flex-col justify-center space-y-2 print:border-black print:bg-white print:text-black">
            <div className="flex items-center gap-2 text-brand-cyan print:text-black">
              <Target className="w-5 h-5" />
              <span className="text-xs font-semibold uppercase tracking-wider">Market Opportunity</span>
            </div>
            <h3 className="font-display font-black text-2xl text-white leading-tight print:text-black">
              {marketSizeEstimation}
            </h3>
            <p className="text-gray-400 text-xs font-sans print:text-gray-700">
              AI-modeled estimation of Addressable Market opportunity based on industry trends.
            </p>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-brand-border gap-2 overflow-x-auto pb-px print:hidden">
          {([
            { id: 'overview', label: 'overview' },
            { id: 'swot', label: 'SWOT' },
            { id: 'competitors', label: 'competitors' },
            { id: 'revenue', label: 'revenue model' },
            { id: 'investor', label: 'Investor (VC) Board' },
            { id: 'pitchdeck', label: 'Pitch Deck' },
            { id: 'roadmap', label: '30-Day Roadmap' }
          ] as const).map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 font-display font-bold text-sm border-b-2 transition-all whitespace-nowrap cursor-pointer ${
                activeTab === tab.id 
                  ? 'border-brand-purple text-brand-purple bg-brand-purple/5'
                  : 'border-transparent text-gray-400 hover:text-white hover:border-brand-border'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Contents */}
        <div className="print:block">
          
          {/* OVERVIEW TAB */}
          {(activeTab === 'overview' || window.matchMedia('print').matches) && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 print:grid-cols-1 print:gap-4 print:page-break-after">
              {/* Mentor Advice Summary */}
              <div className="lg:col-span-2 space-y-6 print:col-span-1">
                <div className="glass-panel p-8 rounded-2xl border border-brand-purple/20 bg-brand-purple/5 relative overflow-hidden print:border-black print:bg-white print:text-black">
                  <div className="absolute top-0 right-0 p-4 opacity-10 print:hidden">
                    <Award className="w-24 h-24 text-brand-purple" />
                  </div>
                  <h3 className="font-display font-black text-xl text-white flex items-center gap-2 mb-4 print:text-black">
                    <Zap className="w-5 h-5 text-brand-purple print:text-black" />
                    Mentor Kickoff Summary
                  </h3>
                  <p className="text-gray-300 font-sans italic leading-relaxed text-base print:text-black">
                    "{mentorSummary}"
                  </p>
                  <div className="mt-6 pt-4 border-t border-brand-border flex items-center justify-between print:hidden">
                    <span className="text-xs text-gray-400 font-sans">Ready to dig deeper? Chat with expert personas.</span>
                    <button
                      onClick={onOpenChat}
                      className="text-brand-purple hover:text-brand-pink text-sm font-semibold flex items-center gap-1 transition-all cursor-pointer font-display"
                    >
                      Start Mentoring Session <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Next Action Items */}
                <div className="glass-panel p-8 rounded-2xl border border-white/5 space-y-4 print:border-black print:bg-white print:text-black">
                  <h3 className="font-display font-black text-xl text-white flex items-center gap-2 print:text-black">
                    <ListChecks className="w-5 h-5 text-brand-cyan print:text-black" />
                    Launch Action Plan (MVP Roadmap)
                  </h3>
                  <div className="divide-y divide-brand-border print:divide-gray-200">
                    {actionItems.map((item, idx) => (
                      <div key={idx} className="flex gap-4 py-3.5 first:pt-0 last:pb-0 items-start">
                        <span className="w-6 h-6 rounded-full bg-brand-cyan/10 border border-brand-cyan/20 text-brand-cyan text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5 print:border-black print:text-black">
                          {idx + 1}
                        </span>
                        <span className="text-gray-300 font-sans text-sm md:text-base leading-relaxed print:text-black">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Key Risks */}
              <div className="space-y-6 print:col-span-1">
                <div className="glass-panel p-8 rounded-2xl border border-white/5 space-y-4 print:border-black print:bg-white print:text-black">
                  <h3 className="font-display font-black text-xl text-white flex items-center gap-2 print:text-black">
                    <AlertOctagon className="w-5 h-5 text-rose-500 print:text-black" />
                    Core Risk Vectors
                  </h3>
                  <p className="text-gray-400 text-xs leading-relaxed font-sans mb-2 print:text-gray-700">
                    Critical failure points identified by analyzing user pain points and competitor coverage.
                  </p>
                  <div className="space-y-3">
                    {keyRisks.map((risk, idx) => (
                      <div key={idx} className="p-4 bg-rose-500/5 border border-rose-500/10 rounded-xl flex gap-3 items-start print:bg-white print:border-black print:text-black">
                        <div className="w-2 h-2 rounded-full bg-rose-500 mt-2 flex-shrink-0" />
                        <span className="text-gray-300 text-sm font-sans leading-relaxed print:text-black">{risk}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SWOT TAB */}
          {(activeTab === 'swot' || window.matchMedia('print').matches) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 print:grid-cols-2 print:page-break-after">
              {/* Strengths */}
              <div className="glass-panel p-6 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 space-y-4 print:border-black print:bg-white print:text-black">
                <div className="flex items-center gap-2 text-emerald-400 font-display font-bold text-lg border-b border-emerald-500/20 pb-3 print:text-black print:border-black">
                  <ShieldCheck className="w-5 h-5" />
                  Strengths (Internal Advantages)
                </div>
                <ul className="space-y-3">
                  {swot.strengths.map((str, idx) => (
                    <li key={idx} className="flex gap-3 text-sm text-gray-300 font-sans leading-relaxed print:text-black">
                      <span className="text-emerald-400 font-bold print:text-black">•</span>
                      <span>{str}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Weaknesses */}
              <div className="glass-panel p-6 rounded-2xl border border-rose-500/20 bg-rose-500/5 space-y-4 print:border-black print:bg-white print:text-black">
                <div className="flex items-center gap-2 text-rose-400 font-display font-bold text-lg border-b border-rose-500/20 pb-3 print:text-black print:border-black">
                  <AlertOctagon className="w-5 h-5" />
                  Weaknesses (Internal Gaps)
                </div>
                <ul className="space-y-3">
                  {swot.weaknesses.map((weak, idx) => (
                    <li key={idx} className="flex gap-3 text-sm text-gray-300 font-sans leading-relaxed print:text-black">
                      <span className="text-rose-400 font-bold print:text-black">•</span>
                      <span>{weak}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Opportunities */}
              <div className="glass-panel p-6 rounded-2xl border border-brand-cyan/20 bg-brand-cyan/5 space-y-4 print:border-black print:bg-white print:text-black">
                <div className="flex items-center gap-2 text-brand-cyan font-display font-bold text-lg border-b border-brand-cyan/20 pb-3 print:text-black print:border-black">
                  <TrendingUp className="w-5 h-5" />
                  Opportunities (External Drivers)
                </div>
                <ul className="space-y-3">
                  {swot.opportunities.map((opp, idx) => (
                    <li key={idx} className="flex gap-3 text-sm text-gray-300 font-sans leading-relaxed print:text-black">
                      <span className="text-brand-cyan font-bold print:text-black">•</span>
                      <span>{opp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Threats */}
              <div className="glass-panel p-6 rounded-2xl border border-amber-500/20 bg-amber-500/5 space-y-4 print:border-black print:bg-white print:text-black">
                <div className="flex items-center gap-2 text-amber-400 font-display font-bold text-lg border-b border-amber-500/20 pb-3 print:text-black print:border-black">
                  <HelpCircle className="w-5 h-5" />
                  Threats (External Friction)
                </div>
                <ul className="space-y-3">
                  {swot.threats.map((thr, idx) => (
                    <li key={idx} className="flex gap-3 text-sm text-gray-300 font-sans leading-relaxed print:text-black">
                      <span className="text-amber-400 font-bold print:text-black">•</span>
                      <span>{thr}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* COMPETITORS TAB */}
          {(activeTab === 'competitors' || window.matchMedia('print').matches) && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 print:grid-cols-1 print:page-break-after">
              {competitors.map((comp, idx) => (
                <div key={idx} className="glass-panel p-6 rounded-2xl border border-white/5 flex flex-col justify-between space-y-6 print:border-black print:bg-white print:text-black">
                  <div className="space-y-4">
                    <div className="flex justify-between items-start border-b border-brand-border pb-3 print:border-black">
                      <div>
                        <h4 className="font-display font-bold text-lg text-white print:text-black">{comp.name}</h4>
                        <span className="text-[10px] uppercase font-semibold text-brand-purple bg-brand-purple/10 px-2 py-0.5 rounded-md mt-1 inline-block print:border-black print:text-black">
                          Share: {comp.marketShare}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <span className="text-xs font-semibold text-emerald-400 font-sans print:text-black">Key Strengths:</span>
                        <ul className="list-disc list-inside text-xs text-gray-400 mt-1 space-y-1 print:text-black">
                          {comp.strengths.map((s, i) => <li key={i}>{s}</li>)}
                        </ul>
                      </div>
                      <div>
                        <span className="text-xs font-semibold text-rose-400 font-sans print:text-black">Core Weaknesses:</span>
                        <ul className="list-disc list-inside text-xs text-gray-400 mt-1 space-y-1 print:text-black">
                          {comp.weaknesses.map((w, i) => <li key={i}>{w}</li>)}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="bg-brand-dark/40 border border-brand-border rounded-xl p-4 space-y-1 print:bg-white print:border-black print:text-black">
                    <span className="text-xs font-bold text-brand-cyan uppercase tracking-wider flex items-center gap-1 font-display print:text-black">
                      <Zap className="w-3.5 h-3.5" />
                      How to Defeat Them
                    </span>
                    <p className="text-gray-300 text-xs font-sans leading-relaxed print:text-black">
                      {comp.differentiation}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* REVENUE MODEL TAB */}
          {(activeTab === 'revenue' || window.matchMedia('print').matches) && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 print:grid-cols-1 print:page-break-after">
              {revenueModels.map((rev, idx) => (
                <div key={idx} className="glass-panel p-6 rounded-2xl border border-white/5 flex flex-col justify-between space-y-6 print:border-black print:bg-white print:text-black">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="font-display font-bold text-lg text-white flex items-center gap-2 print:text-black">
                        <DollarSign className="w-5 h-5 text-brand-cyan print:text-black" />
                        {rev.name}
                      </h4>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        rev.potential === 'High' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                        rev.potential === 'Medium' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                        'bg-gray-500/10 text-gray-400 border border-gray-500/20'
                      } print:border-black print:text-black`}>
                        {rev.potential} revenue
                      </span>
                    </div>
                    <p className="text-gray-400 text-sm font-sans leading-relaxed print:text-black">
                      {rev.description}
                    </p>
                  </div>

                  <div className="space-y-1 border-t border-brand-border pt-4 print:border-black">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-gray-400 font-sans print:text-black">Business Suitability</span>
                      <span className="font-bold text-white font-sans print:text-black">{rev.suitability}/10</span>
                    </div>
                    <div className="h-1.5 w-full bg-brand-dark rounded-full overflow-hidden print:bg-gray-200">
                      <div 
                        className="h-full bg-gradient-to-r from-brand-cyan to-brand-purple print:from-black print:to-black"
                        style={{ width: `${rev.suitability * 10}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* INVESTOR MODE TAB */}
          {(activeTab === 'investor' || window.matchMedia('print').matches) && (
            <div className="glass-panel p-8 rounded-3xl border border-white/5 space-y-6 print:border-black print:bg-white print:text-black print:page-break-after">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-brand-border pb-6 print:border-black">
                <div>
                  <h3 className="font-display font-black text-2xl text-white print:text-black flex items-center gap-2">
                    <Award className="w-7 h-7 text-brand-purple print:text-black" />
                    VC Investment Board Decision
                  </h3>
                  <p className="text-gray-400 text-sm font-sans mt-1 print:text-gray-700">
                    Skepticism and validation check structured by professional VC algorithms.
                  </p>
                </div>
                
                {/* Decision Badge */}
                <div className="flex-shrink-0">
                  {investorAnalysis.decision === 'Invest' ? (
                    <div className="px-6 py-3 bg-emerald-500/10 border-2 border-emerald-500/40 text-emerald-400 rounded-2xl flex items-center gap-2 font-display font-black text-xl shadow-lg shadow-emerald-950/20 print:border-black print:text-black">
                      <ShieldCheck className="w-6 h-6 text-emerald-400 print:text-black" />
                      INVEST
                    </div>
                  ) : investorAnalysis.decision === 'Maybe' ? (
                    <div className="px-6 py-3 bg-amber-500/10 border-2 border-amber-500/40 text-amber-400 rounded-2xl flex items-center gap-2 font-display font-black text-xl shadow-lg shadow-amber-950/20 print:border-black print:text-black">
                      <HelpCircle className="w-6 h-6 text-amber-400 print:text-black" />
                      MAYBE / EXPLORE
                    </div>
                  ) : (
                    <div className="px-6 py-3 bg-rose-500/10 border-2 border-rose-500/40 text-rose-400 rounded-2xl flex items-center gap-2 font-display font-black text-xl shadow-lg shadow-rose-950/20 print:border-black print:text-black">
                      <XCircle className="w-6 h-6 text-rose-400 print:text-black" />
                      REJECT
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-display font-bold text-lg text-brand-cyan print:text-black">Investment Thesis & Justification:</h4>
                <p className="text-gray-300 font-sans text-base leading-relaxed whitespace-pre-wrap print:text-black">
                  {investorAnalysis.reasoning}
                </p>
              </div>
            </div>
          )}

          {/* PITCH DECK TAB */}
          {(activeTab === 'pitchdeck' || window.matchMedia('print').matches) && (
            <div className="space-y-6 print:page-break-after">
              <div className="print:hidden flex items-center justify-between">
                <div>
                  <h3 className="font-display font-black text-2xl text-white">10-Slide Pitch Outline</h3>
                  <p className="text-gray-400 text-sm font-sans mt-1">
                    AI-generated slide-by-slide guide structured for fundraising pitches.
                  </p>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={() => setActiveSlide(prev => Math.max(0, prev - 1))}
                    disabled={activeSlide === 0}
                    className="p-2 bg-brand-dark border border-brand-border rounded-xl text-white disabled:opacity-30 cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <span className="px-4 py-2 font-display font-bold text-sm text-gray-400 flex items-center">
                    {activeSlide + 1} / 10
                  </span>
                  <button 
                    onClick={() => setActiveSlide(prev => Math.min(9, prev + 1))}
                    disabled={activeSlide === 9}
                    className="p-2 bg-brand-dark border border-brand-border rounded-xl text-white disabled:opacity-30 cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Slide Presentation Card */}
              <div className="print:hidden glass-panel p-10 rounded-3xl border border-white/5 min-h-[320px] flex flex-col justify-between relative overflow-hidden bg-brand-card/40">
                <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-brand-purple to-brand-pink"></div>
                <div className="space-y-6">
                  <div className="flex items-center gap-2 text-brand-purple font-display text-xs font-bold uppercase tracking-wider">
                    <Presentation className="w-4 h-4" />
                    Slide Deck Outline
                  </div>
                  <h4 className="font-display font-extrabold text-2xl md:text-3xl text-white">
                    {pitchDeck[activeSlide]?.title}
                  </h4>
                  <ul className="space-y-3 pl-5 list-disc text-gray-300 font-sans text-sm md:text-base leading-relaxed">
                    {pitchDeck[activeSlide]?.bullets.map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>
                </div>
                <span className="text-[10px] text-gray-500 font-sans uppercase tracking-widest text-right block mt-6">
                  StartupSpark Pitch Coach
                </span>
              </div>

              {/* Print View slides (Lists all 10 slides on page print) */}
              <div className="hidden print:block space-y-4">
                <h3 className="font-display font-black text-2xl text-black border-b border-black pb-2">Fundraising Pitch Outline (10 Slides)</h3>
                <div className="grid grid-cols-2 gap-4">
                  {pitchDeck.map((slide, idx) => (
                    <div key={idx} className="border border-black p-4 rounded-xl break-inside-avoid">
                      <h4 className="font-display font-bold text-sm text-black border-b border-gray-300 pb-1 mb-2">{slide.title}</h4>
                      <ul className="list-disc list-inside text-xs text-gray-700 space-y-1">
                        {slide.bullets.map((b, i) => <li key={i}>{b}</li>)}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ROADMAP TAB */}
          {(activeTab === 'roadmap' || window.matchMedia('print').matches) && (
            <div className="glass-panel p-8 rounded-3xl border border-white/5 space-y-6 print:border-black print:bg-white print:text-black">
              <div>
                <h3 className="font-display font-black text-2xl text-white print:text-black flex items-center gap-2">
                  <CalendarDays className="w-7 h-7 text-brand-cyan print:text-black" />
                  30-Day Launch Action Plan
                </h3>
                <p className="text-gray-400 text-sm font-sans mt-1 print:text-gray-700">
                  Week-by-week execution roadmap scoped for low overhead deployment.
                </p>
              </div>

              <div className="relative border-l border-brand-border pl-6 ml-4 space-y-8 print:border-gray-300 print:ml-2">
                {roadmap.map((week, idx) => (
                  <div key={idx} className="relative space-y-3">
                    {/* Timeline Node Icon */}
                    <span className="absolute -left-[35px] top-0.5 w-4 h-4 rounded-full bg-brand-cyan border-2 border-brand-dark flex items-center justify-center print:border-white print:bg-black" />
                    
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="font-display font-bold text-lg text-white print:text-black">
                          Week {week.week}
                        </h4>
                        <span className="text-[10px] font-bold text-brand-cyan bg-brand-cyan/10 px-2 py-0.5 rounded-md uppercase border border-brand-cyan/20 print:border-black print:text-black">
                          {week.milestone}
                        </span>
                      </div>
                    </div>

                    <ul className="space-y-2 pl-2">
                      {week.tasks.map((task, i) => (
                        <li key={i} className="flex gap-2 text-sm text-gray-300 font-sans leading-relaxed items-start print:text-black">
                          <CheckSquare className="w-4 h-4 text-brand-cyan mt-0.5 flex-shrink-0 print:text-black" />
                          <span>{task}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
