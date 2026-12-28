import React, { useEffect, useMemo, useRef } from 'react';
import { AnimatePresence, motion, PanInfo } from 'framer-motion';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import {
  CalendarDateInfo,
  getCalendarDateInfo,
  getDaysInMonth,
} from '../utils/calendar';
import { getMonthTheme } from '../data/seasons';
import { HolidayIcon } from './HolidayIcons';
import { CelestialStar, CinnabarSeal, CornerFiligree } from './VintageOrnaments';

interface DayFlipViewProps {
  dateInfo: CalendarDateInfo;
  direction: number;
  effectiveTodayKey: string;
  onStepDay: (delta: number) => void;
  onJumpToDayInMonth: (day: number) => void;
  onOpenHoliday: (dateInfo: CalendarDateInfo) => void;
}

const cardVariants = {
  enter: (dir: number) => ({
    x: dir > 0 ? 150 : -150,
    y: 12,
    opacity: 0,
    scale: 0.94,
    rotate: dir > 0 ? 3.5 : -3.5,
  }),
  center: {
    x: 0,
    y: 0,
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: {
      type: 'spring',
      stiffness: 290,
      damping: 27,
      mass: 0.9,
    },
  },
  exit: (dir: number) => ({
    x: dir > 0 ? -240 : 240,
    y: -14,
    opacity: 0,
    scale: 0.95,
    rotate: dir > 0 ? -6.5 : 6.5,
    transition: {
      duration: 0.28,
      ease: [0.32, 0.72, 0, 1],
    },
  }),
};

