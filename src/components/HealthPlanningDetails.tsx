import React, { useState } from 'react';
import { ThemeType } from '../types';
import { HEALTH_GROUPS_20, HEALTH_GROUPS_21, HEALTH_GROUPS_22, HEALTH_GROUPS_23, HEALTH_GROUPS_24, HEALTH_GROUPS_25 } from '../data';
import { Heart, Activity, ShieldAlert, Award, ChevronLeft } from 'lucide-react';

interface HealthPlanningDetailsProps {
  theme: ThemeType;
}

export const HealthPlanningDetails: React.FC<HealthPlanningDetailsProps> = ({ theme }) => {
  const isPulse = theme === 'pulse';
  const [selectedYear, setSelectedYear] = useState<'2020' | '2021' | '2022' | '2023' | '2024' | '2025'>('2025');

  // Resolve correct data
  const cohorts = selectedYear === '2020'
    ? HEALTH_GROUPS_20
    : selectedYear === '2021'
      ? HEALTH_GROUPS_21
      : selectedYear === '2022'
        ? HEALTH_GROUPS_22
        : selectedYear === '2023'
          ? HEALTH_GROUPS_23
          : selectedYear === '2024'
            ? HEALTH_GROUPS_24
            : HEALTH_GROUPS_25;

  const infants = cohorts.find(c => c.id === 'infants')?.count || 0;
  const under5 = cohorts.find(c => c.id === 'under5')?.count || 0;
  const students = cohorts.find(c => c.id === 'students')?.count || 0;
  const reproductive = cohorts.find(c => c.id === 'reproductive')?.count || 0;
  const older = cohorts.find(c => c.id === 'older')?.count || 0;

  // Let's compute calculated planning metrics based on scientific ratios
  // 1. Expected births (approximated by infants)
  const immunizationsTarget = Math.round(infants * 1.05); // including safety margin
  // 2. School health visits target (assume 20% of school students are screened annually)
  const schoolScreenings = Math.round(students * 0.20);
  // 3. Maternal care visits (assume reproductive women require 4 visits per pregnant woman, assume 4% pregnancy rate)
  const maternalCareVisits = Math.round(reproductive * 0.04 * 4);
  // 4. Geriatric home care visits (assume 10% of elderly need regular home visits, 6 times a year)
  const geriatricHomeVisits = Math.round(older * 0.10 * 6);

  return (
    <div
      className={`p-6 rounded-2xl border ${
        theme === 'minimal'
          ? 'bg-white border-gray-100 shadow-sm text-gray-900 shadow-gray-100/40'
          : 'bg-[#0c1a2e]/60 border-cyan-500/15 text-cyan-200'
      }`}
    >
      {/* Header and Year Selection */}
      <div className="flex flex-col md:flex-row-reverse justify-between items-start md:items-center gap-4 mb-6 pb-4 border-b border-dashed border-current border-opacity-10">
        <div>
          <h3 className={`text-base font-black text-right flex items-center justify-end gap-1.5 ${
            theme === 'minimal' ? 'text-blue-600 font-sans' : 'text-cyan-400 font-amiri text-lg'
          }`}>
            <Heart className="w-5 h-5 text-red-500" />
            <span>نظام محاكاة الاحتياجات والمؤشرات التخطيطية الصحية</span>
          </h3>
          <p className="text-[11px] opacity-75 text-right mt-1">
            تقديرات الأهداف الاستراتيجية ومعدلات الاستهلاك الصحي حسب المجموعات المستهدفة
          </p>
        </div>

        {/* Year Filter */}
        <div className={`flex flex-wrap rounded-lg p-0.5 border text-xs font-bold ${
          theme === 'minimal' ? 'bg-gray-100 border-gray-200' : 'bg-black/30 border-white/5'
        }`}>
          {(['2020', '2021', '2022', '2023', '2024', '2025'] as const).map((yr) => (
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

      {/* Ratios & Target Planner Insights */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-right">
        
        {/* Metric 1 */}
        <div className={`p-4 rounded-xl border flex flex-col justify-between ${
          theme === 'minimal' ? 'bg-emerald-50/15 border-emerald-100 text-emerald-950' : 'bg-emerald-950/10 border-emerald-500/15 text-emerald-300'
        }`}>
          <div>
            <span className="text-[10px] opacity-75 block">هدف التحصين الموسع للرضع:</span>
            <span className="text-xs opacity-60 mt-0.5 block leading-tight">لقاحات شلل الأطفال، الحصبة، الخماسي</span>
          </div>
          <div className="mt-4">
            <span className="font-mono text-xl font-black block leading-none">{immunizationsTarget.toLocaleString()}</span>
            <span className="text-[9.5px] opacity-75 mt-1 block">طفل مستهدف سنوياً</span>
          </div>
        </div>

        {/* Metric 2 */}
        <div className={`p-4 rounded-xl border flex flex-col justify-between ${
          theme === 'minimal' ? 'bg-blue-50/15 border-blue-100 text-blue-950' : 'bg-cyan-950/10 border-cyan-500/15 text-cyan-300'
        }`}>
          <div>
            <span className="text-[10px] opacity-75 block">هدف الفحص المدرسي الشامل:</span>
            <span className="text-xs opacity-60 mt-0.5 block leading-tight">الفحوصات الطبية الدورية في المدارس</span>
          </div>
          <div className="mt-4">
            <span className="font-mono text-xl font-black block leading-none">{schoolScreenings.toLocaleString()}</span>
            <span className="text-[9.5px] opacity-75 mt-1 block">طالب مستهدف للفحص</span>
          </div>
        </div>

        {/* Metric 3 */}
        <div className={`p-4 rounded-xl border flex flex-col justify-between ${
          theme === 'minimal' ? 'bg-pink-50/15 border-pink-100 text-pink-950' : 'bg-pink-950/10 border-pink-500/15 text-pink-300'
        }`}>
          <div>
            <span className="text-[10px] opacity-75 block">تقدير زيارات رعاية الأمومة:</span>
            <span className="text-xs opacity-60 mt-0.5 block leading-tight">زيارات متابعة الحمل المخططة والمجدولة</span>
          </div>
          <div className="mt-4">
            <span className="font-mono text-xl font-black block leading-none">{maternalCareVisits.toLocaleString()}</span>
            <span className="text-[9.5px] opacity-75 mt-1 block">زيارة متابعة سنوية</span>
          </div>
        </div>

        {/* Metric 4 */}
        <div className={`p-4 rounded-xl border flex flex-col justify-between ${
          theme === 'minimal' ? 'bg-amber-50/15 border-amber-100 text-amber-950' : 'bg-amber-950/10 border-amber-500/15 text-amber-300'
        }`}>
          <div>
            <span className="text-[10px] opacity-75 block">برنامج الرعاية المنزلية للمسنين:</span>
            <span className="text-xs opacity-60 mt-0.5 block leading-tight">الزيارات الميدانية الدورية للمسنين بمنازلهم</span>
          </div>
          <div className="mt-4">
            <span className="font-mono text-xl font-black block leading-none">{geriatricHomeVisits.toLocaleString()}</span>
            <span className="text-[9.5px] opacity-75 mt-1 block">زيارة رعاية منزلية</span>
          </div>
        </div>

      </div>

      {/* Health Planner Recommendations */}
      <div className={`p-4 rounded-xl border mt-6 text-right ${
        theme === 'minimal' ? 'bg-blue-50/30 border-blue-100' : 'bg-slate-900 border-white/5'
      }`}>
        <h4 className="text-xs font-black flex items-center justify-end gap-1.5 flex-row-reverse mb-2">
          <Award className="w-4 h-4 text-emerald-500" />
          <span>توصيات دائرة التخطيط والدراسات لمخططي السعة لعام {selectedYear} م:</span>
        </h4>
        <ul className="space-y-2 text-[11px] opacity-90 leading-relaxed pr-1 list-disc list-inside">
          <li>
            بناءً على تزايد عدد الأطفال دون الخامسة ({under5.toLocaleString()} طفل)، يُنصح بتوسعة عيادات صحة الطفل والممرضات المخصصات للتحصين في مجمع صلالة ومراكز ولاية طاقة والمزيونة.
          </li>
          <li>
            يستدعي حجم الفئات المسنة ({older.toLocaleString()} مسن) في المحافظة التركيز على تطوير عيادات الرعاية الصحية الأولية لتشمل برامج مكافحة الأمراض غير المعدية (السكري والضغط) وتفعيل عيادات المسنين المتخصصة.
          </li>
          <li>
            زيادة نسبة التحاق النساء في سن الإنجاب ({reproductive.toLocaleString()} امرأة) تتطلب تعزيز جودة الخدمات الوقائية والتثقيف الصحي حول برامج المباعدة بين الولادات في جميع المراكز والمستشفيات بمحافظة ظفار.
          </li>
        </ul>
      </div>
    </div>
  );
};
