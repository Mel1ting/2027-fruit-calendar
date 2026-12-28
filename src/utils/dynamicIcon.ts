import { CalendarDateInfo } from './calendar';
import { getMonthTheme } from '../data/seasons';
import { HolidayIconId } from '../data/holidays';

function getHolidayFaviconInnerSvg(id: HolidayIconId): string {
  switch (id) {
    case 'new_year':
      return `
        <rect x="3" y="3" width="58" height="58" rx="14" fill="#1E2B3A" stroke="#D4AF6A" stroke-width="2.5"/>
        <circle cx="32" cy="32" r="19" fill="none" stroke="#E8C988" stroke-width="1.8"/>
        <circle cx="32" cy="32" r="13" fill="none" stroke="#D4AF6A" stroke-width="1.2" stroke-dasharray="2.5 2"/>
        <path d="M32 9 L35 28 L55 32 L35 36 L32 55 L29 36 L9 32 L29 28 Z" fill="#F2D794"/>
        <circle cx="32" cy="32" r="3.5" fill="#A8352B"/>
      `;
    case 'spring_festival':
      return `
        <rect x="3" y="3" width="58" height="58" rx="14" fill="#8E241E" stroke="#E5C073" stroke-width="2.5"/>
        <line x1="32" y1="8" x2="32" y2="15" stroke="#F0D088" stroke-width="2"/>
        <rect x="24" y="14" width="16" height="4" rx="1.5" fill="#E5C073"/>
        <ellipse cx="32" cy="32" rx="16" ry="15" fill="#C93A2E" stroke="#F0D088" stroke-width="2"/>
        <ellipse cx="32" cy="32" rx="8" ry="15" fill="none" stroke="#F0D088" stroke-width="1.2"/>
        <rect x="25" y="46" width="14" height="3.5" rx="1.5" fill="#E5C073"/>
        <line x1="32" y1="50" x2="32" y2="57" stroke="#F0D088" stroke-width="2.2"/>
      `;
    case 'lantern_festival':
      return `
        <rect x="3" y="3" width="58" height="58" rx="14" fill="#231B2E" stroke="#E5B763" stroke-width="2.5"/>
        <circle cx="32" cy="30" r="16" fill="#D97236" stroke="#F6D58E" stroke-width="2"/>
        <circle cx="32" cy="30" r="9" fill="#FCE2A6" opacity="0.85"/>
        <path d="M26 47 L38 47 M32 47 L32 56" stroke="#F6D58E" stroke-width="2.2" stroke-linecap="round"/>
      `;
    case 'valentines':
      return `
        <rect x="3" y="3" width="58" height="58" rx="14" fill="#FAF0EE" stroke="#A64655" stroke-width="2.5"/>
        <circle cx="32" cy="32" r="20" fill="#B04352"/>
        <circle cx="32" cy="32" r="15" fill="none" stroke="#F7D9DC" stroke-width="1.3" stroke-dasharray="2 2"/>
        <path d="M32 41 C24 35 20 29 23 24 C26 20 30 22 32 25 C34 22 38 20 41 24 C44 29 40 35 32 41 Z" fill="#FBE8E8"/>
      `;
    case 'qingming':
      return `
        <rect x="3" y="3" width="58" height="58" rx="14" fill="#EAF2EE" stroke="#4D7A65" stroke-width="2.5"/>
        <path d="M12 36 C16 20 48 20 52 36 Z" fill="#5D8C75" stroke="#2D4A3C" stroke-width="1.8"/>
        <path d="M32 22 L32 51 C32 54 27 54 27 51" fill="none" stroke="#6E4E37" stroke-width="2.2" stroke-linecap="round"/>
        <circle cx="20" cy="18" r="1.8" fill="#4D7A65"/>
        <circle cx="46" cy="16" r="1.6" fill="#4D7A65"/>
      `;
    case 'dragon_boat':
      return `
        <rect x="3" y="3" width="58" height="58" rx="14" fill="#1B362D" stroke="#C8A262" stroke-width="2.5"/>
        <path d="M10 38 Q32 48 54 36 L48 44 Q32 51 16 44 Z" fill="#D4AF6A"/>
        <path d="M22 36 L34 16 L40 36 Z" fill="#6AA88B" stroke="#E8D3A2" stroke-width="1.5"/>
        <path d="M12 49 Q22 45 32 49 T52 49" fill="none" stroke="#8CC2A8" stroke-width="2"/>
      `;
    case 'qixi':
      return `
        <rect x="3" y="3" width="58" height="58" rx="14" fill="#17223B" stroke="#D9B36C" stroke-width="2.5"/>
        <path d="M14 48 Q32 20 50 16" fill="none" stroke="#E5C88B" stroke-width="1.6" stroke-dasharray="3 2.5"/>
        <circle cx="19" cy="41" r="5" fill="#F8E2A8"/>
        <circle cx="45" cy="21" r="6" fill="#F8E2A8"/>
        <circle cx="32" cy="31" r="2.2" fill="#FFFFFF"/>
      `;
    case 'mid_autumn':
      return `
        <rect x="3" y="3" width="58" height="58" rx="14" fill="#18253B" stroke="#DFB86B" stroke-width="2.5"/>
        <circle cx="32" cy="30" r="16" fill="#F2CE7E"/>
        <circle cx="32" cy="30" r="16" fill="none" stroke="#FFF1C2" stroke-width="1.2"/>
        <path d="M12 43 Q24 38 34 43 T54 42" fill="none" stroke="#D4AF6A" stroke-width="2.5" stroke-linecap="round"/>
      `;
    case 'halloween':
      return `
        <rect x="3" y="3" width="58" height="58" rx="14" fill="#211824" stroke="#D47B42" stroke-width="2.5"/>
        <ellipse cx="32" cy="36" rx="17" ry="13" fill="#C9642E" stroke="#F0B078" stroke-width="1.6"/>
        <path d="M32 23 C33 17 37 15 39 17" fill="none" stroke="#7A9163" stroke-width="2.8" stroke-linecap="round"/>
        <polygon points="24,33 28,33 26,29" fill="#FFF0B8"/>
        <polygon points="36,33 40,33 38,29" fill="#FFF0B8"/>
        <path d="M24 40 Q32 45 40 40" fill="none" stroke="#FFF0B8" stroke-width="2" stroke-linecap="round"/>
      `;
    case 'winter_solstice':
      return `
        <rect x="3" y="3" width="58" height="58" rx="14" fill="#F3F5F7" stroke="#536B7E" stroke-width="2.5"/>
        <path d="M12 48 Q28 36 50 18" fill="none" stroke="#3D312C" stroke-width="2.6" stroke-linecap="round"/>
        <circle cx="38" cy="28" r="7" fill="#B53D39"/>
        <circle cx="38" cy="28" r="2" fill="#F6D58E"/>
        <circle cx="24" cy="38" r="5" fill="#C95651"/>
        <circle cx="46" cy="21" r="4" fill="#B53D39"/>
      `;
    case 'christmas':
      return `
        <rect x="3" y="3" width="58" height="58" rx="14" fill="#1C3B2E" stroke="#D9B56C" stroke-width="2.5"/>
        <polygon points="32,12 18,44 46,44" fill="#3B6E55" stroke="#E5C88B" stroke-width="1.6"/>
        <rect x="29" y="44" width="6" height="7" fill="#9E6B43"/>
        <circle cx="32" cy="13" r="4" fill="#F6D98B"/>
        <circle cx="27" cy="31" r="2.2" fill="#C4453B"/>
        <circle cx="37" cy="36" r="2.2" fill="#F6D98B"/>
      `;
  }
}

