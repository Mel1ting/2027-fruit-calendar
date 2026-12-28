import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Volume2, VolumeX, X, Sparkles } from 'lucide-react';
import { CalendarDateInfo } from '../utils/calendar';
import { HolidayIcon } from './HolidayIcons';
import { HolidayInteractiveStage } from './HolidayStages';
import { CinnabarSeal, CornerFiligree } from './VintageOrnaments';

interface HolidayModalProps {
  dateInfo: CalendarDateInfo | null;
  isSimulatedToday: boolean;
  onSimulateToday: (dateInfo: CalendarDateInfo) => void;
  onClose: () => void;
}

export const HolidayModal: React.FC<HolidayModalProps> = ({
  dateInfo,
  isSimulatedToday,
  onSimulateToday,
  onClose,
}) => {
  const [soundEnabled, setSoundEnabled] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const holiday = dateInfo?.holiday;

  return (
    <AnimatePresence>
      {dateInfo && holiday && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
        >
          {/* Backdrop */}
          <div
            onClick={onClose}
            className="absolute inset-0 bg-[#151311]/50 backdrop-blur-[6px]"
          />

          {/* Vintage Collector's Interactive Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="relative z-10 w-full max-w-[660px] rounded-xl overflow-hidden almanac-double-frame"
            style={{
              backgroundColor: holiday.cardBgLight,
              borderColor: `${holiday.accentColor}66`,
            }}
          >
            {/* Corner ornaments */}
            <CornerFiligree
              className="pointer-events-none absolute top-2.5 left-2.5 w-5 h-5 opacity-45"
            />
            <CornerFiligree
              className="pointer-events-none absolute top-2.5 right-2.5 w-5 h-5 rotate-90 opacity-45"
            />
            <CornerFiligree
              className="pointer-events-none absolute bottom-2.5 right-2.5 w-5 h-5 rotate-180 opacity-45"
            />
            <CornerFiligree
              className="pointer-events-none absolute bottom-2.5 left-2.5 w-5 h-5 -rotate-90 opacity-45"
            />

            {/* Header */}
            <div className="flex items-center justify-between px-6 pt-5 pb-3 border-b border-black/10">
              <div className="flex items-center gap-3">
                <HolidayIcon id={holiday.id} className="w-10 h-10 shrink-0" />
                <div>
                  <div className="flex items-center gap-2">
                    <h2
                      className="text-xl font-serifCn font-medium tracking-wider"
                      style={{ color: holiday.accentColor }}
                    >
                      {holiday.nameCn}
                    </h2>
                    <CinnabarSeal char={holiday.sealChar} size="sm" />
                    <span className="font-display italic text-base text-[#5E574E]">
                      {holiday.nameEn}
                    </span>
                  </div>
                  <p className="text-[11px] tracking-[0.14em] text-[#7A7268] mt-0.5">
                    {dateInfo.year}年{dateInfo.month}月{dateInfo.day}日 · {dateInfo.lunarFullCn} ·{' '}
                    {holiday.badgeText}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setSoundEnabled((s) => !s)}
                  title={soundEnabled ? '关闭微拟音' : '开启互动微拟音'}
                  className="p-2 rounded-full text-[#5C554C] hover:bg-black/5 transition"
                >
                  {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="关闭"
                  className="p-2 rounded-full text-[#5C554C] hover:bg-black/5 transition"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Interactive Canvas / Stage */}
            <div className="px-6 pt-4">
              <div
                className="w-full h-[270px] sm:h-[300px] rounded-lg overflow-hidden shadow-inner border"
                style={{ borderColor: `${holiday.accentColor}38` }}
              >
                <HolidayInteractiveStage holiday={holiday} soundEnabled={soundEnabled} />
              </div>
              <div className="flex items-center justify-between mt-2.5 text-[11px] text-[#7A7268]">
                <span className="font-medium" style={{ color: holiday.accentColor }}>
                  {holiday.interactiveTitle}
                </span>
                <span>{holiday.interactiveHint}</span>
              </div>
            </div>

            {/* Footer Poetic Inscription & Dynamic App Icon Preview */}
            <div className="px-6 pt-4 pb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="font-serifCn text-sm sm:text-base text-[#2E2924] tracking-wider">
                  「{holiday.poemCn}」
                </p>
                <p className="font-display italic text-xs sm:text-sm text-[#766D62] mt-0.5">
                  {holiday.poemEn}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onSimulateToday(dateInfo)}
                className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs tracking-wider transition-all border"
                style={{
                  backgroundColor: isSimulatedToday ? holiday.accentColor : 'transparent',
                  color: isSimulatedToday ? '#FAF6EE' : holiday.accentColor,
                  borderColor: `${holiday.accentColor}77`,
                }}
              >
                <Sparkles className="w-3.5 h-3.5" />
                {isSimulatedToday ? '已切换为今日限定图标' : '模拟今日 · 换上节日App图标'}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
