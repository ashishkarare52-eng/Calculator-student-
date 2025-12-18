
import React, { useState, useEffect, useCallback } from 'react';

interface CalculatorProps {
  onCalculate: (expression: string, result: string) => void;
}

const Calculator: React.FC<CalculatorProps> = ({ onCalculate }) => {
  const [input, setInput] = useState('');
  const [display, setDisplay] = useState('0');
  const [isCalculated, setIsCalculated] = useState(false);

  const buttons = [
    { label: 'C', type: 'clear', class: 'bg-red-500/10 text-red-500 hover:bg-red-500/20' },
    { label: 'DEL', type: 'delete', class: 'bg-orange-500/10 text-orange-500 hover:bg-orange-500/20' },
    { label: '%', type: 'operator', class: 'bg-slate-800 text-indigo-400 hover:bg-slate-700' },
    { label: '÷', type: 'operator', val: '/', class: 'bg-slate-800 text-indigo-400 hover:bg-slate-700 font-bold text-xl' },
    
    { label: '7', type: 'number', class: 'bg-slate-800 hover:bg-slate-700' },
    { label: '8', type: 'number', class: 'bg-slate-800 hover:bg-slate-700' },
    { label: '9', type: 'number', class: 'bg-slate-800 hover:bg-slate-700' },
    { label: '×', type: 'operator', val: '*', class: 'bg-slate-800 text-indigo-400 hover:bg-slate-700 font-bold text-xl' },
    
    { label: '4', type: 'number', class: 'bg-slate-800 hover:bg-slate-700' },
    { label: '5', type: 'number', class: 'bg-slate-800 hover:bg-slate-700' },
    { label: '6', type: 'number', class: 'bg-slate-800 hover:bg-slate-700' },
    { label: '-', type: 'operator', class: 'bg-slate-800 text-indigo-400 hover:bg-slate-700 font-bold text-xl' },
    
    { label: '1', type: 'number', class: 'bg-slate-800 hover:bg-slate-700' },
    { label: '2', type: 'number', class: 'bg-slate-800 hover:bg-slate-700' },
    { label: '3', type: 'number', class: 'bg-slate-800 hover:bg-slate-700' },
    { label: '+', type: 'operator', class: 'bg-slate-800 text-indigo-400 hover:bg-slate-700 font-bold text-xl' },
    
    { label: 'sin', type: 'func', val: 'Math.sin(', class: 'bg-slate-900 text-slate-400 text-xs hover:bg-slate-800' },
    { label: '0', type: 'number', class: 'bg-slate-800 hover:bg-slate-700' },
    { label: '.', type: 'number', class: 'bg-slate-800 hover:bg-slate-700 font-bold' },
    { label: '=', type: 'equals', class: 'bg-indigo-600 text-white hover:bg-indigo-500 shadow-lg shadow-indigo-600/30 font-bold text-xl' },
  ];

  const handleInput = (btn: any) => {
    if (btn.type === 'clear') {
      setInput('');
      setDisplay('0');
      setIsCalculated(false);
    } else if (btn.type === 'delete') {
      if (isCalculated) {
        setInput('');
        setDisplay('0');
        setIsCalculated(false);
      } else {
        const newVal = input.slice(0, -1);
        setInput(newVal);
        setDisplay(newVal || '0');
      }
    } else if (btn.type === 'equals') {
      calculateResult();
    } else {
      let val = btn.val || btn.label;
      
      // If result was just shown and we type a number, reset input
      if (isCalculated && btn.type === 'number') {
        setInput(val);
        setDisplay(val);
        setIsCalculated(false);
      } else {
        setInput(prev => prev + val);
        setDisplay(input + val);
        setIsCalculated(false);
      }
    }
  };

  const calculateResult = () => {
    try {
      // Safe evaluation using built-in Math functions
      // Replace symbols for visual representation back to code logic
      let sanitized = input
        .replace(/×/g, '*')
        .replace(/÷/g, '/')
        .replace(/π/g, 'Math.PI')
        .replace(/e/g, 'Math.E');

      // Add closing parenthesis if missing for math functions
      const openCount = (sanitized.match(/\(/g) || []).length;
      const closeCount = (sanitized.match(/\)/g) || []).length;
      if (openCount > closeCount) {
        sanitized += ')'.repeat(openCount - closeCount);
      }

      // We use a safe sandbox or limited Function constructor for calculation
      // For this demo, we'll use Function as we control the input source (buttons only)
      const res = new Function(`return ${sanitized}`)();
      const formattedRes = Number.isInteger(res) ? res.toString() : parseFloat(res.toFixed(8)).toString();
      
      onCalculate(input, formattedRes);
      setDisplay(formattedRes);
      setInput(formattedRes);
      setIsCalculated(true);
    } catch (e) {
      setDisplay('Error');
      setTimeout(() => setDisplay(input || '0'), 1500);
    }
  };

  // Keyboard support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key;
      if (/[0-9]/.test(key)) handleInput({ label: key, type: 'number' });
      if (['+', '-', '*', '/'].includes(key)) {
        let label = key === '*' ? '×' : key === '/' ? '÷' : key;
        handleInput({ label, type: 'operator', val: key });
      }
      if (key === 'Enter') calculateResult();
      if (key === 'Escape') handleInput({ type: 'clear' });
      if (key === 'Backspace') handleInput({ type: 'delete' });
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [input, isCalculated]);

  return (
    <div className="bg-slate-900 p-6 rounded-3xl shadow-2xl border border-slate-800 w-full max-w-sm mx-auto">
      {/* Display Screen */}
      <div className="mb-6 bg-slate-950 p-6 rounded-2xl border border-slate-800 shadow-inner flex flex-col items-end justify-end h-32 overflow-hidden">
        <div className="text-slate-500 text-sm mono truncate w-full text-right mb-1">
          {isCalculated ? 'Result' : input || 'Ready'}
        </div>
        <div className="text-4xl font-bold mono truncate w-full text-right">
          {display}
        </div>
      </div>

      {/* Buttons Grid */}
      <div className="grid grid-cols-4 gap-3">
        {buttons.map((btn, idx) => (
          <button
            key={idx}
            onClick={() => handleInput(btn)}
            className={`h-14 rounded-2xl transition-all duration-200 active:scale-95 flex items-center justify-center font-medium ${btn.class}`}
          >
            {btn.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Calculator;
