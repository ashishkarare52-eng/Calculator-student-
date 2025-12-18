
import React from 'react';
import { AiExplanation } from '../types';

interface AiAssistantProps {
  expression: string;
  result: string;
  explanation: AiExplanation | null;
  isLoading: boolean;
  onAsk: () => void;
}

const AiAssistant: React.FC<AiAssistantProps> = ({ 
  expression, 
  result, 
  explanation, 
  isLoading, 
  onAsk 
}) => {
  return (
    <div className="bg-slate-900 rounded-3xl border border-slate-800 p-6 shadow-xl h-full min-h-[400px] flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-400">
            <i className="fas fa-robot"></i>
          </div>
          <div>
            <h2 className="font-bold text-lg">Math Assistant</h2>
            <p className="text-xs text-slate-500">Powered by Gemini Flash</p>
          </div>
        </div>
        
        {expression && (
          <button
            onClick={onAsk}
            disabled={isLoading}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
              isLoading 
                ? 'bg-slate-800 text-slate-600 cursor-not-allowed' 
                : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/20'
            }`}
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <i className="fas fa-spinner fa-spin"></i> Analyzing...
              </span>
            ) : (
              'Explain This'
            )}
          </button>
        )}
      </div>

      {!expression ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center p-8 space-y-4">
          <div className="w-16 h-16 rounded-3xl bg-slate-800/50 flex items-center justify-center text-slate-600 mb-2">
            <i className="fas fa-lightbulb text-2xl"></i>
          </div>
          <h3 className="text-slate-400 font-medium">No calculation yet</h3>
          <p className="text-slate-500 text-sm max-w-[240px]">
            Perform a calculation on the left to see detailed step-by-step explanations.
          </p>
        </div>
      ) : explanation ? (
        <div className="space-y-6 overflow-y-auto pr-2 custom-scrollbar">
          <div className="bg-indigo-600/10 border border-indigo-500/20 rounded-2xl p-4">
            <h4 className="text-indigo-400 text-sm font-semibold mb-2 uppercase tracking-wider">The Logic</h4>
            <p className="text-slate-200 leading-relaxed">{explanation.explanation}</p>
          </div>

          <div className="space-y-4">
            <h4 className="text-slate-400 text-sm font-semibold uppercase tracking-wider">Step-by-Step</h4>
            <div className="space-y-3">
              {explanation.steps.map((step, idx) => (
                <div key={idx} className="flex gap-4 items-start group">
                  <div className="w-6 h-6 rounded-full bg-slate-800 flex-shrink-0 flex items-center justify-center text-xs font-bold text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition-colors">
                    {idx + 1}
                  </div>
                  <p className="text-slate-300 text-sm pt-0.5 leading-relaxed">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : isLoading ? (
        <div className="flex-1 flex flex-col items-center justify-center space-y-4">
          <div className="relative">
            <div className="w-12 h-12 rounded-full border-2 border-indigo-500/20 border-t-indigo-500 animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <i className="fas fa-brain text-indigo-500 text-sm animate-pulse"></i>
            </div>
          </div>
          <p className="text-slate-400 animate-pulse text-sm">Gemini is thinking...</p>
        </div>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
          <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700/50 mb-4">
            <p className="mono text-2xl font-bold text-white mb-2">{expression} = {result}</p>
          </div>
          <p className="text-slate-400 text-sm">
            Ready to break this down? Click the button above to get an AI-powered explanation.
          </p>
        </div>
      )}
    </div>
  );
};

export default AiAssistant;
