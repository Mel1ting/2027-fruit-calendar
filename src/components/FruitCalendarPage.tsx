import React, { useMemo, useState } from 'react';
import { FruitCalendarMonth, get2027MonthWeeks, StickerLayer } from '../data/fruitCalendarData';
import { MelWordmark } from './MelWordmark';

interface FruitCalendarPageProps {
  monthData: FruitCalendarMonth;
  selectedDay: number | null;
  onSelectDay?: (month: number, day: number) => void;
  onHoverSticker?: (sticker: StickerLayer | null) => void;
  interactive?: boolean;
}

const WEEKDAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

export const FruitCalendarPage: React.FC<FruitCalendarPageProps> = ({
  monthData,
  selectedDay,
  onSelectDay,
  onHoverSticker,
  interactive = true,
}) => {
  const [hoveredStickerId, setHoveredStickerId] = useState<string | null>(null);
  const [poppedStickerId, setPoppedStickerId] = useState<string | null>(null);
  const [hoveredDay, setHoveredDay] = useState<number | null>(null);

  const weeks = useMemo(() => get2027MonthWeeks(monthData.month), [monthData.month]);
  const isSixWeeks = weeks.length === 6;

  // Match exact proportions of our 1242x2208 print posters using container query width (cqw)
  const lowerHeightPct = 100 - monthData.upperHeightPct;
  const isTwoDigitWm = monthData.watermarkText.length >= 2;

  const handleStickerClick = (e: React.MouseEvent, stickerId: string) => {
    e.stopPropagation();
    setPoppedStickerId(stickerId);
    window.setTimeout(() => {
      setPoppedStickerId((curr) => (curr === stickerId ? null : curr));
    }, 320);
  };

  return (
    <div
      className="fruit-poster-card relative w-full h-full overflow-hidden select-none"
      style={{
        backgroundColor: monthData.bgColor,
        containerType: 'size',
      }}
    >
      {/* ==================== UPPER HALF: BACKDROP + FLOATING FRUIT + INTERACTIVE STICKERS ==================== */}
      <div
        className="relative w-full overflow-hidden"
        style={{ height: `${monthData.upperHeightPct}%` }}
      >
        {/* 1. Stationary Editorial Backdrop (checker bands + month abbr; MEL copy is overlaid) */}
        <img
          src={monthData.backdropSrc}
          alt={`${monthData.monthNameEn} 2027 backdrop`}
          draggable={false}
          className="absolute inset-0 w-full h-full object-fill pointer-events-none select-none"
        />

        {/* MEL branding — replaces legacy ave / NOA Design / NOAMDM lettering */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[6] select-none"
        >
          <div
            className="absolute flex flex-col items-start leading-none"
            style={{
              left: '4.1%',
              top: '7.6%',
              color: monthData.accentColor,
            }}
          >
            <MelWordmark
              style={{
                width: '14.2cqw',
                height: 'auto',
                display: 'block',
              }}
            />
            <span
              className="font-editorial font-normal"
              style={{
                fontSize: '2.0cqw',
                letterSpacing: '0.02em',
                marginTop: '0.85cqw',
                paddingLeft: '0.35cqw',
              }}
            >
              MEL Design
            </span>
          </div>

          <span
            className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap font-editorial font-semibold uppercase leading-none"
            style={{
              bottom: '7.6%',
              color: monthData.accentColor,
              fontSize: '2.65cqw',
              letterSpacing: '0.085em',
            }}
          >
            MELTING
          </span>
        </div>

        {/* 2. Gently Floating Fruit + Locked Die-Cut Stickers */}
        <div
          className="absolute inset-0 will-change-transform animate-fruit-bob"
          style={{
            // Slightly offset animation phase per month for organic feel across page flips
            animationDelay: `${-(monthData.month * 0.45)}s`,
          }}
        >
          {/* Transparent photographic fruit cutout */}
          <img
            src={monthData.fruitSrc}
            alt={`${monthData.fruitCn} ${monthData.fruitEn}`}
            draggable={false}
            className="absolute inset-0 w-full h-full object-fill pointer-events-none select-none"
          />

          {/* 3. Individual Interactive Die-Cut Stickers riding along with the fruit */}
          {monthData.stickers.map((sticker, idx) => {
            const isHovered = interactive && hoveredStickerId === sticker.id;
            const isPopped = interactive && poppedStickerId === sticker.id;
            const tiltDeg = idx % 2 === 0 ? 2.2 : -2.2;

            return (
              <button
                key={sticker.id}
                type="button"
                aria-label={`${sticker.labelCn} ${sticker.labelEn}`}
                disabled={!interactive}
                onMouseEnter={() => {
                  if (!interactive) return;
                  setHoveredStickerId(sticker.id);
                  onHoverSticker?.(sticker);
                }}
                onMouseLeave={() => {
                  if (!interactive) return;
                  setHoveredStickerId((curr) => (curr === sticker.id ? null : curr));
                  onHoverSticker?.(null);
                }}
                onClick={(e) => interactive && handleStickerClick(e, sticker.id)}
                onPointerDown={(e) => {
                  // Allow click without starting book drag if user taps a sticker gently,
                  // while horizontal drag still bubbles cleanly if needed
                  if (interactive) e.stopPropagation();
                }}
                className="group absolute border-0 bg-transparent p-0 focus:outline-none cursor-pointer"
                style={{
                  left: `${sticker.leftPct}%`,
                  top: `${sticker.topPct}%`,
                  width: `${sticker.widthPct}%`,
                  height: `${sticker.heightPct}%`,
                  zIndex: isHovered || isPopped ? 30 : 10 + idx,
                  transform: isPopped
                    ? `scale(1.24) rotate(${tiltDeg * 1.4}deg) translateY(-3%)`
                    : isHovered
                      ? `scale(1.16) rotate(${tiltDeg}deg) translateY(-2%)`
                      : 'scale(1) rotate(0deg) translateY(0%)',
                  filter: isHovered || isPopped
                    ? 'drop-shadow(0 12px 18px rgba(0, 0, 0, 0.36))'
                    : 'drop-shadow(0 0 0 rgba(0, 0, 0, 0))',
                  transition:
                    'transform 280ms cubic-bezier(0.34, 1.56, 0.64, 1), filter 260ms ease',
                }}
              >
                <img
                  src={sticker.src}
                  alt={sticker.labelCn}
                  draggable={false}
                  className="w-full h-full object-fill pointer-events-none select-none"
                />
                {/* Crisp subtle floating sticker label on hover */}
                <span
                  className="pointer-events-none absolute left-1/2 -bottom-[2.4cqw] -translate-x-1/2 whitespace-nowrap rounded-full px-[2cqw] py-[0.55cqw] font-medium tracking-wider shadow-md"
                  style={{
                    fontSize: '2.1cqw',
                    backgroundColor: 'rgba(16, 16, 18, 0.84)',
                    color: '#ffffff',
                    opacity: isHovered ? 1 : 0,
                    transform: isHovered
                      ? 'translate(-50%, 0) scale(1)'
                      : 'translate(-50%, 4px) scale(0.92)',
                    transition: 'opacity 180ms ease, transform 200ms ease',
                  }}
                >
                  {sticker.labelCn}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ==================== LOWER HALF: LIVE INTERACTIVE 2027 7-COLUMN CALENDAR ==================== */}
      <div
        className="relative w-full overflow-hidden flex flex-col"
        style={{
          height: `${lowerHeightPct}%`,
          backgroundColor: monthData.bgColor,
          paddingLeft: isSixWeeks ? '7.4cqw' : '7.7cqw',
          paddingRight: isSixWeeks ? '7.4cqw' : '7.7cqw',
          paddingTop: isSixWeeks ? '2.2cqw' : '2.3cqw',
          paddingBottom: isSixWeeks ? '2.6cqw' : '1.9cqw',
        }}
      >
        {/* Subtle matte paper grain matching the upper half */}
        <div className="poster-paper-grain pointer-events-none absolute inset-0" />

        {/* Giant Soft Rounded Background Numeral Watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center font-rounded font-extrabold leading-none"
          style={{
            color: monthData.watermarkColor,
            fontSize: isTwoDigitWm ? '42cqw' : '55cqw',
            letterSpacing: isTwoDigitWm ? '-0.04em' : '0',
            transform: 'translateY(3%)',
          }}
        >
          {monthData.watermarkText}
        </div>

        {/* Month Name (Left) & Year 2027 (Right) */}
        <div
          className="relative z-10 flex items-baseline justify-between font-editorial italic font-black tracking-tight leading-none"
          style={{
            color: monthData.accentColor,
            fontSize: '3.95cqw',
            marginBottom: isSixWeeks ? '1.6cqw' : '1.9cqw',
          }}
        >
          <span>{monthData.monthNameEn}</span>
          <span>{monthData.year}</span>
        </div>

        {/* 7-Column Circular Calendar Grid */}
        <div
          className="relative z-10 flex-1 grid grid-cols-7 items-center justify-items-center"
          style={{
            columnGap: isSixWeeks ? '2.5cqw' : '2.9cqw',
            rowGap: isSixWeeks ? '0.9cqw' : '1.1cqw',
          }}
        >
          {/* Row 0: Weekday Filled Circles */}
          {WEEKDAYS.map((wd, i) => (
            <div
              key={`wd-${i}`}
              className="w-full aspect-square rounded-full flex items-center justify-center font-editorial font-semibold transition-transform duration-200 hover:scale-110"
              style={{
                backgroundColor: monthData.accentColor,
                color: monthData.bgColor,
                fontSize: isSixWeeks ? '3.15cqw' : '3.45cqw',
                maxWidth: isSixWeeks ? '8.9cqw' : '9.6cqw',
              }}
            >
              {wd}
            </div>
          ))}

          {/* Rows 1..5 (or 1..6): Dates & Decorative Solid Circles */}
          {weeks.map((week, rIdx) => {
            const isLastOfSix = isSixWeeks && rIdx === 5;
            return week.map((day, cIdx) => {
              // On 6-row months (JAN, MAY, OCT), cols 5 & 6 of row 6 hold the editorial credit cleanly
              if (isLastOfSix && cIdx === 5) {
                return (
                  <div
                    key={`credit-${rIdx}-${cIdx}`}
                    className="col-span-2 w-full h-full flex flex-col items-end justify-center text-right pr-[0.4cqw]"
                    style={{
                      color: monthData.accentColor,
                    }}
                  >
                    <MelWordmark
                      style={{
                        width: '6.2cqw',
                        height: 'auto',
                        display: 'block',
                      }}
                    />
                    <span
                      className="font-editorial font-normal leading-none"
                      style={{
                        fontSize: '1.35cqw',
                        letterSpacing: '0.02em',
                        marginTop: '0.35cqw',
                      }}
                    >
                      MEL Design
                    </span>
                  </div>
                );
              }
              if (isLastOfSix && cIdx === 6) {
                return null;
              }

              // Empty decorative solid accent circle (signature reference style)
              if (day === 0) {
                return (
                  <div
                    key={`empty-${rIdx}-${cIdx}`}
                    className="w-full aspect-square rounded-full transition-transform duration-200 hover:scale-110"
                    style={{
                      backgroundColor: monthData.accentColor,
                      maxWidth: isSixWeeks ? '8.9cqw' : '9.6cqw',
                    }}
                  />
                );
              }

              const isSelected = selectedDay === day;
              const isHovered = interactive && hoveredDay === day;

              return (
                <button
                  key={`day-${day}`}
                  type="button"
                  disabled={!interactive}
                  aria-label={`2027年${monthData.month}月${day}日`}
                  onMouseEnter={() => interactive && setHoveredDay(day)}
                  onMouseLeave={() =>
                    interactive && setHoveredDay((curr) => (curr === day ? null : curr))
                  }
                  onPointerDown={(e) => {
                    if (interactive) e.stopPropagation();
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (interactive) onSelectDay?.(monthData.month, day);
                  }}
                  className="w-full aspect-square rounded-full flex items-center justify-center font-editorial focus:outline-none cursor-pointer"
                  style={{
                    maxWidth: isSixWeeks ? '8.9cqw' : '9.6cqw',
                    fontSize: isSixWeeks ? '3.0cqw' : '3.3cqw',
                    fontWeight: monthData.boldDates || isSelected || isHovered ? 600 : 500,
                    borderStyle: 'solid',
                    borderWidth: monthData.boldDates ? '0.28cqw' : '0.24cqw',
                    borderColor: monthData.accentColor,
                    backgroundColor: isSelected
                      ? monthData.accentColor
                      : isHovered
                        ? `${monthData.accentColor}26`
                        : 'transparent',
                    color: isSelected ? monthData.bgColor : monthData.accentColor,
                    transform: isHovered
                      ? 'scale(1.22)'
                      : isSelected
                        ? 'scale(1.08)'
                        : 'scale(1)',
                    boxShadow: isHovered
                      ? `0 4px 14px rgba(0, 0, 0, 0.18), 0 0 0 0.25cqw ${monthData.accentColor}40`
                      : 'none',
                    zIndex: isHovered ? 20 : isSelected ? 10 : 1,
                    transition:
                      'transform 240ms cubic-bezier(0.34, 1.56, 0.64, 1), background-color 180ms ease, color 180ms ease, box-shadow 200ms ease',
                  }}
                >
                  {day}
                </button>
              );
            });
          })}
        </div>

        {/* Bottom-right Editorial Credit for 5-row months */}
        {!isSixWeeks && (
          <div
            className="relative z-10 mt-[1.2cqw] flex flex-col items-end text-right pr-[0.4cqw]"
            style={{
              color: monthData.accentColor,
            }}
          >
            <MelWordmark
              style={{
                width: '5.8cqw',
                height: 'auto',
                display: 'block',
              }}
            />
            <span
              className="font-editorial font-normal leading-none"
              style={{
                fontSize: '1.32cqw',
                letterSpacing: '0.02em',
                marginTop: '0.3cqw',
              }}
            >
              MEL Design
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
