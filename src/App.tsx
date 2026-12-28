import React, { useMemo, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { Solar } from 'lunar-javascript';
import { FRUIT_CALENDAR_2027, StickerLayer } from './data/fruitCalendarData';
import { BookFlipStage } from './components/BookFlipStage';
import { unlockPageTurnAudio } from './utils/pageTurnSound';

const WEEKDAY_CN = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];

export default function App() {
  const [currentIndex, setCurrentIndex] = useState<number>(0); // Starts at January 2027
  const [selectedDate, setSelectedDate] = useState<{ month: number; day: number } | null>(null);
  const [hoveredSticker, setHoveredSticker] = useState<StickerLayer | null>(null);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  const activeMonth = FRUIT_CALENDAR_2027[currentIndex];

  const selectedDateLabel = useMemo(() => {
    if (!selectedDate) return null;
    try {
      const solar = Solar.fromYmd(2027, selectedDate.month, selectedDate.day);
      const lunar = solar.getLunar();
      const dow = new Date(2027, selectedDate.month - 1, selectedDate.day).getDay();
      const jieQi = lunar.getJieQi();
      return `2027年${selectedDate.month}月${selectedDate.day}日 · ${WEEKDAY_CN[dow]} · 农历${lunar.getMonthInChinese()}月${lunar.getDayInChinese()}${jieQi ? ` · ${jieQi}` : ''}`;
    } catch {
      return `2027年${selectedDate.month}月${selectedDate.day}日`;
    }
  }, [selectedDate]);

  const handleSelectDay = (month: number, day: number) => {
    setSelectedDate((prev) =>
      prev && prev.month === month && prev.day === day ? null : { month, day }
    );
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-between overflow-hidden bg-[#0c0c0f] text-white py-5 px-3">
      {/* Subtle Dynamic Studio Ambient Glow tinted by current month's fruit poster */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 transition-all duration-700 ease-out"
        style={{
          background: `
            radial-gradient(ellipse 52% 48% at 50% 44%, ${activeMonth.bgColor}33 0%, transparent 72%),
            radial-gradient(ellipse 35% 30% at 50% 80%, ${activeMonth.accentColor}14 0%, transparent 70%)
          `,
        }}
      />

      {/* Minimal Gallery Header */}
      <header className="relative z-20 w-full max-w-[920px] flex items-center justify-between px-3 sm:px-6 mb-2">
        <div className="flex items-baseline gap-2.5">
          <span className="font-editorial italic font-extrabold text-sm sm:text-base tracking-wider text-white/95">
            2027 FRUIT CALENDAR
          </span>
          <span className="hidden sm:inline text-xs text-white/45 tracking-widest">
            MEL DESIGN · 12 MONTHS EDITION
          </span>
        </div>

        {/* Live micro status pill + sound toggle */}
        <div className="h-6 flex items-center gap-2">
          {hoveredSticker ? (
            <span
              className="text-[11px] px-2.5 py-0.5 rounded-full border transition-all duration-200"
              style={{
                borderColor: `${activeMonth.accentColor}66`,
                backgroundColor: `${activeMonth.bgColor}44`,
                color: '#fff',
              }}
            >
              贴纸 · {hoveredSticker.labelCn} ({hoveredSticker.labelEn})
            </span>
          ) : selectedDateLabel ? (
            <button
              type="button"
              onClick={() => setSelectedDate(null)}
              className="text-[11px] px-2.5 py-0.5 rounded-full border border-white/15 bg-white/[0.07] text-white/85 hover:bg-white/15 transition cursor-pointer"
              title="点击取消选中"
            >
              {selectedDateLabel}
            </button>
          ) : (
            <span className="text-[11px] text-white/50 tracking-wider">
              {activeMonth.monthNameCn} · {activeMonth.fruitCn}
            </span>
          )}

          <button
            type="button"
            onClick={() => {
              unlockPageTurnAudio();
              setSoundEnabled((v) => !v);
            }}
            aria-label={soundEnabled ? '关闭翻页音效' : '开启翻页音效'}
            title={soundEnabled ? '翻页音效：开（点击静音）' : '翻页音效：关（点击开启）'}
            className="flex items-center justify-center w-6 h-6 rounded-full border border-white/15 bg-white/[0.06] text-white/75 hover:bg-white/15 hover:text-white transition cursor-pointer"
          >
            {soundEnabled ? (
              <Volume2 className="w-3.5 h-3.5" />
            ) : (
              <VolumeX className="w-3.5 h-3.5 text-white/40" />
            )}
          </button>
        </div>
      </header>

      {/* Center Interactive Diagonal Corner-Peel Calendar Stage */}
      <main className="relative z-10 flex-1 w-full flex items-center justify-center pt-4 pb-2">
        <BookFlipStage
          months={FRUIT_CALENDAR_2027}
          currentIndex={currentIndex}
          selectedDate={selectedDate}
          soundEnabled={soundEnabled}
          onChangeIndex={(nextIdx) => {
            setCurrentIndex(nextIdx);
          }}
          onSelectDay={handleSelectDay}
          onHoverSticker={setHoveredSticker}
        />
      </main>
    </div>
  );
}
