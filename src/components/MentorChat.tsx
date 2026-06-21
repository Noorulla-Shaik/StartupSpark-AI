import React, { useState, useRef, useEffect } from 'react';
import { Send, User, ArrowLeft, Brain, Cpu, Megaphone } from 'lucide-react';
import type { ValidationReport, ChatMessage, MentorPersona } from '../types';
import { generateMentorResponse } from '../services/gemini';

interface MentorChatProps {
  report: ValidationReport;
  onBack: () => void;
}

const MENTOR_PERSONAS: MentorPersona[] = [
  {
    id: "yc-partner",
    name: "Sarah Jenkins",
    title: "VC & Y-Combinator Partner",
    avatar: "👩‍💼",
    bio: "Ex-founder with 2 successful exits. Evaluated 1000+ pitches. Specializes in GTM, raising capital, and validating product-market fit early.",
    greeting: "Let's focus on the absolute fundamentals: What is your primary unfair advantage, and how do we validate this with real paying customers in the next 14 days?",
    systemInstruction: "Direct, slightly critical but highly constructive startup partner. Focuses on unit economics, customer acquisition cost (CAC), LTV, product-market fit, and fundability. Prefers hard validation data over hypothetical projections."
  },
  {
    id: "tech-cto",
    name: "Marcus Chen",
    title: "Fractional CTO & Tech Architect",
    avatar: "👨‍💻",
    bio: "Former Principal Engineer at Netflix. Expert in database architecture, serverless stacks, scale challenges, and MVP scoping.",
    greeting: "Hey! From a tech perspective, let's keep your MVP extremely lean. How can we build this with zero custom server code and ready-made APIs before writing a custom database?",
    systemInstruction: "Highly analytical, pragmatic software architect. Focuses on reducing scope, using existing SaaS APIs, avoiding over-engineering, security protocols, and selecting the optimal stack for speed and low cost."
  },
  {
    id: "growth-marketer",
    name: "Elena Rodriguez",
    title: "Viral Marketing & Growth Hacker",
    avatar: "👩‍🚀",
    bio: "Ex-VP of Growth at Airbnb. Guided early-stage SaaS from 0 to 1M users. Expert in viral loops, SEO, content engines, and cold outreach.",
    greeting: "Hi there! I love this industry. Let's talk distribution: Where does your target audience hang out online, and how do we get 100 signups without spending a dime on ads?",
    systemInstruction: "High energy, creative, and distribution-obsessed marketer. Focuses on product virality, SEO loopholes, cold emailing templates, social media positioning, and creative zero-cost marketing campaigns."
  }
];

