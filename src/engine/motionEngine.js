export const ELEMENT_ANIMATIONS = [
  { id: 'none', label: 'None', kind: 'none' },
  { id: 'float', label: 'Float', kind: 'loop' },
  { id: 'pulse', label: 'Pulse', kind: 'loop' },
  { id: 'spin', label: 'Spin', kind: 'loop' },
  { id: 'pendulum', label: 'Pendulum', kind: 'loop' },
  { id: 'bounce', label: 'Bounce', kind: 'loop' },
  { id: 'breathe', label: 'Breathe', kind: 'loop' },
  { id: 'wiggle', label: 'Wiggle', kind: 'loop' },
  { id: 'drift', label: 'Drift', kind: 'loop' },
  { id: 'rise', label: 'Rise In', kind: 'enter' },
  { id: 'pan', label: 'Pan In', kind: 'enter' },
  { id: 'fade', label: 'Fade In', kind: 'enter' },
  { id: 'pop', label: 'Pop In', kind: 'enter' },
  { id: 'tumble', label: 'Tumble In', kind: 'enter' },
];

export function captureRestingPose(obj) {
  if (!obj) return;
  obj.__restPose = {
    left: obj.left ?? 0,
    top: obj.top ?? 0,
    scaleX: obj.scaleX ?? 1,
    scaleY: obj.scaleY ?? 1,
    angle: obj.angle ?? 0,
    opacity: obj.opacity ?? 1,
  };
}

export function restoreRestingPose(obj) {
  if (!obj?.__restPose) return;
  const r = obj.__restPose;
  obj.set({
    left: r.left,
    top: r.top,
    scaleX: r.scaleX,
    scaleY: r.scaleY,
    angle: r.angle,
    opacity: r.opacity,
  });
  obj.setCoords();
}

function easeOutCubic(t) {
  const c = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - c, 3);
}

function easeOutBack(t) {
  const c = Math.max(0, Math.min(1, t));
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(c - 1, 3) + c1 * Math.pow(c - 1, 2);
}

export function applyAnimationFrame(obj, timeSec) {
  const cfg = obj?.motionConfig;
  if (!cfg || !cfg.preset || cfg.preset === 'none') return false;
  if (!obj.__restPose) captureRestingPose(obj);

  const r = obj.__restPose;
  const speed = cfg.speed || 1;
  const intensity = cfg.intensity || 1;
  const delay = cfg.delay || 0;
  const t = Math.max(0, timeSec - delay) * speed;

  let left = r.left;
  let top = r.top;
  let scaleX = r.scaleX;
  let scaleY = r.scaleY;
  let angle = r.angle;
  let opacity = r.opacity;

  switch (cfg.preset) {
    case 'float':
      top = r.top + Math.sin(t * 2.4) * 10 * intensity;
      break;
    case 'pulse': {
      const f = 1 + Math.sin(t * 4.2) * 0.08 * intensity;
      scaleX = r.scaleX * f;
      scaleY = r.scaleY * f;
      break;
    }
    case 'breathe': {
      const f = 1 + Math.sin(t * 1.8) * 0.05 * intensity;
      scaleX = r.scaleX * f;
      scaleY = r.scaleY * f;
      opacity = Math.max(0.25, r.opacity * (0.88 + 0.12 * Math.cos(t * 1.8)));
      break;
    }
    case 'spin':
      angle = (r.angle + t * 55 * intensity) % 360;
      break;
    case 'pendulum':
      angle = r.angle + Math.sin(t * 3.1) * 11 * intensity;
      break;
    case 'wiggle':
      angle = r.angle + Math.sin(t * 9.5) * 6 * intensity;
      break;
    case 'bounce':
      top = r.top - Math.abs(Math.sin(t * 3.6)) * 18 * intensity;
      break;
    case 'drift':
      left = r.left + Math.sin(t * 1.5) * 14 * intensity;
      top = r.top + Math.cos(t * 1.2) * 6 * intensity;
      break;
    case 'rise': {
      const p = easeOutCubic(Math.min(1, t / 0.85));
      top = r.top + (1 - p) * 44 * intensity;
      opacity = r.opacity * p;
      break;
    }
    case 'pan': {
      const p = easeOutCubic(Math.min(1, t / 0.85));
      left = r.left - (1 - p) * 64 * intensity;
      opacity = r.opacity * p;
      break;
    }
    case 'fade': {
      const p = easeOutCubic(Math.min(1, t / 0.9));
      opacity = r.opacity * p;
      break;
    }
    case 'pop': {
      const p = easeOutBack(Math.min(1, t / 0.7));
      const f = 0.25 + 0.75 * p;
      scaleX = r.scaleX * f;
      scaleY = r.scaleY * f;
      opacity = r.opacity * Math.min(1, t / 0.35);
      break;
    }
    case 'tumble': {
      const p = easeOutCubic(Math.min(1, t / 0.9));
      left = r.left - (1 - p) * 80 * intensity;
      angle = r.angle - (1 - p) * 45;
      opacity = r.opacity * p;
      break;
    }
    default:
      break;
  }

  obj.set({ left, top, scaleX, scaleY, angle, opacity });
  return true;
}

