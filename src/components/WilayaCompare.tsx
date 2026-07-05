import React, { useState } from 'react';
import { ThemeType } from '../types';
import { WILAYAS_DATA_23, WILAYAS_DATA_24, WILAYAS_DATA_25 } from '../data';
import { GitCompare, Sparkles, MapPin, Users, HelpCircle } from 'lucide-react';

interface WilayaCompareProps {
  theme: ThemeType;
}

export const WilayaCompare: React.FC<WilayaCompareProps> = ({ theme }) => {
  const isPulse = theme === 'pulse';
  const [selectedYear, setSelectedYear] = useState<'2023' | '2024' | '2025'>('2025');
  const [wilayaA, setWilayaA] = useState<string>('صلالة');
  const [wilayaB, setWilayaB] = useState<string>('طاقة');

  // Select dataset
  const dataset = selectedYear === '2023'
    ? WILAYAS_DATA_23
    : selectedYear === '2024'
      ? WILAYAS_DATA_24
      : WILAYAS_DATA_25;

  const wAData = dataset.find(w => w.name === wilayaA) || dataset[0];
  const wBData = dataset.find(w => w.name === wilayaB) || dataset[1];

  const formatNumber = (n: number) => n.toLocaleString();

  return (
    <div
      className={`p-6 rounded-2xl border ${
        theme === 'minimal'
          ? 'bg-white border-gray-100 shadow-sm text-gray-900 shadow-gray-100/40'
          : 'bg-[#0c1a2e]/60 border-cyan-500/15 text-cyan-200'
      }`}
    >
      <div className="flex flex-col sm:flex-row-reverse justify-between items-start sm:items-center gap-4 mb-6 pb-4 border-b border-dashed border-current border-opacity-10">
        <div>
          <h3 className={`text-base font-black text-right flex items-center justify-end gap-1.5 ${
            theme === 'minimal' ? 'text-blue-600 font-sans' : 'text-cyan-400 font-amiri text-lg'
          }`}>
            <GitCompare className="w-5 h-5" />
            <span>المقارنة الثنائيّة للولايات</span>
          </h3>
          <p className="text-[11px] opacity-75 text-right mt-1">
            قارن التركيبة السكانية والتوزيع النوعي والهيكلي بين أي ولايتين
          </p>
        </div>

        {/* Year Toggles */}
        <div className={`flex rounded-lg p-0.5 border text-xs font-bold ${
          theme === 'minimal' ? 'bg-gray-100 border-gray-200' : 'bg-black/30 border-white/5'
        }`}>
          {(['2023', '2024', '2025'] as const).map((yr) => (
            <button
              key={yr}
              onClick={() => setSelectedYear(yr)}
              className={`px-3 py-1.5 rounded-md transition-all cursor-pointer ${
                selectedYear === yr
                  ? theme === 'minimal' ? 'bg-white text-blue-600 shadow-sm' : 'bg-cyan-500 text-slate-950 font-black'
                  : 'opacity-60 hover:opacity-100'
              }`}
            >
              {yr} م
            </button>
          ))}
        </div>
      </div>

      {/* Selector dropdowns */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6 text-right">
        {/* Wilaya B dropdown */}
        <div className="flex flex-col gap-1">
          <label className="text-xs opacity-75 font-bold">الولاية الثانية (ب):</label>
          <select
            value={wilayaB}
            onChange={(e) => setWilayaB(e.target.value)}
            className={`p-2.5 rounded-xl text-xs font-bold border outline-none text-right flex-row-reverse ${
              theme === 'minimal'
                ? 'bg-gray-50 border-gray-200 text-gray-800'
                : 'bg-slate-900 border-white/10 text-cyan-200'
            }`}
          >
            {dataset.map(w => (
              <option key={w.name} value={w.name}>{w.name}</option>
            ))}
          </select>
        </div>

        {/* Wilaya A dropdown */}
        <div className="flex flex-col gap-1">
          <label className="text-xs opacity-75 font-bold">الولاية الأولى (أ):</label>
          <select
            value={wilayaA}
            onChange={(e) => setWilayaA(e.target.value)}
            className={`p-2.5 rounded-xl text-xs font-bold border outline-none text-right flex-row-reverse ${
              theme === 'minimal'
                ? 'bg-gray-50 border-gray-200 text-gray-800'
                : 'bg-slate-900 border-white/10 text-cyan-200'
            }`}
          >
            {dataset.map(w => (
              <option key={w.name} value={w.name}>{w.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Comparison Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Wilaya A Card (col-span-5) */}
        <div className={`lg:col-span-5 p-5 rounded-xl border text-right flex flex-col justify-between ${
          theme === 'minimal' ? 'bg-blue-50/10 border-blue-100/60' : 'bg-cyan-950/10 border-cyan-500/10'
        }`}>
          <div className="flex items-center gap-2 justify-end flex-row-reverse mb-3">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span>
            <h4 className="font-black text-sm">{wAData.name} ({wAData.nameEn})</h4>
          </div>

          <div className="space-y-4">
            <div>
              <span className="text-[10px] opacity-65 block">إجمالي السكان:</span>
              <span className={`font-mono text-xl sm:text-2xl font-black block mt-0.5 ${
                theme === 'minimal' ? 'text-blue-700' : 'text-cyan-400'
              }`}>{formatNumber(wAData.total.both)} <span className="text-[10px] font-bold">نسمة</span></span>
            </div>

            <div className="border-t border-dashed border-current border-opacity-10 pt-3 space-y-2">
              <div className="flex justify-between items-center text-xs flex-row-reverse">
                <span>المواطنون العمانيون:</span>
                <span className="font-mono font-bold text-emerald-500">{formatNumber(wAData.omani.both)} ({((wAData.omani.both / wAData.total.both) * 100).toFixed(1)}%)</span>
              </div>
              <div className="flex justify-between items-center text-xs flex-row-reverse">
                <span>الوافدون (غير العمانيين):</span>
                <span className="font-mono font-bold text-amber-500">{formatNumber(wAData.nonOmani.both)} ({((wAData.nonOmani.both / wAData.total.both) * 100).toFixed(1)}%)</span>
              </div>
            </div>

            <div className="border-t border-dashed border-current border-opacity-10 pt-3 space-y-2">
              <div className="flex justify-between items-center text-xs flex-row-reverse">
                <span>الذكور:</span>
                <span className="font-mono font-bold">{formatNumber(wAData.total.male)} ({((wAData.total.male / wAData.total.both) * 100).toFixed(1)}%)</span>
              </div>
              <div className="flex justify-between items-center text-xs flex-row-reverse">
                <span>الإناث:</span>
                <span className="font-mono font-bold">{formatNumber(wAData.total.female)} ({((wAData.total.female / wAData.total.both) * 100).toFixed(1)}%)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Visual Versus Divider (col-span-2) */}
        <div className="lg:col-span-2 flex flex-col justify-center items-center py-4 lg:py-0">
          <div className={`w-12 h-12 rounded-full border-2 flex items-center justify-center font-black text-sm shadow-md select-none leading-none ${
            theme === 'minimal' ? 'bg-white border-blue-500 text-blue-600' : 'bg-slate-900 border-cyan-400 text-cyan-300'
          }`}>
            VS
          </div>
          <div className="text-[9.5px] opacity-50 mt-2 font-bold tracking-widest uppercase">مقارنة</div>
        </div>

        {/* Wilaya B Card (col-span-5) */}
        <div className={`lg:col-span-5 p-5 rounded-xl border text-right flex flex-col justify-between ${
          theme === 'minimal' ? 'bg-blue-50/10 border-blue-100/60' : 'bg-cyan-950/10 border-cyan-500/10'
        }`}>
          <div className="flex items-center gap-2 justify-end flex-row-reverse mb-3">
            <span className="w-2.5 h-2.5 rounded-full bg-pink-500"></span>
            <h4 className="font-black text-sm">{wBData.name} ({wBData.nameEn})</h4>
          </div>

          <div className="space-y-4">
            <div>
              <span className="text-[10px] opacity-65 block">إجمالي السكان:</span>
              <span className={`font-mono text-xl sm:text-2xl font-black block mt-0.5 ${
                theme === 'minimal' ? 'text-pink-700' : 'text-pink-400'
              }`}>{formatNumber(wBData.total.both)} <span className="text-[10px] font-bold">نسمة</span></span>
            </div>

            <div className="border-t border-dashed border-current border-opacity-10 pt-3 space-y-2">
              <div className="flex justify-between items-center text-xs flex-row-reverse">
                <span>المواطنون العمانيون:</span>
                <span className="font-mono font-bold text-emerald-500">{formatNumber(wBData.omani.both)} ({((wBData.omani.both / wBData.total.both) * 100).toFixed(1)}%)</span>
              </div>
              <div className="flex justify-between items-center text-xs flex-row-reverse">
                <span>الوافدون (غير العمانيين):</span>
                <span className="font-mono font-bold text-amber-500">{formatNumber(wBData.nonOmani.both)} ({((wBData.nonOmani.both / wBData.total.both) * 100).toFixed(1)}%)</span>
              </div>
            </div>

            <div className="border-t border-dashed border-current border-opacity-10 pt-3 space-y-2">
              <div className="flex justify-between items-center text-xs flex-row-reverse">
                <span>الذكور:</span>
                <span className="font-mono font-bold">{formatNumber(wBData.total.male)} ({((wBData.total.male / wBData.total.both) * 100).toFixed(1)}%)</span>
              </div>
              <div className="flex justify-between items-center text-xs flex-row-reverse">
                <span>الإناث:</span>
                <span className="font-mono font-bold">{formatNumber(wBData.total.female)} ({((wBData.total.female / wBData.total.both) * 100).toFixed(1)}%)</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
