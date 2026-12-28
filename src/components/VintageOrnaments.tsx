import React from 'react';
import { CalendarDateInfo } from '../utils/calendar';
import { getMonthTheme } from '../data/seasons';
import { HolidayIcon } from './HolidayIcons';

export const CornerFiligree: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M2 14V2H14"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="square"
    />
    <path
      d="M6 10V6H10"
      stroke="currentColor"
      strokeWidth="0.75"
      opacity="0.65"
    />
    <path
      d="M6 6L9.5 9.5"
      stroke="currentColor"
      strokeWidth="0.7"
      opacity="0.5"
    />
  </svg>
);

export const CelestialStar: React.FC<{ className?: string }> = ({ className = 'w-3 h-3' }) => (
  <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
    <path
      d="M8 1L9.3 6.7L15 8L9.3 9.3L8 15L6.7 9.3L1 8L6.7 6.7L8 1Z"
      fill="currentColor"
    />
  </svg>
);

export const CinnabarSeal: React.FC<{
  char: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}> = ({ char, size = 'md', className = '' }) => {
  const sizeClass =
    size === 'sm'
      ? 'w-5 h-5 text-[10px] rounded-[3px]'
      : size === 'lg'
        ? 'w-9 h-9 text-base rounded-[4px]'
        : 'w-6 h-6 text-xs rounded-[3px]';

  return (
    <span
      className={`cinnabar-seal inline-flex items-center justify-center font-serifCn font-medium tracking-normal select-none leading-none ${sizeClass} ${className}`}
    >
      {char}
    </span>
  );
};

/**
 * Top-left App Brand Icon — mirrors the dynamic browser Favicon!
 * Shows either the seasonal vintage date plaque OR the festive holiday emblem when today is a holiday.
 */
export const DynamicAppIcon: React.FC<{
  effectiveToday: CalendarDateInfo;
  onClick?: () => void;
}> = ({ effectiveToday, onClick }) => {
  const theme = getMonthTheme(effectiveToday.month);
  const holiday = effectiveToday.holiday;

  if (holiday) {
    return (
      <button
        type="button"
        onClick={onClick}
        title={`今日${holiday.nameCn} · App 图标已切换为限定徽章`}
        className="group relative w-11 h-11 rounded-xl flex items-center justify-center transition-transform duration-300 hover:scale-105 focus:outline-none"
        style={{
          backgroundColor: holiday.cardBgDark,
          border: `1.5px solid ${holiday.accentColor}`,
          boxShadow: `0 6px 18px -6px ${holiday.accentColor}66`,
        }}
      >
        <HolidayIcon id={holiday.id} className="w-8 h-8 transition-transform duration-300 group-hover:scale-110" />
        <span
          className="absolute -top-1 -right-1 w-3 h-3 rounded-full border-2"
          style={{ backgroundColor: '#A8352B', borderColor: theme.bgCanvas }}
        />
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      title={`今日 ${effectiveToday.month}月${effectiveToday.day}日 · 点击回到今天`}
      className="group relative w-11 h-11 rounded-xl overflow-hidden flex flex-col items-center justify-between transition-all duration-500 hover:scale-105 focus:outline-none season-transition"
      style={{
        backgroundColor: theme.bgCard,
        border: `1.5px solid ${theme.accent}`,
        boxShadow: '0 6px 16px -8px rgba(24,24,20,0.22)',
      }}
    >
      <div
        className="w-full py-[2px] text-[8px] font-display font-semibold tracking-[0.16em] text-center text-[#faf8f3] season-transition"
        style={{ backgroundColor: theme.accent }}
      >
        {theme.enShort}
      </div>
      <div
        className="flex-1 flex items-center justify-center font-display font-semibold text-lg leading-none pb-0.5 season-transition"
        style={{ color: theme.inkPrimary }}
      >
        {effectiveToday.day}
      </div>
      <span
        className="absolute bottom-1 right-1 w-1.5 h-1.5 rounded-full"
        style={{ backgroundColor: '#A8352B' }}
      />
    </button>
  );
};
