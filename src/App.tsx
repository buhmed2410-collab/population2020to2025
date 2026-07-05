import React, { useState } from 'react';
import { ThemeType } from './types';
import { ThemeSelector } from './components/ThemeSelector';
import { Header } from './components/Header';
import { PopulationPyramid } from './components/PopulationPyramid';
import { GrowthSimulator } from './components/GrowthSimulator';
import { WilayaHeatmap } from './components/WilayaHeatmap';
import { WilayaCompare } from './components/WilayaCompare';
import { HealthPlanningDetails } from './components/HealthPlanningDetails';
import {
  WILAYAS_AR,
  WILAYAS_DATA_20,
  WILAYAS_DATA_21,
  WILAYAS_DATA_22,
  WILAYAS_DATA_23,
  WILAYAS_DATA_24,
  WILAYAS_DATA_25,
  OMANI_20,
  OMANI_21,
  OMANI_22,
  OMANI_23,
  OMANI_24,
  OMANI_25,
  NON_OMANI_20,
  NON_OMANI_21,
  NON_OMANI_22,
  NON_OMANI_23,
  NON_OMANI_24,
  NON_OMANI_25,
  HEALTH_GROUPS_20,
  HEALTH_GROUPS_21,
  HEALTH_GROUPS_22,
  HEALTH_GROUPS_23,
  HEALTH_GROUPS_24,
  HEALTH_GROUPS_25
} from './data';
import {
  GroupedBarChart,
  HorizontalBarChart,
  DoughnutChart
} from './components/CustomCharts';
import {
  BarChart2,
  TrendingUp,
  MapPin,
  Heart,
  GitCompare,
  Info
} from 'lucide-react';

