import React, { useEffect, useRef } from 'react';
import {
  AlignHorizontalJustifyCenter,
  ArrowDownToLine,
  ArrowUpToLine,
  Clipboard,
  Copy,
  Lock,
  Trash2,
} from 'lucide-react';
import MotionIcon from './MotionIcon.jsx';

export default function CanvasContextMenu({
  menu,
  hasSelection,
  hasClipboard,
  onClose,
  onCopy,
  onPaste,
  onDuplicate,
  onArrange,
  onCenterBoth,
  onToggleLock,
  onDelete,
}) {
  const ref = useRef(null);

  useEffect(() => {
    if (!menu) return undefined;
    const onDown = (e) => {
      if (ref.current && !ref.current.contains(e.target)) onClose();
    };
    window.addEventListener('mousedown', onDown);
    return () => window.removeEventListener('mousedown', onDown);
  }, [menu, onClose]);

  if (!menu) return null;

  const itemClass =
    'w-full px-3 py-1.5 rounded-lg text-xs font-medium flex items-center justify-between gap-4 hover:bg-[var(--glass-hover)] transition-colors disabled:opacity-35';

  return (
    <div
      ref={ref}
      role="menu"
      className="glass-elevated fixed z-50 w-52 rounded-2xl p-1.5 space-y-0.5 select-none"
      style={{ left: `${menu.x}px`, top: `${menu.y}px` }}
    >
      <button type="button" disabled={!hasSelection} onClick={() => { onCopy(); onClose(); }} className={itemClass} style={{ color: 'var(--ink-primary)' }}>
        <span className="inline-flex items-center gap-2"><MotionIcon variant="spring-pop"><Copy size={13} /></MotionIcon> Copy</span>
        <span className="font-mono text-[10px]" style={{ color: 'var(--ink-muted)' }}>Ctrl+C</span>
      </button>
      <button type="button" disabled={!hasClipboard} onClick={() => { onPaste(); onClose(); }} className={itemClass} style={{ color: 'var(--ink-primary)' }}>
        <span className="inline-flex items-center gap-2"><MotionIcon variant="spring-pop"><Clipboard size={13} /></MotionIcon> Paste</span>
        <span className="font-mono text-[10px]" style={{ color: 'var(--ink-muted)' }}>Ctrl+V</span>
      </button>
      <button type="button" disabled={!hasSelection} onClick={() => { onDuplicate(); onClose(); }} className={itemClass} style={{ color: 'var(--ink-primary)' }}>
        <span className="inline-flex items-center gap-2"><MotionIcon variant="spring-pop"><Copy size={13} /></MotionIcon> Duplicate</span>
        <span className="font-mono text-[10px]" style={{ color: 'var(--ink-muted)' }}>Ctrl+D</span>
      </button>

      <div className="my-1 h-px" style={{ backgroundColor: 'var(--border)' }} />

      <button type="button" disabled={!hasSelection} onClick={() => { onArrange('front'); onClose(); }} className={itemClass} style={{ color: 'var(--ink-primary)' }}>
        <span className="inline-flex items-center gap-2"><MotionIcon variant="tray-lift"><ArrowUpToLine size={13} /></MotionIcon> Bring to Front</span>
      </button>
      <button type="button" disabled={!hasSelection} onClick={() => { onArrange('back'); onClose(); }} className={itemClass} style={{ color: 'var(--ink-primary)' }}>
        <span className="inline-flex items-center gap-2"><MotionIcon variant="tray-drop"><ArrowDownToLine size={13} /></MotionIcon> Send to Back</span>
      </button>
      <button type="button" disabled={!hasSelection} onClick={() => { onCenterBoth(); onClose(); }} className={itemClass} style={{ color: 'var(--ink-primary)' }}>
        <span className="inline-flex items-center gap-2"><MotionIcon variant="spring-pop"><AlignHorizontalJustifyCenter size={13} /></MotionIcon> Center on Page</span>
      </button>
      <button type="button" disabled={!hasSelection} onClick={() => { onToggleLock(); onClose(); }} className={itemClass} style={{ color: 'var(--ink-primary)' }}>
        <span className="inline-flex items-center gap-2"><MotionIcon variant="spring-pop"><Lock size={13} /></MotionIcon> Lock / Unlock</span>
      </button>

      <div className="my-1 h-px" style={{ backgroundColor: 'var(--border)' }} />

      <button type="button" disabled={!hasSelection} onClick={() => { onDelete(); onClose(); }} className={`${itemClass} text-rose-500`}>
        <span className="inline-flex items-center gap-2"><MotionIcon variant="lid-shake"><Trash2 size={13} /></MotionIcon> Delete</span>
        <span className="font-mono text-[10px] opacity-70">Del</span>
      </button>
    </div>
  );
}
