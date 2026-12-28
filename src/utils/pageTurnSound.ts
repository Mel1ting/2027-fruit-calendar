/**
 * Procedural acoustic matte-paper page-turn foley engine built on Web Audio API.
 * Produces an organic, multi-layered paper peel sound (initial corner lift crisp,
 * airy diagonal sheet swoosh, subtle fiber rustle, and soft paper settle) with
 * natural per-flip micro-variation and zero external audio asset dependencies.
 */

let sharedCtx: AudioContext | null = null;
let pinkNoiseBuffer: AudioBuffer | null = null;
let lastRustleAt = 0;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;

  if (!sharedCtx) {
    sharedCtx = new AudioCtx();
  }
  if (sharedCtx.state === 'suspended') {
    sharedCtx.resume().catch(() => {
      // Ignore autoplay errors until next user gesture
    });
  }
  return sharedCtx;
}

/**
 * Paul Kellet pink-tinted noise generator — dramatically warmer and more natural
 * for thick matte paper foley than raw white noise.
 */
function getPinkNoiseBuffer(ctx: AudioContext): AudioBuffer {
  if (pinkNoiseBuffer && pinkNoiseBuffer.sampleRate === ctx.sampleRate) {
    return pinkNoiseBuffer;
  }

  const durationSec = 1.4;
  const length = Math.floor(ctx.sampleRate * durationSec);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);

  let b0 = 0;
  let b1 = 0;
  let b2 = 0;
  let b3 = 0;
  let b4 = 0;
  let b5 = 0;
  let b6 = 0;

  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    b0 = 0.99886 * b0 + white * 0.0555179;
    b1 = 0.99332 * b1 + white * 0.0750759;
    b2 = 0.969 * b2 + white * 0.153852;
    b3 = 0.8665 * b3 + white * 0.3104856;
    b4 = 0.55 * b4 + white * 0.5329522;
    b5 = -0.7616 * b5 - white * 0.016898;
    const pink = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
    b6 = white * 0.115926;
    data[i] = Math.max(-1, Math.min(1, pink * 0.14));
  }

  pinkNoiseBuffer = buffer;
  return buffer;
}

export function unlockPageTurnAudio(): void {
  getAudioContext();
}

/**
 * Play a realistic physical paper page-turn sound.
 * @param direction 1 = forward diagonal peel (bottom-right -> top-left), -1 = backward lay-down
 * @param enabled Whether audio is currently unmuted
 */
