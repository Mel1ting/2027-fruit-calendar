import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { CalendarDateInfo, getCalendarDateInfo, getDaysInMonth } from '../utils/calendar';
import { getMonthTheme } from '../data/seasons';
import { HolidayIcon } from './HolidayIcons';
import { CinnabarSeal } from './VintageOrnaments';

interface FloralMonthSpreadProps {
  year: number;
  month: number;
  direction: number;
  effectiveTodayKey: string;
  onPrevMonth: () => void;
  onNextMonth: () => void;
  onSelectDateForDaily: (dateInfo: CalendarDateInfo) => void;
  onOpenHoliday: (dateInfo: CalendarDateInfo) => void;
}

const WEEK_SHORT = [
  { en: 'S', cn: '日' },
  { en: 'M', cn: '一' },
  { en: 'T', cn: '二' },
  { en: 'W', cn: '三' },
  { en: 'T', cn: '四' },
  { en: 'F', cn: '五' },
  { en: 'S', cn: '六' },
];

export const FloralMonthSpread: React.FC<FloralMonthSpreadProps> = ({
  year,
  month,
  direction,
  effectiveTodayKey,
  onPrevMonth,
  onNextMonth,
  onSelectDateForDaily,
  onOpenHoliday,
}) => {
  const theme = getMonthTheme(month);
  const { spread } = theme;

  const { slots, midCell, rowCount } = useMemo(() => {
    const firstWeekday = new Date(year, month - 1, 1).getDay(); // 0=Sun..6=Sat
    const totalDays = getDaysInMonth(year, month);
    const items: Array<CalendarDateInfo | null> = [];

    for (let i = 0; i < firstWeekday; i++) {
      items.push(null);
    }
    for (let d = 1; d <= totalDays; d++) {
      items.push(getCalendarDateInfo(year, month, d, true));
    }

    const mid = getCalendarDateInfo(year, month, Math.min(15, totalDays), true);
    const rows = Math.ceil(items.length / 7);
    return { slots: items, midCell: mid, rowCount: rows };
  }, [year, month]);

  const monthPadded = String(month).padStart(2, '0');

  return (
    <div className="w-full max-w-[1080px] mx-auto">
      {/* Slim Editorial Meta Strip Above Poster (keeps poster artwork 100% pure) */}
      <div className="flex items-center justify-between gap-3 px-1 pb-2.5">
        <div className="flex items-center gap-2.5 text-xs">
          <span
            className="font-serifCn font-medium tracking-[0.2em]"
            style={{ color: 'var(--accent)' }}
          >
            {theme.cnTraditional} · {spread.flowerCn}
          </span>
          <span className="opacity-30">|</span>
          <span
            className="hidden sm:inline font-serifCn tracking-[0.14em]"
            style={{ color: 'var(--ink-muted)' }}
          >
            「{theme.poeticLine}」
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span
            className="hidden md:inline text-[11px] font-serifCn tracking-[0.16em]"
            style={{ color: 'var(--ink-faint)' }}
          >
            {midCell.ganZhiYear} · {theme.seasonCn} · {theme.colorNameCn}
          </span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={onPrevMonth}
              aria-label="上个月"
              className="w-7 h-7 rounded-full flex items-center justify-center border transition hover:scale-105"
              style={{
                borderColor: 'var(--border-strong)',
                color: 'var(--ink-primary)',
                backgroundColor: 'var(--bg-card)',
              }}
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={onNextMonth}
              aria-label="下个月"
              className="w-7 h-7 rounded-full flex items-center justify-center border transition hover:scale-105"
              style={{
                borderColor: 'var(--border-strong)',
                color: 'var(--ink-primary)',
                backgroundColor: 'var(--bg-card)',
              }}
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Main 16:9 Editorial Botanical Split Poster */}
      <motion.div
        key={`spread-${year}-${month}`}
        initial={{ opacity: 0, x: direction * 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full rounded-xl overflow-hidden border season-transition select-none md:aspect-[16/9]"
        style={{
          borderColor: 'var(--border-strong)',
          boxShadow:
            '0 28px 66px -28px rgba(18, 18, 22, 0.28), 0 6px 18px -8px rgba(18, 18, 22, 0.1)',
          backgroundColor: '#FAF9F7',
        }}
      >
        {/* Full-bleed Seamless 16:9 Botanical Split Artwork */}
        <img
          src={spread.image}
          alt={`${theme.enName} ${spread.flowerEn} Botanical Spread`}
          className="hidden md:block absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Mobile stacked fallback preview banner */}
        <div className="relative md:hidden h-64 w-full overflow-hidden">
          <img
            src={spread.image}
            alt={`${theme.enName} ${spread.flowerEn}`}
            className="w-full h-full object-cover object-left"
          />
          {!spread.hasBakedHeader && (
            <div className="absolute inset-x-4 top-3 flex items-start justify-between">
              <span
                className="font-poster text-5xl font-semibold leading-none tracking-tight"
                style={{ color: spread.posterTitleColor }}
              >
                {monthPadded}
              </span>
              <span
                className="text-[11px] font-sans tracking-[0.22em] pt-2"
                style={{ color: spread.posterSubColor }}
              >
                {spread.triHeader}
              </span>
            </div>
          )}
        </div>

        {/* DESKTOP LEFT-PANEL EDITORIAL TYPOGRAPHY (rendered live for months 2,3,4,6,7,8,9,10,11,12;
            months 1 & 5 already carry the user's exact baked graphic typography!) */}
        {!spread.hasBakedHeader && (
          <>
            <div className="hidden md:flex absolute left-[3.6%] top-[4.5%] right-[52.8%] items-start justify-between gap-2 pointer-events-none z-10">
              <span
                className="font-poster text-[56px] lg:text-[78px] font-semibold leading-[0.86] tracking-[-0.02em] shrink-0"
                style={{ color: spread.posterTitleColor }}
              >
                {monthPadded}
              </span>
              <span
                className="pt-2.5 lg:pt-3.5 text-[10px] lg:text-[12px] font-sans font-normal tracking-[0.16em] whitespace-nowrap text-right"
                style={{ color: spread.posterSubColor }}
              >
                {spread.triHeader}
              </span>
            </div>

            {/* Crisp Top-Right Year */}
            <div className="hidden md:block absolute right-[4.2%] top-[5.8%] pointer-events-none z-10">
              <span
                className="font-sans text-lg lg:text-xl font-normal tracking-[0.14em]"
                style={{ color: spread.isDarkLeft ? '#363C42' : spread.posterTitleColor }}
              >
                {year}
              </span>
            </div>
          </>
        )}

        {/* DESKTOP & MOBILE RIGHT-PANEL INTERACTIVE CIRCULAR DATE MATRIX */}
        <div
          className={`relative md:absolute z-20 px-5 py-5 md:p-0 md:left-[55.6%] md:right-[3.4%] md:bottom-[5.2%] flex flex-col justify-end ${
            rowCount >= 6 ? 'md:top-[32%]' : 'md:top-[38%]'
          }`}
        >
          {/* Minimal Weekday Whisper Header */}
          <div className="grid grid-cols-7 gap-2 md:gap-2.5 lg:gap-3 mb-1.5 px-0.5">
            {WEEK_SHORT.map((w, i) => (
              <div
                key={i}
                className="flex items-center justify-center gap-0.5 text-[9px] lg:text-[10px] tracking-[0.12em]"
                style={{
                  color: i === 0 || i === 6 ? 'var(--secondary)' : 'var(--ink-faint)',
                  opacity: 0.85,
                }}
              >
                <span className="font-sans font-medium">{w.en}</span>
                <span className="font-serifCn opacity-75">{w.cn}</span>
              </div>
            ))}
          </div>

          {/* 7-Column Circular Disc Calendar Grid */}
          <div
            className={`grid grid-cols-7 gap-x-2 md:gap-x-2.5 lg:gap-x-3 ${
              rowCount >= 6
                ? 'gap-y-1.5 md:gap-y-2 lg:gap-y-2'
                : 'gap-y-2.5 md:gap-y-2.5 lg:gap-y-3'
            }`}
          >
            {slots.map((cell, idx) => {
              if (!cell) {
                return <div key={`empty-${idx}`} className="aspect-square" aria-hidden="true" />;
              }

              const isToday = cell.dateKey === effectiveTodayKey;
              const holiday = cell.holiday;
              const isWeekend = cell.weekday === 0 || cell.weekday === 6;
              const lunarMini =
                cell.solarTerm || (cell.lunarDayCn === '初一' ? cell.lunarMonthCn : cell.lunarDayCn);

              return (
                <button
                  key={cell.dateKey}
                  type="button"
                  onClick={() => {
                    if (holiday) onOpenHoliday(cell);
                    else onSelectDateForDaily(cell);
                  }}
                  title={
                    holiday
                      ? `${cell.month}月${cell.day}日 · ${holiday.nameCn}（点击启封互动卡片）`
                      : `${cell.month}月${cell.day}日 · ${cell.lunarFullCn}（点击进入日翻页）`
                  }
                  className="group relative aspect-square w-full flex items-center justify-center focus:outline-none"
                >
                  {/* Signature Minimalist Circular Paper Disc */}
                  <div
                    className="w-full h-full rounded-full transition-all duration-300 flex flex-col items-center justify-center relative overflow-hidden group-hover:scale-[1.07]"
                    style={{
                      backgroundColor: holiday
                        ? `${holiday.accentColor}1E`
                        : isToday
                          ? 'var(--accent-soft)'
                          : spread.discBg,
                      boxShadow: holiday
                        ? `inset 0 0 0 1.4px ${holiday.accentColor}88, 0 5px 12px -6px ${holiday.accentColor}70`
                        : isToday
                          ? 'inset 0 0 0 1.6px var(--accent)'
                          : 'none',
                    }}
                  >
                    {/* Hover Subtle Highlight */}
                    <div
                      className="pointer-events-none absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-250"
                      style={{
                        backgroundColor: holiday
                          ? `${holiday.accentColor}22`
                          : 'rgba(30, 30, 36, 0.06)',
                      }}
                    />

                    {/* Inside the Disc: Holiday Medallion Artwork OR Crisp Date Number + Whisper Lunar */}
                    {holiday ? (
                      <div className="relative z-10 flex items-center justify-center">
                        <HolidayIcon
                          id={holiday.id}
                          className="w-7 h-7 lg:w-8 lg:h-8 transition-transform duration-300 group-hover:scale-110 drop-shadow-[0_2px_4px_rgba(0,0,0,0.14)]"
                        />
                      </div>
                    ) : (
                      <div className="relative z-10 flex flex-col items-center justify-center leading-none">
                        <span
                          className="font-sans text-[13px] lg:text-[15px] font-normal tracking-tight transition-colors"
                          style={{
                            color: isToday
                              ? 'var(--accent)'
                              : isWeekend
                                ? 'var(--secondary)'
                                : '#222226',
                            fontWeight: isToday ? 600 : 400,
                          }}
                        >
                          {cell.day}
                        </span>
                        <span
                          className={`text-[8px] lg:text-[9px] font-serifCn mt-0.5 transition-opacity duration-200 ${
                            cell.solarTerm || isToday
                              ? 'opacity-85'
                              : 'opacity-45 group-hover:opacity-85'
                          }`}
                          style={{
                            color: cell.solarTerm
                              ? 'var(--accent)'
                              : isToday
                                ? 'var(--accent)'
                                : '#52525A',
                          }}
                        >
                          {lunarMini}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* For Holiday Discs, anchor the crisp solar day number at top-left edge */}
                  {holiday && (
                    <span
                      className="pointer-events-none absolute -top-1 -left-0.5 z-20 font-sans text-[10px] lg:text-[11px] font-semibold leading-none px-1 py-[1px] rounded-full bg-white/90 shadow-sm"
                      style={{ color: holiday.accentColor }}
                    >
                      {cell.day}
                    </span>
                  )}

                  {/* Tiny Cinnabar Seal on Today */}
                  {isToday && (
                    <span className="pointer-events-none absolute -top-1 -right-0.5 z-20">
                      <CinnabarSeal char="今" size="sm" className="!w-4 !h-4 !text-[9px]" />
                    </span>
                  )}

                  {/* Holiday Label Pill beneath the disc */}
                  {holiday && (
                    <span
                      className="pointer-events-none absolute -bottom-1.5 left-1/2 -translate-x-1/2 z-20 whitespace-nowrap px-1.5 py-[1px] rounded-full text-[8px] lg:text-[9px] font-serifCn tracking-wider shadow-sm transition-transform duration-200 group-hover:scale-105"
                      style={{
                        backgroundColor: holiday.accentColor,
                        color: '#FAF7F0',
                      }}
                    >
                      {holiday.nameCn}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Subtle Interactive Hint at Bottom Right */}
          <div className="mt-2.5 flex items-center justify-end gap-1.5 text-[10px] font-serifCn tracking-wider" style={{ color: 'var(--ink-faint)' }}>
            <Sparkles className="w-2.5 h-2.5" style={{ color: 'var(--accent)' }} />
            <span>点击节日圆章启封画境 · 普通日期进入日翻页</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