export default function App() {
  const [theme, setTheme] = useState<ThemeType>('minimal');
  const [activeTab, setActiveTab] = useState<string>('general');
  const [generalYear, setGeneralYear] = useState<'2020' | '2021' | '2022' | '2023' | '2024' | '2025' | 'both'>('2025');
  const [selectedHealthYear, setSelectedHealthYear] = useState<'2020' | '2021' | '2022' | '2023' | '2024' | '2025'>('2025');
  const [genderSplitYear, setGenderSplitYear] = useState<'2020' | '2021' | '2022' | '2023' | '2024' | '2025'>('2025');

  const isPulse = theme === 'pulse';
  const isMinimal = theme === 'minimal';

  // Format Helper
  const formatNumber = (num: number) => num.toLocaleString('en-US');

  const getGenderStats = (yr: string) => {
    let dataset = WILAYAS_DATA_25;
    if (yr === '2020') dataset = WILAYAS_DATA_20;
    else if (yr === '2021') dataset = WILAYAS_DATA_21;
    else if (yr === '2022') dataset = WILAYAS_DATA_22;
    else if (yr === '2023') dataset = WILAYAS_DATA_23;
    else if (yr === '2024') dataset = WILAYAS_DATA_24;

    const male = dataset.reduce((s, w) => s + w.total.male, 0);
    const female = dataset.reduce((s, w) => s + w.total.female, 0);
    const both = dataset.reduce((s, w) => s + w.total.both, 0);

    const omaniMale = dataset.reduce((s, w) => s + w.omani.male, 0);
    const omaniFemale = dataset.reduce((s, w) => s + w.omani.female, 0);
    const nonOmaniMale = dataset.reduce((s, w) => s + w.nonOmani.male, 0);
    const nonOmaniFemale = dataset.reduce((s, w) => s + w.nonOmani.female, 0);

    return {
      male,
      female,
      both,
      omaniSexIndex: parseFloat(((omaniMale / omaniFemale) * 100).toFixed(1)),
      nonOmaniSexIndex: parseFloat(((nonOmaniMale / nonOmaniFemale) * 100).toFixed(1)),
      totalSexIndex: parseFloat(((male / female) * 100).toFixed(1)),
      dataset
    };
  };

  // ================= TAB 1: KPI RESOLVER =================
  const getKpis = () => {
    if (generalYear === '2020') {
      return [
        { label: 'إجمالي سكان ظفار 2020', val: 439029, desc: 'حسب بيانات منتصف 2020م', key: 'tot', change: '' },
        { label: 'الذكور (Males)', val: 300930, desc: '68.5% من إجمالي السكان', color: 'text-cyan-400', key: 'm', change: '' },
        { label: 'الإناث (Females)', val: 138099, desc: '31.5% من إجمالي السكان', color: 'text-pink-500', key: 'f', change: '' },
        { label: 'المواطنون العمانيون', val: 212917, desc: '48.5% من الإجمالي الكلي', color: 'text-emerald-400', key: 'o', change: '' },
        { label: 'الوافدون (غير العمانيين)', val: 226112, desc: '51.5% من الإجمالي الكلي', color: 'text-amber-400', key: 'n', change: '' },
        { label: 'نسبة النوع', val: 217.9, desc: 'ذكر لكل 100 أنثى', isRaw: true, key: 'g', change: '' },
        { label: 'الولاية الأكثر سكاناً', val: 347207, labelS: 'صلالة', desc: '79.1% من سكان المحافظة', key: 'top', change: '' },
        { label: 'الولاية الأقل سكاناً', val: 635, labelS: 'مقشن', desc: 'أقل الولايات كثافة عددية', key: 'min', change: '' }
      ];
    } else if (generalYear === '2021') {
      return [
        { label: 'إجمالي سكان ظفار 2021', val: 421035, desc: 'حسب بيانات منتصف 2021م', key: 'tot', change: '-4.10%' },
        { label: 'الذكور (Males)', val: 272414, desc: '64.7% من إجمالي السكان', color: 'text-cyan-400', key: 'm', change: '-9.48%' },
        { label: 'الإناث (Females)', val: 148621, desc: '35.3% من إجمالي السكان', color: 'text-pink-500', key: 'f', change: '+7.62%' },
        { label: 'المواطنون العمانيون', val: 220523, desc: '52.4% من الإجمالي الكلي', color: 'text-emerald-400', key: 'o', change: '+3.57%' },
        { label: 'الوافدون (غير العمانيين)', val: 200512, desc: '47.6% من الإجمالي الكلي', color: 'text-amber-400', key: 'n', change: '-11.32%' },
        { label: 'نسبة النوع', val: 183.3, desc: 'ذكر لكل 100 أنثى', isRaw: true, key: 'g', change: '-15.88%' },
        { label: 'الولاية الأكثر سكاناً', val: 333688, labelS: 'صلالة', desc: '79.3% من سكان المحافظة', key: 'top', change: '-3.89%' },
        { label: 'الولاية الأقل سكاناً', val: 650, labelS: 'مقشن', desc: 'أقل الولايات كثافة عددية', key: 'min', change: '+2.36%' }
      ];
    } else if (generalYear === '2022') {
      return [
        { label: 'إجمالي سكان ظفار 2022', val: 506369, desc: 'حسب بيانات منتصف 2022م', key: 'tot', change: '+20.27%' },
        { label: 'الذكور (Males)', val: 324793, desc: '64.1% من إجمالي السكان', color: 'text-cyan-400', key: 'm', change: '+19.23%' },
        { label: 'الإناث (Females)', val: 181576, desc: '35.9% من إجمالي السكان', color: 'text-pink-500', key: 'f', change: '+22.17%' },
        { label: 'المواطنون العمانيون', val: 246173, desc: '48.6% من الإجمالي الكلي', color: 'text-emerald-400', key: 'o', change: '+11.63%' },
        { label: 'الوافدون (غير العمانيين)', val: 260196, desc: '51.4% من الإجمالي الكلي', color: 'text-amber-400', key: 'n', change: '+29.77%' },
        { label: 'نسبة النوع', val: 178.9, desc: 'ذكر لكل 100 أنثى', isRaw: true, key: 'g', change: '-2.40%' },
        { label: 'الولاية الأكثر سكاناً', val: 388841, labelS: 'صلالة', desc: '76.8% من سكان المحافظة', key: 'top', change: '+16.53%' },
        { label: 'الولاية الأقل سكاناً', val: 705, labelS: 'مقشن', desc: 'أقل الولايات كثافة عددية', key: 'min', change: '+8.46%' }
      ];
    } else if (generalYear === '2023') {
      return [
        { label: 'إجمالي سكان ظفار 2023', val: 521266, desc: 'حسب بيانات منتصف 2023م', key: 'tot', change: '+2.94%' },
        { label: 'الذكور (Males)', val: 348794, desc: '66.9% من إجمالي السكان', color: 'text-cyan-400', key: 'm', change: '+7.39%' },
        { label: 'الإناث (Females)', val: 172472, desc: '33.1% من إجمالي السكان', color: 'text-pink-500', key: 'f', change: '-5.01%' },
        { label: 'المواطنون العمانيون', val: 232634, desc: '44.6% من الإجمالي الكلي', color: 'text-emerald-400', key: 'o', change: '-5.50%' },
        { label: 'الوافدون (غير العمانيين)', val: 288632, desc: '55.4% من الإجمالي الكلي', color: 'text-amber-400', key: 'n', change: '+10.93%' },
        { label: 'نسبة النوع', val: 202.2, desc: 'ذكر لكل 100 أنثى', isRaw: true, key: 'g', change: '+13.02%' },
        { label: 'الولاية الأكثر سكاناً', val: 417891, labelS: 'صلالة', desc: '80.2% من سكان المحافظة', key: 'top', change: '+7.47%' },
        { label: 'الولاية الأقل سكاناً', val: 767, labelS: 'مقشن', desc: 'أقل الولايات كثافة عددية', key: 'min', change: '+8.79%' }
      ];
    } else if (generalYear === '2024') {
      return [
        { label: 'إجمالي سكان ظفار 2024', val: 529625, desc: 'حسب بيانات منتصف 2024م', key: 'tot', change: '+1.60%' },
        { label: 'الذكور (Males)', val: 347843, desc: '65.7% من إجمالي السكان', color: 'text-cyan-400', key: 'm', change: '-0.27%' },
        { label: 'الإناث (Females)', val: 181782, desc: '34.3% من إجمالي السكان', color: 'text-pink-500', key: 'f', change: '+5.40%' },
        { label: 'المواطنون العمانيون', val: 238843, desc: '45.1% من الإجمالي الكلي', color: 'text-emerald-400', key: 'o', change: '+2.67%' },
        { label: 'الوافدون (غير العمانيين)', val: 290782, desc: '54.9% من الإجمالي الكلي', color: 'text-amber-400', key: 'n', change: '+0.74%' },
        { label: 'نسبة النوع', val: 191.4, desc: 'ذكر لكل 100 أنثى', isRaw: true, key: 'g', change: '-5.34%' },
        { label: 'الولاية الأكثر سكاناً', val: 430404, labelS: 'صلالة', desc: '81.3% من سكان المحافظة', key: 'top', change: '+3.00%' },
        { label: 'الولاية الأقل سكاناً', val: 876, labelS: 'مقشن', desc: 'أقل الولايات كثافة عددية', key: 'min', change: '+14.21%' }
      ];
    } else if (generalYear === '2025') {
      return [
        { label: 'إجمالي سكان ظفار 2025', val: 532897, desc: 'حسب بيانات منتصف 2025م', key: 'tot', change: '+0.62%' },
        { label: 'الذكور (Males)', val: 343110, desc: '64.4% من إجمالي السكان', color: 'text-cyan-400', key: 'm', change: '-1.36%' },
        { label: 'الإناث (Females)', val: 189787, desc: '35.6% من إجمالي السكان', color: 'text-pink-500', key: 'f', change: '+4.40%' },
        { label: 'المواطنون العمانيون', val: 244324, desc: '45.8% من الإجمالي الكلي', color: 'text-emerald-400', key: 'o', change: '+2.29%' },
        { label: 'الوافدون (غير العمانيين)', val: 288573, desc: '54.2% من الإجمالي الكلي', color: 'text-amber-400', key: 'n', change: '-0.76%' },
        { label: 'نسبة النوع', val: 180.8, desc: 'ذكر لكل 100 أنثى', isRaw: true, key: 'g', change: '-5.54%' },
        { label: 'الولاية الأكثر سكاناً', val: 430294, labelS: 'صلالة', desc: '80.8% من سكان المحافظة', key: 'top', change: '-0.03%' },
        { label: 'الولاية الأقل سكاناً', val: 852, labelS: 'مقشن', desc: 'أقل الولايات كثافة عددية', key: 'min', change: '-2.74%' }
      ];
    } else {
      // Comparison 2020 vs 2025
      return [
        { label: 'سكان ظفار 2020', val: 439029, desc: 'بداية خط رصد الجائحة والتعافي', key: 'tot3' },
        { label: 'سكان ظفار 2023', val: 521266, desc: 'التعداد المرجعي الأول بعد التعافي', key: 'tot4' },
        { label: 'سكان ظفار 2025', val: 532897, desc: 'التعداد المرجعي الثالث', key: 'tot5' },
        { label: 'النمو الإجمالي الكلي', val: +93868, desc: 'صافي زيادة 2020-2025م (+21.38%)', key: 'inc', change: '+21.38%' },
        { label: 'نمو العمانيين الكلي', val: +31407, desc: 'صافي زيادة العمانيين 20-25م (+14.75%)', color: 'text-emerald-400', key: 'oinc', change: '+14.75%' },
        { label: 'الذكور لعام 2020', val: 300930, desc: 'Males 2020', key: 'm3' },
        { label: 'الذكور لعام 2025', val: 343110, desc: 'Males 2025', key: 'm5', change: '+14.02%' },
        { label: 'الإناث لعام 2020', val: 138099, desc: 'Females 2020', key: 'f3' },
        { label: 'الإناث لعام 2025', val: 189787, desc: 'Females 2025', key: 'f5', change: '+37.43%' }
      ];
    }
  };

  const currentKpis = getKpis();

  // Tab Menu Items
  const tabItems = [
    { id: 'general', label: '📊 المؤشرات العامة' },
    { id: 'indicators', label: '👥 المؤشرات الديموغرافية' },
    { id: 'pyramid', label: '🔺 الهيكل الهرمي' },
    { id: 'wilayat', label: '🗺️ التوزيع بالولايات' },
    { id: 'gender', label: '⚧ التوزيع حسب النوع' },
    { id: 'nationality', label: '🌍 التوزيع حسب الجنسية' },
    { id: 'health', label: '🏥 مؤشرات التخطيط الصحي' }
  ];

  return (
    <div
      className={`min-h-screen transition-colors duration-500 flex flex-col pb-10 ${
        isMinimal
          ? 'bg-slate-50 text-slate-900 font-sans'
          : 'bg-[#060a13] text-[#e0f7fa]'
      }`}
    >
      {/* 1. Theme Toggle Top Bar */}
      <ThemeSelector currentTheme={theme} onChange={setTheme} />

      {/* 2. Page Header Block */}
      <Header theme={theme} />

      {/* 3. Interactive Menu Navigation Tabs */}
      <nav
        id="dashboard-tabs-navigation"
        className={`flex border-b overflow-x-auto scrollbar-hide shrink-0 sticky top-10 z-[1000] px-4 md:px-8 select-none ${
          isMinimal
            ? 'bg-white/95 border-gray-200 backdrop-blur'
            : 'bg-[#0d1b2a]/95 border-cyan-400/20 backdrop-blur'
        }`}
      >
        <div className="flex gap-1 md:gap-2 max-w-7xl mx-auto w-full py-2 flex-row-reverse">
          {tabItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`px-4 py-2 text-xs md:text-sm font-bold whitespace-nowrap rounded-md cursor-pointer transition-all duration-300 ${
                  isActive
                    ? isMinimal
                      ? 'bg-blue-50 border border-blue-500/20 text-blue-600'
                      : 'bg-cyan-500/15 border border-cyan-400 text-cyan-300 shadow-[0_0_8px_rgba(6,182,212,0.3)]'
                    : isMinimal
                      ? 'text-gray-500 hover:text-gray-900 hover:bg-gray-50/50'
                      : 'opacity-75 hover:opacity-100'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </nav>

      {/* 4. Display Content Layout pages */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-8 space-y-6">
        
        {/* =========================================================================
             PAGE 1: GENERAL INDICATORS
           ========================================================================= */}
        {activeTab === 'general' && (
          <div className="space-y-6 animate-fadeIn">
            {/* Year Subtabs */}
            <div className={`flex items-center justify-between gap-4 flex-wrap border-b pb-3 ${
              isMinimal ? 'border-gray-200' : 'border-white/5'
            }`}>
              <div className="text-right">
                <h2 className={`text-lg font-black ${
                  isMinimal ? 'text-blue-600 font-sans' : 'text-cyan-400'
                }`}>
                  المؤشرات الديموغرافية العامة
                </h2>
              </div>

              <div className={`flex gap-1.5 p-0.5 rounded-lg border ${
                isMinimal ? 'bg-gray-100 border-gray-200' : 'bg-black/30 border-white/5'
              }`}>
                {['2020', '2021', '2022', '2023', '2024', '2025'].map((yr) => (
                  <button
                    key={yr}
                    onClick={() => setGeneralYear(yr as any)}
                    className={`px-4 py-1.5 rounded-md text-xs font-bold cursor-pointer transition-all ${
                      generalYear === yr
                        ? isMinimal
                          ? 'bg-blue-600 text-white'
                          : 'bg-cyan-500 text-[#0d1b2a]'
                        : isMinimal ? 'text-gray-600 hover:text-gray-900' : 'opacity-75 hover:opacity-100 text-white'
                    }`}
                  >
                    السنة {yr} م
                  </button>
                ))}
                <button
                  onClick={() => setGeneralYear('both')}
                  className={`px-4 py-1.5 rounded-md text-xs font-bold cursor-pointer transition-all ${
                    generalYear === 'both'
                      ? isMinimal
                        ? 'bg-blue-600 text-white'
                        : 'bg-cyan-500 text-[#0d1b2a]'
                      : isMinimal ? 'text-gray-600 hover:text-gray-900' : 'opacity-75 hover:opacity-100 text-white'
                  }`}
                >
                  مقارنة السنوات الكلية
                </button>
              </div>
            </div>

            {/* Legend/Info Banner about indicators */}
            <div className={`p-3 rounded-xl border text-right text-xs flex flex-col sm:flex-row-reverse sm:items-center sm:justify-between gap-3 ${
              isMinimal 
                ? 'bg-blue-50/50 border-blue-100 text-blue-900' 
                : 'bg-cyan-950/20 border-cyan-500/10 text-cyan-200'
            }`}>
              <div className="flex items-center gap-2 justify-end flex-row-reverse">
                <span className="text-sm">ℹ️</span>
                <span className="font-bold">
                  {generalYear === '2023' && "مؤشر التغير: يقيس النمو لمنتصف عام 2023م مقارنة بمنتصف عام 2022م كخط أساس."}
                  {generalYear === '2024' && "مؤشر التغير: يقيس النمو لمنتصف عام 2024م مقارنة بمنتصف عام 2023م كخط أساس."}
                  {generalYear === '2025' && "مؤشر التغير: يقيس النمو لمنتصف عام 2025م مقارنة بمنتصف عام 2024م كخط أساس."}
                  {generalYear === 'both' && "مؤشر التغير: يقيس صافي التراكم لعام 2025م مقارنة لعام 2023م لجميع الفئات."}
                </span>
              </div>
              <div className="flex gap-4 items-center justify-end flex-row-reverse flex-wrap">
                <span className="flex items-center gap-1.5 flex-row-reverse text-[11px]">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block"></span>
                  <span className="opacity-90">نمو أو زيادة سكانية</span>
                </span>
                <span className="flex items-center gap-1.5 flex-row-reverse text-[11px]">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500 inline-block"></span>
                  <span className="opacity-90">انخفاض أو إعادة توزيع هيكلي للوافدين أو الجنسين</span>
                </span>
              </div>
            </div>

            {/* KPI grid counts */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {currentKpis.map((kpi, idx) => {
                const getKpiColor = (key: string, defaultColor?: string) => {
                  if (isMinimal) {
                    if (key === 'm' || key === 'm3' || key === 'm4' || key === 'm5') return 'text-blue-600';
                    if (key === 'f' || key === 'f3' || key === 'f4' || key === 'f5') return 'text-pink-600';
                    if (key === 'o' || key === 'oinc') return 'text-emerald-700';
                    if (key === 'n') return 'text-amber-700';
                    if (key === 'inc') return 'text-blue-600';
                    return 'text-gray-900';
                  }
                  return defaultColor || 'text-cyan-200';
                };

                return (
                  <div
                    key={idx}
                    className={`p-4 rounded-xl border relative overflow-hidden transition-all duration-300 hover:scale-[1.02] ${
                      isMinimal
                        ? 'bg-white border-gray-200 shadow-sm text-gray-900 shadow-gray-100/40'
                        : 'bg-gradient-to-br from-[#0c1a2e] to-[#0f3460] border-cyan-500/20 shadow-md'
                    }`}
                  >
                    <span className={`text-[11px] block font-semibold text-right leading-tight ${
                      isMinimal ? 'text-gray-500' : 'text-white opacity-75'
                    }`}>
                      {kpi.label}
                    </span>
                    
                    <div className="flex items-center justify-between mt-2 gap-2 flex-row-reverse">
                      <span
                        className={`font-mono text-xl sm:text-2xl md:text-3xl font-black block tracking-wider ${getKpiColor(kpi.key, kpi.color)}`}
                      >
                        {kpi.labelS ? `${kpi.labelS} (${formatNumber(kpi.val)})` : kpi.isRaw ? kpi.val : formatNumber(kpi.val)}
                      </span>
                      {kpi.change && (
                        <span 
                          dir="ltr" 
                          className="text-[11px] font-mono font-bold px-1.5 py-0.5 rounded-md flex items-center shrink-0 border border-transparent"
                          style={{
                            color: kpi.change.startsWith('+') 
                              ? (isMinimal ? '#10b981' : '#34d399')
                              : (isMinimal ? '#ef4444' : '#f87171'),
                            backgroundColor: kpi.change.startsWith('+')
                              ? (isMinimal ? 'rgba(16,185,129,0.08)' : 'rgba(52,211,153,0.12)')
                              : (isMinimal ? 'rgba(239,68,68,0.08)' : 'rgba(248,113,113,0.12)'),
                            borderColor: kpi.change.startsWith('+')
                              ? (isMinimal ? 'rgba(16,185,129,0.15)' : 'rgba(52,211,153,0.2)')
                              : (isMinimal ? 'rgba(239,68,68,0.15)' : 'rgba(248,113,113,0.2)')
                          }}
                        >
                          {kpi.change}
                        </span>
                      )}
                    </div>

                    <span className={`text-[10px] block mt-1.5 text-right font-medium ${
                      isMinimal ? 'text-gray-400' : 'opacity-60'
                    }`}>
                      {kpi.desc}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Graphs row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Graphic 1 */}
              <div
                className={`p-5 rounded-2xl border ${
                  isMinimal
                    ? 'bg-white border-gray-200 shadow-sm text-gray-900 shadow-gray-100/40'
                    : 'bg-[#0c1a2e]/60 border-cyan-500/15'
                }`}
              >
                <h3 className={`text-sm font-bold opacity-85 mb-4 text-right flex items-center gap-1.5 ${
                  isMinimal ? 'text-blue-600 font-sans' : 'text-cyan-400'
                }`}>
                  <BarChart2 className="w-4.5 h-4.5" />
                  <span>التوزيع التفصيلي للسكان (الجنسية والنوع)</span>
                </h3>
                <div className="h-[250px] flex items-center justify-center">
                  <GroupedBarChart
                    labels={['عماني ذكور', 'عماني إناث', 'وافد ذكور', 'وافد إناث']}
                    datasets={
                      generalYear === 'both'
                        ? [
                            {
                              label: 'عام 2020 م',
                              data: [107754, 105163, 193176, 32936],
                              color: isMinimal ? '#e2e8f0' : '#475569'
                            },
                            {
                              label: 'عام 2021 م',
                              data: [111904, 108619, 160510, 40002],
                              color: isMinimal ? '#cbd5e1' : '#0077b6'
                            },
                            {
                              label: 'عام 2022 م',
                              data: [114886, 111287, 209907, 70289],
                              color: isMinimal ? '#94a3b8' : '#0096c7'
                            },
                            {
                              label: 'عام 2023 م',
                              data: [117634, 115000, 231160, 57472],
                              color: isMinimal ? '#64748b' : '#03045e'
                            },
                            {
                              label: 'عام 2024 م',
                              data: [120745, 118098, 227098, 63684],
                              color: isMinimal ? '#3b82f6' : '#38bdf8'
                            },
                            {
                              label: 'عام 2025 م',
                              data: [123542, 120782, 219568, 69005],
                              color: isMinimal ? '#2563eb' : '#f72585'
                            }
                          ]
                        : [
                            {
                              label: `بيانات عام ${generalYear} م`,
                              data: generalYear === '2020'
                                ? [107754, 105163, 193176, 32936]
                                : generalYear === '2021'
                                  ? [111904, 108619, 160510, 40002]
                                  : generalYear === '2022'
                                    ? [114886, 111287, 209907, 70289]
                                    : generalYear === '2023'
                                      ? [117634, 115000, 231160, 57472]
                                      : generalYear === '2024'
                                        ? [120745, 118098, 227098, 63684]
                                        : [123542, 120782, 219568, 69005],
                              color: isMinimal ? '#2563eb' : '#00b4d8'
                            }
                          ]
                    }
                    theme={theme}
                  />
                </div>
              </div>

              {/* Graphic 2 */}
              <div
                className={`p-5 rounded-2xl border ${
                  isMinimal
                    ? 'bg-white border-gray-200 shadow-sm text-gray-900 shadow-gray-100/40'
                    : 'bg-[#0c1a2e]/60 border-cyan-500/15'
                }`}
              >
                <h3 className={`text-sm font-bold opacity-85 mb-4 text-right flex items-center gap-1.5 ${
                  isMinimal ? 'text-blue-600 font-sans' : 'text-cyan-400'
                }`}>
                  <GitCompare className="w-4.5 h-4.5" />
                  <span>التوزيع السكاني حسب الجنسية والنوع</span>
                </h3>
                <div className="h-[250px] flex items-center justify-center">
                  <GroupedBarChart
                    labels={['الإجمالي الكلي', 'الذكور', 'الإناث', 'عمانيون', 'وافدون']}
                    datasets={
                      generalYear === 'both'
                        ? [
                            {
                              label: 'عام 2020 م',
                              data: [439029, 300930, 138099, 212917, 226112],
                              color: isMinimal ? '#e2e8f0' : '#475569'
                            },
                            {
                              label: 'عام 2021 م',
                              data: [421035, 272414, 148621, 220523, 200512],
                              color: isMinimal ? '#cbd5e1' : '#0077b6'
                            },
                            {
                              label: 'عام 2022 م',
                              data: [506369, 324793, 181576, 246173, 260196],
                              color: isMinimal ? '#94a3b8' : '#0096c7'
                            },
                            {
                              label: 'عام 2023 م',
                              data: [521266, 348794, 172472, 232634, 288632],
                              color: isMinimal ? '#64748b' : '#03045e'
                            },
                            {
                              label: 'عام 2024 م',
                              data: [529625, 347843, 181782, 238843, 290782],
                              color: isMinimal ? '#3b82f6' : '#38bdf8'
                            },
                            {
                              label: 'عام 2025 م',
                              data: [532897, 343110, 189787, 244324, 288573],
                              color: isMinimal ? '#2563eb' : '#f72585'
                            }
                          ]
                        : [
                            {
                              label: `بيانات عام ${generalYear} م`,
                              data: generalYear === '2020'
                                ? [439029, 300930, 138099, 212917, 226112]
                                : generalYear === '2021'
                                  ? [421035, 272414, 148621, 220523, 200512]
                                  : generalYear === '2022'
                                    ? [506369, 324793, 181576, 246173, 260196]
                                    : generalYear === '2023'
                                      ? [521266, 348794, 172472, 232634, 288632]
                                      : generalYear === '2024'
                                        ? [529625, 347843, 181782, 238843, 290782]
                                        : [532897, 343110, 189787, 244324, 288573],
                              color: isMinimal ? '#2563eb' : '#00b4d8'
                            }
                          ]
                    }
                    theme={theme}
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* =========================================================================
             PAGE 2: DEMOGRAPHIC INDICATORS
           ========================================================================= */}
        {activeTab === 'indicators' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {/* Census 2020 */}
              <div
                className={`p-5 rounded-2xl border ${
                  isMinimal
                    ? 'bg-white border-gray-200 shadow-sm text-gray-900 shadow-gray-100/40'
                    : 'bg-[#0c1a2e]/60 border-cyan-500/15'
                }`}
              >
                <h3 className={`text-sm font-bold opacity-85 mb-4 text-right ${
                  isMinimal ? 'text-blue-600 font-sans' : 'text-cyan-400'
                }`}>
                  السكان حسب الولايات - السنة 2020 م
                </h3>
                <HorizontalBarChart
                  labels={WILAYAS_AR}
                  data={WILAYAS_DATA_20.map(w => w.total.both)}
                  colors={isMinimal ? ['#2563eb', '#3b82f6', '#60a5fa', '#93c5fd'] : undefined}
                  height={320}
                  theme={theme}
                />
              </div>

              {/* Census 2021 */}
              <div
                className={`p-5 rounded-2xl border ${
                  isMinimal
                    ? 'bg-white border-gray-200 shadow-sm text-gray-900 shadow-gray-100/40'
                    : 'bg-[#0c1a2e]/60 border-cyan-500/15'
                }`}
              >
                <h3 className={`text-sm font-bold opacity-85 mb-4 text-right ${
                  isMinimal ? 'text-blue-600 font-sans' : 'text-cyan-400'
                }`}>
                  السكان حسب الولايات - السنة 2021 م
                </h3>
                <HorizontalBarChart
                  labels={WILAYAS_AR}
                  data={WILAYAS_DATA_21.map(w => w.total.both)}
                  colors={isMinimal ? ['#2563eb', '#3b82f6', '#60a5fa', '#93c5fd'] : undefined}
                  height={320}
                  theme={theme}
                />
              </div>

              {/* Census 2022 */}
              <div
                className={`p-5 rounded-2xl border ${
                  isMinimal
                    ? 'bg-white border-gray-200 shadow-sm text-gray-900 shadow-gray-100/40'
                    : 'bg-[#0c1a2e]/60 border-cyan-500/15'
                }`}
              >
                <h3 className={`text-sm font-bold opacity-85 mb-4 text-right ${
                  isMinimal ? 'text-blue-600 font-sans' : 'text-cyan-400'
                }`}>
                  السكان حسب الولايات - السنة 2022 م
                </h3>
                <HorizontalBarChart
                  labels={WILAYAS_AR}
                  data={WILAYAS_DATA_22.map(w => w.total.both)}
                  colors={isMinimal ? ['#2563eb', '#3b82f6', '#60a5fa', '#93c5fd'] : undefined}
                  height={320}
                  theme={theme}
                />
              </div>

              {/* Census 2023 */}
              <div
                className={`p-5 rounded-2xl border ${
                  isMinimal
                    ? 'bg-white border-gray-200 shadow-sm text-gray-900 shadow-gray-100/40'
                    : 'bg-[#0c1a2e]/60 border-cyan-500/15'
                }`}
              >
                <h3 className={`text-sm font-bold opacity-85 mb-4 text-right ${
                  isMinimal ? 'text-blue-600 font-sans' : 'text-cyan-400'
                }`}>
                  السكان حسب الولايات - السنة 2023 م
                </h3>
                <HorizontalBarChart
                  labels={WILAYAS_AR}
                  data={WILAYAS_DATA_23.map(w => w.total.both)}
                  colors={isMinimal ? ['#2563eb', '#3b82f6', '#60a5fa', '#93c5fd'] : undefined}
                  height={320}
                  theme={theme}
                />
              </div>

              {/* Census 2024 */}
              <div
                className={`p-5 rounded-2xl border ${
                  isMinimal
                    ? 'bg-white border-gray-200 shadow-sm text-gray-900 shadow-gray-100/40'
                    : 'bg-[#0c1a2e]/60 border-cyan-500/15'
                }`}
              >
                <h3 className={`text-sm font-bold opacity-85 mb-4 text-right ${
                  isMinimal ? 'text-blue-600 font-sans' : 'text-cyan-400'
                }`}>
                  السكان حسب الولايات - السنة 2024 م
                </h3>
                <HorizontalBarChart
                  labels={WILAYAS_AR}
                  data={WILAYAS_DATA_24.map(w => w.total.both)}
                  colors={isMinimal ? ['#2563eb', '#3b82f6', '#60a5fa', '#93c5fd'] : undefined}
                  height={320}
                  theme={theme}
                />
              </div>

              {/* Census 2025 */}
              <div
                className={`p-5 rounded-2xl border ${
                  isMinimal
                    ? 'bg-white border-gray-200 shadow-sm text-gray-900 shadow-gray-100/40'
                    : 'bg-[#0c1a2e]/60 border-cyan-500/15'
                }`}
              >
                <h3 className={`text-sm font-bold opacity-85 mb-4 text-right ${
                  isMinimal ? 'text-blue-600 font-sans' : 'text-cyan-400'
                }`}>
                  السكان حسب الولايات - السنة 2025 م
                </h3>
                <HorizontalBarChart
                  labels={WILAYAS_AR}
                  data={WILAYAS_DATA_25.map(w => w.total.both)}
                  colors={isMinimal ? ['#2563eb', '#3b82f6', '#60a5fa', '#93c5fd'] : undefined}
                  height={320}
                  theme={theme}
                />
              </div>
            </div>

            <div>
              {/* Side by side Wilayat comparison radar */}
              <WilayaCompare theme={theme} />
            </div>

            {/* Growth predictor simulator slider */}
            <GrowthSimulator theme={theme} />
          </div>
        )}

        {/* =========================================================================
             PAGE 3: POPULATION PYRAMID
           ========================================================================= */}
        {activeTab === 'pyramid' && (
          <div className="animate-fadeIn w-full">
            <PopulationPyramid theme={theme} />
          </div>
        )}

        {/* =========================================================================
             PAGE 4: WILAYAT DISTRIBUTION
           ========================================================================= */}
        {activeTab === 'wilayat' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Share Pie distribution - 2020 */}
              <div
                className={`p-5 rounded-2xl border ${
                  isMinimal
                    ? 'bg-white border-gray-200 shadow-sm text-gray-900 shadow-gray-100/40'
                    : 'bg-[#0c1a2e]/60 border-cyan-500/15'
                }`}
              >
                <h3 className={`text-sm font-bold opacity-85 mb-4 text-right ${
                  isMinimal ? 'text-blue-600 font-sans' : 'text-cyan-400'
                }`}>
                  التوزيع النسبي للسكان لعام 2020 م
                </h3>
                <div className="min-h-[250px] py-2 flex items-center justify-center">
                  <DoughnutChart
                    data={WILAYAS_DATA_20.map((w, idx) => ({
                      label: w.name,
                      value: w.total.both,
                      color: isMinimal
                        ? `hsl(${210 + idx * 12}, 75%, ${65 - idx * 2}%)`
                        : `hsl(${200 + idx * 16}, 80%, ${70 - idx * 1.5}%)`
                    }))}
                    innerLabel="محافظة ظفار الهيكلية"
                    innerValue="439,029 نسمة"
                    theme={theme}
                  />
                </div>
              </div>

              {/* Share Pie distribution - 2021 */}
              <div
                className={`p-5 rounded-2xl border ${
                  isMinimal
                    ? 'bg-white border-gray-200 shadow-sm text-gray-900 shadow-gray-100/40'
                    : 'bg-[#0c1a2e]/60 border-cyan-500/15'
                }`}
              >
                <h3 className={`text-sm font-bold opacity-85 mb-4 text-right ${
                  isMinimal ? 'text-blue-600 font-sans' : 'text-cyan-400'
                }`}>
                  التوزيع النسبي للسكان لعام 2021 م
                </h3>
                <div className="min-h-[250px] py-2 flex items-center justify-center">
                  <DoughnutChart
                    data={WILAYAS_DATA_21.map((w, idx) => ({
                      label: w.name,
                      value: w.total.both,
                      color: isMinimal
                        ? `hsl(${210 + idx * 12}, 75%, ${62 - idx * 2}%)`
                        : `hsl(${200 + idx * 16}, 80%, ${65 - idx * 1.5}%)`
                    }))}
                    innerLabel="محافظة ظفار الهيكلية"
                    innerValue="421,035 نسمة"
                    theme={theme}
                  />
                </div>
              </div>

              {/* Share Pie distribution - 2022 */}
              <div
                className={`p-5 rounded-2xl border ${
                  isMinimal
                    ? 'bg-white border-gray-200 shadow-sm text-gray-900 shadow-gray-100/40'
                    : 'bg-[#0c1a2e]/60 border-cyan-500/15'
                }`}
              >
                <h3 className={`text-sm font-bold opacity-85 mb-4 text-right ${
                  isMinimal ? 'text-blue-600 font-sans' : 'text-cyan-400'
                }`}>
                  التوزيع النسبي للسكان لعام 2022 م
                </h3>
                <div className="min-h-[250px] py-2 flex items-center justify-center">
                  <DoughnutChart
                    data={WILAYAS_DATA_22.map((w, idx) => ({
                      label: w.name,
                      value: w.total.both,
                      color: isMinimal
                        ? `hsl(${210 + idx * 12}, 75%, ${58 - idx * 2}%)`
                        : `hsl(${200 + idx * 16}, 80%, ${62 - idx * 1.5}%)`
                    }))}
                    innerLabel="محافظة ظفار الهيكلية"
                    innerValue="506,369 نسمة"
                    theme={theme}
                  />
                </div>
              </div>

              {/* Share Pie distribution - 2023 */}
              <div
                className={`p-5 rounded-2xl border ${
                  isMinimal
                    ? 'bg-white border-gray-200 shadow-sm text-gray-900 shadow-gray-100/40'
                    : 'bg-[#0c1a2e]/60 border-cyan-500/15'
                }`}
              >
                <h3 className={`text-sm font-bold opacity-85 mb-4 text-right ${
                  isMinimal ? 'text-blue-600 font-sans' : 'text-cyan-400'
                }`}>
                  التوزيع النسبي للسكان لعام 2023 م
                </h3>
                <div className="min-h-[250px] py-2 flex items-center justify-center">
                  <DoughnutChart
                    data={WILAYAS_DATA_23.map((w, idx) => ({
                      label: w.name,
                      value: w.total.both,
                      color: isMinimal
                        ? `hsl(${210 + idx * 12}, 75%, ${54 - idx * 2}%)`
                        : `hsl(${200 + idx * 16}, 80%, ${60 - idx * 1.5}%)`
                    }))}
                    innerLabel="محافظة ظفار الهيكلية"
                    innerValue="521,266 نسمة"
                    theme={theme}
                  />
                </div>
              </div>

              {/* Share Pie distribution - 2024 */}
              <div
                className={`p-5 rounded-2xl border ${
                  isMinimal
                    ? 'bg-white border-gray-200 shadow-sm text-gray-900 shadow-gray-100/40'
                    : 'bg-[#0c1a2e]/60 border-cyan-500/15'
                }`}
              >
                <h3 className={`text-sm font-bold opacity-85 mb-4 text-right ${
                  isMinimal ? 'text-blue-600 font-sans' : 'text-cyan-400'
                }`}>
                  التوزيع النسبي للسكان لعام 2024 م
                </h3>
                <div className="min-h-[250px] py-2 flex items-center justify-center">
                  <DoughnutChart
                    data={WILAYAS_DATA_24.map((w, idx) => ({
                      label: w.name,
                      value: w.total.both,
                      color: isMinimal
                        ? `hsl(${210 + idx * 12}, 75%, ${50 - idx * 2}%)`
                        : `hsl(${200 + idx * 16}, 80%, ${55 - idx * 1.5}%)`
                    }))}
                    innerLabel="محافظة ظفار الهيكلية"
                    innerValue="529,625 نسمة"
                    theme={theme}
                  />
                </div>
              </div>

              {/* Share Pie distribution - 2025 */}
              <div
                className={`p-5 rounded-2xl border ${
                  isMinimal
                    ? 'bg-white border-gray-200 shadow-sm text-gray-900 shadow-gray-100/40'
                    : 'bg-[#0c1a2e]/60 border-cyan-500/15'
                }`}
              >
                <h3 className={`text-sm font-bold opacity-85 mb-4 text-right ${
                  isMinimal ? 'text-blue-600 font-sans' : 'text-cyan-400'
                }`}>
                  التوزيع النسبي للسكان لعام 2025 م
                </h3>
                <div className="min-h-[250px] py-2 flex items-center justify-center">
                  <DoughnutChart
                    data={WILAYAS_DATA_25.map((w, idx) => ({
                      label: w.name,
                      value: w.total.both,
                      color: isMinimal
                        ? `hsl(${210 + idx * 12}, 75%, ${46 - idx * 2}%)`
                        : `hsl(${200 + idx * 16}, 80%, ${50 - idx * 1.5}%)`
                    }))}
                    innerLabel="محافظة ظفار الهيكلية"
                    innerValue="532,897 نسمة"
                    theme={theme}
                  />
                </div>
              </div>
            </div>

            {/* Custom Heatmap Grid Representation for 2020 */}
            <WilayaHeatmap theme={theme} year="2020" />

            {/* Custom Heatmap Grid Representation for 2021 */}
            <WilayaHeatmap theme={theme} year="2021" />

            {/* Custom Heatmap Grid Representation for 2022 */}
            <WilayaHeatmap theme={theme} year="2022" />

            {/* Custom Heatmap Grid Representation for 2023 */}
            <WilayaHeatmap theme={theme} year="2023" />

            {/* Custom Heatmap Grid Representation for 2024 */}
            <WilayaHeatmap theme={theme} year="2024" />

            {/* Custom Heatmap Grid Representation for 2025 */}
            <WilayaHeatmap theme={theme} year="2025" />
          </div>
        )}

        {/* =========================================================================
             PAGE 5: GENDER DISTRIBUTION
           ========================================================================= */}
        {activeTab === 'gender' && (() => {
          const stats20 = getGenderStats('2020');
          const stats21 = getGenderStats('2021');
          const stats22 = getGenderStats('2022');
          const stats23 = getGenderStats('2023');
          const stats24 = getGenderStats('2024');
          const stats25 = getGenderStats('2025');

          const activeSplitStats = getGenderStats(genderSplitYear);

          return (
            <div className="space-y-6 animate-fadeIn">
              {/* Doughnut charts row */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Ratio 20 */}
                <div
                  className={`p-5 rounded-2xl border text-center ${
                    isMinimal
                      ? 'bg-white border-gray-200 shadow-sm text-gray-955'
                      : 'bg-[#0c1a2e]/60 border-cyan-500/15'
                  }`}
                >
                  <h3 className={`text-md font-bold mb-4 ${
                    isMinimal ? 'text-blue-650' : 'text-cyan-400'
                  }`}>
                    التوزيع حسب النوع لعام 2020 م
                  </h3>
                  <div className="h-[270px] flex items-center justify-center">
                    <DoughnutChart
                      size={220}
                      data={[
                        { label: 'الذكور', value: stats20.male, color: isMinimal ? '#2563eb' : '#00e5ff' },
                        { label: 'الإناث', value: stats20.female, color: isMinimal ? '#db2777' : '#f43f5e' }
                      ]}
                      innerLabel="عام 2020"
                      innerValue={stats20.both.toLocaleString()}
                      theme={theme}
                    />
                  </div>
                </div>

                {/* Ratio 21 */}
                <div
                  className={`p-5 rounded-2xl border text-center ${
                    isMinimal
                      ? 'bg-white border-gray-200 shadow-sm text-gray-955'
                      : 'bg-[#0c1a2e]/60 border-cyan-500/15'
                  }`}
                >
                  <h3 className={`text-md font-bold mb-4 ${
                    isMinimal ? 'text-blue-650' : 'text-cyan-400'
                  }`}>
                    التوزيع حسب النوع لعام 2021 م
                  </h3>
                  <div className="h-[270px] flex items-center justify-center">
                    <DoughnutChart
                      size={220}
                      data={[
                        { label: 'الذكور', value: stats21.male, color: isMinimal ? '#2563eb' : '#00e5ff' },
                        { label: 'الإناث', value: stats21.female, color: isMinimal ? '#db2777' : '#f43f5e' }
                      ]}
                      innerLabel="عام 2021"
                      innerValue={stats21.both.toLocaleString()}
                      theme={theme}
                    />
                  </div>
                </div>

                {/* Ratio 22 */}
                <div
                  className={`p-5 rounded-2xl border text-center ${
                    isMinimal
                      ? 'bg-white border-gray-200 shadow-sm text-gray-955'
                      : 'bg-[#0c1a2e]/60 border-cyan-500/15'
                  }`}
                >
                  <h3 className={`text-md font-bold mb-4 ${
                    isMinimal ? 'text-blue-650' : 'text-cyan-400'
                  }`}>
                    التوزيع حسب النوع لعام 2022 م
                  </h3>
                  <div className="h-[270px] flex items-center justify-center">
                    <DoughnutChart
                      size={220}
                      data={[
                        { label: 'الذكور', value: stats22.male, color: isMinimal ? '#2563eb' : '#00e5ff' },
                        { label: 'الإناث', value: stats22.female, color: isMinimal ? '#db2777' : '#f43f5e' }
                      ]}
                      innerLabel="عام 2022"
                      innerValue={stats22.both.toLocaleString()}
                      theme={theme}
                    />
                  </div>
                </div>

                {/* Ratio 23 */}
                <div
                  className={`p-5 rounded-2xl border text-center ${
                    isMinimal
                      ? 'bg-white border-gray-200 shadow-sm text-gray-955'
                      : 'bg-[#0c1a2e]/60 border-cyan-500/15'
                  }`}
                >
                  <h3 className={`text-md font-bold mb-4 ${
                    isMinimal ? 'text-blue-650' : 'text-cyan-400'
                  }`}>
                    التوزيع حسب النوع لعام 2023 م
                  </h3>
                  <div className="h-[270px] flex items-center justify-center">
                    <DoughnutChart
                      size={220}
                      data={[
                        { label: 'الذكور', value: stats23.male, color: isMinimal ? '#2563eb' : '#00e5ff' },
                        { label: 'الإناث', value: stats23.female, color: isMinimal ? '#db2777' : '#f43f5e' }
                      ]}
                      innerLabel="عام 2023"
                      innerValue={stats23.both.toLocaleString()}
                      theme={theme}
                    />
                  </div>
                </div>

                {/* Ratio 24 */}
                <div
                  className={`p-5 rounded-2xl border text-center ${
                    isMinimal
                      ? 'bg-white border-gray-200 shadow-sm text-gray-955'
                      : 'bg-[#0c1a2e]/60 border-cyan-500/15'
                  }`}
                >
                  <h3 className={`text-md font-bold mb-4 ${
                    isMinimal ? 'text-blue-650' : 'text-cyan-400'
                  }`}>
                    التوزيع حسب النوع لعام 2024 م
                  </h3>
                  <div className="h-[270px] flex items-center justify-center">
                    <DoughnutChart
                      size={220}
                      data={[
                        { label: 'الذكور', value: stats24.male, color: isMinimal ? '#2563eb' : '#00e5ff' },
                        { label: 'الإناث', value: stats24.female, color: isMinimal ? '#db2777' : '#f43f5e' }
                      ]}
                      innerLabel="عام 2024"
                      innerValue={stats24.both.toLocaleString()}
                      theme={theme}
                    />
                  </div>
                </div>

                {/* Ratio 25 */}
                <div
                  className={`p-5 rounded-2xl border text-center ${
                    isMinimal
                      ? 'bg-white border-gray-200 shadow-sm text-gray-955'
                      : 'bg-[#0c1a2e]/60 border-cyan-500/15'
                  }`}
                >
                  <h3 className={`text-md font-bold mb-4 ${
                    isMinimal ? 'text-blue-650' : 'text-cyan-400'
                  }`}>
                    التوزيع حسب النوع لعام 2025 م
                  </h3>
                  <div className="h-[270px] flex items-center justify-center">
                    <DoughnutChart
                      size={220}
                      data={[
                        { label: 'الذكور', value: stats25.male, color: isMinimal ? '#2563eb' : '#00e5ff' },
                        { label: 'الإناث', value: stats25.female, color: isMinimal ? '#db2777' : '#f43f5e' }
                      ]}
                      innerLabel="عام 2025"
                      innerValue={stats25.both.toLocaleString()}
                      theme={theme}
                    />
                  </div>
                </div>
              </div>

              {/* Sex index metrics bar */}
              <div
                className={`p-6 rounded-2xl border ${
                  isMinimal
                    ? 'bg-white border-gray-200 shadow-sm text-gray-900 shadow-gray-100/40'
                    : 'bg-[#0c1a2e]/60 border-cyan-500/15'
                }`}
              >
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                  <h3 className={`text-md font-bold ${
                    isMinimal ? 'text-blue-650' : 'text-cyan-400'
                  }`}>
                    نسبة الذكورة (مؤشر الذكور لكل 100 أنثى)
                  </h3>
                  {/* Year indicators Legend */}
                  <div className="flex flex-wrap justify-end gap-x-4 gap-y-2 text-xs select-none">
                    <div className="flex items-center gap-2">
                      <div className="w-3.5 h-3.5 rounded" style={{ backgroundColor: '#475569' }} />
                      <span className={isMinimal ? 'text-gray-600' : 'text-gray-300'}>2020 م</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3.5 h-3.5 rounded" style={{ backgroundColor: '#64748b' }} />
                      <span className={isMinimal ? 'text-gray-600' : 'text-gray-300'}>2021 م</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3.5 h-3.5 rounded" style={{ backgroundColor: '#cbd5e1' }} />
                      <span className={isMinimal ? 'text-gray-600' : 'text-gray-300'}>2022 م</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3.5 h-3.5 rounded" style={{ backgroundColor: '#94a3b8' }} />
                      <span className={isMinimal ? 'text-gray-600' : 'text-gray-300'}>2023 م</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3.5 h-3.5 rounded" style={{ backgroundColor: isMinimal ? '#2563eb' : '#00e5ff' }} />
                      <span className={isMinimal ? 'text-gray-600' : 'text-gray-300'}>2024 م</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3.5 h-3.5 rounded" style={{ backgroundColor: isMinimal ? '#0d9488' : '#ff007f' }} />
                      <span className={isMinimal ? 'text-gray-600' : 'text-gray-300'}>2025 م</span>
                    </div>
                  </div>
                </div>
                <div className="h-[360px]">
                  <GroupedBarChart
                    height={360}
                    labels={['عمانيون', 'وافدون', 'المجموع الكلي']}
                    datasets={[
                      {
                        label: 'عام 2020 م',
                        data: [stats20.omaniSexIndex, stats20.nonOmaniSexIndex, stats20.totalSexIndex],
                        color: '#475569'
                      },
                      {
                        label: 'عام 2021 م',
                        data: [stats21.omaniSexIndex, stats21.nonOmaniSexIndex, stats21.totalSexIndex],
                        color: '#64748b'
                      },
                      {
                        label: 'عام 2022 م',
                        data: [stats22.omaniSexIndex, stats22.nonOmaniSexIndex, stats22.totalSexIndex],
                        color: '#cbd5e1'
                      },
                      {
                        label: 'عام 2023 م',
                        data: [stats23.omaniSexIndex, stats23.nonOmaniSexIndex, stats23.totalSexIndex],
                        color: '#94a3b8'
                      },
                      {
                        label: 'عام 2024 م',
                        data: [stats24.omaniSexIndex, stats24.nonOmaniSexIndex, stats24.totalSexIndex],
                        color: isMinimal ? '#2563eb' : '#00e5ff'
                      },
                      {
                        label: 'عام 2025 م',
                        data: [stats25.omaniSexIndex, stats25.nonOmaniSexIndex, stats25.totalSexIndex],
                        color: isMinimal ? '#0d9488' : '#ff007f'
                      }
                    ]}
                    theme={theme}
                  />
                </div>
              </div>

              {/* Dynamic Split Totals Layout block based on selected year */}
              <div
                className={`p-6 rounded-2xl border ${
                  isMinimal
                    ? 'bg-white border-gray-200 shadow-sm text-gray-900 shadow-gray-100/40'
                    : 'bg-[#0c1a2e]/60 border-cyan-500/15'
                }`}
              >
                <div className="flex flex-col sm:flex-row-reverse justify-between items-start sm:items-center gap-4 mb-6 pb-4 border-b border-dashed border-current border-opacity-10">
                  <div>
                    <h3 className={`text-md font-bold text-right ${
                      isMinimal ? 'text-blue-650' : 'text-cyan-400 font-amiri'
                    }`}>
                      توزيع السكان بالولايات حسب الجنس لعام {genderSplitYear} م
                    </h3>
                    <p className="text-[11px] opacity-75 text-right mt-1">
                      تفاصيل توزيع الذكور والإناث في كل ولاية من ولايات المحافظة العشر
                    </p>
                  </div>

                  {/* Year selector button group */}
                  <div className={`flex flex-wrap rounded-lg p-0.5 border text-xs font-bold ${
                    theme === 'minimal' ? 'bg-gray-100 border-gray-200' : 'bg-black/30 border-white/5'
                  }`}>
                    {['2020', '2021', '2022', '2023', '2024', '2025'].map((yr) => (
                      <button
                        key={yr}
                        onClick={() => setGenderSplitYear(yr as any)}
                        className={`px-3 py-1.5 rounded-md transition-all cursor-pointer ${
                          genderSplitYear === yr
                            ? theme === 'minimal' ? 'bg-blue-650 text-white' : 'bg-pink-600 text-white font-black'
                            : 'opacity-60 hover:opacity-100'
                        }`}
                      >
                        {yr} م
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Male distribution */}
                  <div
                    className={`p-4 rounded-xl border ${
                      isMinimal
                        ? 'bg-gray-50/50 border-gray-150'
                        : 'bg-black/20 border-cyan-500/5'
                    }`}
                  >
                    <div className="flex justify-between items-center mb-4">
                      <h4 className={`text-sm font-bold opacity-85 text-right ${
                        isMinimal ? 'text-blue-600 font-sans' : 'text-cyan-400'
                      }`}>
                        توزيع الذكور لعام {genderSplitYear} م
                      </h4>
                    </div>
                    <HorizontalBarChart
                      labels={WILAYAS_AR}
                      data={activeSplitStats.dataset.map(w => w.total.male)}
                      colors={WILAYAS_AR.map((_, i) => isMinimal ? `hsl(215, 80%, ${65 - i * 3}%)` : `hsl(${190 + i * 15}, 85%, 55%)`)}
                      height={250}
                      scrollable={false}
                      theme={theme}
                    />
                  </div>

                  {/* Female distribution */}
                  <div
                    className={`p-4 rounded-xl border ${
                      isMinimal
                        ? 'bg-gray-50/50 border-gray-150'
                        : 'bg-black/20 border-cyan-500/5'
                    }`}
                  >
                    <div className="flex justify-between items-center mb-4">
                      <h4 className={`text-sm font-bold opacity-85 text-right ${
                        isMinimal ? 'text-blue-600 font-sans' : 'text-cyan-400'
                      }`}>
                        توزيع الإناث لعام ${genderSplitYear} م
                      </h4>
                    </div>
                    <HorizontalBarChart
                      labels={WILAYAS_AR}
                      data={activeSplitStats.dataset.map(w => w.total.female)}
                      colors={WILAYAS_AR.map((_, i) => isMinimal ? `hsl(335, 75%, ${65 - i * 3}%)` : `hsl(${320 + i * 12}, 85%, 55%)`)}
                      height={250}
                      scrollable={false}
                      theme={theme}
                    />
                  </div>
                </div>
              </div>
            </div>
          );
        })()}

        {/* =========================================================================
             PAGE 6: DISTRIBUTION BY NATIONALITY
           ========================================================================= */}
        {activeTab === 'nationality' && (
          <div className="space-y-6 animate-fadeIn">
            {/* Geographic structure per Wilayat - 2023 */}
            <div
              className={`p-6 rounded-2xl border ${
                isMinimal
                  ? 'bg-white border-gray-200 shadow-sm text-gray-900 shadow-gray-100/40'
                  : 'bg-[#0c1a2e]/60 border-cyan-500/15'
              }`}
            >
              <div className="flex justify-between items-center mb-3">
                <h3 className={`text-base font-bold opacity-85 text-right ${
                  isMinimal ? 'text-blue-600 font-sans' : 'text-cyan-400 font-amiri'
                }`}>
                  المواطنون والوافدون حسب كل ولاية (2023 م)
                </h3>
                <span className="text-xs opacity-60 font-mono">تفصيل جغرافي لعام 23</span>
              </div>
              <p className={`text-xs mb-4 text-right ${isMinimal ? 'text-gray-500' : 'opacity-75'}`}>
                مستويات التركز السكاني وقدرة جذب واستيعاب العمالة والوافدين في عام 2023م
              </p>
              <div className="h-[430px] w-full">
                <GroupedBarChart
                  height={430}
                  labels={WILAYAS_AR}
                  datasets={[
                    {
                      label: 'المواطنون العمانيون (2023م)',
                      data: WILAYAS_DATA_23.map(w => w.omani.both),
                      color: isMinimal ? '#2563eb' : '#3b82f6'
                    },
                    {
                      label: 'الوافدون (غير العمانيين - 2023م)',
                      data: WILAYAS_DATA_23.map(w => w.nonOmani.both),
                      color: isMinimal ? '#f43f5e' : '#f59e0b'
                    }
                  ]}
                  theme={theme}
                />
              </div>
            </div>

            {/* Comparison of structure for expatriates (Non-Omanis) */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Structure non-omanis gender 2023 */}
              <div
                className={`p-5 rounded-2xl border text-center ${
                  isMinimal
                    ? 'bg-white border-gray-200 shadow-sm text-gray-900 shadow-gray-100/40'
                    : 'bg-[#0c1a2e]/60 border-cyan-500/15'
                }`}
              >
                <h3 className={`text-sm font-bold opacity-85 mb-4 ${
                  isMinimal ? 'text-gray-700' : 'text-cyan-400'
                }`}>
                  هيكل غير العمانيين (الوافدين) حسب النوع (2023 م)
                </h3>
                <div className="h-[230px] flex items-center justify-center">
                  <DoughnutChart
                    data={[
                      { label: 'وافدون ذكور', value: 231160, color: '#3b82f6' },
                      { label: 'وافدات إناث', value: 57472, color: '#f43f5e' }
                    ]}
                    innerLabel="إجمالي الوافدين 23"
                    innerValue="288,632"
                    theme={theme}
                  />
                </div>
              </div>

              {/* Structure non-omanis gender 2025 */}
              <div
                className={`p-5 rounded-2xl border text-center ${
                  isMinimal
                    ? 'bg-white border-gray-200 shadow-sm text-gray-900 shadow-gray-100/40'
                    : 'bg-[#0c1a2e]/60 border-cyan-500/15'
                }`}
              >
                <h3 className={`text-sm font-bold opacity-85 mb-4 ${
                  isMinimal ? 'text-gray-700' : 'text-cyan-400'
                }`}>
                  هيكل غير العمانيين (الوافدين) حسب النوع (2025 م)
                </h3>
                <div className="h-[230px] flex items-center justify-center">
                  <DoughnutChart
                    data={[
                      { label: 'وافدون ذكور', value: 219568, color: '#00b4d8' },
                      { label: 'وافدات إناث', value: 69005, color: '#ff007f' }
                    ]}
                    innerLabel="إجمالي الوافدين 25"
                    innerValue="288,573"
                    theme={theme}
                  />
                </div>
              </div>
            </div>

            {/* Expatriates percentage from total within each Wilayat */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* 2023 Expatriate percentages */}
              <div
                className={`p-6 rounded-2xl border text-right flex flex-col justify-between ${
                  isMinimal
                    ? 'bg-white border-gray-200 shadow-sm text-gray-900 shadow-gray-100/40'
                    : 'bg-[#0c1a2e]/60 border-cyan-500/15'
                }`}
              >
                <div className="mb-4">
                  <h3 className={`text-base font-bold opacity-85 ${
                    isMinimal ? 'text-blue-600 font-sans' : 'text-cyan-400 font-amiri'
                  }`}>
                    نسبة الوافدين من إجمالي السكان في الولاية لعام (2023 م)
                  </h3>
                  <p className={`text-xs mt-1 ${isMinimal ? 'text-gray-400' : 'opacity-65'}`}>
                    مؤشر يدل على مدى استقطاب ولايات محافظة ظفار للعمالة الوافدة في عام 2023 م
                  </p>
                </div>

                <div className="space-y-3.5">
                  {WILAYAS_DATA_23.map((w) => {
                    const pctOfWil = ((w.nonOmani.both / w.total.both) * 100).toFixed(1);
                    return (
                      <div key={w.name} className="flex flex-col gap-1 w-full">
                        <div className="flex justify-between items-center text-xs font-bold leading-normal">
                          <span className={isMinimal ? 'text-gray-800' : 'text-white'}>{w.name}</span>
                          <span className={`font-mono ${isMinimal ? 'text-blue-600' : 'text-cyan-400'}`}>
                            {pctOfWil}% ({formatNumber(w.nonOmani.both)} وافد من أصل {formatNumber(w.total.both)})
                          </span>
                        </div>
                        <div className={`w-full h-2.5 rounded-full overflow-hidden border ${
                          isMinimal ? 'bg-gray-100 border-gray-200/50' : 'bg-slate-800/40 border-white/5'
                        }`}>
                          <div
                            className={`h-full rounded-full transition-all duration-500 ${
                              isMinimal ? 'bg-indigo-600' : 'bg-cyan-500'
                            }`}
                            style={{ width: `${pctOfWil}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 2025 Expatriate percentages */}
              <div
                className={`p-6 rounded-2xl border text-right flex flex-col justify-between ${
                  isMinimal
                    ? 'bg-white border-gray-200 shadow-sm text-gray-900 shadow-gray-100/40'
                    : 'bg-[#0c1a2e]/60 border-cyan-500/15'
                }`}
              >
                <div className="mb-4">
                  <h3 className={`text-base font-bold opacity-85 ${
                    isMinimal ? 'text-blue-600 font-sans' : 'text-cyan-400 font-amiri'
                  }`}>
                    نسبة الوافدين من إجمالي السكان في الولاية لعام (2025 م)
                  </h3>
                  <p className={`text-xs mt-1 ${isMinimal ? 'text-gray-400' : 'opacity-65'}`}>
                    مؤشر يدل على مدى استقطاب ولايات محافظة ظفار للعمالة الوافدة في عام 2025 م
                  </p>
                </div>

                <div className="space-y-3.5">
                  {WILAYAS_DATA_25.map((w) => {
                    const pctOfWil = ((w.nonOmani.both / w.total.both) * 100).toFixed(1);
                    return (
                      <div key={w.name} className="flex flex-col gap-1 w-full">
                        <div className="flex justify-between items-center text-xs font-bold leading-normal">
                          <span className={isMinimal ? 'text-gray-800' : 'text-white'}>{w.name}</span>
                          <span className={`font-mono ${isMinimal ? 'text-blue-600' : 'text-cyan-400'}`}>
                            {pctOfWil}% ({formatNumber(w.nonOmani.both)} وافد من أصل {formatNumber(w.total.both)})
                          </span>
                        </div>
                        <div className={`w-full h-2.5 rounded-full overflow-hidden border ${
                          isMinimal ? 'bg-gray-100 border-gray-200/50' : 'bg-slate-800/40 border-white/5'
                        }`}>
                          <div
                            className={`h-full rounded-full transition-all duration-500 ${
                              isMinimal ? 'bg-indigo-600' : 'bg-cyan-500'
                            }`}
                            style={{ width: `${pctOfWil}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}
        {/* =========================================================================
             PAGE 7: HEALTH PLANNING COHORTS
           ========================================================================= */}
        {activeTab === 'health' && (() => {
          const currentHealthGroups = selectedHealthYear === '2023' 
            ? HEALTH_GROUPS_23 
            : selectedHealthYear === '2024' 
              ? HEALTH_GROUPS_24 
              : HEALTH_GROUPS_25;
          return (
            <div className="space-y-8 animate-fadeIn">
              {/* Advanced Geographic Specialization & Target cohorts dashboard */}
              <HealthPlanningDetails theme={theme} />

              <div className="border-t border-dashed my-6 border-current border-opacity-10" />

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-2">
                <h3 className={`text-md font-bold text-right flex items-center gap-2 ${
                  isMinimal ? 'text-blue-600 font-sans' : 'text-cyan-400 text-lg'
                }`}>
                  <span>🏥 المؤشرات الصحية والمجموعات المستهدفة لعام {selectedHealthYear} م:</span>
                </h3>
                
                <div className="flex justify-end gap-1.5">
                  {['2023', '2024', '2025'].map((yr) => (
                    <button
                      key={yr}
                      onClick={() => setSelectedHealthYear(yr as any)}
                      className={`px-4 py-1.5 text-xs font-bold rounded-xl transition-all duration-300 cursor-pointer ${
                        selectedHealthYear === yr
                          ? isMinimal 
                            ? 'bg-blue-600 text-white shadow-md shadow-blue-100'
                            : 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                          : isMinimal
                            ? 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                            : 'bg-slate-800/80 text-gray-300 hover:bg-slate-700/80'
                      }`}
                    >
                      عام {yr} م
                    </button>
                  ))}
                </div>
              </div>

              {/* Grid layout */}
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 pt-1">
                {currentHealthGroups.map((grp) => (
                  <div
                    key={grp.id}
                    className={`p-4 rounded-2xl text-center border relative overflow-hidden transition-all duration-300 hover:scale-[1.03] hover:shadow-lg flex flex-col justify-between ${
                      isMinimal
                        ? 'bg-white border-gray-150 shadow-sm text-gray-900 shadow-gray-100/45'
                        : 'bg-gradient-to-br from-[#0c1a2e]/90 to-[#0f3460]/90 border-cyan-500/20'
                    }`}
                  >
                    <div className="text-2xl mb-1.5">{grp.icon}</div>
                    <div>
                      <span className={`text-[12px] md:text-[13px] font-black block leading-tight ${
                        isMinimal ? 'text-blue-600 font-sans' : 'text-cyan-400 font-bold'
                      }`}>
                        {grp.titleAr}
                      </span>
                      <span className={`text-[10px] block mt-0.5 ${isMinimal ? 'text-gray-500 font-medium' : 'text-white opacity-75'}`}>
                        {grp.range}
                      </span>
                    </div>
                    <div className="mt-3">
                      <span className={`font-mono text-xl md:text-2xl font-black block leading-none ${
                        isMinimal ? 'text-gray-900' : 'text-white'
                      }`}>
                        {formatNumber(grp.count)}
                      </span>
                      <span className={`text-[10.5px] block mt-1 px-1.5 py-0.5 rounded font-semibold truncate leading-none ${
                        isMinimal ? 'text-emerald-700 bg-emerald-50' : 'text-emerald-400 bg-black/20'
                      }`}>
                        {grp.note}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Unified Health Demographics Panel */}
              <div
                className={`p-5 rounded-2xl border ${
                  isMinimal
                    ? 'bg-white border-gray-200 shadow-sm text-gray-900 shadow-gray-100/40'
                    : 'bg-[#0c1a2e]/60 border-cyan-500/15'
                }`}
              >
                <h3 className={`text-sm font-bold opacity-85 mb-5 text-right flex items-center gap-1.5 ${
                  isMinimal ? 'text-blue-600 font-sans' : 'text-cyan-400'
                }`}>
                  <Heart className={`w-4.5 h-4.5 text-pink-500 ${isMinimal ? '' : 'animate-pulse'}`} />
                  <span>التقرير البياني الموحد: الفئات العمرية مصنفة والنسبة الهيكلية الكلية المستفيدة (لعام {selectedHealthYear}م):</span>
                </h3>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  {/* Horizontal Bar Chart (Col-span 7) */}
                  <div className="lg:col-span-12 xl:col-span-7">
                    <span className="text-[11px] opacity-70 font-bold mb-3 block text-right border-b border-dashed border-current border-opacity-10 pb-1.5">أعداد الفئات العمرية المستهدفة ({selectedHealthYear}م):</span>
                    <HorizontalBarChart
                      labels={currentHealthGroups.map(g => g.titleAr.split('(')[0].trim())}
                      data={currentHealthGroups.map(g => g.count)}
                      colors={isMinimal ? ['#3b82f6', '#ec4899', '#10b981', '#f59e0b', '#a855f7', '#14b8a6'] : ['#00b4d8', '#f72585', '#06d6a0', '#ffd166', '#a29bfe', '#74b9ff']}
                      height={280}
                      theme={theme}
                    />
                  </div>

                  {/* Doughnut Chart (Col-span 5) */}
                  <div className="lg:col-span-12 xl:col-span-5 border-t lg:border-t-0 lg:border-r border-dashed border-current border-opacity-10 pt-4 lg:pt-0 pr-0 lg:pr-6">
                    <span className="text-[11px] opacity-70 font-bold mb-3 block text-right border-b border-dashed border-current border-opacity-10 pb-1.5">مساهمة النسبة الهيكلية للفئات الكلية لعام ({selectedHealthYear}م):</span>
                    <div className="min-h-[290px] py-1 flex items-center justify-center">
                      <DoughnutChart
                        size={240}
                        data={currentHealthGroups.map((g) => ({
                          label: g.titleAr.split('(')[0].trim(),
                          value: g.count,
                          color: isMinimal
                            ? (g.id === 'infants' ? '#3b82f6' : g.id === 'under5' ? '#ec4899' : g.id === 'students' ? '#10b981' : g.id === 'reproductive' ? '#f59e0b' : g.id === 'older' ? '#a855f7' : '#14b8a6')
                            : (g.id === 'infants' ? '#00b4d8' : g.id === 'under5' ? '#f72585' : g.id === 'students' ? '#06d6a0' : g.id === 'reproductive' ? '#ffd166' : g.id === 'older' ? '#e040fb' : '#64ffda')
                        }))}
                        innerLabel="الفئات المستفيدة"
                        innerValue={selectedHealthYear === '2023' ? "240,859 نسمة" : selectedHealthYear === '2024' ? "253,042 نسمة" : "262,285 نسمة"}
                        theme={theme}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })()}

      </main>

      {/* 5. Custom Page Footer */}
      <footer
        className={`mt-10 py-5 px-6 text-center text-xs border-t transition-colors duration-500 ${
          isMinimal
            ? 'bg-white border-gray-200 text-gray-500 font-sans'
            : 'bg-[#0d1b2a] border-cyan-500/15 text-cyan-400/80'
        }`}
      >
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-right tracking-wide leading-relaxed">
            المديرية العامة للخدمات الصحية بمحافظة ظفار — دائرة التخطيط و التنظيم الصحي — إدارة المعلومات الصحية
          </span>
          <span className="font-mono opacity-70">
            Directorate General of Health Services | Health Information Department &copy; 2026م
          </span>
        </div>
      </footer>
    </div>
  );
}