export function playPageTurnSound(direction: 1 | -1 = 1, enabled = true): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + 0.008;
  const noiseBuf = getPinkNoiseBuffer(ctx);
  // Subtle organic pitch/timbre drift so consecutive flips feel hand-turned
  const pitchVar = 0.93 + Math.random() * 0.14;

  // Master gentle compressor/gain to keep the foley silky and never harsh
  const master = ctx.createGain();
  master.gain.setValueAtTime(0.88, now);
  master.connect(ctx.destination);

  if (direction === 1) {
    // ── LAYER 1: Crisp bottom-right corner lift & peel catch (0ms -> 130ms) ──
    const liftSrc = ctx.createBufferSource();
    liftSrc.buffer = noiseBuf;
    const liftFilter = ctx.createBiquadFilter();
    liftFilter.type = 'bandpass';
    liftFilter.Q.setValueAtTime(1.5, now);
    liftFilter.frequency.setValueAtTime(2200 * pitchVar, now);
    liftFilter.frequency.exponentialRampToValueAtTime(3450 * pitchVar, now + 0.11);

    const liftGain = ctx.createGain();
    liftGain.gain.setValueAtTime(0.0001, now);
    liftGain.gain.linearRampToValueAtTime(0.14, now + 0.035);
    liftGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.14);

    liftSrc.connect(liftFilter);
    liftFilter.connect(liftGain);
    liftGain.connect(master);
    liftSrc.start(now, Math.random() * 0.45, 0.18);

    // ── LAYER 2: Main airy diagonal sheet sweep (50ms -> 580ms) ──
    const bodySrc = ctx.createBufferSource();
    bodySrc.buffer = noiseBuf;
    const bodyFilter = ctx.createBiquadFilter();
    bodyFilter.type = 'bandpass';
    bodyFilter.Q.setValueAtTime(0.85, now + 0.04);
    bodyFilter.frequency.setValueAtTime(360 * pitchVar, now + 0.04);
    bodyFilter.frequency.exponentialRampToValueAtTime(1080 * pitchVar, now + 0.25);
    bodyFilter.frequency.exponentialRampToValueAtTime(420 * pitchVar, now + 0.56);

    const bodyGain = ctx.createGain();
    bodyGain.gain.setValueAtTime(0.0001, now + 0.03);
    bodyGain.gain.linearRampToValueAtTime(0.28, now + 0.19);
    bodyGain.gain.linearRampToValueAtTime(0.2, now + 0.34);
    bodyGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.58);

    bodySrc.connect(bodyFilter);
    bodyFilter.connect(bodyGain);
    bodyGain.connect(master);
    bodySrc.start(now + 0.03, Math.random() * 0.45, 0.62);

    // ── LAYER 3: Velvety matte-paper fiber friction (70ms -> 480ms) ──
    const grainSrc = ctx.createBufferSource();
    grainSrc.buffer = noiseBuf;
    const grainFilter = ctx.createBiquadFilter();
    grainFilter.type = 'bandpass';
    grainFilter.Q.setValueAtTime(1.15, now + 0.06);
    grainFilter.frequency.setValueAtTime(1550 * pitchVar, now + 0.06);
    grainFilter.frequency.exponentialRampToValueAtTime(3100 * pitchVar, now + 0.24);
    grainFilter.frequency.exponentialRampToValueAtTime(1250 * pitchVar, now + 0.48);

    const grainGain = ctx.createGain();
    grainGain.gain.setValueAtTime(0.0001, now + 0.06);
    grainGain.gain.linearRampToValueAtTime(0.15, now + 0.2);
    grainGain.gain.linearRampToValueAtTime(0.08, now + 0.34);
    grainGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.5);

    grainSrc.connect(grainFilter);
    grainFilter.connect(grainGain);
    grainGain.connect(master);
    grainSrc.start(now + 0.06, Math.random() * 0.45, 0.52);

    // ── LAYER 4: Soft top-left release & paper settle (420ms -> 620ms) ──
    const settleSrc = ctx.createBufferSource();
    settleSrc.buffer = noiseBuf;
    const settleFilter = ctx.createBiquadFilter();
    settleFilter.type = 'lowpass';
    settleFilter.frequency.setValueAtTime(360 * pitchVar, now + 0.41);
    settleFilter.frequency.exponentialRampToValueAtTime(150, now + 0.6);

    const settleGain = ctx.createGain();
    settleGain.gain.setValueAtTime(0.0001, now + 0.41);
    settleGain.gain.linearRampToValueAtTime(0.12, now + 0.455);
    settleGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.62);

    settleSrc.connect(settleFilter);
    settleFilter.connect(settleGain);
    settleGain.connect(master);
    settleSrc.start(now + 0.41, Math.random() * 0.45, 0.26);
  } else {
    // ── BACKWARD LAY-DOWN (top-left -> bottom-right): softer air swoosh + gentle matte pat ──
    const sweepSrc = ctx.createBufferSource();
    sweepSrc.buffer = noiseBuf;
    const sweepFilter = ctx.createBiquadFilter();
    sweepFilter.type = 'bandpass';
    sweepFilter.Q.setValueAtTime(0.9, now);
    sweepFilter.frequency.setValueAtTime(620 * pitchVar, now);
    sweepFilter.frequency.exponentialRampToValueAtTime(980 * pitchVar, now + 0.18);
    sweepFilter.frequency.exponentialRampToValueAtTime(320 * pitchVar, now + 0.46);

    const sweepGain = ctx.createGain();
    sweepGain.gain.setValueAtTime(0.0001, now);
    sweepGain.gain.linearRampToValueAtTime(0.24, now + 0.15);
    sweepGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.49);

    sweepSrc.connect(sweepFilter);
    sweepFilter.connect(sweepGain);
    sweepGain.connect(master);
    sweepSrc.start(now, Math.random() * 0.45, 0.54);

    // Subtle paper fiber glide
    const fiberSrc = ctx.createBufferSource();
    fiberSrc.buffer = noiseBuf;
    const fiberFilter = ctx.createBiquadFilter();
    fiberFilter.type = 'bandpass';
    fiberFilter.Q.setValueAtTime(1.2, now + 0.03);
    fiberFilter.frequency.setValueAtTime(1850 * pitchVar, now + 0.03);
    fiberFilter.frequency.exponentialRampToValueAtTime(2700 * pitchVar, now + 0.2);
    fiberFilter.frequency.exponentialRampToValueAtTime(1050 * pitchVar, now + 0.43);

    const fiberGain = ctx.createGain();
    fiberGain.gain.setValueAtTime(0.0001, now + 0.03);
    fiberGain.gain.linearRampToValueAtTime(0.12, now + 0.17);
    fiberGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.45);

    fiberSrc.connect(fiberFilter);
    fiberFilter.connect(fiberGain);
    fiberGain.connect(master);
    fiberSrc.start(now + 0.03, Math.random() * 0.45, 0.48);

    // Soft matte landing settle onto stack
    const patSrc = ctx.createBufferSource();
    patSrc.buffer = noiseBuf;
    const patFilter = ctx.createBiquadFilter();
    patFilter.type = 'lowpass';
    patFilter.frequency.setValueAtTime(310 * pitchVar, now + 0.34);
    patFilter.frequency.exponentialRampToValueAtTime(125, now + 0.52);

    const patGain = ctx.createGain();
    patGain.gain.setValueAtTime(0.0001, now + 0.34);
    patGain.gain.linearRampToValueAtTime(0.16, now + 0.385);
    patGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.54);

    patSrc.connect(patFilter);
    patFilter.connect(patGain);
    patGain.connect(master);
    patSrc.start(now + 0.34, Math.random() * 0.45, 0.24);
  }
}

/**
 * Very delicate micro-rustle when gently lifting the bottom-right corner on hover/drag start.
 */
export function playCornerRustleSound(enabled = true): void {
  if (!enabled) return;
  const nowMs = Date.now();
  if (nowMs - lastRustleAt < 380) return;
  lastRustleAt = nowMs;

  const ctx = getAudioContext();
  if (!ctx || ctx.state !== 'running') return;

  const now = ctx.currentTime + 0.005;
  const src = ctx.createBufferSource();
  src.buffer = getPinkNoiseBuffer(ctx);

  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.Q.setValueAtTime(1.8, now);
  filter.frequency.setValueAtTime(2600, now);
  filter.frequency.exponentialRampToValueAtTime(3400, now + 0.075);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(0.055, now + 0.025);
  gain.gain.exponentialRampToValueAtTime(0.0005, now + 0.095);

  src.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  src.start(now, Math.random() * 0.5, 0.12);
}
