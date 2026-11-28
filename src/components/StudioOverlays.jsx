import React, { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Copy,
  LayoutGrid,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import MotionIcon from './MotionIcon.jsx';

export function GridSorterModal({
  isOpen,
  onClose,
  pages,
  currentPageIndex,
  onSelectPage,
  onAddPage,
  onDuplicatePage,
  onDeletePage,
}) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/45 backdrop-blur-md flex items-center justify-center p-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Page grid overview"
        onClick={(e) => e.stopPropagation()}
        className="glass-elevated w-full max-w-4xl max-h-[82vh] rounded-3xl p-6 flex flex-col gap-5 overflow-hidden"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <MotionIcon variant="wiggle"><LayoutGrid size={18} style={{ color: 'var(--accent)' }} /></MotionIcon>
            <h3 className="text-base font-bold" style={{ color: 'var(--ink-primary)' }}>
              All Pages ({pages.length})
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onAddPage}
              className="h-8 px-3 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5"
              style={{ backgroundColor: 'var(--cta-bg)', color: 'var(--cta-ink)' }}
            >
              <MotionIcon variant="quarter-spin"><Plus size={14} /></MotionIcon>
              <span>Add Page</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close grid overview"
              className="h-8 w-8 rounded-xl inline-flex items-center justify-center hover:bg-[var(--glass-hover)]"
              style={{ color: 'var(--ink-secondary)' }}
            >
              <MotionIcon variant="quarter-spin"><X size={16} /></MotionIcon>
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 pr-1">
          {pages.map((page, idx) => {
            const active = idx === currentPageIndex;
            return (
              <div
                key={page.id}
                className="rounded-2xl border p-2.5 flex flex-col gap-2 transition-all"
                style={{
                  borderColor: active ? 'var(--accent)' : 'var(--border)',
                  backgroundColor: active ? 'var(--accent-soft)' : 'var(--glass-subtle)',
                }}
              >
                <button
                  type="button"
                  onClick={() => {
                    onSelectPage(idx);
                    onClose();
                  }}
                  className="aspect-[3/2] w-full rounded-xl bg-white overflow-hidden border flex items-center justify-center"
                  style={{ borderColor: 'var(--border)' }}
                >
                  {page.thumbnail ? (
                    <img src={page.thumbnail} alt={page.label} className="w-full h-full object-contain" />
                  ) : (
                    <span className="text-xs text-zinc-400">Blank Page</span>
                  )}
                </button>
                <div className="flex items-center justify-between px-1">
                  <span className="text-xs font-bold" style={{ color: 'var(--ink-primary)' }}>
                    Page {idx + 1}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => onDuplicatePage(idx)}
                      aria-label={`Duplicate page ${idx + 1}`}
                      className="w-6 h-6 rounded-lg inline-flex items-center justify-center hover:bg-[var(--glass-hover)]"
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      <MotionIcon variant="spring-pop"><Copy size={12} /></MotionIcon>
                    </button>
                    {pages.length > 1 && (
                      <button
                        type="button"
                        onClick={() => onDeletePage(idx)}
                        aria-label={`Delete page ${idx + 1}`}
                        className="w-6 h-6 rounded-lg inline-flex items-center justify-center text-rose-500 hover:bg-rose-500/15"
                      >
                        <MotionIcon variant="lid-shake"><Trash2 size={12} /></MotionIcon>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function PresentOverlay({ isOpen, onClose, pages, initialIndex = 0, title }) {
  const [slideIdx, setSlideIdx] = useState(initialIndex);

  useEffect(() => {
    setSlideIdx(initialIndex);
  }, [initialIndex, isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' || e.key === ' ') setSlideIdx((i) => Math.min(pages.length - 1, i + 1));
      if (e.key === 'ArrowLeft') setSlideIdx((i) => Math.max(0, i - 1));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose, pages.length]);

  if (!isOpen) return null;
  const page = pages[slideIdx];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Presentation mode"
      className="fixed inset-0 z-50 bg-zinc-950/95 backdrop-blur-xl flex flex-col items-center justify-between p-6 text-white select-none"
    >
      <div className="w-full max-w-5xl flex items-center justify-between">
        <span className="text-sm font-semibold opacity-80">{title}</span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Exit presentation"
          className="h-9 px-3.5 rounded-full bg-white/10 hover:bg-white/20 text-xs font-semibold inline-flex items-center gap-1.5"
        >
          <MotionIcon variant="quarter-spin"><X size={15} /></MotionIcon>
          <span>Exit (Esc)</span>
        </button>
      </div>

      <div className="flex-1 w-full flex items-center justify-center p-4 min-h-0">
        {page?.thumbnail ? (
          <img
            src={page.thumbnail}
            alt={`Slide ${slideIdx + 1}`}
            className="max-h-full max-w-full rounded-2xl shadow-2xl border border-white/15 bg-white"
          />
        ) : (
          <div className="w-[720px] h-[450px] rounded-2xl bg-white text-zinc-400 flex items-center justify-center text-sm">
            Blank Slide {slideIdx + 1}
          </div>
        )}
      </div>

      <div className="flex items-center gap-4 bg-white/10 backdrop-blur-xl px-4 py-2 rounded-full border border-white/15">
        <button
          type="button"
          disabled={slideIdx <= 0}
          onClick={() => setSlideIdx((i) => Math.max(0, i - 1))}
          aria-label="Previous slide"
          className="h-8 w-8 rounded-full inline-flex items-center justify-center hover:bg-white/15 disabled:opacity-30"
        >
          <ChevronLeft size={18} />
        </button>
        <span className="font-mono text-xs tabular-nums">
          {slideIdx + 1} / {pages.length}
        </span>
        <button
          type="button"
          disabled={slideIdx >= pages.length - 1}
          onClick={() => setSlideIdx((i) => Math.min(pages.length - 1, i + 1))}
          aria-label="Next slide"
          className="h-8 w-8 rounded-full inline-flex items-center justify-center hover:bg-white/15 disabled:opacity-30"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
