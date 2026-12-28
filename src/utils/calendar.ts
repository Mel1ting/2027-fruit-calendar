import { Solar } from 'lunar-javascript';
import { HOLIDAYS, HolidayDefinition } from '../data/holidays';

export interface CalendarDateInfo {
  year: number;
  month: number; // 1-12
  day: number; // 1-31
  dateKey: string; // YYYY-MM-DD
  weekday: number; // 0 (Sun) - 6 (Sat)
  weekdayEn: string;
  weekdayShortEn: string;
  weekdayCn: string;
  lunarMonthCn: string; // 正月, 二月...
  lunarDayCn: string; // 初一, 十五...
  lunarFullCn: string; // 农历腊月初二
  ganZhiYear: string; // 丙午年
  zodiac: string; // 马
  solarTerm: string; // 清明 / 冬至 / ''
  holiday: HolidayDefinition | null;
  isCurrentMonth?: boolean;
}

const WEEKDAYS_EN = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

const WEEKDAYS_SHORT_EN = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
const WEEKDAYS_CN = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];

export function formatDateKey(year: number, month: number, day: number): string {
  const m = String(month).padStart(2, '0');
  const d = String(day).padStart(2, '0');
  return `${year}-${m}-${d}`;
}

export function matchHoliday(
  month: number,
  day: number,
  lunarMonth: number,
  lunarDay: number,
  solarTerm: string
): HolidayDefinition | null {
  for (const h of HOLIDAYS) {
    if (h.match.type === 'solar' && h.match.month === month && h.match.day === day) {
      return h;
    }
    if (
      h.match.type === 'lunar' &&
      Math.abs(lunarMonth) === h.match.month &&
      lunarMonth > 0 &&
      lunarDay === h.match.day
    ) {
      return h;
    }
    if (h.match.type === 'solarTerm' && solarTerm === h.match.term) {
      return h;
    }
  }
  return null;
}

export function getCalendarDateInfo(
  year: number,
  month: number,
  day: number,
  isCurrentMonth = true
): CalendarDateInfo {
  const solar = Solar.fromYmd(year, month, day);
  const lunar = solar.getLunar();
  const weekday = solar.getWeek(); // 0=Sun..6=Sat
  const solarTerm = lunar.getJieQi() || '';
  const lunarMonthNum = lunar.getMonth();
  const lunarDayNum = lunar.getDay();
  const lunarMonthCn = `${lunar.getMonthInChinese()}月`;
  const lunarDayCn = lunar.getDayInChinese();
  const holiday = matchHoliday(month, day, lunarMonthNum, lunarDayNum, solarTerm);

  return {
    year,
    month,
    day,
    dateKey: formatDateKey(year, month, day),
    weekday,
    weekdayEn: WEEKDAYS_EN[weekday],
    weekdayShortEn: WEEKDAYS_SHORT_EN[weekday],
    weekdayCn: WEEKDAYS_CN[weekday],
    lunarMonthCn,
    lunarDayCn,
    lunarFullCn: `${lunarMonthCn}${lunarDayCn}`,
    ganZhiYear: `${lunar.getYearInGanZhi()}年`,
    zodiac: lunar.getYearShengXiao(),
    solarTerm,
    holiday,
    isCurrentMonth,
  };
}

export function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month, 0).getDate();
}

export function buildMonthGrid(year: number, month: number): CalendarDateInfo[] {
  const firstDayOfWeek = new Date(year, month - 1, 1).getDay(); // 0=Sun
  const daysInMonth = getDaysInMonth(year, month);

  const prevMonth = month === 1 ? 12 : month - 1;
  const prevYear = month === 1 ? year - 1 : year;
  const daysInPrevMonth = getDaysInMonth(prevYear, prevMonth);

  const nextMonth = month === 12 ? 1 : month + 1;
  const nextYear = month === 12 ? year + 1 : year;

  const cells: CalendarDateInfo[] = [];

  for (let i = firstDayOfWeek - 1; i >= 0; i--) {
    cells.push(getCalendarDateInfo(prevYear, prevMonth, daysInPrevMonth - i, false));
  }

  for (let d = 1; d <= daysInMonth; d++) {
    cells.push(getCalendarDateInfo(year, month, d, true));
  }

  const totalCells = cells.length <= 35 ? 35 : 42;
  let nextDay = 1;
  while (cells.length < totalCells) {
    cells.push(getCalendarDateInfo(nextYear, nextMonth, nextDay, false));
    nextDay++;
  }

  return cells;
}

export function addDays(
  year: number,
  month: number,
  day: number,
  delta: number
): { year: number; month: number; day: number } {
  const d = new Date(year, month - 1, day + delta);
  return {
    year: d.getFullYear(),
    month: d.getMonth() + 1,
    day: d.getDate(),
  };
}

export function getHolidaysForYear(year: number): Array<{
  holiday: HolidayDefinition;
  date: CalendarDateInfo;
}> {
  const results: Array<{ holiday: HolidayDefinition; date: CalendarDateInfo }> = [];
  const seen = new Set<string>();

  for (let m = 1; m <= 12; m++) {
    const dim = getDaysInMonth(year, m);
    for (let d = 1; d <= dim; d++) {
      const info = getCalendarDateInfo(year, m, d, true);
      if (info.holiday && !seen.has(info.holiday.id)) {
        seen.add(info.holiday.id);
        results.push({ holiday: info.holiday, date: info });
      }
    }
  }
  return results;
}
