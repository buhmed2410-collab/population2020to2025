import React from 'react';
import { ThemeType } from '../types';
import { Activity, Landmark, ShieldCheck } from 'lucide-react';

interface HeaderProps {
  theme: ThemeType;
}

export const Header: React.FC<HeaderProps> = ({ theme }) => {
  const isPulse = theme === 'pulse';

  return (
    <header
      className={`py-8 px-4 md:px-8 transition-all duration-500 border-b select-none ${
        isPulse
          ? 'bg-gradient-to-b from-[#0b132b] via-[#0d1b2a] to-[#010a15] border-cyan-400/10'
          : 'bg-gradient-to-b from-blue-50/40 via-white to-white border-gray-100'
      }`}
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row-reverse items-center justify-between gap-6">
        
        {/* Right Section (Branding & Logo Details) */}
        <div className="flex flex-col md:items-end text-center md:text-right gap-2">
          <div className="flex items-center justify-center md:justify-end gap-3 flex-row-reverse">
            <div className={`p-2.5 rounded-2xl ${
              isPulse 
                ? 'bg-cyan-500/10 border border-cyan-400/35 text-cyan-300 shadow-[0_0_12px_rgba(6,182,212,0.15)]' 
                : 'bg-blue-600/10 border border-blue-600/15 text-blue-600'
            }`}>
              <Landmark className="w-7 h-7" />
            </div>
            <div>
              <h1 className={`text-xl sm:text-2xl font-black tracking-tight leading-normal ${
                isPulse ? 'text-white' : 'text-gray-900 font-sans'
              }`}>
                المرصد الديموغرافي لمحافظة ظفار
              </h1>
              <p className={`text-xs sm:text-sm font-bold ${
                isPulse ? 'text-cyan-400' : 'text-blue-600'
              }`}>
                Dhofar Governorate Demographic Observatory
              </p>
            </div>
          </div>
          <p className={`text-xs mt-2 max-w-xl leading-relaxed ${
            isPulse ? 'text-gray-400' : 'text-gray-500'
          }`}>
            المنظومة التفاعلية الموحدة لرصد وتحليل البيانات السكانية والمؤشرات الديموغرافية، التوزيع الجغرافي بالولايات، التركيبة النوعية، وهرم الخدمات الصحية لمحافظة ظفار.
          </p>
        </div>

        {/* Left Section (Metadata & Stats Source) */}
        <div className={`p-4 rounded-2xl border text-right max-w-sm w-full ${
          isPulse 
            ? 'bg-[#0b132b]/60 border-cyan-500/10 text-cyan-200' 
            : 'bg-white border-gray-100 text-gray-800 shadow-sm shadow-gray-100/40'
        }`}>
          <div className="flex items-center gap-2 justify-end flex-row-reverse mb-1.5">
            <ShieldCheck className={`w-4 h-4 ${isPulse ? 'text-cyan-400' : 'text-blue-600'}`} />
            <span className="text-[11px] font-black tracking-wide">جهة الإصدار الرسمية والبيانات</span>
          </div>
          <p className="text-[11px] opacity-85 leading-normal">
            المديرية العامة للخدمات الصحية بمحافظة ظفار
          </p>
          <p className="text-[10px] opacity-60 leading-normal mt-0.5 font-mono">
            Planning & Health Information Department, MoH &copy; 2026
          </p>
          <div className="flex items-center justify-end gap-2 mt-3 flex-row-reverse border-t border-dashed border-current border-opacity-10 pt-2 text-[10.5px]">
            <span className="flex items-center gap-1 flex-row-reverse">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block"></span>
              <span>قاعدة البيانات: نشطة</span>
            </span>
            <span className="opacity-25">|</span>
            <span>السنوات: 2023 - 2024 - 2025</span>
          </div>
        </div>

      </div>
    </header>
  );
};
