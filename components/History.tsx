
import React from 'react';
import { CalculationHistory } from '../types';

interface HistoryProps {
  history: CalculationHistory[];
  onClear: () => void;
  onClose: () => void;
}

const History: React.FC<HistoryProps> = ({ history, onClear, onClose }) => {
  return (
    <div className="bg-slate-900 rounded-3xl border border-slate-800 p-6 shadow-xl h-full min-h-[400px] flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-orange-500/20 flex items-center justify-center text-orange-400">
            <i className="fas fa-history"></i>
          </div>
          <h2 className="font-bold text-lg">History</h2>
        </div>
        <div className="flex gap-2">
          {history.length > 0 && (
            <button 
              onClick={onClear}
              className="text-xs text-slate-500 hover:text-red-400 px-3 py-1 rounded-lg hover:bg-red-500/10 transition-colors"
            >
              Clear All
            </button>
          )}
          <button 
            onClick={onClose}
            className="text-xs text-slate-500 hover:text-white px-3 py-1 rounded-lg hover:bg-slate-800 transition-colors lg:hidden"
          >
            Close
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
        {history.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-slate-600 space-y-4 opacity-50">
            <i className="fas fa-folder-open text-4xl"></i>
            <p>Your history is empty</p>
          </div>
        ) : (
          history.map((item, idx) => (
            <div 
              key={idx} 
              className="p-4 rounded-2xl bg-slate-800/50 border border-slate-700/50 hover:bg-slate-800 transition-colors group"
            >
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs text-slate-500">
                  {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
                <button className="opacity-0 group-hover:opacity-100 text-slate-600 hover:text-slate-400 transition-opacity">
                  <i className="fas fa-copy text-xs"></i>
                </button>
              </div>
              <div className="flex flex-col items-end">
                <p className="text-slate-400 text-sm mono mb-1 truncate w-full text-right">{item.expression}</p>
                <p className="text-white text-xl font-bold mono"> = {item.result}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default History;
