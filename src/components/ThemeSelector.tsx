import React from 'react';
import { ThemeType } from '../types';
import { Sun, Moon, Sparkles } from 'lucide-react';

interface ThemeSelectorProps {
  currentTheme: ThemeType;
  onChange: (theme: ThemeType) => void;
}

export const ThemeSelector: React.FC<ThemeSelectorProps> = ({ currentTheme, onChange }) => {
  const isPulse = currentTheme === 'pulse';

  return (
    <div
      className={`py-2 px-4 md:px-8 border-b select-none transition-colors duration-500 sticky top-0 z-[1100] ${
        isPulse
          ? 'bg-[#0b132b]/95 border-cyan-400/20 text-cyan-300 backdrop-blur'
          : 'bg-white/95 border-gray-100 text-gray-700 backdrop-blur'
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className={`w-4 h-4 ${isPulse ? 'text-pink-500 animate-pulse' : 'text-blue-500'}`} />
          <span className="text-xs font-bold font-mono">
            {isPulse ? 'Cosmic Pulse Theme Active' : 'Sleek Minimal Theme Active'}
          </span>
        </div>

        <div className="flex gap-1.5 p-0.5 rounded-lg bg-gray-100 dark:bg-black/30 border border-transparent dark:border-white/5">
          <button
            onClick={() => onChange('minimal')}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-bold cursor-pointer transition-all ${
              currentTheme === 'minimal'
                ? 'bg-white text-blue-600 shadow-sm'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <Sun className="w-3.5 h-3.5" />
            <span>بسيط مريح (Minimal)</span>
          </button>
          <button
            onClick={() => onChange('pulse')}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-bold cursor-pointer transition-all ${
              currentTheme === 'pulse'
                ? 'bg-cyan-500 text-slate-950 shadow-sm font-semibold'
                : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            <Moon className="w-3.5 h-3.5" />
            <span>نبض المستقبل (Pulse)</span>
          </button>
        </div>
      </div>
    </div>
  );
};
