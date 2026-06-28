import { useState, useEffect } from 'react';
import {
    History, Sparkles, AlertCircle,
    LayoutDashboard
} from 'lucide-react';
import { Analytics } from '@vercel/analytics/react';
import { LandingPage } from './components/LandingPage';
import { IdeaForm } from './components/IdeaForm';
import { ValidationDashboard } from './components/ValidationDashboard';

import { HistoryPage } from './components/HistoryPage';
import type { StartupIdea, ValidationReport } from './types';
import { isApiKeyAvailable, validateIdea } from './services/gemini';

function App() {
    // Navigation states: 'landing' | 'form' | 'dashboard' | 'history'
    const [page, setPage] = useState<'landing' | 'form' | 'dashboard' | 'history'>('landing');
    const [selectedIdea, setSelectedIdea] = useState<StartupIdea | null>(null);
    const [currentReport, setCurrentReport] = useState<ValidationReport | null>(null);
    const [reportsHistory, setReportsHistory] = useState<ValidationReport[]>([]);

    // App state
    const [isGenerating, setIsGenerating] = useState(false);
    const [errorMsg, setErrorMsg] = useState('');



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


    const handleSelectSample = (idea: StartupIdea) => {
        setSelectedIdea(idea);
        setPage('form');
    };

    const handleFormSubmit = async (idea: StartupIdea) => {
        setErrorMsg('');

        // Check if key is configured
        if (!isApiKeyAvailable()) {
            setErrorMsg("AI service is currently unavailable. Please try again later.");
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
            <Analytics />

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
                        className={`px-3 py-2 rounded-xl text-xs md:text-sm font-semibold transition-all cursor-pointer font-display ${page === 'form'
                                ? 'bg-brand-purple/15 text-brand-purple border border-brand-purple/35'
                                : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
                            }`}
                    >
                        Analyzer
                    </button>

                    {currentReport && (
                        <button
                            onClick={() => setPage('dashboard')}
                            className={`px-3 py-2 rounded-xl text-xs md:text-sm font-semibold transition-all cursor-pointer flex items-center gap-1.5 font-display ${page === 'dashboard'
                                    ? 'bg-brand-purple/15 text-brand-purple border border-brand-purple/35'
                                    : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
                                }`}
                        >
                            <LayoutDashboard className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline">Dashboard</span>
                        </button>
                    )}



                    <button
                        onClick={() => setPage('history')}
                        className={`px-3 py-2 rounded-xl text-xs md:text-sm font-semibold transition-all cursor-pointer flex items-center gap-1.5 font-display ${page === 'history'
                                ? 'bg-brand-purple/15 text-brand-purple border border-brand-purple/35'
                                : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
                            }`}
                    >
                        <History className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">History</span>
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
                        onNewPitch={() => {
                            setSelectedIdea(null);
                            setPage('form');
                        }}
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
                <p>© 2026 StartupSpark AI. Designed & Developed by Noorulla.</p>
            </footer>



        </div>
    );
}

export default App;
