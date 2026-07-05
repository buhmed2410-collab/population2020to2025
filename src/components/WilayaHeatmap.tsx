import React from 'react';
import { ThemeType } from '../types';
import {
  WILAYAS_DATA_20,
  WILAYAS_DATA_21,
  WILAYAS_DATA_22,
  WILAYAS_DATA_23,
  WILAYAS_DATA_24,
  WILAYAS_DATA_25
} from '../data';
import { Map, MapPin, Layers, Percent } from 'lucide-react';

interface WilayaHeatmapProps {
  theme: ThemeType;
  year: '2020' | '2021' | '2022' | '2023' | '2024' | '2025';
}

export const WilayaHeatmap: React.FC<WilayaHeatmapProps> = ({ theme, year }) => {
  const isPulse = theme === 'pulse';

  // Select correct year dataset
  const dataset = year === '2020'
    ? WILAYAS_DATA_20
    : year === '2021'
      ? WILAYAS_DATA_21
      : year === '2022'
        ? WILAYAS_DATA_22
        : year === '2023'
          ? WILAYAS_DATA_23
          : year === '2024'
            ? WILAYAS_DATA_24
            : WILAYAS_DATA_25;

  const totalGovPop = dataset.reduce((s, w) => s + w.total.both, 0);

  // Sort by population to find ranking
  const sortedWilayas = [...dataset].sort((a, b) => b.total.both - a.total.both);

  // Help calculate color heat intensity
  const getHeatStyle = (pop: number) => {
    const ratio = pop / sortedWilayas[0].total.both; // relative to Salalah (max)

    if (theme === 'minimal') {
      if (ratio > 0.8) return { bg: 'bg-blue-600 text-white', badge: 'bg-blue-800 text-white' };
      if (ratio > 0.05) return { bg: 'bg-blue-100 text-blue-900 border-blue-200', badge: 'bg-blue-200 text-blue-800' };
      if (ratio > 0.02) return { bg: 'bg-blue-50/70 text-blue-900 border-blue-100/50', badge: 'bg-blue-100/60 text-blue-800' };
      return { bg: 'bg-gray-50 text-gray-800 border-gray-100', badge: 'bg-gray-200/50 text-gray-600' };
    } else {
      if (ratio > 0.8) return { bg: 'bg-cyan-950/80 border-cyan-400 text-cyan-200', badge: 'bg-cyan-500/20 text-cyan-300' };
      if (ratio > 0.05) return { bg: 'bg-[#0f2a4a]/85 border-cyan-500/30 text-cyan-100', badge: 'bg-[#1b4375] text-cyan-300' };
      if (ratio > 0.02) return { bg: 'bg-[#0a1a30]/80 border-cyan-500/10 text-cyan-300/80', badge: 'bg-cyan-950 text-cyan-400' };
      return { bg: 'bg-slate-900/40 border-white/5 text-gray-400', badge: 'bg-slate-800 text-gray-500' };
    }
  };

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
            <Map className="w-5 h-5" />
            <span>الخارطة الحراريّة لتوزيع السكّان بالولايات ({year} م)</span>
          </h3>
          <p className="text-[11px] opacity-75 text-right mt-1">
            تصنيف الولايات تنازلياً حسب الكثافة ونسب التركيز من الإجمالي الكلي للمحافظة
          </p>
        </div>

        <span className={`text-[11px] font-mono px-2.5 py-1 rounded-full font-bold ${
          theme === 'minimal' ? 'bg-blue-50 text-blue-600' : 'bg-cyan-950 text-cyan-400 border border-cyan-400/20'
        }`}>
          تعداد المحافظة: {totalGovPop.toLocaleString()} نسمة
        </span>
      </div>

      {/* Grid of Wilayas */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {sortedWilayas.map((wilaya, rankIdx) => {
          const share = ((wilaya.total.both / totalGovPop) * 100).toFixed(2);
          const heat = getHeatStyle(wilaya.total.both);
          const omaniPct = ((wilaya.omani.both / wilaya.total.both) * 100).toFixed(1);

          return (
            <div
              key={wilaya.name}
              className={`p-4 rounded-xl border flex flex-col justify-between text-right relative overflow-hidden transition-all duration-300 hover:scale-[1.03] hover:shadow-md ${heat.bg}`}
            >
              {/* Badge Rank & share */}
              <div className="flex justify-between items-center mb-3">
                <span className={`text-[9.5px] font-mono px-1.5 py-0.5 rounded font-black ${heat.badge}`}>
                  #{rankIdx + 1}
                </span>
                <span className="text-[10px] font-mono font-bold flex items-center gap-0.5">
                  {share}% <Percent className="w-2.5 h-2.5 inline" />
                </span>
              </div>

              {/* Names */}
              <div>
                <h4 className="text-sm font-black tracking-tight leading-normal flex items-center justify-end gap-1 flex-row-reverse">
                  <MapPin className="w-3.5 h-3.5 shrink-0 opacity-70" />
                  <span>الولاية: {wilaya.name}</span>
                </h4>
                <p className="text-[10px] opacity-60 font-mono mt-0.5">{wilaya.nameEn}</p>
              </div>

              {/* Total count */}
              <div className="mt-4 border-t border-dashed border-current border-opacity-10 pt-2.5">
                <span className="text-[9.5px] opacity-70 block">السكان الكلي:</span>
                <span className="font-mono text-base font-black leading-none block mt-1">
                  {wilaya.total.both.toLocaleString()} <span className="text-[10px] font-bold">نسمة</span>
                </span>
              </div>

              {/* Sub bar Omani / nonOmani */}
              <div className="mt-3">
                <div className="flex justify-between text-[9px] opacity-70 mb-1 flex-row-reverse">
                  <span>عمانيون: {omaniPct}%</span>
                  <span>وافدون: {(100 - parseFloat(omaniPct)).toFixed(1)}%</span>
                </div>
                <div className="w-full h-1.5 rounded bg-black/15 overflow-hidden">
                  <div
                    className="h-full bg-emerald-500"
                    style={{ width: `${omaniPct}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
