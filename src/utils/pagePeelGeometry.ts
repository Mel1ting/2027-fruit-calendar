/**
 * Universal 360-degree 2D physical paper-fold geometry.
 *
 * Coordinate system:
 *   (0, 0) = top-left of poster, (W, H) = bottom-right of poster.
 *
 * Direction angle `thetaRad`:
 *   Unit normal u = (cos(theta), sin(theta)) points toward the LIFTED edge/corner
 *   (i.e. opposite to the hand/finger pull direction):
 *     - theta =   0 deg  ( +1,  0 ): Right edge lifted (swipe right -> left)
 *     - theta =  45 deg  ( + , +  ): Bottom-right corner lifted (swipe BR -> TL)
 *     - theta =  90 deg  (  0, +1 ): Bottom edge lifted (swipe bottom -> top)
 *     - theta = 135 deg  ( - , +  ): Bottom-left corner lifted (swipe BL -> TR)
 *     - theta = 180 deg  ( -1,  0 ): Left edge lifted (swipe left -> right)
 *     - theta = -90 deg  (  0, -1 ): Top edge lifted (swipe top -> bottom)
 *
 * Fold crease line L:
 *   x * cos(theta) + y * sin(theta) = f
 *
 * - Front (unpeeled) region:   x * cos(theta) + y * sin(theta) <= f
 * - Peeled / revealed region:  x * cos(theta) + y * sin(theta) >= f
 * - Curled underside flap:     exact mirror reflection of the peeled region across L:
 *                              CSS matrix(-cos2t, -sin2t, -sin2t, cos2t, 2*f*cost, 2*f*sint)
 */

export interface Point2D {
  x: number;
  y: number;
}

export interface PagePeelGeometry {
  progress: number;
  thetaRad: number;
  /** CSS polygon(...) clipping the unpeeled front page */
  frontClipPath: string;
  /** SVG polygon points string for the unpeeled front page */
  frontPointsAttr: string;
  /** CSS polygon(...) clipping the peeled side inside the reflected flap */
  peeledClipPath: string;
  /** SVG polygon points string for the revealed/peeled region */
  peeledPointsAttr: string;
  /** Exact 2D reflection matrix across fold line L */
  flapTransform: string;
  /** Overall opacity of the lifted flap (fades smoothly as the sheet clears the far edge) */
  flapOpacity: number;
  /** Overall shadow intensity peaking across mid-peel */
  shadowStrength: number;
  /** Drop shadow offset (px) grounding the curled flap onto the page underneath */
  flapShadowOffset: Point2D;
  /** Point lying on fold line L, used to orient exact userSpaceOnUse SVG gradients */
  creaseOrigin: Point2D;
  /** Unit normal pointing toward the lifted/peeled side */
  normal: Point2D;
  /** Width in px of the cast shadow on the revealed page underneath */
  underShadowDist: number;
  /** Width in px of the cylindrical paper-roll highlight on the back of the curled flap */
  flapRollDist: number;
  /** Width in px of the subtle lip curvature shade on the front page right at the crease */
  frontLipDist: number;
}

