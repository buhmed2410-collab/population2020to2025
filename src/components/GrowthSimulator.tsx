import React, { useState } from 'react';
import { ThemeType } from '../types';
import { TrendingUp, Sparkles, HelpCircle, Activity } from 'lucide-react';

interface GrowthSimulatorProps {
  theme: ThemeType;
}

export const GrowthSimulator: React.FC<GrowthSimulatorProps> = ({ theme }) => {
  const isPulse = theme === 'pulse';
  const [baseYear, setBaseYear] = useState<'2023' | '2024' | '2025'>('2025');
  const [growthRate, setGrowthRate] = useState<number>(1.5); // percentage
  const [yearsAhead, setYearsAhead] = useState<number>(10);

  // Populations:
  const basePops = {
    '2023': { total: 521266, omani: 232634, nonOmani: 288632 },
    '2024': { total: 529625, omani: 238843, nonOmani: 290782 },
    '2025': { total: 532897, omani: 244324, nonOmani: 288573 }
  };

  const selectedPop = basePops[baseYear];

  // Calculate projected population
  // Pop_t = Pop_0 * (1 + r)^t
  const projectedPop = Math.round(selectedPop.total * Math.pow(1 + growthRate / 100, yearsAhead));
  const projectedOmani = Math.round(selectedPop.omani * Math.pow(1 + 2.1 / 100, yearsAhead)); // Assume steady Omani growth at 2.1%
  const projectedNonOmani = Math.max(0, projectedPop - projectedOmani);

  // Generate intermediate points for timeline chart
  const timelinePoints = Array.from({ length: 6 }, (_, idx) => {
    const yearCount = Math.round((yearsAhead / 5) * idx);
    const pop = Math.round(selectedPop.total * Math.pow(1 + growthRate / 100, yearCount));
    const yearLabel = parseInt(baseYear) + yearCount;
    return { yearLabel, pop };
  });

  const maxTimelinePop = Math.max(...timelinePoints.map(p => p.pop), 1);

  return (
    <div
      className={`p-6 rounded-2xl border ${
        theme === 'minimal'
          ? 'bg-white border-gray-100 shadow-sm text-gray-900 shadow-gray-100/40'
          : 'bg-[#0c1a2e]/60 border-cyan-500/15 text-cyan-200'
      }`}
    >
      <div className="flex items-center gap-2 justify-end mb-4 flex-row-reverse text-right">
        <Sparkles className={`w-5 h-5 ${isPulse ? 'text-cyan-400 animate-pulse' : 'text-blue-500'}`} />
        <h3 className={`text-md font-black ${theme === 'minimal' ? 'text-blue-600 font-sans' : 'text-cyan-400 font-amiri text-lg'}`}>
          محاكي النمو السكاني والتقديرات المستقبلية
        </h3>
      </div>
      <p className={`text-xs mb-6 text-right leading-relaxed ${theme === 'minimal' ? 'text-gray-500' : 'opacity-75'}`}>
        أداة محاكاة تفاعلية لتخمين الحجم السكاني المستقبلي لمحافظة ظفار بناءً على سنة الأساس ونسبة النمو السنوي الافتراضية، مما يدعم تخطيط السعة الاستيعابية للمستشفيات والمدارس والخدمات العامة.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left column: Simulator Controls */}
        <div className="lg:col-span-5 space-y-5 order-last lg:order-first">
          {/* Year Selection */}
          <div className="text-right">
            <span className="text-xs font-bold block mb-2 opacity-80">سنة الأساس للمحاكاة (Base Year):</span>
            <div className={`flex rounded-lg p-0.5 border text-xs font-bold inline-flex ${
              theme === 'minimal' ? 'bg-gray-100 border-gray-200' : 'bg-black/30 border-white/5'
            }`}>
              {['2023', '2024', '2025'].map((yr) => (
                <button
                  key={yr}
                  onClick={() => setBaseYear(yr as any)}
                  className={`px-3 py-1.5 rounded-md transition-all cursor-pointer ${
                    baseYear === yr
                      ? theme === 'minimal' ? 'bg-white text-blue-600 shadow-sm' : 'bg-cyan-500 text-slate-950 font-black'
                      : 'opacity-60 hover:opacity-100'
                  }`}
                >
                  {yr} م
                </button>
              ))}
            </div>
          </div>

          {/* Growth Rate Slider */}
          <div className="text-right">
            <div className="flex justify-between items-center mb-1.5 flex-row-reverse">
              <span className="text-xs font-bold opacity-80">نسبة النمو السنوي المستهدفة:</span>
              <span className={`font-mono text-sm font-black ${isPulse ? 'text-cyan-400' : 'text-blue-600'}`}>
                {growthRate.toFixed(1)}%
              </span>
            </div>
            <input
              type="range"
              min="0.2"
              max="5.0"
              step="0.1"
              value={growthRate}
              onChange={(e) => setGrowthRate(parseFloat(e.target.value))}
              className="w-full h-1.5 bg-gray-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-cyan-500"
            />
            <div className="flex justify-between text-[9px] opacity-50 mt-1 flex-row-reverse">
              <span>نمو متسارع (5.0%)</span>
              <span>نمو معتدل (2.5%)</span>
              <span>نمو بطيء (0.2%)</span>
            </div>
          </div>

          {/* Years Ahead Slider */}
          <div className="text-right">
            <div className="flex justify-between items-center mb-1.5 flex-row-reverse">
              <span className="text-xs font-bold opacity-80">الفترة الزمنية للاستشراف:</span>
              <span className={`font-mono text-sm font-black ${isPulse ? 'text-cyan-400' : 'text-blue-600'}`}>
                {yearsAhead} سنوات
              </span>
            </div>
            <input
              type="range"
              min="2"
              max="25"
              step="1"
              value={yearsAhead}
              onChange={(e) => setYearsAhead(parseInt(e.target.value))}
              className="w-full h-1.5 bg-gray-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-cyan-500"
            />
            <div className="flex justify-between text-[9px] opacity-50 mt-1 flex-row-reverse">
              <span>25 سنة (طويل الأمد)</span>
              <span>10 سنوات</span>
              <span>سنتين (قصير الأمد)</span>
            </div>
          </div>
        </div>

        {/* Right column: Projected Results */}
        <div className="lg:col-span-7 space-y-4">
          <div className={`p-4 rounded-xl border flex flex-col justify-between ${
            theme === 'minimal' ? 'bg-blue-50/20 border-blue-100' : 'bg-cyan-950/15 border-cyan-500/10'
          }`}>
            <span className="text-xs opacity-75 text-right block">إجمالي التعداد المتوقع بعد {yearsAhead} سنوات:</span>
            <div className="flex justify-between items-baseline mt-2 flex-row-reverse">
              <span className={`text-2xl sm:text-3xl font-black font-mono tracking-wider ${
                isPulse ? 'text-cyan-300 shadow-neon' : 'text-blue-700'
              }`}>
                {projectedPop.toLocaleString()} نسمة
              </span>
              <span className="text-xs font-bold text-emerald-500 font-mono">
                +{Math.round(projectedPop - selectedPop.total).toLocaleString()} ({(projectedPop / selectedPop.total * 100 - 100).toFixed(1)}%)
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 border-t border-dashed border-current border-opacity-10 mt-3 pt-3 text-right">
              <div>
                <span className="text-[10px] opacity-60 block">المواطنون العمانيون (المقدر)</span>
                <span className="font-mono text-xs font-black">{projectedOmani.toLocaleString()}</span>
              </div>
              <div>
                <span className="text-[10px] opacity-60 block">الوافدون (المقدر)</span>
                <span className="font-mono text-xs font-black">{projectedNonOmani.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Spark Timeline chart */}
          <div className="space-y-2 pt-2 text-right">
            <span className="text-[11px] opacity-75 font-bold block">المنحنى الزمني المتوقع للنمو:</span>
            <div className="flex items-end justify-between h-20 gap-2 border-b pb-1 border-current border-opacity-10 px-1 pt-2">
              {timelinePoints.map((pt, idx) => {
                const pct = (pt.pop / maxTimelinePop) * 100;
                return (
                  <div key={idx} className="flex-1 flex flex-col items-center group relative">
                    {/* Tiny tooltip */}
                    <span className="absolute bottom-full mb-1.5 opacity-0 group-hover:opacity-100 transition-all text-[8.5px] font-mono bg-gray-800 text-white rounded px-1 z-50 pointer-events-none whitespace-nowrap">
                      {pt.pop.toLocaleString()}
                    </span>
                    <div className={`w-full rounded-t-sm transition-all duration-300 ${
                      isPulse ? 'bg-cyan-400' : 'bg-blue-600'
                    }`} style={{ height: `${pct * 0.7}%` }} />
                    <span className="text-[9px] font-mono opacity-60 mt-1">{pt.yearLabel}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
