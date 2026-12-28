import React from 'react';
import { HolidayIconId } from '../data/holidays';

interface HolidayIconProps {
  id: HolidayIconId;
  className?: string;
}

/**
 * Unified "Copperplate Engraving × Eastern Watercolor" SVG Holiday Icons.
 * Designed at 64x64 viewBox so they render razor-sharp from 28px badges to 140px feature cards.
 */
export const HolidayIcon: React.FC<HolidayIconProps> = ({ id, className = 'w-9 h-9' }) => {
  switch (id) {
    case 'new_year':
      // Antique Brass Astrolabe & Celestial Star
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-label="New Year Astrolabe">
          <defs>
            <linearGradient id="nyGold" x1="10" y1="8" x2="54" y2="56" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#E9C985" />
              <stop offset="50%" stopColor="#BA924F" />
              <stop offset="100%" stopColor="#85622C" />
            </linearGradient>
            <radialGradient id="nySky" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#355070" />
              <stop offset="100%" stopColor="#1D2D44" />
            </radialGradient>
          </defs>
          <circle cx="32" cy="34" r="21" fill="url(#nySky)" stroke="url(#nyGold)" strokeWidth="1.8" />
          <circle cx="32" cy="34" r="16.5" stroke="#E5C88B" strokeWidth="0.9" strokeDasharray="2 2.2" />
          <ellipse cx="32" cy="34" rx="20.5" ry="7.5" transform="rotate(-24 32 34)" stroke="#DFC07D" strokeWidth="1.1" />
          <ellipse cx="32" cy="34" rx="20.5" ry="7.5" transform="rotate(24 32 34)" stroke="#C6A05B" strokeWidth="0.9" opacity="0.75" />
          {/* Top hanging ring */}
          <circle cx="32" cy="9.5" r="3.5" stroke="url(#nyGold)" strokeWidth="1.6" />
          <path d="M32 13V15.5" stroke="url(#nyGold)" strokeWidth="1.6" />
          {/* Eight-point vintage star */}
          <path
            d="M32 20L34.4 30.8L45 34L34.4 37.2L32 48L29.6 37.2L19 34L29.6 30.8L32 20Z"
            fill="#F4DDA3"
            stroke="#87632E"
            strokeWidth="0.7"
          />
          <circle cx="32" cy="34" r="2.8" fill="#A8352B" stroke="#F8E7B9" strokeWidth="0.9" />
          <circle cx="21" cy="24" r="1.2" fill="#F4DDA3" />
          <circle cx="44" cy="26" r="1" fill="#F4DDA3" />
          <circle cx="42" cy="44" r="1.2" fill="#F4DDA3" />
        </svg>
      );

    case 'spring_festival':
      // Vintage Palace Lantern with Gold Filigree & Silk Tassel
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-label="Spring Festival Lantern">
          <defs>
            <radialGradient id="sfRed" cx="42%" cy="38%" r="60%">
              <stop offset="0%" stopColor="#E05A47" />
              <stop offset="65%" stopColor="#B83329" />
              <stop offset="100%" stopColor="#7D1E19" />
            </radialGradient>
            <linearGradient id="sfGold" x1="20" y1="10" x2="44" y2="54" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F4DC9A" />
              <stop offset="100%" stopColor="#B3853B" />
            </linearGradient>
          </defs>
          {/* Hanging cord */}
          <path d="M32 5V13" stroke="#8C632D" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="32" cy="7.5" r="2" fill="url(#sfGold)" />
          {/* Top & bottom caps */}
          <rect x="23" y="13" width="18" height="4" rx="1.5" fill="url(#sfGold)" stroke="#6B481B" strokeWidth="0.9" />
          <rect x="24" y="42" width="16" height="3.8" rx="1.5" fill="url(#sfGold)" stroke="#6B481B" strokeWidth="0.9" />
          {/* Lantern body */}
          <ellipse cx="32" cy="29.5" rx="17.5" ry="13.5" fill="url(#sfRed)" stroke="#5C1A15" strokeWidth="1.2" />
          {/* Gold curved ribs */}
          <ellipse cx="32" cy="29.5" rx="10.5" ry="13.2" stroke="#F0D088" strokeWidth="1" opacity="0.85" />
          <ellipse cx="32" cy="29.5" rx="4.2" ry="13.2" stroke="#F0D088" strokeWidth="0.9" opacity="0.7" />
          {/* Central gilded medallion */}
          <rect
            x="27.2"
            y="24.7"
            width="9.6"
            height="9.6"
            transform="rotate(45 32 29.5)"
            fill="#F6E2B0"
            stroke="#8A5E25"
            strokeWidth="1"
          />
          <circle cx="32" cy="29.5" r="2" fill="#B53328" />
          {/* Silk tassel */}
          <circle cx="32" cy="48" r="2.2" fill="url(#sfGold)" stroke="#6B481B" strokeWidth="0.8" />
          <path d="M32 50V59M29.2 50.5L27.5 58M34.8 50.5L36.5 58" stroke="#B83329" strokeWidth="1.4" strokeLinecap="round" />
          {/* Subtle festive sparkles */}
          <path d="M11 19L12.2 21.5L14.7 22.7L12.2 23.9L11 26.4L9.8 23.9L7.3 22.7L9.8 21.5Z" fill="#D4A857" />
          <circle cx="53" cy="18" r="1.4" fill="#D4A857" />
        </svg>
      );

    case 'lantern_festival':
      // Painted Silk Round Moon Lantern & Cloud Scroll
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-label="Lantern Festival">
          <defs>
            <radialGradient id="lfGlow" cx="50%" cy="45%" r="55%">
              <stop offset="0%" stopColor="#FFF4CC" />
              <stop offset="55%" stopColor="#F0BA6B" />
              <stop offset="100%" stopColor="#C96A34" />
            </radialGradient>
          </defs>
          <path d="M32 6V12" stroke="#7A5630" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="32" cy="29" r="16.5" fill="url(#lfGlow)" stroke="#6B3D20" strokeWidth="1.3" />
          <circle cx="32" cy="29" r="13" stroke="#FFF1C9" strokeWidth="0.9" strokeDasharray="2 2" />
          {/* Painted plum twig silhouette on silk */}
          <path d="M22 33C26 28 33 27 40 22" stroke="#6E3522" strokeWidth="1.2" strokeLinecap="round" />
          <circle cx="29" cy="27" r="2" fill="#C44133" />
          <circle cx="35" cy="24" r="1.6" fill="#C44133" />
          <circle cx="38" cy="28" r="1.5" fill="#C44133" />
          {/* Wooden finial & pendant */}
          <path d="M26 12.5H38" stroke="#6B3D20" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M27 45.5H37" stroke="#6B3D20" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M32 46V57M29 50L28 56M35 50L36 56" stroke="#C96A34" strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="32" cy="48.5" r="2" fill="#E6B85C" stroke="#6B3D20" strokeWidth="0.8" />
        </svg>
      );

    case 'valentines':
      // Copperplate Botanical Rose & Ribbon Seal
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-label="Valentine Rose">
          <defs>
            <radialGradient id="valRose" cx="45%" cy="38%" r="58%">
              <stop offset="0%" stopColor="#E6919B" />
              <stop offset="65%" stopColor="#B84B5B" />
              <stop offset="100%" stopColor="#7C2936" />
            </radialGradient>
          </defs>
          {/* Vintage oval frame */}
          <ellipse cx="32" cy="32" rx="22" ry="24" fill="#FCF5F5" stroke="#B07A82" strokeWidth="1.1" strokeDasharray="2 2" />
          {/* Stem & botanical leaves */}
          <path d="M32 35V53" stroke="#4D6B53" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M32 45C24 45 20 41 19 37C24 37 29 39 32 45Z" fill="#6D8F73" stroke="#364F3B" strokeWidth="1" />
          <path d="M32 43C40 42 44 38 45 34C40 34 35 37 32 43Z" fill="#7D9F83" stroke="#364F3B" strokeWidth="1" />
          {/* Layered copperplate rose */}
          <circle cx="32" cy="25" r="11" fill="url(#valRose)" stroke="#5E1D28" strokeWidth="1.1" />
          <path
            d="M27 25C27 21.5 30 19.5 33 20.5C36 21.5 36.5 25.5 33.5 28C30 30.5 25 28.5 24.5 24C24 19 29 16.5 34.5 17.5"
            stroke="#FADDE0"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
          {/* Silk ribbon bow */}
          <path d="M26 49C28.5 47 31 48 32 49C33 48 35.5 47 38 49" stroke="#C99B6B" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );

    case 'qingming':
      // Oiled-Paper Bamboo Umbrella & Willow Rain
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-label="Qingming Umbrella">
          <defs>
            <linearGradient id="qmCanopy" x1="12" y1="18" x2="52" y2="38" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#94B5A4" />
              <stop offset="55%" stopColor="#5D8773" />
              <stop offset="100%" stopColor="#3B5E4E" />
            </linearGradient>
          </defs>
          {/* Rain streaks */}
          <path d="M16 11L13 18M25 8L23 14M44 10L41 16M52 16L49 22" stroke="#7E9E90" strokeWidth="1.1" strokeLinecap="round" opacity="0.7" />
          {/* Umbrella canopy */}
          <path d="M10 35C14 19 50 19 54 35C48 33 43 35 39 35C35 33 29 33 25 35C21 35 16 33 10 35Z" fill="url(#qmCanopy)" stroke="#294236" strokeWidth="1.2" />
          {/* Bamboo ribs */}
          <path d="M32 21L21 34M32 21L32 34M32 21L43 34" stroke="#E5EFE9" strokeWidth="0.9" opacity="0.8" />
          {/* Finial & bamboo handle */}
          <path d="M32 18V21" stroke="#6E4E37" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M32 34V52C32 55 27 55 27 51.5" stroke="#6E4E37" strokeWidth="1.8" strokeLinecap="round" />
          {/* Falling apricot blossom petals */}
          <ellipse cx="47" cy="43" rx="2.4" ry="1.4" transform="rotate(-25 47 43)" fill="#DE9FA6" />
          <ellipse cx="18" cy="47" rx="2" ry="1.2" transform="rotate(20 18 47)" fill="#DE9FA6" />
          {/* Subtle water ripple */}
          <ellipse cx="33" cy="56" rx="14" ry="2.2" stroke="#7E9E90" strokeWidth="0.9" opacity="0.6" />
        </svg>
      );

    case 'dragon_boat':
      // Celadon Mugwort Leaves & Classical River Boat
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-label="Dragon Boat">
          <defs>
            <linearGradient id="dbHull" x1="12" y1="36" x2="54" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#D7B26B" />
              <stop offset="100%" stopColor="#8F6732" />
            </linearGradient>
          </defs>
          {/* Decorative river waves */}
          <path d="M9 48Q17 44 25 48T41 48T55 48" stroke="#538672" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M14 53Q23 50 32 53T50 53" stroke="#85AE9D" strokeWidth="1.1" strokeLinecap="round" />
          {/* Boat hull */}
          <path
            d="M11 35C18 41 46 41 53 33C55 31 53 38 47 43C40 46 24 46 17 43C12 40 9 36 11 35Z"
            fill="url(#dbHull)"
            stroke="#593E1B"
            strokeWidth="1.2"
          />
          {/* Sail / Mugwort leaf motif */}
          <path d="M31 39V14" stroke="#593E1B" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M31 15C41 20 44 29 41 36H31V15Z" fill="#5D927B" stroke="#284A3C" strokeWidth="1.1" />
          <path d="M31 21C24 24 21 30 23 36H31V21Z" fill="#E8DFCA" stroke="#593E1B" strokeWidth="1" />
          {/* Red silk streamer */}
          <path d="M31 14C27 12 24 14 21 12" stroke="#B53C32" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'qixi':
      // Celestial Star Chart & Twin Magpie Fan
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-label="Qixi Star Chart">
          <defs>
            <radialGradient id="qxNight" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#3B4E7A" />
              <stop offset="100%" stopColor="#172038" />
            </radialGradient>
          </defs>
          {/* Round Chinese silk fan frame */}
          <circle cx="32" cy="29" r="20" fill="url(#qxNight)" stroke="#C9A25B" strokeWidth="1.6" />
          <circle cx="32" cy="29" r="16.5" stroke="#E5C88B" strokeWidth="0.7" strokeDasharray="1.8 2.2" />
          {/* Milky way golden arc */}
          <path d="M16 40Q32 23 48 18" stroke="#E8C988" strokeWidth="1.2" strokeDasharray="2.5 2.5" />
          {/* Twin stars Altair & Vega */}
          <path d="M21 36L22.3 39L25.3 40.3L22.3 41.6L21 44.6L19.7 41.6L16.7 40.3L19.7 39Z" fill="#FCE7AF" />
          <path d="M43 17L44.6 20.6L48.2 22.2L44.6 23.8L43 27.4L41.4 23.8L37.8 22.2L41.4 20.6Z" fill="#FCE7AF" />
          {/* Delicate crescent moon */}
          <path d="M29 18.5A4.8 4.8 0 1 0 34.5 24A3.8 3.8 0 1 1 29 18.5Z" fill="#F0D28C" />
          {/* Fan handle & jade bead */}
          <path d="M32 49V58" stroke="#8F6732" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="32" cy="53" r="2" fill="#C9A25B" />
        </svg>
      );

    case 'mid_autumn':
      // Cloud-Framed Harvest Full Moon & Osmanthus
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-label="Mid-Autumn Moon">
          <defs>
            <radialGradient id="maMoon" cx="38%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#FFF6D6" />
              <stop offset="60%" stopColor="#F0C978" />
              <stop offset="100%" stopColor="#C49142" />
            </radialGradient>
            <radialGradient id="maSky" cx="50%" cy="50%" r="55%">
              <stop offset="0%" stopColor="#2A3E5C" />
              <stop offset="100%" stopColor="#141F30" />
            </radialGradient>
          </defs>
          <circle cx="32" cy="32" r="23" fill="url(#maSky)" stroke="#C9A25B" strokeWidth="1.5" />
          <circle cx="32" cy="29" r="14.5" fill="url(#maMoon)" stroke="#FFF2C6" strokeWidth="0.9" />
          {/* Subtle lunar crater wash */}
          <circle cx="27" cy="24" r="3.5" fill="#D4A352" opacity="0.28" />
          <circle cx="37" cy="32" r="4.5" fill="#C49142" opacity="0.22" />
          {/* Graceful auspicious cloud across lower moon */}
          <path
            d="M12 41C16 37 22 37 26 40C29 36 37 36 40 40C44 38 49 38 52 41"
            stroke="#F5DFAB"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M17 45C22 43 28 45 34 44C40 43 44 45 48 44"
            stroke="#C9A25B"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          {/* Tiny stars */}
          <circle cx="17" cy="19" r="1.1" fill="#F8E7B9" />
          <circle cx="48" cy="21" r="1.3" fill="#F8E7B9" />
        </svg>
      );

    case 'halloween':
      // Antique Brass Candle & Botanical Pumpkin
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-label="Halloween Pumpkin Lamp">
          <defs>
            <linearGradient id="hwPump" x1="16" y1="26" x2="48" y2="52" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#DF8348" />
              <stop offset="60%" stopColor="#B85628" />
              <stop offset="100%" stopColor="#7C3417" />
            </linearGradient>
          </defs>
          {/* Halo glow behind candle */}
          <circle cx="32" cy="18" r="10" fill="#F2CA74" opacity="0.25" />
          {/* Stem & curling vine */}
          <path d="M32 27C32 21 36 18 39 20" stroke="#536B46" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M34 25C39 22 44 25 43 29" stroke="#6B825C" strokeWidth="1.1" strokeLinecap="round" />
          {/* Pumpkin ribs */}
          <ellipse cx="22" cy="39" rx="9" ry="11.5" fill="url(#hwPump)" stroke="#4D210F" strokeWidth="1.1" />
          <ellipse cx="42" cy="39" rx="9" ry="11.5" fill="url(#hwPump)" stroke="#4D210F" strokeWidth="1.1" />
          <ellipse cx="32" cy="40" rx="10" ry="12.5" fill="url(#hwPump)" stroke="#4D210F" strokeWidth="1.2" />
          {/* Engraved golden starlight face */}
          <path d="M25 36L28.5 38L25 39.5Z" fill="#FFF1B8" />
          <path d="M39 36L35.5 38L39 39.5Z" fill="#FFF1B8" />
          <path d="M26 44Q32 48 38 44" stroke="#FFF1B8" strokeWidth="1.5" strokeLinecap="round" />
          {/* Vintage floating stars */}
          <path d="M15 18L16 20.5L18.5 21.5L16 22.5L15 25L14 22.5L11.5 21.5L14 20.5Z" fill="#D4A857" />
          <circle cx="49" cy="16" r="1.4" fill="#D4A857" />
        </svg>
      );

    case 'winter_solstice':
      // Ink Plum Blossom Branch & Frost Medallion
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-label="Winter Solstice Plum">
          <circle cx="32" cy="32" r="22" fill="#F4F6F8" stroke="#6C8294" strokeWidth="1.2" />
          <circle cx="32" cy="32" r="18.5" stroke="#B8C7D4" strokeWidth="0.8" strokeDasharray="2 2" />
          {/* Gnarled ink plum branch */}
          <path d="M13 46C22 40 31 35 49 20" stroke="#3B2E2A" strokeWidth="2.1" strokeLinecap="round" />
          <path d="M28 37C31 31 34 26 36 19" stroke="#3B2E2A" strokeWidth="1.3" strokeLinecap="round" />
          {/* Vermilion 5-petal plum blossoms */}
          <g transform="translate(38 28)">
            <circle cx="0" cy="-3.8" r="2.8" fill="#B83B37" />
            <circle cx="3.6" cy="-1.2" r="2.8" fill="#C94B47" />
            <circle cx="2.2" cy="3.1" r="2.8" fill="#B83B37" />
            <circle cx="-2.2" cy="3.1" r="2.8" fill="#C94B47" />
            <circle cx="-3.6" cy="-1.2" r="2.8" fill="#B83B37" />
            <circle cx="0" cy="0" r="1.6" fill="#F5D98E" />
          </g>
          <g transform="translate(24 39) scale(0.75)">
            <circle cx="0" cy="-3.6" r="2.6" fill="#C94B47" />
            <circle cx="3.4" cy="-1" r="2.6" fill="#B83B37" />
            <circle cx="2.1" cy="3" r="2.6" fill="#C94B47" />
            <circle cx="-2.1" cy="3" r="2.6" fill="#B83B37" />
            <circle cx="-3.4" cy="-1" r="2.6" fill="#C94B47" />
            <circle cx="0" cy="0" r="1.5" fill="#F5D98E" />
          </g>
          {/* Red buds */}
          <circle cx="36" cy="18" r="2.2" fill="#B83B37" />
          <circle cx="47" cy="21" r="1.8" fill="#C94B47" />
        </svg>
      );

    case 'christmas':
      // Antique Brass & Glass Snow Globe with Evergreen Pine
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-label="Christmas Snow Globe">
          <defs>
            <radialGradient id="xmGlass" cx="38%" cy="32%" r="65%">
              <stop offset="0%" stopColor="#3B6958" />
              <stop offset="60%" stopColor="#1E4033" />
              <stop offset="100%" stopColor="#12271F" />
            </radialGradient>
            <linearGradient id="xmBrass" x1="18" y1="45" x2="46" y2="57" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#E4C17B" />
              <stop offset="55%" stopColor="#A97F3E" />
              <stop offset="100%" stopColor="#725222" />
            </linearGradient>
          </defs>
          {/* Glass dome */}
          <circle cx="32" cy="29" r="19.5" fill="url(#xmGlass)" stroke="#D4B06A" strokeWidth="1.5" />
          {/* Snow ground inside dome */}
          <path d="M16 40Q32 35 48 40C44 45 38 48 32 48C26 48 20 45 16 40Z" fill="#EDF3F0" />
          {/* Evergreen pine tree */}
          <polygon points="32,16 23,31 41,31" fill="#467A60" stroke="#183326" strokeWidth="0.9" />
          <polygon points="32,23 20,39 44,39" fill="#376850" stroke="#183326" strokeWidth="0.9" />
          <rect x="30" y="38.5" width="4" height="3.5" fill="#7D5331" />
          {/* Gilded star topper */}
          <path d="M32 12L33.2 15L36.2 16L33.2 17L32 20L30.8 17L27.8 16L30.8 15Z" fill="#F8E09B" />
          {/* Tiny ornaments & snow */}
          <circle cx="28" cy="30" r="1.5" fill="#C9453B" />
          <circle cx="36" cy="34" r="1.5" fill="#F4D382" />
          <circle cx="22" cy="22" r="1.1" fill="#FFFFFF" opacity="0.85" />
          <circle cx="43" cy="24" r="1" fill="#FFFFFF" opacity="0.8" />
          <circle cx="41" cy="18" r="0.9" fill="#FFFFFF" opacity="0.7" />
          {/* Glass specular arc */}
          <path d="M18 22A16 16 0 0 1 28 13" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" opacity="0.35" />
          {/* Brass pedestal base */}
          <path d="M20 46H44L47 54H17L20 46Z" fill="url(#xmBrass)" stroke="#5C411A" strokeWidth="1.1" />
          <line x1="19" y1="50" x2="45" y2="50" stroke="#F6DF9E" strokeWidth="0.8" opacity="0.7" />
        </svg>
      );
  }
};