function clipRectHalfPlane(
  w: number,
  h: number,
  cosT: number,
  sinT: number,
  f: number,
  keepSide: 'le' | 'ge'
): Point2D[] {
  const rect: Point2D[] = [
    { x: 0, y: 0 },
    { x: w, y: 0 },
    { x: w, y: h },
    { x: 0, y: h },
  ];

  const evalSigned = (pt: Point2D) => {
    const val = pt.x * cosT + pt.y * sinT - f;
    return keepSide === 'le' ? -val : val; // >= 0 means inside
  };

  const out: Point2D[] = [];
  for (let i = 0; i < rect.length; i++) {
    const a = rect[i];
    const b = rect[(i + 1) % rect.length];
    const da = evalSigned(a);
    const db = evalSigned(b);
    const aIn = da >= -1e-6;
    const bIn = db >= -1e-6;

    if (aIn && bIn) {
      out.push(b);
    } else if (aIn && !bIn) {
      const denom = da - db;
      if (Math.abs(denom) > 1e-8) {
        const t = da / denom;
        out.push({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
      }
    } else if (!aIn && bIn) {
      const denom = da - db;
      if (Math.abs(denom) > 1e-8) {
        const t = da / denom;
        out.push({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
      }
      out.push(b);
    }
  }
  return out;
}

function toCssPolygon(pts: Point2D[]): string {
  if (pts.length < 3) return 'polygon(0px 0px, 0px 0px, 0px 0px)';
  return `polygon(${pts.map((p) => `${p.x.toFixed(2)}px ${p.y.toFixed(2)}px`).join(', ')})`;
}

function toSvgPoints(pts: Point2D[]): string {
  if (pts.length < 3) return '';
  return pts.map((p) => `${p.x.toFixed(2)},${p.y.toFixed(2)}`).join(' ');
}

export const DEFAULT_DIAGONAL_THETA = (40 * Math.PI) / 180; // Bottom-right -> Top-left

export function computePagePeelGeometry(
  w: number,
  h: number,
  rawProgress: number,
  thetaRad: number = DEFAULT_DIAGONAL_THETA
): PagePeelGeometry {
  const p = Math.max(0, Math.min(1, rawProgress));
  const cosT = Math.cos(thetaRad);
  const sinT = Math.sin(thetaRad);

  // Project all 4 corners onto u = (cosT, sinT) so ANY 360-degree angle works seamlessly
  const s0 = 0; // (0, 0)
  const s1 = w * cosT; // (W, 0)
  const s2 = w * cosT + h * sinT; // (W, H)
  const s3 = h * sinT; // (0, H)

  const sMin = Math.min(s0, s1, s2, s3);
  const sMax = Math.max(s0, s1, s2, s3);
  const span = Math.max(1, sMax - sMin);

  // Sweep fold position f from sMax (lifted edge/corner) past sMin (opposite anchored side)
  // Overshooting slightly by 0.14 * span lets the peeled sheet glide gracefully off the far edge
  const f = sMax - span * (1.14 * p);

  const frontPoly = clipRectHalfPlane(w, h, cosT, sinT, f, 'le');
  const peeledPoly = clipRectHalfPlane(w, h, cosT, sinT, f, 'ge');

  const cos2T = Math.cos(2 * thetaRad);
  const sin2T = Math.sin(2 * thetaRad);
  const tx = 2 * f * cosT;
  const ty = 2 * f * sinT;

  const flapTransform = `matrix(${(-cos2T).toFixed(6)}, ${(-sin2T).toFixed(6)}, ${(-sin2T).toFixed(6)}, ${cos2T.toFixed(6)}, ${tx.toFixed(2)}, ${ty.toFixed(2)})`;

  // Smooth fade-out only during the final exit past the opposite edge
  const flapOpacity =
    p <= 0.002 ? 0 : p < 0.8 ? 1 : Math.max(0, 1 - (p - 0.8) / 0.2);

  // Dynamic shadow intensity peaking mid-peel and softening gently at start/end
  const shadowStrength =
    p <= 0.002
      ? 0
      : p < 0.85
        ? Math.sin(Math.min(1, p / 0.85) * Math.PI) * 0.85 + 0.15 * Math.min(1, p * 8)
        : Math.max(0, (1 - p) / 0.15) * 0.25;

  const minDim = Math.min(w, h);
  const liftFactor = Math.min(1, p * 4.2);

  // Ground the lifted flap shadow softly back toward the unpeeled page (direction -u + slight downward studio light)
  const flapShadowOffset = {
    x: (-cosT * 7) * shadowStrength,
    y: (-sinT * 5 + 8) * shadowStrength,
  };

  return {
    progress: p,
    thetaRad,
    frontClipPath: toCssPolygon(frontPoly),
    frontPointsAttr: toSvgPoints(frontPoly),
    peeledClipPath: toCssPolygon(peeledPoly),
    peeledPointsAttr: toSvgPoints(peeledPoly),
    flapTransform,
    flapOpacity,
    shadowStrength,
    flapShadowOffset,
    creaseOrigin: { x: f * cosT, y: f * sinT },
    normal: { x: cosT, y: sinT },
    underShadowDist: Math.max(18, minDim * (0.06 + 0.16 * liftFactor)),
    flapRollDist: Math.max(22, minDim * (0.08 + 0.22 * liftFactor)),
    frontLipDist: Math.max(10, minDim * 0.055),
  };
}
