import React, { useState, useEffect, useRef } from 'react';
import { Check, Copy, Download, FileJson, Share2, Video, X } from 'lucide-react';
import MotionIcon from './MotionIcon.jsx';

export function ExportModal({ isOpen, onClose, title, canvasSize, onExportImage, onExportJson, onExportVideo }) {
  const [format, setFormat] = useState('png');
  const [scale, setScale] = useState(2);
  const [quality, setQuality] = useState(92);
  const [transparent, setTransparent] = useState(false);
  const [videoSec, setVideoSec] = useState(4);
  const closeRef = useRef(null);

  useEffect(() => {
    if (isOpen) closeRef.current?.focus();
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/45 backdrop-blur-md flex items-center justify-center p-4" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="export-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="glass-elevated w-full max-w-md rounded-3xl p-5 space-y-4"
      >
        <div className="flex items-center justify-between">
          <div>
            <h3 id="export-modal-title" className="text-base font-bold" style={{ color: 'var(--ink-primary)' }}>Export Design</h3>
            <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>{title || 'Untitled design'}</p>
          </div>
          <button ref={closeRef} type="button" onClick={onClose} aria-label="Close export dialog" className="h-8 w-8 rounded-xl inline-flex items-center justify-center hover:bg-[var(--glass-hover)]" style={{ color: 'var(--ink-secondary)' }}>
            <MotionIcon variant="quarter-spin"><X size={16} /></MotionIcon>
          </button>
        </div>

        <div>
          <label className="block text-xs font-semibold mb-1.5" style={{ color: 'var(--ink-secondary)' }}>File Format</label>
          <div className="grid grid-cols-5 gap-1.5">
            {[
              { id: 'png', label: 'PNG', sub: 'Crisp' },
              { id: 'jpg', label: 'JPG', sub: 'Photo' },
              { id: 'svg', label: 'SVG', sub: 'Vector' },
              { id: 'webm', label: 'WEBM', sub: '60fps' },
              { id: 'json', label: 'JSON', sub: 'Project' },
            ].map((item) => {
              const active = format === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFormat(item.id)}
                  className="p-2 rounded-xl border text-center transition-colors"
                  style={{
                    borderColor: active ? 'var(--accent)' : 'var(--border-strong)',
                    backgroundColor: active ? 'var(--accent-soft)' : 'var(--glass-subtle)',
                  }}
                >
                  <div className="text-xs font-bold" style={{ color: 'var(--ink-primary)' }}>{item.label}</div>
                  <div className="text-[9px]" style={{ color: 'var(--ink-muted)' }}>{item.sub}</div>
                </button>
              );
            })}
          </div>
        </div>

        {(format === 'png' || format === 'jpg') && (
          <div className="space-y-3">
            <div>
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="font-semibold" style={{ color: 'var(--ink-secondary)' }}>Resolution Scale</span>
                <span className="font-mono text-[11px]" style={{ color: 'var(--ink-muted)' }}>{canvasSize.width * scale} × {canvasSize.height * scale} px</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[1, 2, 3].map((s) => (
                  <button key={s} type="button" onClick={() => setScale(s)} className="h-8 rounded-xl border text-xs font-mono font-semibold" style={{ borderColor: scale === s ? 'var(--accent)' : 'var(--border-strong)', backgroundColor: scale === s ? 'var(--accent-soft)' : 'transparent', color: 'var(--ink-primary)' }}>
                    {s}x
                  </button>
                ))}
              </div>
            </div>
            {format === 'png' && (
              <label className="flex items-center justify-between text-xs cursor-pointer py-1">
                <span className="font-medium" style={{ color: 'var(--ink-primary)' }}>Transparent background</span>
                <input type="checkbox" checked={transparent} onChange={(e) => setTransparent(e.target.checked)} className="accent-sky-600 w-4 h-4" />
              </label>
            )}
            {format === 'jpg' && (
              <div className="space-y-1">
                <div className="flex justify-between text-xs"><span style={{ color: 'var(--ink-secondary)' }}>JPEG Quality</span><span className="font-mono">{quality}%</span></div>
                <input type="range" min={50} max={100} value={quality} onChange={(e) => setQuality(Number(e.target.value))} className="studio-range w-full" />
              </div>
            )}
          </div>
        )}

        {format === 'webm' && (
          <div className="space-y-2 p-3 rounded-2xl border" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--glass-subtle)' }}>
            <div className="flex justify-between text-xs">
              <span className="font-semibold" style={{ color: 'var(--ink-primary)' }}>Motion Clip Duration</span>
              <span className="font-mono">{videoSec}s @ 60fps</span>
            </div>
            <input type="range" min={2} max={12} value={videoSec} onChange={(e) => setVideoSec(Number(e.target.value))} className="studio-range w-full" />
          </div>
        )}

        <div className="pt-2 flex items-center justify-end gap-2">
          <button type="button" onClick={onClose} className="h-9 px-4 rounded-xl border text-xs font-semibold hover:bg-[var(--glass-hover)]" style={{ borderColor: 'var(--border-strong)', color: 'var(--ink-secondary)' }}>Cancel</button>
          <button
            type="button"
            onClick={() => {
              if (format === 'json') onExportJson();
              else if (format === 'webm') onExportVideo(videoSec);
              else onExportImage({ format, scale, quality: quality / 100, transparent });
              onClose();
            }}
            className="h-9 px-4 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5"
            style={{ backgroundColor: 'var(--cta-bg)', color: 'var(--cta-ink)' }}
          >
            <MotionIcon variant="tray-drop">
              {format === 'json' ? <FileJson size={14} /> : format === 'webm' ? <Video size={14} /> : <Download size={14} />}
            </MotionIcon>
            <span>Download {format.toUpperCase()}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export function ShareModal({ isOpen, onClose, title, pagesCount, canvasSize, onCopyLink }) {
  const [copied, setCopied] = useState(false);
  if (!isOpen) return null;

  const shareUrl = `${window.location.origin}${window.location.pathname}?design=${encodeURIComponent(
    (title || 'untitled').toLowerCase().replace(/\s+/g, '-')
  )}`;

  const handleCopy = () => {
    navigator.clipboard?.writeText(shareUrl).catch(() => {});
    setCopied(true);
    onCopyLink?.();
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/45 backdrop-blur-md flex items-center justify-center p-4" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-labelledby="share-modal-title" onClick={(e) => e.stopPropagation()} className="glass-elevated w-full max-w-md rounded-3xl p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Share2 size={16} style={{ color: 'var(--accent)' }} />
            <h3 id="share-modal-title" className="text-base font-bold" style={{ color: 'var(--ink-primary)' }}>Share Design</h3>
          </div>
          <button type="button" onClick={onClose} aria-label="Close share dialog" className="h-8 w-8 rounded-xl inline-flex items-center justify-center hover:bg-[var(--glass-hover)]" style={{ color: 'var(--ink-secondary)' }}>
            <MotionIcon variant="quarter-spin"><X size={16} /></MotionIcon>
          </button>
        </div>
        <div className="p-3 rounded-2xl border text-xs space-y-1" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--glass-subtle)' }}>
          <div className="font-bold" style={{ color: 'var(--ink-primary)' }}>{title || 'Untitled design'}</div>
          <div className="font-mono text-[11px]" style={{ color: 'var(--ink-muted)' }}>{canvasSize.width} × {canvasSize.height} px · {pagesCount} {pagesCount === 1 ? 'page' : 'pages'}</div>
        </div>
        <div className="flex items-center gap-2">
          <input type="text" readOnly value={shareUrl} aria-label="Share URL" className="flex-1 h-9 px-3 rounded-xl border text-xs font-mono bg-transparent outline-none" style={{ borderColor: 'var(--border-strong)', color: 'var(--ink-secondary)' }} />
          <button type="button" onClick={handleCopy} className="h-9 px-3.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 shrink-0" style={{ backgroundColor: 'var(--cta-bg)', color: 'var(--cta-ink)' }}>
            {copied ? <Check size={14} /> : <Copy size={14} />}
            <span>{copied ? 'Copied' : 'Copy link'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export function ShortcutsModal({ isOpen, onClose }) {
  if (!isOpen) return null;
  const shortcuts = [
    ['Undo / Redo', 'Ctrl+Z / Ctrl+Shift+Z'],
    ['Copy / Paste', 'Ctrl+C / Ctrl+V'],
    ['Duplicate element', 'Ctrl+D'],
    ['Group / Ungroup', 'Ctrl+G'],
    ['Play / Pause Motion', 'Space'],
    ['Delete selected', 'Delete / Backspace'],
    ['Nudge 1px / 10px', 'Arrows / Shift+Arrows'],
    ['Exit Draw / Deselect', 'Escape'],
  ];
  return (
    <div className="fixed inset-0 z-50 bg-black/45 backdrop-blur-md flex items-center justify-center p-4" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-labelledby="shortcuts-modal-title" onClick={(e) => e.stopPropagation()} className="glass-elevated w-full max-w-sm rounded-3xl p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h3 id="shortcuts-modal-title" className="text-base font-bold" style={{ color: 'var(--ink-primary)' }}>Keyboard Shortcuts</h3>
          <button type="button" onClick={onClose} aria-label="Close shortcuts dialog" className="h-8 w-8 rounded-xl inline-flex items-center justify-center hover:bg-[var(--glass-hover)]" style={{ color: 'var(--ink-secondary)' }}>
            <MotionIcon variant="quarter-spin"><X size={16} /></MotionIcon>
          </button>
        </div>
        <div className="space-y-2">
          {shortcuts.map(([action, keys]) => (
            <div key={action} className="flex items-center justify-between text-xs py-1 border-b last:border-b-0" style={{ borderColor: 'var(--border)' }}>
              <span style={{ color: 'var(--ink-secondary)' }}>{action}</span>
              <kbd className="px-2 py-0.5 rounded-lg border font-mono text-[10px]" style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--glass-subtle)', color: 'var(--ink-primary)' }}>{keys}</kbd>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Toast({ message }) {
  if (!message) return null;
  return (
    <div role="status" aria-live="polite" className="glass-elevated fixed bottom-20 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full text-xs font-semibold flex items-center gap-2 pointer-events-none" style={{ color: 'var(--ink-primary)' }}>
      <Check size={13} style={{ color: 'var(--accent-teal)' }} />
      <span>{message}</span>
    </div>
  );
}
