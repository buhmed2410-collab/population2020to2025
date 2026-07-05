import React, { useState } from 'react';
import { ThemeType } from '../types';
import {
  OMANI_20, OMANI_21, OMANI_22, OMANI_23, OMANI_24, OMANI_25,
  NON_OMANI_20, NON_OMANI_21, NON_OMANI_22, NON_OMANI_23, NON_OMANI_24, NON_OMANI_25,
  TOTALS_20, TOTALS_21, TOTALS_22, TOTALS_23, TOTALS_24, TOTALS_25
} from '../data';
import { TrendingUp, Users, Info } from 'lucide-react';

interface PopulationPyramidProps {
  theme: ThemeType;
}

type GroupType = 'omani' | 'nonOmani' | 'total';
type YearType = '2020' | '2021' | '2022' | '2023' | '2024' | '2025';

export const PopulationPyramid: React.FC<PopulationPyramidProps> = ({ theme }) => {
  const isPulse = theme === 'pulse';
  const [selectedGroup, setSelectedGroup] = useState<GroupType>('total');
  const [selectedYear, setSelectedYear] = useState<YearType>('2025');

  // Resolve correct dataset
  const getDataset = () => {
    if (selectedGroup === 'omani') {
      if (selectedYear === '2020') return OMANI_20;
      if (selectedYear === '2021') return OMANI_21;
      if (selectedYear === '2022') return OMANI_22;
      if (selectedYear === '2023') return OMANI_23;
      if (selectedYear === '2024') return OMANI_24;
      return OMANI_25;
    } else if (selectedGroup === 'nonOmani') {
      if (selectedYear === '2020') return NON_OMANI_20;
      if (selectedYear === '2021') return NON_OMANI_21;
      if (selectedYear === '2022') return NON_OMANI_22;
      if (selectedYear === '2023') return NON_OMANI_23;
      if (selectedYear === '2024') return NON_OMANI_24;
      return NON_OMANI_25;
    } else {
      if (selectedYear === '2020') return TOTALS_20;
      if (selectedYear === '2021') return TOTALS_21;
      if (selectedYear === '2022') return TOTALS_22;
      if (selectedYear === '2023') return TOTALS_23;
      if (selectedYear === '2024') return TOTALS_24;
      return TOTALS_25;
    }
  };

  const dataset = getDataset();

  // Find max value in current dataset for scaling
  const maxVal = Math.max(...dataset.map(d => Math.max(d.male, d.female)), 1);

  // Totals for header
  const totalMale = dataset.reduce((s, d) => s + d.male, 0);
  const totalFemale = dataset.reduce((s, d) => s + d.female, 0);
  const totalBoth = totalMale + totalFemale;

  return (
    <div
      className={`p-6 rounded-2xl border ${
        theme === 'minimal'
          ? 'bg-white border-gray-100 shadow-sm text-gray-900 shadow-gray-100/40'
          : 'bg-[#0c1a2e]/60 border-cyan-500/15 text-cyan-200'
      }`}
    >
      {/* Header and Controls */}
      <div className="flex flex-col md:flex-row-reverse justify-between items-start md:items-center gap-4 mb-6 pb-4 border-b border-dashed border-current border-opacity-10">
        <div>
          <h3 className={`text-base font-black text-right flex items-center justify-end gap-1.5 ${
            theme === 'minimal' ? 'text-blue-600 font-sans' : 'text-cyan-400 font-amiri'
          }`}>
            <TrendingUp className="w-4.5 h-4.5" />
            <span>الهرم السكاني التفاعلي لمحافظة ظفار</span>
          </h3>
          <p className="text-[11px] opacity-75 text-right mt-1">
            تمثيل بياني مزدوج لتوزيع الفئات العمرية والنوعية (ذكور مقابل إناث)
          </p>
        </div>

        {/* Buttons Controls */}
        <div className="flex flex-wrap gap-2 justify-end w-full md:w-auto">
          {/* Group Filter */}
          <div className={`flex rounded-lg p-0.5 border text-xs font-bold ${
            theme === 'minimal' ? 'bg-gray-100 border-gray-200' : 'bg-black/30 border-white/5'
          }`}>
            <button
              onClick={() => setSelectedGroup('total')}
              className={`px-3 py-1.5 rounded-md transition-all cursor-pointer ${
                selectedGroup === 'total'
                  ? theme === 'minimal' ? 'bg-white text-blue-600 shadow-sm' : 'bg-cyan-500 text-slate-950 font-black'
                  : 'opacity-60 hover:opacity-100'
              }`}
            >
              الإجمالي الكلي
            </button>
            <button
              onClick={() => setSelectedGroup('omani')}
              className={`px-3 py-1.5 rounded-md transition-all cursor-pointer ${
                selectedGroup === 'omani'
                  ? theme === 'minimal' ? 'bg-white text-blue-600 shadow-sm' : 'bg-cyan-500 text-slate-950 font-black'
                  : 'opacity-60 hover:opacity-100'
              }`}
            >
              عمانيون
            </button>
            <button
              onClick={() => setSelectedGroup('nonOmani')}
              className={`px-3 py-1.5 rounded-md transition-all cursor-pointer ${
                selectedGroup === 'nonOmani'
                  ? theme === 'minimal' ? 'bg-white text-blue-600 shadow-sm' : 'bg-cyan-500 text-slate-950 font-black'
                  : 'opacity-60 hover:opacity-100'
              }`}
            >
              وافدون
            </button>
          </div>

          {/* Year Filter */}
          <div className={`flex flex-wrap rounded-lg p-0.5 border text-xs font-bold ${
            theme === 'minimal' ? 'bg-gray-100 border-gray-200' : 'bg-black/30 border-white/5'
          }`}>
            {['2020', '2021', '2022', '2023', '2024', '2025'].map((yr) => (
              <button
                key={yr}
                onClick={() => setSelectedYear(yr as any)}
                className={`px-3 py-1.5 rounded-md transition-all cursor-pointer ${
                  selectedYear === yr
                    ? theme === 'minimal' ? 'bg-blue-600 text-white' : 'bg-pink-600 text-white font-black'
                    : 'opacity-60 hover:opacity-100'
                }`}
              >
                {yr} م
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Summary Row */}
      <div className={`grid grid-cols-3 gap-3 p-3 rounded-xl border mb-6 text-center text-xs font-bold ${
        theme === 'minimal' ? 'bg-blue-50/30 border-blue-100' : 'bg-cyan-950/20 border-cyan-500/10'
      }`}>
        <div>
          <span className="opacity-75 block text-[10px]">إجمالي الإناث</span>
          <span className="font-mono text-base font-black text-pink-500">{totalFemale.toLocaleString()}</span>
          <span className="text-[9.5px] opacity-60 block">({((totalFemale / totalBoth) * 100).toFixed(1)}%)</span>
        </div>
        <div className="border-x border-current border-opacity-10 flex flex-col justify-center">
          <span className="opacity-75 block text-[10px]">المجموع الكلي ({selectedYear} م)</span>
          <span className={`font-mono text-base sm:text-lg font-black ${theme === 'minimal' ? 'text-gray-950' : 'text-white'}`}>
            {totalBoth.toLocaleString()}
          </span>
          <span className="text-[9px] opacity-50 block">نسمة</span>
        </div>
        <div>
          <span className="opacity-75 block text-[10px]">إجمالي الذكور</span>
          <span className="font-mono text-base font-black text-blue-500">{totalMale.toLocaleString()}</span>
          <span className="text-[9.5px] opacity-60 block">({((totalMale / totalBoth) * 100).toFixed(1)}%)</span>
        </div>
      </div>

      {/* Population Pyramid Grid */}
      <div className="space-y-2 mt-4">
        {/* Pyramid Title Columns */}
        <div className="grid grid-cols-12 gap-2 text-center text-[11px] font-black border-b pb-1.5 opacity-80 mb-2">
          <div className="col-span-5 text-blue-500">الذكور (Males)</div>
          <div className="col-span-2 text-center">الفئة العمرية</div>
          <div className="col-span-5 text-pink-500">الإناث (Females)</div>
        </div>

        {/* Dynamic Rows */}
        {[...dataset].reverse().map((row, idx) => {
          const malePct = (row.male / maxVal) * 100;
          const femalePct = (row.female / maxVal) * 100;

          return (
            <div key={idx} className="grid grid-cols-12 gap-2 items-center group h-6">
              {/* Males (Left Side going right-to-left) */}
              <div className="col-span-5 h-full flex items-center justify-end">
                <span className="font-mono text-[10px] opacity-0 group-hover:opacity-100 transition-opacity pl-2 pr-1 font-semibold text-blue-500 shrink-0">
                  {row.male.toLocaleString()}
                </span>
                <div className={`h-full flex-1 max-w-[220px] rounded-l-md overflow-hidden flex justify-end relative ${
                  theme === 'minimal' ? 'bg-gray-100' : 'bg-slate-900'
                }`}>
                  <div
                    className="h-full bg-gradient-to-l from-blue-400 to-blue-600 rounded-l-sm hover:brightness-110 transition-all duration-300"
                    style={{ width: `${malePct}%` }}
                  />
                </div>
              </div>

              {/* Age Group Range (Center) */}
              <div className={`col-span-2 text-center text-[10.5px] font-mono font-black py-0.5 rounded-md ${
                theme === 'minimal' ? 'bg-gray-50 text-gray-800 border border-gray-150' : 'bg-black/30 text-white border border-white/5'
              }`}>
                {row.range}
              </div>

              {/* Females (Right Side) */}
              <div className="col-span-5 h-full flex items-center justify-start">
                <div className={`h-full flex-1 max-w-[220px] rounded-r-md overflow-hidden flex justify-start relative ${
                  theme === 'minimal' ? 'bg-gray-100' : 'bg-slate-900'
                }`}>
                  <div
                    className="h-full bg-gradient-to-r from-pink-400 to-pink-600 rounded-r-sm hover:brightness-110 transition-all duration-300"
                    style={{ width: `${femalePct}%` }}
                  />
                </div>
                <span className="font-mono text-[10px] opacity-0 group-hover:opacity-100 transition-opacity pr-2 pl-1 font-semibold text-pink-500 shrink-0">
                  {row.female.toLocaleString()}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex items-start gap-2 justify-end text-right text-[10px] opacity-65 mt-6 border-t border-dashed border-current border-opacity-10 pt-3 flex-row-reverse">
        <Info className="w-3.5 h-3.5 mt-0.5" />
        <p>
          تتسم التركيبة السكانية لمحافظة ظفار بارتفاع نسبة الذكورة في الفئات السنية الشابة والوسطى (20-44 سنة) بشكل خاص نتيجة تركز الوافدين والعمالة النشطة، بينما يظهر التوازن الطبيعي أو غلبة الإناث لدى المواطنين العمانيين.
        </p>
      </div>
    </div>
  );
};
