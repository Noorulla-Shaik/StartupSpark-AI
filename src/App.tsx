import { useState, useEffect } from 'react';
import { 
  Settings, History, Sparkles, AlertCircle, 
  HelpCircle, Eye, EyeOff, LayoutDashboard, MessageSquare 
} from 'lucide-react';
import { LandingPage } from './components/LandingPage';
import { IdeaForm } from './components/IdeaForm';
import { ValidationDashboard } from './components/ValidationDashboard';
import { MentorChat } from './components/MentorChat';
import { HistoryPage } from './components/HistoryPage';
import type { StartupIdea, ValidationReport } from './types';
import { getApiKey, saveApiKey, clearApiKey, validateIdea } from './services/gemini';

function App() {
  // Navigation states: 'landing' | 'form' | 'dashboard' | 'chat' | 'history'
  const [page, setPage] = useState<'landing' | 'form' | 'dashboard' | 'chat' | 'history'>('landing');
  const [selectedIdea, setSelectedIdea] = useState<StartupIdea | null>(null);
  const [currentReport, setCurrentReport] = useState<ValidationReport | null>(null);
  const [reportsHistory, setReportsHistory] = useState<ValidationReport[]>([]);
  
  // App state
  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  
  // API Key management
  const [showSettings, setShowSettings] = useState(false);
  const [apiKey, setApiKeyState] = useState(getApiKey());
  const [showKeyText, setShowKeyText] = useState(false);
  const [tempKey, setTempKey] = useState('');

  // Load history on mount
  useEffect(() => {
    const raw = localStorage.getItem('startupspark_history');
    if (raw) {
      try {
        setReportsHistory(JSON.parse(raw));
      } catch (err) {
        console.error("Failed to parse history logs:", err);
      }
    }
  }, []);

  // Update validation state when settings modal opens
  useEffect(() => {
    if (showSettings) {
      setTempKey(getApiKey());
    }
  }, [showSettings]);

  const handleApiKeySave = (e: React.FormEvent) => {
    e.preventDefault();
    saveApiKey(tempKey);
    setApiKeyState(tempKey);
    setShowSettings(false);
    setErrorMsg('');
  };

  const handleApiKeyClear = () => {
    clearApiKey();
    setApiKeyState('');
    setTempKey('');
    setShowSettings(false);
  };

  const handleSelectSample = (idea: StartupIdea) => {
    setSelectedIdea(idea);
    setPage('form');
  };

  const handleFormSubmit = async (idea: StartupIdea) => {
    setErrorMsg('');
    
    // Check if key is configured
    if (!apiKey) {
      setErrorMsg("Please configure a Gemini API key in the settings before analyzing.");
      setShowSettings(true);
      return;
    }

    setIsGenerating(true);
    
    try {
      const generatedReportData = await validateIdea(idea);
      
      const completeReport: ValidationReport = {
        ...generatedReportData,
        id: Math.random().toString(36).substring(7),
        idea,
        createdAt: new Date().toISOString()
      };

      setCurrentReport(completeReport);
      
      // Update history list in localStorage
      const updatedHistory = [completeReport, ...reportsHistory];
      setReportsHistory(updatedHistory);
      localStorage.setItem('startupspark_history', JSON.stringify(updatedHistory));
      
      setPage('dashboard');
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || "An unexpected error occurred during validation.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDeleteReport = (id: string) => {
    const updated = reportsHistory.filter(r => r.id !== id);
    setReportsHistory(updated);
    localStorage.setItem('startupspark_history', JSON.stringify(updated));
    if (currentReport?.id === id) {
      setCurrentReport(null);
    }
  };

  const handleSelectReport = (report: ValidationReport) => {
    setCurrentReport(report);
    setPage('dashboard');
  };

  return (
    <div className="min-h-screen bg-brand-dark flex flex-col justify-between font-sans">
      
      {/* Global Navigation Header */}
      <header className="sticky top-0 z-50 glass-panel border-b border-white/5 py-4 px-6 flex items-center justify-between">
        <button 
          onClick={() => setPage('landing')} 
          className="flex items-center gap-2 cursor-pointer group text-left"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-r from-brand-purple to-brand-pink flex items-center justify-center text-white shadow-md shadow-brand-purple/20 group-hover:scale-105 transition-transform">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-display font-black text-lg md:text-xl text-white tracking-tight leading-none m-0 p-0">
              StartupSpark<span className="bg-gradient-to-r from-brand-purple to-brand-pink bg-clip-text text-transparent ml-0.5">AI</span>
            </h1>
            <p className="text-[9px] text-gray-500 font-sans tracking-wide uppercase mt-0.5">Validation Hub</p>
          </div>
        </button>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-1 md:gap-3">
          <button
            onClick={() => {
              setSelectedIdea(null);
              setPage('form');
            }}
            className={`px-3 py-2 rounded-xl text-xs md:text-sm font-semibold transition-all cursor-pointer font-display ${
              page === 'form' 
                ? 'bg-brand-purple/15 text-brand-purple border border-brand-purple/35'
                : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
            }`}
          >
            Analyzer
          </button>
          
          {currentReport && (
            <button
              onClick={() => setPage('dashboard')}
              className={`px-3 py-2 rounded-xl text-xs md:text-sm font-semibold transition-all cursor-pointer flex items-center gap-1.5 font-display ${
                page === 'dashboard'
                  ? 'bg-brand-purple/15 text-brand-purple border border-brand-purple/35'
                  : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Dashboard</span>
            </button>
          )}

          {currentReport && (
            <button
              onClick={() => setPage('chat')}
              className={`px-3 py-2 rounded-xl text-xs md:text-sm font-semibold transition-all cursor-pointer flex items-center gap-1.5 font-display ${
                page === 'chat'
                  ? 'bg-brand-purple/15 text-brand-purple border border-brand-purple/35'
                  : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Mentor Chat</span>
            </button>
          )}

          <button
            onClick={() => setPage('history')}
            className={`px-3 py-2 rounded-xl text-xs md:text-sm font-semibold transition-all cursor-pointer flex items-center gap-1.5 font-display ${
              page === 'history'
                ? 'bg-brand-purple/15 text-brand-purple border border-brand-purple/35'
                : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
            }`}
          >
            <History className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">History</span>
          </button>

          {/* Key configuration button */}
          <button
            onClick={() => setShowSettings(true)}
            className="p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-xl border border-transparent transition-all cursor-pointer relative"
            title="Gemini API settings"
          >
            <Settings className="w-4 h-4 md:w-5 h-5" />
            {apiKey ? (
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-emerald-500 border border-brand-dark" />
            ) : (
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-rose-500 border border-brand-dark animate-pulse" />
            )}
          </button>
        </div>
      </header>

      {/* Main View Container */}
      <main className="flex-1">
        {errorMsg && (
          <div className="max-w-3xl mx-auto mt-6 px-4">
            <div className="p-4 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-xl text-sm flex items-center gap-3">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <span>{errorMsg}</span>
            </div>
          </div>
        )}

        {page === 'landing' && (
          <LandingPage 
            onStart={() => {
              setSelectedIdea(null);
              setPage('form');
            }} 
            onSelectSample={handleSelectSample} 
          />
        )}

        {page === 'form' && (
          <IdeaForm 
            onSubmit={handleFormSubmit} 
            isLoading={isGenerating} 
            initialData={selectedIdea} 
          />
        )}

        {page === 'dashboard' && currentReport && (
          <ValidationDashboard 
            report={currentReport} 
            onOpenChat={() => setPage('chat')} 
            onNewPitch={() => {
              setSelectedIdea(null);
              setPage('form');
            }}
          />
        )}

        {page === 'chat' && currentReport && (
          <MentorChat 
            report={currentReport} 
            onBack={() => setPage('dashboard')} 
          />
        )}

        {page === 'history' && (
          <HistoryPage 
            reports={reportsHistory} 
            onSelectReport={handleSelectReport} 
            onDeleteReport={handleDeleteReport}
            onNewPitch={() => {
              setSelectedIdea(null);
              setPage('form');
            }}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="glass-panel border-t border-white/5 py-6 px-6 text-center text-xs text-gray-500 font-sans mt-auto">
        <p>© 2026 StartupSpark AI. Structured validating engineered for hackathon pitches. Powered by Google Gemini.</p>
      </footer>

      {/* Settings Modal */}
      {showSettings && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 animate-fade-in">
          <div className="glass-panel-glow max-w-md w-full p-8 rounded-3xl relative">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-brand-purple to-brand-pink"></div>
            
            <h3 className="font-display font-extrabold text-2xl text-white mb-2 flex items-center gap-2">
              <Settings className="w-6 h-6 text-brand-purple" />
              API Settings
            </h3>
            
            <p className="text-gray-400 text-xs font-sans leading-relaxed mb-6">
              To request AI validation, StartupSpark AI connects directly to Gemini via Google Gen AI SDK. Enter your API key below. Keys are stored locally in your browser.
            </p>

            <form onSubmit={handleApiKeySave} className="space-y-6">
              <div className="space-y-2 relative">
                <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400">
                  Gemini API Key
                </label>
                <div className="relative">
                  <input
                    type={showKeyText ? "text" : "password"}
                    placeholder="AIzaSy..."
                    value={tempKey}
                    onChange={(e) => setTempKey(e.target.value)}
                    className="w-full bg-brand-dark border border-brand-border rounded-xl pl-4 pr-10 py-3 text-sm text-white focus:outline-none focus:border-brand-purple transition-all font-mono"
                  />
                  <button
                    type="button"
                    onClick={() => setShowKeyText(!showKeyText)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white cursor-pointer"
                  >
                    {showKeyText ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="bg-brand-dark/50 p-4 border border-brand-border rounded-xl space-y-2">
                <h4 className="text-xs font-bold text-brand-cyan uppercase font-display flex items-center gap-1">
                  <HelpCircle className="w-3.5 h-3.5" />
                  Need a key?
                </h4>
                <p className="text-[11px] text-gray-400 leading-relaxed font-sans">
                  Get a free API key from{' '}
                  <a 
                    href="https://aistudio.google.com/" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="text-brand-purple hover:underline"
                  >
                    Google AI Studio
                  </a>.
                </p>
              </div>

              <div className="flex gap-3 justify-end pt-2">
                {apiKey && (
                  <button
                    type="button"
                    onClick={handleApiKeyClear}
                    className="px-4 py-2 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/20 text-rose-400 text-xs font-semibold rounded-xl transition-all cursor-pointer"
                  >
                    Clear Key
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setShowSettings(false)}
                  className="px-4 py-2 bg-brand-dark border border-brand-border text-white text-xs font-semibold rounded-xl hover:bg-brand-card transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-gradient-to-r from-brand-purple to-brand-pink hover:from-brand-purple/90 hover:to-brand-pink/90 text-white text-xs font-bold rounded-xl shadow-lg transition-all cursor-pointer glow-btn font-display"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;
