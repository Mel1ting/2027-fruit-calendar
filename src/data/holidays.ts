export type HolidayIconId =
  | 'new_year'
  | 'spring_festival'
  | 'lantern_festival'
  | 'valentines'
  | 'qingming'
  | 'dragon_boat'
  | 'qixi'
  | 'mid_autumn'
  | 'halloween'
  | 'winter_solstice'
  | 'christmas';

export interface HolidayDefinition {
  id: HolidayIconId;
  nameCn: string;
  nameEn: string;
  sealChar: string; // Single character for cinnabar seal
  origin: 'eastern' | 'western' | 'both';
  match:
    | { type: 'solar'; month: number; day: number }
    | { type: 'lunar'; month: number; day: number }
    | { type: 'solarTerm'; term: string };
  accentColor: string;
  secondaryColor: string;
  cardBgDark: string;
  cardBgLight: string;
  poemCn: string;
  poemEn: string;
  interactiveTitle: string;
  interactiveHint: string;
  badgeText: string;
}

export const HOLIDAYS: HolidayDefinition[] = [
  {
    id: 'new_year',
    nameCn: '元旦',
    nameEn: "New Year's Day",
    sealChar: '元',
    origin: 'both',
    match: { type: 'solar', month: 1, day: 1 },
    accentColor: '#A67C46',
    secondaryColor: '#364F6B',
    cardBgDark: '#1A2431',
    cardBgLight: '#F7F3E9',
    poemCn: '历添新岁月，春满旧山河。',
    poemEn: 'A fresh page turns beneath winter stars.',
    interactiveTitle: '岁首鎏金签 · Gilded Fortune',
    interactiveHint: '用鼠标轻刮金箔，或点击转动星盘抽取新年一签',
    badgeText: '岁首 · 新历启封',
  },
  {
    id: 'spring_festival',
    nameCn: '春节',
    nameEn: 'Spring Festival',
    sealChar: '春',
    origin: 'eastern',
    match: { type: 'lunar', month: 1, day: 1 },
    accentColor: '#B5382E',
    secondaryColor: '#D4A857',
    cardBgDark: '#1D1112',
    cardBgLight: '#FAF2EC',
    poemCn: '爆竹声中一岁除，春风送暖入屠苏。',
    poemEn: 'Lanterns glow crimson against the winter midnight.',
    interactiveTitle: '岁朝烟花夜 · Midnight Fireworks',
    interactiveHint: '点击或轻划夜空，燃放古铜鎏金烟花',
    badgeText: '正月初一 · 岁朝',
  },
  {
    id: 'lantern_festival',
    nameCn: '元宵',
    nameEn: 'Lantern Festival',
    sealChar: '宵',
    origin: 'eastern',
    match: { type: 'lunar', month: 1, day: 15 },
    accentColor: '#C46334',
    secondaryColor: '#E3B45A',
    cardBgDark: '#1B1622',
    cardBgLight: '#FBF4EC',
    poemCn: '东风夜放花千树，更吹落、星如雨。',
    poemEn: 'Silk lanterns sway like drifting constellations.',
    interactiveTitle: '上元灯谜录 · Silk Lanterns',
    interactiveHint: '点击悬灯点亮烛火，轻触灯笺揭晓灯谜',
    badgeText: '正月十五 · 上元',
  },
  {
    id: 'valentines',
    nameCn: '情人节',
    nameEn: "Valentine's Day",
    sealChar: '笺',
    origin: 'western',
    match: { type: 'solar', month: 2, day: 14 },
    accentColor: '#A14653',
    secondaryColor: '#C99B6B',
    cardBgDark: '#26171C',
    cardBgLight: '#FCF5F5',
    poemCn: '山有木兮木有枝，寄君一枝铜版花。',
    poemEn: 'Sealed in wax, pressed between vintage pages.',
    interactiveTitle: '火漆玫瑰笺 · Botanical Wax Seal',
    interactiveHint: '点击火漆印启封信笺，移动指针令花瓣随风轻舞',
    badgeText: '二月十四 · 花笺',
  },
  {
    id: 'qingming',
    nameCn: '清明',
    nameEn: 'Qingming Festival',
    sealChar: '清',
    origin: 'eastern',
    match: { type: 'solarTerm', term: '清明' },
    accentColor: '#4E7A65',
    secondaryColor: '#8B9A82',
    cardBgDark: '#162421',
    cardBgLight: '#F2F6F3',
    poemCn: '清明时节雨纷纷，一池春水漾杏花。',
    poemEn: 'Fine spring rain inscribes rings on celadon water.',
    interactiveTitle: '杏花微雨池 · Spring Rain Pond',
    interactiveHint: '轻点或划过青瓷水面，激起细雨涟漪与飘落杏花',
    badgeText: '仲春 · 清明雨',
  },
  {
    id: 'dragon_boat',
    nameCn: '端午',
    nameEn: 'Dragon Boat Festival',
    sealChar: '午',
    origin: 'eastern',
    match: { type: 'lunar', month: 5, day: 5 },
    accentColor: '#3B6E5C',
    secondaryColor: '#B5894B',
    cardBgDark: '#142420',
    cardBgLight: '#F1F6F3',
    poemCn: '菖蒲青映水，兰舟泛清波。',
    poemEn: 'Mugwort scent drifts over emerald summer currents.',
    interactiveTitle: '清波兰舟渡 · Emerald Currents',
    interactiveHint: '滑动水面拨动碧波，引导一叶兰舟轻渡',
    badgeText: '五月初五 · 端阳',
  },
  {
    id: 'qixi',
    nameCn: '七夕',
    nameEn: 'Qixi Festival',
    sealChar: '夕',
    origin: 'eastern',
    match: { type: 'lunar', month: 7, day: 7 },
    accentColor: '#4B5E8C',
    secondaryColor: '#D6AE66',
    cardBgDark: '#111829',
    cardBgLight: '#F2F4F9',
    poemCn: '银烛秋光冷画屏，天阶夜色凉如水。',
    poemEn: 'Two distant stars linked by golden celestial lines.',
    interactiveTitle: '古典星图夜 · Celestial Star Chart',
    interactiveHint: '移动指针点亮星宿，点击夜空在牛郎织女间织就金丝',
    badgeText: '七月初七 · 乞巧',
  },
  {
    id: 'mid_autumn',
    nameCn: '中秋',
    nameEn: 'Mid-Autumn Festival',
    sealChar: '秋',
    origin: 'eastern',
    match: { type: 'lunar', month: 8, day: 15 },
    accentColor: '#BA853A',
    secondaryColor: '#364A63',
    cardBgDark: '#131C2B',
    cardBgLight: '#FAF5EC',
    poemCn: '海上生明月，天涯共此时。',
    poemEn: 'A luminous harvest moon suspended in indigo silk.',
    interactiveTitle: '桂影放天灯 · Moon & Sky Lanterns',
    interactiveHint: '点击夜空放飞孔明灯，移动鼠标感受满月微光流转',
    badgeText: '八月十五 · 团圆',
  },
  {
    id: 'halloween',
    nameCn: '万圣夜',
    nameEn: "All Hallows' Eve",
    sealChar: '夜',
    origin: 'western',
    match: { type: 'solar', month: 10, day: 31 },
    accentColor: '#BA6536',
    secondaryColor: '#6C5478',
    cardBgDark: '#18131A',
    cardBgLight: '#F8F2EE',
    poemCn: '黄铜提灯照秋雾，铜版蝶影入深宵。',
    poemEn: 'A warm brass candle reveals secrets in the engraving.',
    interactiveTitle: '古堡提灯夜 · Candlelit Engraving',
    interactiveHint: '移动黄铜烛光探索暗夜铜版画，点击唤醒漂浮星火',
    badgeText: '十月三十一 · 烛夜',
  },
  {
    id: 'winter_solstice',
    nameCn: '冬至',
    nameEn: 'Winter Solstice',
    sealChar: '至',
    origin: 'eastern',
    match: { type: 'solarTerm', term: '冬至' },
    accentColor: '#9E3E3B',
    secondaryColor: '#486073',
    cardBgDark: '#1A2029',
    cardBgLight: '#F4F5F7',
    poemCn: '数九消寒梅初绽，一阳来复暖炉边。',
    poemEn: 'Nine-nine plum blossoms painted red against the frost.',
    interactiveTitle: '九九消寒图 · Plum Blossom Almanac',
    interactiveHint: '点击墨枝上的素梅花苞，逐朵点染朱砂祈迎春暖',
    badgeText: '冬至 · 一阳生',
  },
  {
    id: 'christmas',
    nameCn: '圣诞节',
    nameEn: 'Christmas Day',
    sealChar: '圣',
    origin: 'western',
    match: { type: 'solar', month: 12, day: 25 },
    accentColor: '#2E5B47',
    secondaryColor: '#A83B33',
    cardBgDark: '#13221C',
    cardBgLight: '#F3F7F4',
    poemCn: '松枝垂星雪，玻璃球里藏暖冬。',
    poemEn: 'Shake the antique glass globe to wake the winter snow.',
    interactiveTitle: '冬日玻璃雪花球 · Antique Snow Globe',
    interactiveHint: '晃动鼠标或点击玻璃球，令细雪在暖光松树间纷飞',
    badgeText: '十二月廿五 · 松雪',
  },
];

export const HOLIDAY_MAP: Record<HolidayIconId, HolidayDefinition> = HOLIDAYS.reduce(
  (acc, h) => {
    acc[h.id] = h;
    return acc;
  },
  {} as Record<HolidayIconId, HolidayDefinition>
);
