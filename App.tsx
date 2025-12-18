
import React, { useState, useEffect, useCallback } from 'react';
import Calculator from './components/Calculator';
import History from './components/History';
import AiAssistant from './components/AiAssistant';
import { CalculationHistory, AiExplanation } from './types';
import { getMathExplanation } from './services/geminiService';

const App: React.FC = () => {
  const [history, setHistory] = useState<CalculationHistory[]>([]);
  const [currentExpression, setCurrentExpression] = useState('');
  const [currentResult, setCurrentResult] = useState('');
  const [aiResponse, setAiResponse] = useState<AiExplanation | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [showHistory, setShowHistory] = useState(false);

  const handleCalculate = (expression: string, result: string) => {
    const newEntry: CalculationHistory = {
      expression,
      result,
      timestamp: Date.now(),
    };
    setHistory(prev => [newEntry, ...prev].slice(0, 20));
    setCurrentExpression(expression);
    setCurrentResult(result);
  };

  const askAi = async () => {
    if (!currentExpression || !currentResult) return;
    setIsAiLoading(true);
    setAiResponse(null);
    try {
      const explanation = await getMathExplanation(currentExpression, currentResult);
      setAiResponse(explanation);
    } catch (err) {
      console.error(err);
    } finally {
      setIsAiLoading(false);
    }
  };

  const clearHistory = () => setHistory([]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center py-8 px-4 sm:px-6">
      <header className="w-full max-w-5xl mb-8 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="bg-indigo-600 p-2 rounded-lg shadow-lg shadow-indigo-500/20">
            <i className="fas fa-calculator text-2xl"></i>
          </div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
            Gemini Smart Calc
          </h1>
        </div>
        <button 
          onClick={() => setShowHistory(!showHistory)}
          className="p-2 hover:bg-slate-800 rounded-full transition-colors relative"
        >
          <i className={`fas ${showHistory ? 'fa-times' : 'fa-history'} text-xl text-slate-400`}></i>
          {history.length > 0 && !showHistory && (
            <span className="absolute top-0 right-0 w-2 h-2 bg-indigo-500 rounded-full"></span>
          )}
        </button>
      </header>

      <main className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side: Calculator */}
        <div className={`lg:col-span-5 transition-all duration-300 ${showHistory ? 'opacity-50 pointer-events-none blur-sm lg:opacity-100 lg:pointer-events-auto lg:blur-none' : ''}`}>
          <Calculator onCalculate={handleCalculate} />
        </div>

        {/* Right Side: AI Assistant & History */}
        <div className="lg:col-span-7 space-y-6">
          {showHistory ? (
            <History 
              history={history} 
              onClear={clearHistory} 
              onClose={() => setShowHistory(false)}
            />
          ) : (
            <AiAssistant 
              expression={currentExpression}
              result={currentResult}
              explanation={aiResponse}
              isLoading={isAiLoading}
              onAsk={askAi}
            />
          )}
        </div>
      </main>

      <footer className="mt-auto pt-12 pb-4 text-slate-500 text-sm flex flex-col items-center gap-2">
        <p>Built with Gemini AI & React</p>
        <div className="flex gap-4">
          <i className="fab fa-react"></i>
          <i className="fas fa-bolt"></i>
          <i className="fas fa-brain"></i>
        </div>
      </footer>
    </div>
  );
};

export default App;
