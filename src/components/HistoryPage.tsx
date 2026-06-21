import React from 'react';
import { Trash2, Rocket, Calendar, TrendingUp, Award, ExternalLink } from 'lucide-react';
import type { ValidationReport } from '../types';

interface HistoryPageProps {
  reports: ValidationReport[];
  onSelectReport: (report: ValidationReport) => void;
  onDeleteReport: (id: string) => void;
  onNewPitch: () => void;
}

export const HistoryPage: React.FC<HistoryPageProps> = ({ 
  reports, 
  onSelectReport, 
  onDeleteReport, 
  onNewPitch 
}) => {
  
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
    if (score >= 60) return 'text-amber-400 bg-amber-500/10 border-amber-500/20';
    return 'text-rose-400 bg-rose-500/10 border-rose-500/20';
  };

  if (reports.length === 0) {
    return (
      <div className="max-w-md mx-auto text-center py-20 px-4 space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-brand-purple/10 border border-brand-purple/20 flex items-center justify-center text-brand-purple mx-auto animate-bounce">
          <Rocket className="w-8 h-8" />
        </div>
        <h3 className="font-display font-extrabold text-2xl text-white">No Idea History Found</h3>
        <p className="text-gray-400 text-sm font-sans leading-relaxed">
          You haven't submitted any ideas for validation yet. Pitch your first startup idea to see it listed here!
        </p>
        <button
          onClick={onNewPitch}
          className="px-6 py-3 bg-gradient-to-r from-brand-purple to-brand-pink hover:from-brand-purple/90 hover:to-brand-pink/90 text-white font-semibold rounded-xl transition-all shadow-lg glow-btn font-display cursor-pointer"
        >
          Pitch Your First Idea
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      <div className="border-b border-brand-border pb-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="font-display font-extrabold text-3xl text-white">Validation Vault</h2>
          <p className="text-gray-400 text-sm font-sans mt-1">
            Access and compare all your previously validated startup pitches.
          </p>
        </div>
        <button
          onClick={onNewPitch}
          className="px-5 py-2.5 bg-gradient-to-r from-brand-purple to-brand-pink hover:from-brand-purple/90 hover:to-brand-pink/90 text-white text-sm font-semibold rounded-xl shadow-lg transition-all flex items-center gap-2 cursor-pointer glow-btn font-display"
        >
          <Rocket className="w-4 h-4" />
          Validate New Idea
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reports.map((report) => (
          <div 
            key={report.id}
            className="glass-panel p-6 rounded-2xl border border-white/5 hover:border-brand-purple/30 transition-all flex flex-col justify-between group"
          >
            <div className="space-y-4">
              {/* Header block */}
              <div className="flex justify-between items-start gap-4">
                <div>
                  <span className="text-[10px] font-bold text-brand-purple uppercase bg-brand-purple/10 px-2 py-0.5 rounded-full border border-brand-purple/20">
                    {report.idea.industry}
                  </span>
                  <h3 className="font-display font-extrabold text-xl text-white mt-2 group-hover:text-brand-purple transition-colors">
                    {report.idea.name}
                  </h3>
                </div>
                
                {/* Score badge */}
                <div className={`px-3 py-1.5 rounded-xl border flex flex-col items-center ${getScoreColor(report.overallScore)}`}>
                  <span className="font-display font-black text-lg leading-none">{report.overallScore}</span>
                  <span className="text-[8px] uppercase tracking-wider font-semibold opacity-70 mt-0.5">Score</span>
                </div>
              </div>

              {/* Pitch snippet */}
              <div className="space-y-2">
                <span className="text-xs font-semibold text-gray-500 font-sans uppercase">Solution Pitch:</span>
                <p className="text-xs text-gray-300 font-sans line-clamp-2 leading-relaxed">
                  {report.idea.solution}
                </p>
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-2 gap-4 bg-brand-dark/35 p-3 rounded-xl border border-brand-border">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-brand-pink" />
                  <div className="text-left">
                    <p className="text-[9px] uppercase font-semibold text-gray-500 font-sans">Success rate</p>
                    <p className="text-xs font-bold text-white font-sans">{report.successProbability}%</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-brand-cyan" />
                  <div className="text-left">
                    <p className="text-[9px] uppercase font-semibold text-gray-500 font-sans">Market Scale</p>
                    <p className="text-xs font-bold text-white font-sans truncate max-w-[120px]" title={report.marketSizeEstimation}>
                      {report.marketSizeEstimation}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions Footer */}
            <div className="flex justify-between items-center mt-6 pt-4 border-t border-brand-border">
              <span className="text-[10px] text-gray-500 font-sans flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                {new Date(report.createdAt).toLocaleDateString()}
              </span>

              <div className="flex gap-2">
                <button
                  onClick={() => onDeleteReport(report.id)}
                  className="p-2 bg-brand-dark border border-brand-border text-gray-400 hover:text-rose-500 hover:border-rose-500/20 rounded-xl transition-all cursor-pointer"
                  title="Delete analysis"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onSelectReport(report)}
                  className="px-4 py-2 bg-brand-purple/10 border border-brand-purple/35 text-brand-purple hover:bg-brand-purple text-white text-xs font-semibold rounded-xl transition-all flex items-center gap-1 cursor-pointer font-display"
                >
                  View Details
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
};
