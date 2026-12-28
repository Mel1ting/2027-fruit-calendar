import React from 'react';

interface MelWordmarkProps {
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Custom hand-lettered vintage pointed-brush calligraphic wordmark for "MEL".
 * Crafted to match the ~16° slant, rich thick-thin nib contrast, connected baseline
 * flow, and organic editorial warmth of the original vintage poster lettering.
 * Uses `fill="currentColor"` so it automatically inherits each month's accentColor.
 */
export const MelWordmark: React.FC<MelWordmarkProps> = ({ className, style }) => {
  return (
    <svg
      viewBox="0 0 266 114"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
      aria-hidden="true"
      focusable="false"
    >
      {/* M: three rich slanted brush downstrokes linked by crisp rising hairlines */}
      <path
        fill="currentColor"
        d="
          M 25.0 30.8
          C 30.0 21.8, 38.0 17.2, 44.0 18.8
          C 48.0 19.9, 48.8 24.0, 46.4 30.8
          L 28.4 83.4
          C 26.8 87.8, 24.8 91.6, 22.0 93.8
          C 18.2 96.8, 12.6 96.2, 10.2 92.8
          C 8.4 90.2, 8.8 86.0, 10.8 80.8
          L 30.8 28.8
          C 28.0 31.2, 24.8 35.4, 22.2 40.2
          C 20.8 42.6, 18.2 42.0, 19.0 39.0
          C 20.2 35.2, 22.4 33.2, 25.0 30.8
          Z
        "
      />
      {/* M first rising hairline + second thick downstroke */}
      <path
        fill="currentColor"
        d="
          M 23.2 87.0
          C 37.0 62.2, 53.8 37.2, 69.6 19.8
          C 73.0 16.2, 77.8 16.8, 79.8 20.0
          C 81.6 23.0, 80.8 28.0, 78.6 34.0
          L 61.8 83.2
          C 60.0 88.2, 56.8 94.0, 51.4 95.2
          C 46.6 96.2, 43.0 92.8, 43.8 87.0
          C 44.4 82.8, 46.2 77.6, 48.4 71.8
          L 64.2 29.0
          C 51.2 44.8, 37.8 66.6, 26.4 88.6
          C 25.0 91.2, 21.6 89.8, 23.2 87.0
          Z
        "
      />
      {/* M second rising hairline + third thick downstroke flowing smoothly into E */}
      <path
        fill="currentColor"
        d="
          M 55.6 87.6
          C 70.0 62.4, 86.8 37.8, 103.4 19.6
          C 106.8 16.0, 111.8 16.4, 114.0 19.6
          C 116.0 22.6, 115.2 28.0, 112.8 34.8
          L 97.2 79.0
          C 95.0 85.4, 95.2 89.4, 98.8 90.0
          C 103.8 90.8, 113.4 83.2, 124.2 70.4
          C 126.2 68.0, 129.0 70.2, 126.8 73.2
          C 114.8 88.8, 103.0 97.6, 92.8 96.6
          C 83.2 95.6, 79.8 88.6, 83.2 78.4
          L 98.4 30.6
          C 84.8 47.0, 71.0 68.2, 59.0 89.2
          C 57.4 91.8, 54.0 90.4, 55.6 87.6
          Z
        "
      />

      {/* E: lush vintage calligraphic cursive capital E with distinct mid-bar and full lower bowl */}
      <path
        fill="currentColor"
        d="
          M 174.4 25.2
          C 177.2 21.4, 175.0 17.8, 169.4 17.2
          C 157.0 16.0, 142.8 24.0, 135.2 37.4
          C 130.0 46.4, 130.8 54.2, 138.8 55.8
          C 146.4 57.2, 156.8 54.0, 163.6 49.4
          C 166.4 47.6, 169.2 50.4, 166.4 53.8
          C 159.8 61.2, 148.0 63.8, 139.0 62.6
          C 134.6 66.8, 131.6 73.2, 131.8 79.6
          C 132.0 86.8, 137.4 90.6, 145.6 89.8
          C 156.4 88.6, 168.4 79.8, 179.8 67.0
          C 181.8 64.8, 184.6 67.0, 182.2 70.2
          C 169.8 86.8, 155.4 97.4, 140.0 97.6
          C 124.2 97.8, 115.8 88.8, 117.4 75.8
          C 118.6 66.2, 125.0 59.8, 131.8 57.0
          C 122.4 53.0, 119.8 43.6, 125.0 33.6
          C 132.6 18.6, 151.6 9.8, 169.6 10.6
          C 180.4 11.0, 186.2 16.8, 183.8 24.8
          C 181.8 31.2, 175.6 34.6, 170.6 33.4
          C 167.4 32.6, 166.6 29.4, 169.0 27.6
          C 171.2 26.2, 172.8 26.8, 174.4 25.2
          Z
        "
      />

      {/* L: graceful sweeping tall entry loop, rich thick slanted stem, fluid heel, and tapered upward exit flick */}
      <path
        fill="currentColor"
        d="
          M 177.6 70.4
          C 193.8 53.8, 213.4 34.0, 226.4 18.4
          C 230.0 14.0, 228.0 11.8, 224.8 14.2
          C 218.8 18.8, 211.6 30.6, 204.8 49.4
          L 193.0 81.8
          C 191.2 86.8, 192.0 89.6, 196.8 90.2
          C 208.2 91.6, 229.4 84.8, 247.4 70.8
          C 250.2 68.6, 253.4 70.6, 250.6 74.4
          C 235.8 93.4, 213.8 99.8, 194.4 97.8
          C 182.0 96.6, 176.0 89.2, 180.0 77.0
          L 196.0 31.8
          C 202.4 15.0, 215.0 7.2, 225.8 7.6
          C 233.8 8.0, 237.2 13.8, 232.4 21.8
          C 221.4 39.2, 198.6 58.6, 180.8 73.4
          C 178.2 75.4, 175.2 72.8, 177.6 70.4
          Z
        "
      />
    </svg>
  );
};
