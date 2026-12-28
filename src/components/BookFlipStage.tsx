import React, { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { FruitCalendarMonth, StickerLayer } from '../data/fruitCalendarData';
import { FruitCalendarPage } from './FruitCalendarPage';
import {
  computePagePeelGeometry,
  DEFAULT_DIAGONAL_THETA,
} from '../utils/pagePeelGeometry';
import {
  playCornerRustleSound,
  playPageTurnSound,
  unlockPageTurnAudio,
} from '../utils/pageTurnSound';

interface BookFlipStageProps {
  months: FruitCalendarMonth[];
  currentIndex: number;
  selectedDate: { month: number; day: number } | null;
  soundEnabled: boolean;
  onChangeIndex: (nextIndex: number) => void;
  onSelectDay: (month: number, day: number) => void;
  onHoverSticker: (sticker: StickerLayer | null) => void;
}

interface PeelState {
  mode: 'animating' | 'pinching' | 'corner-hover';
  direction: 1 | -1; // 1 = next month, -1 = previous month
  underIndex: number;
  topIndex: number;
  targetIndex: number;
  progress: number; // 0 = topIndex flat on top, 1 = topIndex fully peeled off along thetaRad
  thetaRad: number; // Unit normal pointing toward the lifted edge/corner
}

const FULL_FORWARD_MS = 760;
const FULL_BACKWARD_MS = 700;
const CORNER_HOVER_PROGRESS = 0.072;

// Trackpad & pointer distance thresholds to commit an actual page turn
const WHEEL_COMMIT_DIST = 260; // Accumulated trackpad delta px required to flip
const WHEEL_RELEASE_GRACE_MS = 520; // Hold window while fingers pause/wiggle on trackpad before settling flat
const POINTER_COMMIT_RATIO = 0.34; // Fraction of poster width needed to commit a mouse/touch drag

function easePeelCurve(t: number, startFromMidDrag: boolean): number {
  const c = Math.max(0, Math.min(1, t));
  if (startFromMidDrag) {
    return 1 - Math.pow(1 - c, 2.55);
  }
  return c < 0.42
    ? 2.2 * Math.pow(c, 2.15)
    : 1 - Math.pow((1 - c) / 0.58, 2.4) * (1 - 2.2 * Math.pow(0.42, 2.15));
}

function easeOutCubic(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - c, 3);
}

/**
 * Given the lifted-side normal vector (ux, uy) pointing toward the edge/corner being lifted:
 * - Predominantly left-edge lift (swipe left -> right) or top-edge lift (swipe top -> bottom) -> previous month (-1)
 * - Right-edge, bottom-right, bottom-edge, bottom-left, top-right lifts -> next month (+1)
 */
function resolveMonthDirection(ux: number, uy: number): 1 | -1 {
  const ax = Math.abs(ux);
  const ay = Math.abs(uy);
  if (ux < 0 && ax > ay * 1.15) return -1;
  if (uy < 0 && ay > ax * 1.15) return -1;
  return 1;
}