export const DayFlipView: React.FC<DayFlipViewProps> = ({
  dateInfo,
  direction,
  effectiveTodayKey,
  onStepDay,
  onJumpToDayInMonth,
  onOpenHoliday,
}) => {
  const theme = getMonthTheme(dateInfo.month);
  const holiday = dateInfo.holiday;
  const isToday = dateInfo.dateKey === effectiveTodayKey;
  const wheelLockRef = useRef(0);

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        onStepDay(1);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        onStepDay(-1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onStepDay]);

  const handleWheel = (e: React.WheelEvent) => {
    const now = Date.now();
    if (now - wheelLockRef.current < 320) return;
    const dominant = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (Math.abs(dominant) > 22) {
      wheelLockRef.current = now;
      onStepDay(dominant > 0 ? 1 : -1);
    }
  };

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -75 || info.velocity.x < -380) {
      onStepDay(1);
    } else if (info.offset.x > 75 || info.velocity.x > 380) {
      onStepDay(-1);
    }
  };

  // Build day ticks for the current month ruler
  const monthDays = useMemo(() => {
    const total = getDaysInMonth(dateInfo.year, dateInfo.month);
    return Array.from({ length: total }, (_, idx) =>
      getCalendarDateInfo(dateInfo.year, dateInfo.month, idx + 1, true)
    );
  }, [dateInfo.year, dateInfo.month]);

  return (
    <div
      onWheel={handleWheel}
      className="w-full max-w-[920px] mx-auto flex flex-col items-center select-none"
    >
      {/* Season Mood Caption */}
      <div className="mb-5 flex items-center gap-3 text-xs tracking-[0.22em]" style={{ color: 'var(--ink-muted)' }}>
        <span className="font-display uppercase">{theme.seasonEn}</span>
        <CelestialStar className="w-2.5 h-2.5 opacity-60" />
        <span className="font-serifCn">{theme.colorNameCn} · {theme.cnTraditional}</span>
        <CelestialStar className="w-2.5 h-2.5 opacity-60" />
        <span className="font-display">{dateInfo.year}</span>
      </div>

      {/* Main Stacked Editorial Card Stage */}
      <div className="relative w-full flex items-center justify-center gap-4 sm:gap-10 min-h-[470px] sm:min-h-[505px]">
        {/* Left Navigation Button */}
        <button
          type="button"
          onClick={() => onStepDay(-1)}
          aria-label="前一天"
          className="hidden sm:flex w-11 h-11 rounded-full items-center justify-center border transition-all duration-300 hover:scale-105 hover:-translate-x-0.5 shrink-0"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border-strong)',
            color: 'var(--ink-primary)',
          }}
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Stacked Pages Container */}
        <div className="relative w-full max-w-[440px] h-[475px] sm:h-[505px]">
          {/* Peeking Background Sheet #2 */}
          <div
            className="pointer-events-none absolute inset-0 rounded-xl border season-transition"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-hairline)',
              transform: 'translateY(14px) scale(0.94)',
              opacity: 0.55,
            }}
          />
          {/* Peeking Background Sheet #1 */}
          <div
            className="pointer-events-none absolute inset-0 rounded-xl border season-transition"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-strong)',
              transform: 'translateY(7px) scale(0.97)',
              opacity: 0.82,
            }}
          />

          {/* Active Interactive Draggable Sheet */}
          <AnimatePresence mode="popLayout" custom={direction} initial={false}>
            <motion.div
              key={dateInfo.dateKey}
              custom={direction}
              variants={cardVariants}
              initial="enter"
              animate="center"
              exit="exit"
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.42}
              onDragEnd={handleDragEnd}
              whileTap={{ cursor: 'grabbing' }}
              className="absolute inset-0 rounded-xl px-7 sm:px-9 py-7 flex flex-col justify-between cursor-grab almanac-double-frame season-transition"
              style={{
                backgroundColor: holiday ? holiday.cardBgLight : 'var(--bg-card)',
                borderColor: holiday ? `${holiday.accentColor}77` : 'var(--border-strong)',
              }}
            >
              {/* Four Vintage Corner Ornaments */}
              <CornerFiligree className="pointer-events-none absolute top-3 left-3 w-5 h-5 opacity-45" />
              <CornerFiligree className="pointer-events-none absolute top-3 right-3 w-5 h-5 rotate-90 opacity-45" />
              <CornerFiligree className="pointer-events-none absolute bottom-3 right-3 w-5 h-5 rotate-180 opacity-45" />
              <CornerFiligree className="pointer-events-none absolute bottom-3 left-3 w-5 h-5 -rotate-90 opacity-45" />

              {/* Top Editorial Header */}
              <div
                className="flex items-center justify-between pb-3.5 border-b"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                <div className="flex items-baseline gap-2">
                  <span
                    className="font-display text-lg tracking-[0.14em] uppercase font-medium"
                    style={{ color: holiday ? holiday.accentColor : 'var(--accent)' }}
                  >
                    {theme.enName}
                  </span>
                  <span className="font-display text-xs tracking-widest opacity-60">
                    {dateInfo.year}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <span className="font-display italic tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                    {dateInfo.weekdayEn}
                  </span>
                  <span className="font-serifCn tracking-widest" style={{ color: 'var(--ink-primary)' }}>
                    {dateInfo.weekdayCn}
                  </span>
                </div>
              </div>

              {/* Centerpiece: Either Special Holiday Collector Page OR Classical Serif Almanac */}
              {holiday ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center py-2">
                  <div className="flex items-center gap-2 mb-3">
                    <span
                      className="text-[11px] font-serifCn tracking-[0.22em] px-2.5 py-0.5 rounded-full border"
                      style={{
                        color: holiday.accentColor,
                        borderColor: `${holiday.accentColor}44`,
                        backgroundColor: `${holiday.accentColor}0F`,
                      }}
                    >
                      {holiday.badgeText}
                    </span>
                    {isToday && <CinnabarSeal char="今" size="sm" />}
                  </div>

                  {/* Clickable Engraved Artwork */}
                  <button
                    type="button"
                    onClick={() => onOpenHoliday(dateInfo)}
                    className="group relative my-1 focus:outline-none"
                  >
                    <div
                      className="absolute inset-0 rounded-full blur-2xl opacity-25 transition-opacity group-hover:opacity-45"
                      style={{ backgroundColor: holiday.accentColor }}
                    />
                    <div className="relative animate-gentle-float transition-transform duration-300 group-hover:scale-105">
                      <HolidayIcon id={holiday.id} className="w-32 h-32 sm:w-36 sm:h-36" />
                    </div>
                  </button>

                  <div className="flex items-center gap-2.5 mt-3">
                    <span className="font-display text-3xl font-medium" style={{ color: 'var(--ink-primary)' }}>
                      {dateInfo.day}
                    </span>
                    <span className="w-[1px] h-5 bg-current opacity-20" />
                    <h2
                      className="font-serifCn text-2xl font-medium tracking-[0.18em]"
                      style={{ color: holiday.accentColor }}
                    >
                      {holiday.nameCn}
                    </h2>
                    <CinnabarSeal char={holiday.sealChar} size="sm" />
                  </div>

                  <p className="font-serifCn text-xs sm:text-sm tracking-[0.14em] mt-2.5 text-[#49433B]">
                    「{holiday.poemCn}」
                  </p>

                  <button
                    type="button"
                    onClick={() => onOpenHoliday(dateInfo)}
                    className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-serifCn tracking-[0.16em] transition-all hover:scale-[1.03] shadow-sm"
                    style={{
                      backgroundColor: holiday.accentColor,
                      color: '#FAF6EE',
                    }}
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    启封节日互动画境
                  </button>
                </div>
              ) : (
                <div className="flex-1 flex items-center justify-between gap-4 py-4">
                  {/* Left & Center: Dramatic Classical Numeral */}
                  <div className="flex-1 flex flex-col items-start justify-center pl-1 sm:pl-3">
                    <div className="flex items-center gap-2 mb-1">
                      <span
                        className="font-display text-xs tracking-[0.26em] uppercase"
                        style={{ color: 'var(--ink-faint)' }}
                      >
                        DAY {String(dateInfo.day).padStart(2, '0')}
                      </span>
                      {isToday && <CinnabarSeal char="今" size="sm" />}
                      {dateInfo.solarTerm && (
                        <span
                          className="text-[11px] font-serifCn px-2 py-0.5 rounded-sm border"
                          style={{
                            color: 'var(--accent)',
                            borderColor: 'var(--border-strong)',
                            backgroundColor: 'var(--accent-soft)',
                          }}
                        >
                          节气 · {dateInfo.solarTerm}
                        </span>
                      )}
                    </div>

                    <div
                      className="font-display text-[118px] sm:text-[138px] font-normal leading-[0.88] tracking-[-0.03em] my-2"
                      style={{
                        color:
                          dateInfo.weekday === 0 || dateInfo.weekday === 6
                            ? 'var(--secondary)'
                            : 'var(--ink-primary)',
                      }}
                    >
                      {dateInfo.day}
                    </div>

                    <p
                      className="font-display italic text-sm mt-3 max-w-[210px] leading-relaxed"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      {theme.poeticSub}
                    </p>
                  </div>

                  {/* Right: Traditional Vertical Chinese Script Column */}
                  <div
                    className="h-[240px] pl-4 border-l flex items-start gap-3.5"
                    style={{ borderColor: 'var(--border-hairline)' }}
                  >
                    <div
                      className="writing-vertical font-serifCn text-xs tracking-[0.28em] leading-6"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      {theme.poeticLine}
                    </div>
                    <div className="flex flex-col items-center gap-2.5">
                      <div
                        className="writing-vertical font-serifCn text-sm tracking-[0.24em] font-medium"
                        style={{ color: 'var(--accent)' }}
                      >
                        {dateInfo.ganZhiYear}·{dateInfo.lunarFullCn}
                      </div>
                      <CinnabarSeal char={theme.seasonCn[1] || theme.seasonCn[0]} size="sm" />
                    </div>
                  </div>
                </div>
              )}

              {/* Bottom Micro Footer */}
              <div
                className="pt-3 border-t flex items-center justify-between text-[11px]"
                style={{
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--ink-faint)',
                }}
              >
                <span className="font-serifCn tracking-widest">
                  {dateInfo.ganZhiYear}【{dateInfo.zodiac}】· {dateInfo.lunarFullCn}
                </span>
                <span className="font-display italic tracking-wider">
                  Drag · Scroll · Keys ← →
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right Navigation Button */}
        <button
          type="button"
          onClick={() => onStepDay(1)}
          aria-label="后一天"
          className="hidden sm:flex w-11 h-11 rounded-full items-center justify-center border transition-all duration-300 hover:scale-105 hover:translate-x-0.5 shrink-0"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border-strong)',
            color: 'var(--ink-primary)',
          }}
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Mobile Prev/Next Pills */}
      <div className="flex sm:hidden items-center gap-4 mt-4">
        <button
          type="button"
          onClick={() => onStepDay(-1)}
          className="px-4 py-1.5 rounded-full text-xs border flex items-center gap-1"
          style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--bg-card)' }}
        >
          <ChevronLeft className="w-3.5 h-3.5" /> 前一日
        </button>
        <button
          type="button"
          onClick={() => onStepDay(1)}
          className="px-4 py-1.5 rounded-full text-xs border flex items-center gap-1"
          style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--bg-card)' }}
        >
          后一日 <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Delicate Month Day Ruler (with Golden Holiday Dots) */}
      <div className="w-full max-w-[600px] mt-8 px-2">
        <div className="flex items-end justify-between gap-[2px]">
          {monthDays.map((d) => {
            const active = d.day === dateInfo.day;
            const hasHoliday = Boolean(d.holiday);
            return (
              <button
                key={d.dateKey}
                type="button"
                onClick={() => onJumpToDayInMonth(d.day)}
                title={
                  d.holiday
                    ? `${d.month}月${d.day}日 · ${d.holiday.nameCn}`
                    : `${d.month}月${d.day}日 · ${d.lunarFullCn}`
                }
                className="group relative flex-1 h-8 flex flex-col items-center justify-end focus:outline-none"
              >
                {hasHoliday && (
                  <span
                    className="w-1.5 h-1.5 rounded-full mb-1 transition-transform group-hover:scale-150"
                    style={{ backgroundColor: d.holiday!.accentColor }}
                  />
                )}
                <span
                  className="w-[2px] rounded-full transition-all duration-300"
                  style={{
                    height: active ? '18px' : hasHoliday ? '12px' : '7px',
                    backgroundColor: active
                      ? 'var(--accent)'
                      : hasHoliday
                        ? d.holiday!.accentColor
                        : 'var(--border-strong)',
                    opacity: active ? 1 : 0.65,
                  }}
                />
              </button>
            );
          })}
        </div>
        <div
          className="flex items-center justify-between text-[10px] font-display tracking-widest mt-1.5"
          style={{ color: 'var(--ink-faint)' }}
        >
          <span>{theme.enShort} 01</span>
          <span className="font-serifCn tracking-widest">
            {dateInfo.month}月进度 · {dateInfo.day}/{monthDays.length}
          </span>
          <span>
            {theme.enShort} {monthDays.length}
          </span>
        </div>
      </div>
    </div>
  );
};