export const MentorChat: React.FC<MentorChatProps> = ({ report, onBack }) => {
  const [selectedMentor, setSelectedMentor] = useState<MentorPersona>(MENTOR_PERSONAS[0]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  // Track chat histories for each mentor independently
  const [histories, setHistories] = useState<Record<string, ChatMessage[]>>({
    "yc-partner": [],
    "tech-cto": [],
    "growth-marketer": []
  });

  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll chat to bottom
  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [histories, selectedMentor, loading]);

  const activeHistory = histories[selectedMentor.id];

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMsgText = input.trim();
    setInput('');
    setError('');
    setLoading(true);

    const userMessage: ChatMessage = {
      id: Math.random().toString(36).substring(7),
      role: 'user',
      content: userMsgText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    // Update local state immediately for fast feedback
    const updatedHistory = [...activeHistory, userMessage];
    setHistories(prev => ({
      ...prev,
      [selectedMentor.id]: updatedHistory
    }));

    try {
      const responseText = await generateMentorResponse(
        report,
        selectedMentor,
        updatedHistory,
        userMsgText
      );

      const assistantMessage: ChatMessage = {
        id: Math.random().toString(36).substring(7),
        role: 'assistant',
        content: responseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setHistories(prev => ({
        ...prev,
        [selectedMentor.id]: [...updatedHistory, assistantMessage]
      }));
    } catch (err: any) {
      setError(err.message || "Failed to get response from the mentor. Is your API Key correct?");
      // Remove the last message from history since it failed
      setHistories(prev => ({
        ...prev,
        [selectedMentor.id]: activeHistory
      }));
    } finally {
      setLoading(false);
    }
  };

  const getMentorIcon = (id: string) => {
    if (id === 'yc-partner') return <Brain className="w-5 h-5 text-brand-purple" />;
    if (id === 'tech-cto') return <Cpu className="w-5 h-5 text-brand-cyan" />;
    return <Megaphone className="w-5 h-5 text-brand-pink" />;
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-160px)] min-h-[550px]">
      
      {/* Mentor Personas Sidebar */}
      <div className="glass-panel p-5 rounded-2xl border border-white/5 space-y-4 flex flex-col justify-between lg:h-full overflow-y-auto">
        <div className="space-y-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-xs font-semibold text-gray-400 hover:text-white transition-colors cursor-pointer font-sans"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </button>
          
          <h3 className="font-display font-extrabold text-xl text-white pt-2 border-b border-brand-border pb-3">
            Select Mentor Board
          </h3>

          <div className="space-y-3">
            {MENTOR_PERSONAS.map((mentor) => (
              <button
                key={mentor.id}
                onClick={() => setSelectedMentor(mentor)}
                className={`w-full text-left p-4 rounded-xl border transition-all cursor-pointer flex gap-3 items-start ${
                  selectedMentor.id === mentor.id
                    ? 'bg-brand-purple/10 border-brand-purple/40 shadow-lg'
                    : 'bg-brand-dark/20 border-white/5 hover:border-white/10'
                }`}
              >
                <span className="text-2xl mt-0.5">{mentor.avatar}</span>
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5">
                    <h4 className="font-display font-bold text-sm text-white">{mentor.name}</h4>
                    {getMentorIcon(mentor.id)}
                  </div>
                  <p className="text-[10px] text-gray-400 font-semibold uppercase">{mentor.title}</p>
                  <p className="text-xs text-gray-400 font-sans line-clamp-2 mt-1 leading-normal">{mentor.bio}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Info panel */}
        <div className="p-4 bg-brand-dark/50 border border-brand-border rounded-xl mt-4">
          <h5 className="text-[10px] font-bold text-brand-cyan uppercase font-display mb-1">Mentor Context</h5>
          <p className="text-[11px] text-gray-400 font-sans leading-relaxed">
            Mentors have read access to your Validation Report and SWOT metrics. Chats are preserved when toggling mentors.
          </p>
        </div>
      </div>

      {/* Mentor Chat Panel */}
      <div className="lg:col-span-2 glass-panel rounded-2xl border border-white/5 flex flex-col h-full overflow-hidden relative">
        {/* Chat Header */}
        <div className="p-4 bg-brand-dark/40 border-b border-brand-border flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{selectedMentor.avatar}</span>
            <div>
              <h4 className="font-display font-bold text-white leading-tight">{selectedMentor.name}</h4>
              <p className="text-[11px] text-brand-purple font-semibold uppercase">{selectedMentor.title}</p>
            </div>
          </div>
        </div>

        {/* Message Feed */}
        <div className="flex-1 p-6 overflow-y-auto space-y-4">
          {/* Default Greeting (First message) */}
          <div className="flex gap-3 items-start max-w-[85%]">
            <div className="w-8 h-8 rounded-full bg-brand-purple/10 border border-brand-purple/20 flex items-center justify-center text-lg">
              {selectedMentor.avatar}
            </div>
            <div className="bg-brand-card/50 border border-brand-border p-4 rounded-2xl rounded-tl-none">
              <p className="text-sm text-gray-300 font-sans leading-relaxed">
                {selectedMentor.greeting}
              </p>
            </div>
          </div>

          {/* Render Active Chat History */}
          {activeHistory.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-3 items-start max-w-[85%] ${
                msg.role === 'user' ? 'ml-auto flex-row-reverse' : ''
              }`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${
                msg.role === 'user' 
                  ? 'bg-brand-cyan/10 border border-brand-cyan/20 text-brand-cyan' 
                  : 'bg-brand-purple/10 border border-brand-purple/20 text-lg'
              }`}>
                {msg.role === 'user' ? <User className="w-4 h-4" /> : selectedMentor.avatar}
              </div>
              <div className={`p-4 rounded-2xl ${
                msg.role === 'user'
                  ? 'bg-gradient-to-r from-brand-purple/40 to-brand-pink/40 border border-brand-purple/30 rounded-tr-none text-white'
                  : 'bg-brand-card/50 border border-brand-border rounded-tl-none text-gray-300'
              }`}>
                <p className="text-sm font-sans leading-relaxed whitespace-pre-wrap">
                  {msg.content}
                </p>
                <span className="text-[9px] text-gray-400 block mt-1.5 text-right font-sans">
                  {msg.timestamp}
                </span>
              </div>
            </div>
          ))}

          {/* Typing Indicator */}
          {loading && (
            <div className="flex gap-3 items-start max-w-[85%]">
              <div className="w-8 h-8 rounded-full bg-brand-purple/10 border border-brand-purple/20 flex items-center justify-center text-lg animate-pulse">
                {selectedMentor.avatar}
              </div>
              <div className="bg-brand-card/50 border border-brand-border px-4 py-3 rounded-2xl rounded-tl-none flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-brand-purple animate-bounce" />
                <span className="w-2 h-2 rounded-full bg-brand-purple animate-bounce [animation-delay:0.2s]" />
                <span className="w-2 h-2 rounded-full bg-brand-purple animate-bounce [animation-delay:0.4s]" />
              </div>
            </div>
          )}

          {error && (
            <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl text-xs font-sans">
              {error}
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Input Bar */}
        <form onSubmit={handleSend} className="p-4 bg-brand-dark/30 border-t border-brand-border flex gap-3">
          <input
            type="text"
            placeholder={`Ask ${selectedMentor.name} a question...`}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={loading}
            className="flex-1 bg-brand-dark border border-brand-border rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-brand-purple transition-all font-sans"
          />
          <button
            type="submit"
            disabled={!input.trim() || loading}
            className="px-5 bg-gradient-to-r from-brand-purple to-brand-pink hover:from-brand-purple/95 hover:to-brand-pink/95 text-white rounded-xl shadow-lg transition-all flex items-center justify-center cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>

    </div>
  );
};