export const BookFlipStage: React.FC<BookFlipStageProps> = ({
  months,
  currentIndex,
  selectedDate,
  soundEnabled,
  onChangeIndex,
  onSelectDay,
  onHoverSticker,
}) => {
  const uid = useId().replace(/:/g, '');
  const containerRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [stageSize, setStageSize] = useState<{ w: number; h: number }>({ w: 438, h: 780 });
  const [peel, setPeel] = useState<PeelState | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const peelRef = useRef<PeelState | null>(null);
  const rafRef = useRef<number | null>(null);

  // Mouse / touch pinch-drag refs
  const dragStartRef = useRef<{ x: number; y: number } | null>(null);
  const dragTargetDirRef = useRef<1 | -1 | null>(null);
  const dragSoundPlayedRef = useRef<boolean>(false);
  const didDragRef = useRef<boolean>(false);

  // Trackpad two-finger continuous 2D pinch-in-hand refs
  const wheelAccRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const wheelTargetDirRef = useRef<1 | -1 | null>(null);
  const wheelRustlePlayedRef = useRef<boolean>(false);
  const wheelSettleTimerRef = useRef<number | null>(null);
  const wheelInertiaRef = useRef<{
    absorbing: boolean;
    cooldownUntil: number;
    lastEventAt: number;
    lastMag: number;
  }>({
    absorbing: false,
    cooldownUntil: 0,
    lastEventAt: 0,
    lastMag: 0,
  });

  const total = months.length;

  const setPeelBoth = useCallback((next: PeelState | null) => {
    peelRef.current = next;
    setPeel(next);
  }, []);

  const cancelAnimation = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const clearWheelSettleTimer = useCallback(() => {
    if (wheelSettleTimerRef.current !== null) {
      window.clearTimeout(wheelSettleTimerRef.current);
      wheelSettleTimerRef.current = null;
    }
  }, []);

  // Measure exact stage pixel dimensions for zero-seam 360-degree geometry
  useLayoutEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const measure = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 10 && rect.height > 10) {
        setStageSize({ w: rect.width, h: rect.height });
      }
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      cancelAnimation();
      clearWheelSettleTimer();
    };
  }, [cancelAnimation, clearWheelSettleTimer]);

  // Smooth rAF animator between any two peel progress values along an arbitrary 360-degree angle
  const animatePeelProgress = useCallback(
    (
      base: Omit<PeelState, 'mode' | 'progress'>,
      fromP: number,
      toP: number,
      durationMs: number,
      options?: {
        useMomentum?: boolean;
        endMode?: 'commit' | 'clear' | 'hold-hover';
      }
    ) => {
      cancelAnimation();
      const startTime = performance.now();
      const modeAfter = options?.endMode ?? 'clear';

      const step = (now: number) => {
        const elapsed = now - startTime;
        const rawT = durationMs <= 0 ? 1 : Math.min(1, elapsed / durationMs);
        const eased =
          modeAfter === 'commit'
            ? easePeelCurve(rawT, Boolean(options?.useMomentum))
            : easeOutCubic(rawT);
        const currentP = fromP + (toP - fromP) * eased;

        if (rawT < 1) {
          setPeelBoth({
            ...base,
            mode: modeAfter === 'hold-hover' ? 'corner-hover' : 'animating',
            progress: currentP,
          });
          rafRef.current = requestAnimationFrame(step);
        } else {
          rafRef.current = null;
          if (modeAfter === 'commit') {
            onChangeIndex(base.targetIndex);
            setPeelBoth(null);
          } else if (modeAfter === 'hold-hover') {
            setPeelBoth({
              ...base,
              mode: 'corner-hover',
              progress: toP,
            });
          } else {
            setPeelBoth(null);
          }
        }
      };

      setPeelBoth({
        ...base,
        mode: modeAfter === 'hold-hover' ? 'corner-hover' : 'animating',
        progress: fromP,
      });
      rafRef.current = requestAnimationFrame(step);
    },
    [cancelAnimation, onChangeIndex, setPeelBoth]
  );

  // Programmatic flip (arrows, keyboard, bottom month pills, bottom-right corner click)
  const triggerFlip = useCallback(
    (targetIndex: number, forcedDir?: 1 | -1, forcedTheta?: number) => {
      if (peelRef.current?.mode === 'animating') return;
      const wrapped = ((targetIndex % total) + total) % total;
      if (wrapped === currentIndex) return;

      let dir: 1 | -1 = forcedDir ?? (wrapped > currentIndex ? 1 : -1);
      if (!forcedDir) {
        if (currentIndex === total - 1 && wrapped === 0) dir = 1;
        else if (currentIndex === 0 && wrapped === total - 1) dir = -1;
      }

      clearWheelSettleTimer();
      wheelAccRef.current = { x: 0, y: 0 };
      wheelTargetDirRef.current = null;
      unlockPageTurnAudio();
      onHoverSticker(null);
      playPageTurnSound(dir, soundEnabled);

      const thetaRad = forcedTheta ?? DEFAULT_DIAGONAL_THETA;

      const startFromHover =
        dir === 1 &&
        peelRef.current?.mode === 'corner-hover' &&
        peelRef.current.underIndex === wrapped
          ? peelRef.current.progress
          : dir === 1
            ? 0
            : 1;

      const base =
        dir === 1
          ? {
              direction: 1 as const,
              topIndex: currentIndex,
              underIndex: wrapped,
              targetIndex: wrapped,
              thetaRad,
            }
          : {
              direction: -1 as const,
              topIndex: wrapped,
              underIndex: currentIndex,
              targetIndex: wrapped,
              thetaRad,
            };

      const targetP = dir === 1 ? 1 : 0;
      const duration = dir === 1 ? FULL_FORWARD_MS : FULL_BACKWARD_MS;

      animatePeelProgress(base, startFromHover, targetP, duration, {
        useMomentum: startFromHover > 0.04 && dir === 1,
        endMode: 'commit',
      });
    },
    [animatePeelProgress, clearWheelSettleTimer, currentIndex, onHoverSticker, soundEnabled, total]
  );

  const flipNext = useCallback(() => {
    triggerFlip(currentIndex + 1, 1, DEFAULT_DIAGONAL_THETA);
  }, [currentIndex, triggerFlip]);

  const flipPrev = useCallback(() => {
    triggerFlip(currentIndex - 1, -1, DEFAULT_DIAGONAL_THETA);
  }, [currentIndex, triggerFlip]);

  // Keyboard Left / Right navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        flipNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        flipPrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [flipNext, flipPrev]);

  // ── OMNIDIRECTIONAL 360-DEGREE TRACKPAD WHEEL PINCH-IN-HAND ENGINE ──
  // Attached to window (non-passive) so two-finger trackpad swipes work anywhere on screen
  // without triggering page scroll or browser swipe-back navigation.
  useEffect(() => {
    const resetWheelSession = () => {
      wheelAccRef.current = { x: 0, y: 0 };
      wheelTargetDirRef.current = null;
      wheelRustlePlayedRef.current = false;
      clearWheelSettleTimer();
    };

    const onWheel = (e: WheelEvent) => {
      // Allow browser pinch-to-zoom untouched
      if (e.ctrlKey) return;
      e.preventDefault();

      const now = performance.now();
      const mag = Math.hypot(e.deltaX, e.deltaY);
      const inertia = wheelInertiaRef.current;

      // Absorb macOS trackpad momentum tail after a committed page flip so one swipe never double-flips
      if (inertia.absorbing) {
        const dt = now - inertia.lastEventAt;
        const freshAcceleration =
          now > inertia.cooldownUntil &&
          (dt > 110 || (inertia.lastMag < 4 && mag > 8) || mag > inertia.lastMag * 1.65 + 6);

        inertia.lastEventAt = now;
        inertia.lastMag = mag;

        if (!freshAcceleration) {
          return;
        }
        inertia.absorbing = false;
      }

      if (peelRef.current?.mode === 'animating') {
        inertia.lastEventAt = now;
        inertia.lastMag = mag;
        return;
      }

      // Normalize line/page wheel modes (e.g. external mouse wheels) into trackpad pixel units
      const scale = e.deltaMode === 1 ? 26 : e.deltaMode === 2 ? 260 : 1;
      const dx = e.deltaX * scale;
      const dy = e.deltaY * scale;

      unlockPageTurnAudio();

      // In macOS natural scrolling, (deltaX, deltaY) points directly toward the lifted edge/corner:
      //   Swipe right -> left:          deltaX > 0, deltaY = 0 -> right edge lifts (0 deg)
      //   Swipe bottom -> top:          deltaX = 0, deltaY > 0 -> bottom edge lifts (90 deg)
      //   Swipe bottom-left -> top-right: deltaX < 0, deltaY > 0 -> bottom-left corner lifts (135 deg)
      //   Swipe bottom-right -> top-left: deltaX > 0, deltaY > 0 -> bottom-right corner lifts (45 deg)
      //   Swipe left -> right:          deltaX < 0, deltaY = 0 -> left edge lifts (180 deg)
      const acc = wheelAccRef.current;
      acc.x += dx;
      acc.y += dy;

      const dist = Math.hypot(acc.x, acc.y);

      // Crossing back near origin releases the pinch cleanly so user can reverse direction smoothly
      if (dist < 6) {
        wheelTargetDirRef.current = null;
        if (peelRef.current?.mode === 'pinching') {
          setPeelBoth(null);
        }
        clearWheelSettleTimer();
        return;
      }

      // Lock which month sits underneath once the pinch begins (stays stable while wiggling in hand)
      if (!wheelTargetDirRef.current && dist >= 10) {
        wheelTargetDirRef.current = resolveMonthDirection(acc.x, acc.y);
        onHoverSticker(null);
      }
      const dir = wheelTargetDirRef.current ?? resolveMonthDirection(acc.x, acc.y);
      const targetIdx = (currentIndex + dir + total) % total;

      // Exact live 360-degree lift angle matching the user's current trackpad vector
      const thetaRad = Math.atan2(acc.y, acc.x);
      // Map accumulated distance smoothly to live peel progress (capped below flip until threshold crossed)
      const liveProgress = Math.max(0.012, Math.min(0.5, (dist / WHEEL_COMMIT_DIST) * 0.46));

      if (!wheelRustlePlayedRef.current && dist >= 14) {
        wheelRustlePlayedRef.current = true;
        playCornerRustleSound(soundEnabled);
      }

      // ── THRESHOLD CHECK: only commit an actual page turn once slid past WHEEL_COMMIT_DIST ──
      if (dist >= WHEEL_COMMIT_DIST) {
        resetWheelSession();
        inertia.absorbing = true;
        inertia.cooldownUntil = now + 540;
        inertia.lastEventAt = now;
        inertia.lastMag = mag;

        playPageTurnSound(dir, soundEnabled);
        const remainMs = Math.max(360, (1 - liveProgress) * FULL_FORWARD_MS);
        animatePeelProgress(
          {
            direction: dir,
            topIndex: currentIndex,
            underIndex: targetIdx,
            targetIndex: targetIdx,
            thetaRad,
          },
          liveProgress,
          1,
          remainMs,
          { useMomentum: true, endMode: 'commit' }
        );
        return;
      }

      // Below commit threshold -> keep the page live-pinched in the user's hand!
      cancelAnimation();
      setPeelBoth({
        mode: 'pinching',
        direction: dir,
        topIndex: currentIndex,
        underIndex: targetIdx,
        targetIndex: targetIdx,
        progress: liveProgress,
        thetaRad,
      });

      // Wait comfortably while user wiggles/adjusts paper; if fingers lift below threshold, settle gently back flat
      clearWheelSettleTimer();
      wheelSettleTimerRef.current = window.setTimeout(() => {
        wheelSettleTimerRef.current = null;
        const active = peelRef.current;
        resetWheelSession();
        if (active && active.mode === 'pinching') {
          animatePeelProgress(
            {
              direction: active.direction,
              topIndex: active.topIndex,
              underIndex: active.underIndex,
              targetIndex: active.targetIndex,
              thetaRad: active.thetaRad,
            },
            active.progress,
            0,
            260,
            { endMode: 'clear' }
          );
        }
      }, WHEEL_RELEASE_GRACE_MS);
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      window.removeEventListener('wheel', onWheel);
    };
  }, [
    animatePeelProgress,
    cancelAnimation,
    clearWheelSettleTimer,
    currentIndex,
    onHoverSticker,
    setPeelBoth,
    soundEnabled,
    total,
  ]);

  // Subtle bottom-right corner curl invitation on hover
  const handleCornerEnter = () => {
    if (isDragging || peelRef.current?.mode === 'animating' || peelRef.current?.mode === 'pinching')
      return;
    const nextIdx = (currentIndex + 1) % total;
    playCornerRustleSound(soundEnabled);
    animatePeelProgress(
      {
        direction: 1,
        topIndex: currentIndex,
        underIndex: nextIdx,
        targetIndex: nextIdx,
        thetaRad: DEFAULT_DIAGONAL_THETA,
      },
      peelRef.current?.progress ?? 0,
      CORNER_HOVER_PROGRESS,
      230,
      { endMode: 'hold-hover' }
    );
  };

  const handleCornerLeave = () => {
    if (isDragging || peelRef.current?.mode !== 'corner-hover') return;
    const cur = peelRef.current;
    animatePeelProgress(
      {
        direction: cur.direction,
        topIndex: cur.topIndex,
        underIndex: cur.underIndex,
        targetIndex: cur.targetIndex,
        thetaRad: cur.thetaRad,
      },
      cur.progress,
      0,
      200,
      { endMode: 'clear' }
    );
  };

  // ── OMNIDIRECTIONAL 360-DEGREE MOUSE & TOUCH PINCH-DRAG ──
  const handlePointerDown = (e: React.PointerEvent) => {
    if (peelRef.current?.mode === 'animating') return;
    unlockPageTurnAudio();
    clearWheelSettleTimer();
    wheelAccRef.current = { x: 0, y: 0 };
    wheelTargetDirRef.current = null;
    dragStartRef.current = { x: e.clientX, y: e.clientY };
    dragTargetDirRef.current = null;
    dragSoundPlayedRef.current = false;
    didDragRef.current = false;
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;

    // Lifted edge/corner normal u is opposite to hand drag vector (dx, dy):
    //   Drag bottom-left -> top-right (dx > 0, dy < 0) => u = (-dx, -dy) = (-, +) => bottom-left corner lifts!
    //   Drag right -> left (dx < 0, dy = 0)            => u = (+, 0)              => right edge lifts!
    //   Drag bottom -> top (dx = 0, dy < 0)            => u = (0, +)              => bottom edge lifts!
    const ux = -dx;
    const uy = -dy;
    const dist = Math.hypot(ux, uy);

    if (dist < 8) {
      if (peelRef.current?.mode === 'pinching') {
        dragTargetDirRef.current = null;
        setPeelBoth(null);
      }
      return;
    }

    if (!dragTargetDirRef.current) {
      dragTargetDirRef.current = resolveMonthDirection(ux, uy);
      cancelAnimation();
      onHoverSticker(null);
    }

    if (!dragSoundPlayedRef.current) {
      dragSoundPlayedRef.current = true;
      didDragRef.current = true;
      playCornerRustleSound(soundEnabled);
    }

    const dir = dragTargetDirRef.current;
    const targetIdx = (currentIndex + dir + total) % total;
    const thetaRad = Math.atan2(uy, ux);
    const liveProgress = Math.max(0.015, Math.min(0.68, dist / (stageSize.w * 1.05)));

    setPeelBoth({
      mode: 'pinching',
      direction: dir,
      topIndex: currentIndex,
      underIndex: targetIdx,
      targetIndex: targetIdx,
      progress: liveProgress,
      thetaRad,
    });
  };

  const finishDrag = () => {
    if (!dragStartRef.current) return;
    setIsDragging(false);
    dragStartRef.current = null;
    dragTargetDirRef.current = null;

    const active = peelRef.current;
    if (!active || active.mode !== 'pinching') return;

    const base = {
      direction: active.direction,
      topIndex: active.topIndex,
      underIndex: active.underIndex,
      targetIndex: active.targetIndex,
      thetaRad: active.thetaRad,
    };

    // Only commit the page turn if pulled past the required distance threshold
    if (active.progress >= POINTER_COMMIT_RATIO) {
      playPageTurnSound(active.direction, soundEnabled);
      const remainMs = Math.max(320, (1 - active.progress) * FULL_FORWARD_MS);
      animatePeelProgress(base, active.progress, 1, remainMs, {
        useMomentum: true,
        endMode: 'commit',
      });
    } else {
      animatePeelProgress(base, active.progress, 0, 240, { endMode: 'clear' });
    }
  };

  const isPeeling = Boolean(peel && peel.progress > 0.001);
  const geom = isPeeling
    ? computePagePeelGeometry(stageSize.w, stageSize.h, peel!.progress, peel!.thetaRad)
    : null;

  const isAnimating = peel?.mode === 'animating';
  const activeThemeMonth = months[isAnimating && peel ? peel.targetIndex : currentIndex];

  const underShadowGrad = geom
    ? {
        x1: geom.creaseOrigin.x,
        y1: geom.creaseOrigin.y,
        x2: geom.creaseOrigin.x + geom.normal.x * geom.underShadowDist,
        y2: geom.creaseOrigin.y + geom.normal.y * geom.underShadowDist,
      }
    : null;

  const frontLipGrad = geom
    ? {
        x1: geom.creaseOrigin.x,
        y1: geom.creaseOrigin.y,
        x2: geom.creaseOrigin.x - geom.normal.x * geom.frontLipDist,
        y2: geom.creaseOrigin.y - geom.normal.y * geom.frontLipDist,
      }
    : null;

  const flapRollGrad = geom
    ? {
        x1: geom.creaseOrigin.x,
        y1: geom.creaseOrigin.y,
        x2: geom.creaseOrigin.x + geom.normal.x * geom.flapRollDist,
        y2: geom.creaseOrigin.y + geom.normal.y * geom.flapRollDist,
      }
    : null;

  return (
    <div
      ref={containerRef}
      className="relative w-full flex flex-col items-center justify-center select-none"
    >
      {/* Main Calendar Presentation Row */}
      <div className="relative flex items-center justify-center gap-3 sm:gap-7 w-full max-w-[920px] px-3">
        {/* Previous Month Button */}
        <button
          type="button"
          onClick={flipPrev}
          disabled={isAnimating}
          aria-label="上一月"
          className="hidden sm:flex items-center justify-center w-11 h-11 rounded-full border border-white/15 bg-white/[0.06] text-white/80 backdrop-blur-md transition-all duration-200 hover:bg-white/15 hover:text-white hover:scale-105 active:scale-95 disabled:opacity-40 cursor-pointer shrink-0 z-20"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Universal 360-Degree Corner/Edge Peel Calendar Stage */}
        <div
          ref={stageRef}
          className="relative flex items-center justify-center touch-none"
          style={{
            height: 'min(78vh, 780px)',
            aspectRatio: '9 / 16',
            cursor: isDragging ? 'grabbing' : 'grab',
          }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishDrag}
          onPointerCancel={finishDrag}
          onPointerLeave={() => {
            if (isDragging) finishDrag();
          }}
        >
          {/* Decorative Exhibition Hanging Cord */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 -translate-x-1/2 -top-12 w-[1.5px] h-12 bg-gradient-to-b from-white/10 to-white/60"
          />

          {/* Subtle Stacked Calendar Paper Edges on Right & Bottom */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-[3px] -right-[5px] w-[6px] rounded-r-[3px]"
            style={{
              background:
                'repeating-linear-gradient(90deg, rgba(255,255,255,0.22) 0px, rgba(255,255,255,0.22) 1px, rgba(0,0,0,0.28) 1px, rgba(0,0,0,0.28) 2px)',
              boxShadow: '6px 10px 28px rgba(0,0,0,0.55)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-[4px] -bottom-[4px] h-[5px] rounded-b-[3px]"
            style={{
              background:
                'repeating-linear-gradient(180deg, rgba(255,255,255,0.18) 0px, rgba(255,255,255,0.18) 1px, rgba(0,0,0,0.3) 1px, rgba(0,0,0,0.3) 2px)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-[1px] rounded-[4px]"
            style={{
              boxShadow:
                '0 28px 70px -16px rgba(0, 0, 0, 0.78), 0 8px 24px -8px rgba(0, 0, 0, 0.5)',
            }}
          />

          {/* IDLE STATE: single crisp poster with full sticker & date interactivity */}
          {!isPeeling && (
            <div className="relative w-full h-full rounded-[3px] overflow-hidden">
              <FruitCalendarPage
                monthData={months[currentIndex]}
                selectedDay={
                  selectedDate?.month === months[currentIndex].month ? selectedDate.day : null
                }
                onSelectDay={onSelectDay}
                onHoverSticker={onHoverSticker}
                interactive
              />
            </div>
          )}

          {/* ACTIVE 360-DEGREE PEEL LAYERS */}
          {isPeeling && peel && geom && underShadowGrad && frontLipGrad && flapRollGrad && (
            <>
              {/* LAYER 1 (z-10): Underneath Page revealed along the lifted side */}
              <div className="absolute inset-0 z-10 rounded-[3px] overflow-hidden">
                <FruitCalendarPage
                  monthData={months[peel.underIndex]}
                  selectedDay={
                    selectedDate?.month === months[peel.underIndex].month
                      ? selectedDate.day
                      : null
                  }
                  interactive={false}
                />

                {/* Soft directional cast shadow falling onto the revealed page underneath */}
                <svg
                  aria-hidden="true"
                  viewBox={`0 0 ${stageSize.w} ${stageSize.h}`}
                  className="pointer-events-none absolute inset-0 w-full h-full z-20"
                >
                  <defs>
                    <linearGradient
                      id={`under-shadow-${uid}`}
                      gradientUnits="userSpaceOnUse"
                      x1={underShadowGrad.x1}
                      y1={underShadowGrad.y1}
                      x2={underShadowGrad.x2}
                      y2={underShadowGrad.y2}
                    >
                      <stop
                        offset="0%"
                        stopColor="#000000"
                        stopOpacity={(0.52 * geom.shadowStrength).toFixed(3)}
                      />
                      <stop
                        offset="24%"
                        stopColor="#000000"
                        stopOpacity={(0.24 * geom.shadowStrength).toFixed(3)}
                      />
                      <stop
                        offset="62%"
                        stopColor="#000000"
                        stopOpacity={(0.06 * geom.shadowStrength).toFixed(3)}
                      />
                      <stop offset="100%" stopColor="#000000" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  {geom.peeledPointsAttr && (
                    <polygon
                      points={geom.peeledPointsAttr}
                      fill={`url(#under-shadow-${uid})`}
                    />
                  )}
                </svg>
              </div>

              {/* LAYER 2 (z-20): Unpeeled Front Page */}
              <div
                className="absolute inset-0 z-20 rounded-[3px] overflow-hidden"
                style={{
                  clipPath: geom.frontClipPath,
                  WebkitClipPath: geom.frontClipPath,
                }}
              >
                <FruitCalendarPage
                  monthData={months[peel.topIndex]}
                  selectedDay={
                    selectedDate?.month === months[peel.topIndex].month ? selectedDate.day : null
                  }
                  onSelectDay={peel.mode === 'corner-hover' ? onSelectDay : undefined}
                  onHoverSticker={peel.mode === 'corner-hover' ? onHoverSticker : undefined}
                  interactive={peel.mode === 'corner-hover'}
                />

                {/* Subtle curved-lip tension highlight/shadow right along the front fold edge */}
                <svg
                  aria-hidden="true"
                  viewBox={`0 0 ${stageSize.w} ${stageSize.h}`}
                  className="pointer-events-none absolute inset-0 w-full h-full z-20"
                >
                  <defs>
                    <linearGradient
                      id={`front-lip-${uid}`}
                      gradientUnits="userSpaceOnUse"
                      x1={frontLipGrad.x1}
                      y1={frontLipGrad.y1}
                      x2={frontLipGrad.x2}
                      y2={frontLipGrad.y2}
                    >
                      <stop
                        offset="0%"
                        stopColor="#000000"
                        stopOpacity={(0.14 * geom.shadowStrength).toFixed(3)}
                      />
                      <stop
                        offset="35%"
                        stopColor="#ffffff"
                        stopOpacity={(0.08 * geom.shadowStrength).toFixed(3)}
                      />
                      <stop offset="100%" stopColor="#000000" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  {geom.frontPointsAttr && (
                    <polygon points={geom.frontPointsAttr} fill={`url(#front-lip-${uid})`} />
                  )}
                </svg>
              </div>

              {/* LAYER 3 (z-30): Curled Underside Paper Flap lifting along exact 360-degree angle */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-30"
                style={{
                  opacity: geom.flapOpacity,
                  filter: `drop-shadow(${geom.flapShadowOffset.x.toFixed(1)}px ${geom.flapShadowOffset.y.toFixed(1)}px ${(22 * geom.shadowStrength + 4).toFixed(1)}px rgba(0, 0, 0, ${(0.44 * geom.shadowStrength).toFixed(3)}))`,
                }}
              >
                <div
                  className="absolute inset-0 rounded-[3px] overflow-hidden"
                  style={{
                    transformOrigin: '0 0',
                    transform: geom.flapTransform,
                    clipPath: geom.peeledClipPath,
                    WebkitClipPath: geom.peeledClipPath,
                    background:
                      'linear-gradient(135deg, #f6f1e7 0%, #ebe3d5 52%, #ddd3c2 100%)',
                  }}
                >
                  {/* Faint mirrored print bleed-through of the peeled poster's artwork */}
                  <div
                    className="absolute inset-0 opacity-[0.14]"
                    style={{ backgroundColor: months[peel.topIndex].bgColor }}
                  />
                  <div className="absolute inset-0 opacity-[0.18] pointer-events-none">
                    <FruitCalendarPage
                      monthData={months[peel.topIndex]}
                      selectedDay={null}
                      interactive={false}
                    />
                  </div>
                  <div className="poster-paper-grain absolute inset-0 opacity-[0.07]" />

                  {/* Cylindrical Paper-Roll Specular & Crease Occlusion locked to fold line L */}
                  <svg
                    viewBox={`0 0 ${stageSize.w} ${stageSize.h}`}
                    className="pointer-events-none absolute inset-0 w-full h-full z-20"
                  >
                    <defs>
                      <linearGradient
                        id={`flap-roll-${uid}`}
                        gradientUnits="userSpaceOnUse"
                        x1={flapRollGrad.x1}
                        y1={flapRollGrad.y1}
                        x2={flapRollGrad.x2}
                        y2={flapRollGrad.y2}
                      >
                        <stop offset="0%" stopColor="#1a1510" stopOpacity="0.28" />
                        <stop offset="8%" stopColor="#ffffff" stopOpacity="0.52" />
                        <stop offset="22%" stopColor="#fffdf8" stopOpacity="0.32" />
                        <stop offset="48%" stopColor="#ffffff" stopOpacity="0.06" />
                        <stop offset="78%" stopColor="#1c1610" stopOpacity="0.06" />
                        <stop offset="100%" stopColor="#1c1610" stopOpacity="0.16" />
                      </linearGradient>
                    </defs>
                    {geom.peeledPointsAttr && (
                      <polygon
                        points={geom.peeledPointsAttr}
                        fill={`url(#flap-roll-${uid})`}
                      />
                    )}
                  </svg>
                </div>
              </div>
            </>
          )}

          {/* Subtle Bottom-Right Corner Peel Hotspot */}
          {!isAnimating && !isDragging && peel?.mode !== 'pinching' && (
            <button
              type="button"
              aria-label="从右下角揭开翻到下一月"
              title="点击揭页，或用触控板向任意方向滑动揭页"
              onMouseEnter={handleCornerEnter}
              onMouseLeave={handleCornerLeave}
              onClick={(e) => {
                e.stopPropagation();
                if (didDragRef.current) {
                  didDragRef.current = false;
                  return;
                }
                flipNext();
              }}
              className="absolute bottom-0 right-0 w-[44px] h-[44px] z-40 border-0 bg-transparent p-0 cursor-pointer focus:outline-none"
              style={{
                clipPath: 'polygon(100% 0%, 100% 100%, 0% 100%)',
              }}
            />
          )}
        </div>

        {/* Next Month Button */}
        <button
          type="button"
          onClick={flipNext}
          disabled={isAnimating}
          aria-label="下一月"
          className="hidden sm:flex items-center justify-center w-11 h-11 rounded-full border border-white/15 bg-white/[0.06] text-white/80 backdrop-blur-md transition-all duration-200 hover:bg-white/15 hover:text-white hover:scale-105 active:scale-95 disabled:opacity-40 cursor-pointer shrink-0 z-20"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* 12-Month Quick Index Pill Bar */}
      <nav
        aria-label="2027年12个月份导航"
        className="mt-5 flex flex-wrap items-center justify-center gap-1.5 px-3 max-w-[780px] z-20"
      >
        {months.map((m, idx) => {
          const isCurrent = idx === (isAnimating && peel ? peel.targetIndex : currentIndex);
          return (
            <button
              key={m.mm}
              type="button"
              onClick={() => triggerFlip(idx)}
              className="px-2.5 py-1 rounded-full text-[11px] font-editorial font-semibold tracking-wider transition-all duration-200 cursor-pointer border"
              style={{
                backgroundColor: isCurrent ? m.bgColor : 'rgba(255,255,255,0.05)',
                color: isCurrent ? m.accentColor : 'rgba(255,255,255,0.62)',
                borderColor: isCurrent ? m.accentColor : 'rgba(255,255,255,0.1)',
                transform: isCurrent ? 'scale(1.08)' : 'scale(1)',
                boxShadow: isCurrent ? `0 4px 14px ${m.bgColor}66` : 'none',
              }}
            >
              {m.abbr}
            </button>
          );
        })}
      </nav>

      {/* Hint + Prev/Next */}
      <div className="mt-2.5 flex items-center gap-3 text-[11px] text-white/45 tracking-wide z-20">
        <button
          type="button"
          onClick={flipPrev}
          className="sm:hidden px-2 py-0.5 rounded border border-white/15 text-white/70"
        >
          ← 上月
        </button>
        <span>触控板任意方向捏页滑动翻页 · 悬停贴纸或日期互动</span>
        <span
          className="hidden sm:inline-block w-1.5 h-1.5 rounded-full"
          style={{ backgroundColor: activeThemeMonth.accentColor }}
        />
        <span className="hidden sm:inline text-white/60">
          {activeThemeMonth.mm} / 12 · {activeThemeMonth.fruitCn}
        </span>
        <button
          type="button"
          onClick={flipNext}
          className="sm:hidden px-2 py-0.5 rounded border border-white/15 text-white/70"
        >
          下月 →
        </button>
      </div>
    </div>
  );
};