/**
 * 60fps Fabric motion runtime that never fights user dragging/resizing.
 */
export function createMotionController(canvas, { duration = 6, onTick } = {}) {
  let rafId = null;
  let playing = false;
  let currentTime = 0;
  let lastWall = 0;
  let isInteracting = false;

  const onMouseDown = () => {
    isInteracting = true;
    const active = canvas.getActiveObject();
    if (active) restoreRestingPose(active);
  };
  const onObjectModified = (e) => {
    if (e?.target) captureRestingPose(e.target);
    isInteracting = false;
  };
  const onMouseUp = () => {
    isInteracting = false;
  };

  canvas.on('mouse:down', onMouseDown);
  canvas.on('object:modified', onObjectModified);
  canvas.on('mouse:up', onMouseUp);

  const renderAt = (tSec) => {
    currentTime = tSec;
    let mutated = false;
    const active = canvas.getActiveObject();
    canvas.getObjects().forEach((obj) => {
      if (isInteracting && obj === active) return;
      if (applyAnimationFrame(obj, tSec)) {
        mutated = true;
      }
    });
    if (mutated) {
      canvas.requestRenderAll();
    }
    onTick?.(currentTime, playing);
  };

  const step = (wallMs) => {
    if (!playing) return;
    if (!lastWall) lastWall = wallMs;
    const dt = (wallMs - lastWall) / 1000;
    lastWall = wallMs;
    let next = currentTime + dt;
    if (next > duration) next = next % duration;
    renderAt(next);
    rafId = requestAnimationFrame(step);
  };

  return {
    play() {
      if (playing) return;
      canvas.getObjects().forEach((obj) => {
        if (obj.motionConfig?.preset && obj.motionConfig.preset !== 'none' && !obj.__restPose) {
          captureRestingPose(obj);
        }
      });
      playing = true;
      lastWall = 0;
      onTick?.(currentTime, true);
      rafId = requestAnimationFrame(step);
    },
    pause() {
      playing = false;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = null;
      canvas.getObjects().forEach((obj) => restoreRestingPose(obj));
      canvas.requestRenderAll();
      onTick?.(currentTime, false);
    },
    seek(tSec) {
      const clamped = Math.max(0, Math.min(duration, tSec));
      renderAt(clamped);
    },
    getTime: () => currentTime,
    isPlaying: () => playing,
    getDuration: () => duration,
    setDuration(d) {
      duration = Math.max(2, Math.min(30, d));
    },
    syncAllRestingPoses() {
      canvas.getObjects().forEach((obj) => captureRestingPose(obj));
    },
    dispose() {
      playing = false;
      if (rafId) cancelAnimationFrame(rafId);
      canvas.off('mouse:down', onMouseDown);
      canvas.off('object:modified', onObjectModified);
      canvas.off('mouse:up', onMouseUp);
    },
  };
}