export function buildDynamicFaviconSvg(dateInfo: CalendarDateInfo): string {
  if (dateInfo.holiday) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${getHolidayFaviconInnerSvg(
      dateInfo.holiday.id
    )}</svg>`;
  }

  const theme = getMonthTheme(dateInfo.month);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
    <rect x="3" y="3" width="58" height="58" rx="14" fill="${theme.bgCard}" stroke="${theme.accent}" stroke-width="3"/>
    <rect x="8" y="8" width="48" height="48" rx="9" fill="none" stroke="${theme.borderStrong}" stroke-width="1.2"/>
    <rect x="10" y="10" width="44" height="12" rx="4" fill="${theme.accent}"/>
    <text x="32" y="19" text-anchor="middle" font-family="Georgia, serif" font-size="8.5" letter-spacing="1" fill="#FAF8F3">${theme.enShort}</text>
    <text x="32" y="46" text-anchor="middle" font-family="Georgia, serif" font-weight="600" font-size="25" fill="${theme.inkPrimary}">${dateInfo.day}</text>
    <circle cx="49" cy="49" r="3" fill="#A8352B"/>
  </svg>`;
}

export function applyDynamicBrowserIcon(dateInfo: CalendarDateInfo): void {
  const svg = buildDynamicFaviconSvg(dateInfo);
  const encoded = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;

  let link = document.querySelector<HTMLLinkElement>("link[rel*='icon']");
  if (!link) {
    link = document.createElement('link');
    link.rel = 'icon';
    link.type = 'image/svg+xml';
    document.head.appendChild(link);
  }
  link.href = encoded;

  const theme = getMonthTheme(dateInfo.month);
  if (dateInfo.holiday) {
    document.title = `${dateInfo.holiday.nameCn} · ${dateInfo.holiday.nameEn} | 岁时历书`;
  } else {
    document.title = `${dateInfo.month}月${dateInfo.day}日 · ${theme.cnTraditional} | 岁时历书`;
  }
}
