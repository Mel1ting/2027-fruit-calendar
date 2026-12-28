import React from 'react';
import { CalendarDateInfo } from '../utils/calendar';
import { MONTH_THEMES } from '../data/seasons';
import { FloralMonthSpread } from './FloralMonthSpread';

interface MonthViewProps {
  year: number;
  month: number;
  direction: number;
  effectiveTodayKey: string;
  onChangeMonth: (year: number, month: number, dir: number) => void;
  onSelectDateForDaily: (dateInfo: CalendarDateInfo) => void;
  onOpenHoliday: (dateInfo: CalendarDateInfo) => void;
}

export const MonthView: React.FC<MonthViewProps> = ({
  year,
  month,
  direction,
  effectiveTodayKey,
  onChangeMonth,
  onSelectDateForDaily,
  onOpenHoliday,
}) => {
  const handlePrev = () => {
    if (month === 1) onChangeMonth(year - 1, 12, -1);
    else onChangeMonth(year, month - 1, -1);
  };

  const handleNext = () => {
    if (month === 12) onChangeMonth(year + 1, 1, 1);
    else onChangeMonth(year, month + 1, 1);
  };

  return (
    <div className="w-full max-w-[1080px] mx-auto">
      {/* Unified 12-Month Botanical Split Editorial Poster */}
      <FloralMonthSpread
        year={year}
        month={month}
        direction={direction}
        effectiveTodayKey={effectiveTodayKey}
        onPrevMonth={handlePrev}
        onNextMonth={handleNext}
        onSelectDateForDaily={onSelectDateForDaily}
        onOpenHoliday={onOpenHoliday}
      />

      {/* 12-Month Seasonal & Floral Selector Ribbon */}
      <div className="mt-5 px-1">
        <div className="flex items-center justify-between gap-1 overflow-x-auto pb-1">
          {Object.values(MONTH_THEMES).map((m) => {
            const active = m.month === month;
            return (
              <button
                key={m.month}
                type="button"
                onClick={() => onChangeMonth(year, m.month, m.month >= month ? 1 : -1)}
                className="group relative flex flex-col items-center px-2.5 py-1.5 rounded-lg transition-all shrink-0"
                style={{
                  backgroundColor: active ? 'var(--bg-card)' : 'transparent',
                  border: active ? '1px solid var(--border-strong)' : '1px solid transparent',
                }}
              >
                <div className="flex items-center gap-1.5">
                  <span
                    className="w-2 h-2 rounded-full transition-transform group-hover:scale-125"
                    style={{ backgroundColor: m.accent }}
                  />
                  <span
                    className="font-poster text-xs tracking-wider"
                    style={{
                      color: active ? 'var(--ink-primary)' : 'var(--ink-muted)',
                      fontWeight: active ? 600 : 400,
                    }}
                  >
                    {String(m.month).padStart(2, '0')}
                  </span>
                </div>
                <span
                  className="text-[10px] font-serifCn tracking-widest mt-0.5"
                  style={{ color: active ? m.accent : 'var(--ink-faint)' }}
                >
                  {m.cnTraditional}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
