import React, { useState } from 'react';
import { ThemeType } from '../types';

// Helper to format large numbers
const formatNum = (num: number) => num.toLocaleString('en-US');

// =========================================================================
// 1. GROUPED BAR CHART
// =========================================================================
interface Dataset {
  label: string;
  data: number[];
  color: string;
}

interface GroupedBarChartProps {
  labels: string[];
  datasets: Dataset[];
  height?: number;
  theme: ThemeType;
}

export const GroupedBarChart: React.FC<GroupedBarChartProps> = ({
  labels,
  datasets,
  height = 250,
  theme
}) => {
  const isPulse = theme === 'pulse';
  const [hoveredBar, setHoveredBar] = useState<{ groupIdx: number; dsIdx: number; val: number } | null>(null);

  // Find max value for scaling
  const allValues = datasets.flatMap((d) => d.data);
  const maxValue = Math.max(...allValues, 100);
  const scaleMax = Math.ceil(maxValue * 1.1);

  // Simple scale lines
  const gridLines = [0, 0.25, 0.5, 0.75, 1];

  return (
    <div className="w-full h-full flex flex-col justify-between select-none relative" style={{ height }}>
      {/* Chart Grid Area */}
      <div className="flex-1 relative flex items-end w-full pb-6">
        {/* Y Axis Grid Lines */}
        <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
          {gridLines.map((pct, idx) => (
            <div
              key={idx}
              className={`w-full border-t flex justify-between items-start text-[9px] font-mono pr-2 pt-0.5 ${
                isPulse ? 'border-white/5 text-cyan-400/40' : 'border-gray-100 text-gray-400'
              }`}
              style={{ height: '0px', top: `${(1 - pct) * 100}%` }}
            >
              <span>{formatNum(Math.round(scaleMax * pct))}</span>
            </div>
          ))}
        </div>

        {/* Bar Groups */}
        <div className="w-full h-full flex justify-around items-end z-10 relative">
          {labels.map((label, groupIdx) => (
            <div key={groupIdx} className="flex-1 flex flex-col items-center h-full justify-end group px-1">
              {/* The bars inside group */}
              <div className="flex items-end gap-1 justify-center h-full w-full">
                {datasets.map((dataset, dsIdx) => {
                  const value = dataset.data[groupIdx] || 0;
                  const heightPct = (value / scaleMax) * 100;

                  return (
                    <div
                      key={dsIdx}
                      className="relative flex-1 group/bar"
                      style={{ height: `${heightPct}%` }}
                      onMouseEnter={() => setHoveredBar({ groupIdx, dsIdx, val: value })}
                      onMouseLeave={() => setHoveredBar(null)}
                    >
                      <div
                        className="w-full h-full rounded-t-sm transition-all duration-300 relative cursor-pointer"
                        style={{
                          backgroundColor: dataset.color,
                          boxShadow: isPulse ? `0 0 10px ${dataset.color}44` : 'none'
                        }}
                      />

                      {/* Micro-Tooltip directly on the bar */}
                      <div className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 px-2 py-1 text-[9.5px] font-bold rounded shadow-md pointer-events-none transition-all duration-200 z-50 whitespace-nowrap opacity-0 group-hover/bar:opacity-100 scale-90 group-hover/bar:scale-100 ${
                        isPulse ? 'bg-[#162545] text-white border border-cyan-400/30' : 'bg-gray-800 text-white'
                      }`}>
                        <div className="font-mono">{formatNum(value)}</div>
                        <div className="text-[8px] opacity-75">{dataset.label}</div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* X Axis label */}
              <span className={`absolute bottom-0 text-[10px] font-bold mt-1 text-center truncate w-full ${
                isPulse ? 'text-cyan-200/70' : 'text-gray-500'
              }`}>
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Dynamic Hover Details Panel */}
      {hoveredBar && (
        <div className={`absolute top-2 right-2 text-right p-2 rounded-xl text-xs font-bold border z-50 pointer-events-none ${
          isPulse ? 'bg-[#0d1b2a] border-cyan-400/35 text-cyan-200' : 'bg-white border-blue-100 text-blue-900 shadow-sm'
        }`}>
          <div>{labels[hoveredBar.groupIdx]}</div>
          <div className="text-[10px] font-mono opacity-80 mt-0.5">
            {datasets[hoveredBar.dsIdx].label}: <span className="font-black text-sm">{formatNum(hoveredBar.val)}</span>
          </div>
        </div>
      )}

      {/* Chart Legend */}
      <div className="flex justify-center items-center gap-4 mt-3 flex-wrap">
        {datasets.map((dataset, idx) => (
          <div key={idx} className="flex items-center gap-1.5 text-[10.5px]">
            <span className="w-2.5 h-2.5 rounded-full inline-block shrink-0" style={{ backgroundColor: dataset.color }} />
            <span className={isPulse ? 'text-gray-300' : 'text-gray-600'}>{dataset.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// =========================================================================
// 2. HORIZONTAL BAR CHART
// =========================================================================
interface HorizontalBarChartProps {
  labels: string[];
  data: number[];
  colors?: string[];
  height?: number;
  scrollable?: boolean;
  theme: ThemeType;
}

export const HorizontalBarChart: React.FC<HorizontalBarChartProps> = ({
  labels,
  data,
  colors,
  height = 250,
  scrollable = false,
  theme
}) => {
  const isPulse = theme === 'pulse';
  const maxValue = Math.max(...data, 1);

  return (
    <div
      className={`w-full text-right ${scrollable ? 'overflow-y-auto pr-1' : ''}`}
      style={{ height: scrollable ? height : 'auto' }}
    >
      <div className="space-y-3 pr-2">
        {labels.map((label, idx) => {
          const val = data[idx] || 0;
          const pct = (val / maxValue) * 100;
          const barColor = colors
            ? colors[idx % colors.length]
            : isPulse
              ? 'bg-cyan-500'
              : 'bg-blue-600';

          return (
            <div key={idx} className="flex flex-col gap-0.5 group">
              {/* Name & value details */}
              <div className="flex justify-between items-center text-xs font-bold leading-none">
                <span className={isPulse ? 'text-cyan-100/85' : 'text-gray-800'}>{label}</span>
                <span className={`font-mono font-black ${isPulse ? 'text-cyan-400' : 'text-blue-600'}`}>
                  {formatNum(val)}
                </span>
              </div>
              {/* Progress track */}
              <div className={`w-full h-3 rounded-md overflow-hidden border relative flex items-center ${
                isPulse ? 'bg-slate-900 border-white/5' : 'bg-gray-100 border-gray-200/40'
              }`}>
                <div
                  className={`h-full rounded-md transition-all duration-500 hover:brightness-110`}
                  style={{
                    width: `${pct}%`,
                    backgroundColor: colors ? undefined : isPulse ? '#06b6d4' : '#2563eb',
                    ...((colors && colors[idx]) ? { backgroundColor: colors[idx] } : {})
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// =========================================================================
// 3. DOUGHNUT CHART
// =========================================================================
interface DoughnutSlice {
  label: string;
  value: number;
  color: string;
}

interface DoughnutChartProps {
  data: DoughnutSlice[];
  innerLabel?: string;
  innerValue?: string;
  size?: number;
  theme: ThemeType;
}

export const DoughnutChart: React.FC<DoughnutChartProps> = ({
  data,
  innerLabel,
  innerValue,
  size = 200,
  theme
}) => {
  const isPulse = theme === 'pulse';
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const total = data.reduce((sum, item) => sum + item.value, 0);

  // SVG Coordinates calculation for circle slices
  const radius = 50;
  const strokeWidth = 14;
  const circumference = 2 * Math.PI * radius;

  let currentOffset = 0;

  return (
    <div className="flex flex-col xl:flex-row items-center justify-center gap-6 select-none flex-row-reverse w-full">
      {/* SVG Canvas Doughnut ring */}
      <div className="relative shrink-0" style={{ width: size, height: size }}>
        <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
          <circle
            cx="60"
            cy="60"
            r={radius}
            fill="transparent"
            stroke={isPulse ? 'rgba(255,255,255,0.03)' : '#f3f4f6'}
            strokeWidth={strokeWidth}
          />
          {data.map((slice, idx) => {
            const pct = (slice.value / (total || 1)) * 100;
            const strokeDash = (pct * circumference) / 100;
            const strokeOffset = circumference - currentOffset;
            currentOffset += strokeDash;

            const isCurrent = activeIndex === idx;

            return (
              <circle
                key={idx}
                cx="60"
                cy="60"
                r={radius}
                fill="transparent"
                stroke={slice.color}
                strokeWidth={isCurrent ? strokeWidth + 2 : strokeWidth}
                strokeDasharray={`${strokeDash} ${circumference}`}
                strokeDashoffset={strokeOffset}
                strokeLinecap="butt"
                className="transition-all duration-300 cursor-pointer"
                onMouseEnter={() => setActiveIndex(idx)}
                onMouseLeave={() => setActiveIndex(null)}
              />
            );
          })}
        </svg>

        {/* Center label */}
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center p-3 pointer-events-none">
          <span className={`text-[10px] font-bold uppercase tracking-wider ${
            isPulse ? 'text-gray-400' : 'text-gray-500'
          }`}>
            {activeIndex !== null ? data[activeIndex].label : innerLabel}
          </span>
          <span className={`text-sm sm:text-base font-black font-mono mt-0.5 ${
            isPulse ? 'text-white' : 'text-gray-900'
          }`}>
            {activeIndex !== null
              ? formatNum(data[activeIndex].value)
              : innerValue || formatNum(total)}
          </span>
          {activeIndex !== null && (
            <span className="text-[10px] font-mono text-emerald-500 font-bold">
              {((data[activeIndex].value / (total || 1)) * 100).toFixed(1)}%
            </span>
          )}
        </div>
      </div>

      {/* Grid Legend Column */}
      <div className="flex flex-col gap-2 text-right flex-1 min-w-[150px] justify-center">
        {data.map((slice, idx) => {
          const isCurrent = activeIndex === idx;
          const pct = ((slice.value / (total || 1)) * 100).toFixed(1);

          return (
            <div
              key={idx}
              className={`flex items-center justify-between gap-3 p-1.5 rounded-lg transition-all duration-200 flex-row-reverse border border-transparent ${
                isCurrent
                  ? isPulse
                    ? 'bg-cyan-500/10 border-cyan-400/20 shadow-sm'
                    : 'bg-blue-50/50 border-blue-500/10'
                  : 'hover:bg-gray-50/10'
              }`}
              onMouseEnter={() => setActiveIndex(idx)}
              onMouseLeave={() => setActiveIndex(null)}
            >
              <div className="flex items-center gap-2 flex-row-reverse">
                <span className="w-2.5 h-2.5 rounded-full inline-block shrink-0" style={{ backgroundColor: slice.color }} />
                <span className={`text-xs font-bold ${
                  isPulse ? 'text-gray-200' : 'text-gray-800 font-sans'
                }`}>
                  {slice.label}
                </span>
              </div>
              <span className={`text-[11px] font-mono font-semibold ${
                isPulse ? 'text-cyan-400' : 'text-blue-600'
              }`}>
                {pct}%
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
