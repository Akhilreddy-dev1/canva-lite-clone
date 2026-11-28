import React from 'react';
import {
  ArrowDownToLine,
  ArrowUpToLine,
  Copy,
  Lock,
  PaintRoller,
  Play,
  Trash2,
  Unlock,
} from 'lucide-react';
import MotionIcon from './MotionIcon.jsx';

export default function FloatingObjectBar({
  coords,
  selection,
  hasCopiedStyle,
  onDuplicate,
  onToggleLock,
  onArrange,
  onOpenAnimate,
  onCopyStyle,
  onPasteStyle,
  onDelete,
}) {
  if (!selection || !coords) return null;

  return (
    <div
      className="glass-elevated absolute z-30 rounded-full px-1.5 py-1 flex items-center gap-0.5 select-none pointer-events-auto transition-all duration-150"
      style={{
        left: `${Math.max(8, coords.x)}px`,
        top: `${Math.max(8, coords.y - 46)}px`,
        transform: 'translateX(-50%)',
      }}
      role="toolbar"
      aria-label="Selected element quick actions"
    >
      <button
        type="button"
        onClick={onDuplicate}
        title="Duplicate (Ctrl+D)"
        aria-label="Duplicate element"
        className="h-7 w-7 rounded-full inline-flex items-center justify-center hover:bg-[var(--glass-hover)]"
        style={{ color: 'var(--ink-primary)' }}
      >
        <MotionIcon variant="spring-pop"><Copy size={13} /></MotionIcon>
      </button>

      <button
        type="button"
        onClick={onOpenAnimate}
        title="Animate element"
        aria-label="Animate element"
        className="h-7 px-2 rounded-full inline-flex items-center gap-1 text-[11px] font-semibold hover:bg-[var(--glass-hover)]"
        style={{ color: 'var(--accent-ink)' }}
      >
        <MotionIcon variant="pulse-play"><Play size={11} /></MotionIcon>
        <span>Animate</span>
      </button>

      <button
        type="button"
        onClick={hasCopiedStyle ? onPasteStyle : onCopyStyle}
        title={hasCopiedStyle ? 'Apply copied style' : 'Copy style (Format Painter)'}
        aria-label={hasCopiedStyle ? 'Apply copied style' : 'Copy style'}
        className="h-7 w-7 rounded-full inline-flex items-center justify-center hover:bg-[var(--glass-hover)]"
        style={{
          color: hasCopiedStyle ? 'var(--accent-ink)' : 'var(--ink-secondary)',
          backgroundColor: hasCopiedStyle ? 'var(--accent-soft)' : 'transparent',
        }}
      >
        <MotionIcon variant="wiggle"><PaintRoller size={13} /></MotionIcon>
      </button>

      <button
        type="button"
        onClick={() => onArrange('forward')}
        title="Bring forward"
        aria-label="Bring forward"
        className="h-7 w-7 rounded-full inline-flex items-center justify-center hover:bg-[var(--glass-hover)]"
        style={{ color: 'var(--ink-secondary)' }}
      >
        <MotionIcon variant="tray-lift"><ArrowUpToLine size={13} /></MotionIcon>
      </button>

      <button
        type="button"
        onClick={() => onArrange('backward')}
        title="Send backward"
        aria-label="Send backward"
        className="h-7 w-7 rounded-full inline-flex items-center justify-center hover:bg-[var(--glass-hover)]"
        style={{ color: 'var(--ink-secondary)' }}
      >
        <MotionIcon variant="tray-drop"><ArrowDownToLine size={13} /></MotionIcon>
      </button>

      <button
        type="button"
        onClick={onToggleLock}
        title={selection.locked ? 'Unlock' : 'Lock'}
        aria-label={selection.locked ? 'Unlock element' : 'Lock element'}
        className="h-7 w-7 rounded-full inline-flex items-center justify-center hover:bg-[var(--glass-hover)]"
        style={{ color: selection.locked ? 'var(--accent-ink)' : 'var(--ink-secondary)' }}
      >
        <MotionIcon variant="spring-pop" activeKey={selection.locked}>
          {selection.locked ? <Lock size={13} /> : <Unlock size={13} />}
        </MotionIcon>
      </button>

      <button
        type="button"
        onClick={onDelete}
        title="Delete"
        aria-label="Delete element"
        className="h-7 w-7 rounded-full inline-flex items-center justify-center text-rose-500 hover:bg-rose-500/15"
      >
        <MotionIcon variant="lid-shake"><Trash2 size={13} /></MotionIcon>
      </button>
    </div>
  );
}
