import React from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Copy,
  Grid,
  LayoutGrid,
  Magnet,
  Maximize2,
  Minus,
  Plus,
  Ruler,
  Trash2,
} from 'lucide-react';
import MotionIcon from './MotionIcon.jsx';

export default function PagesBar({
  pages,
  currentPageIndex,
  onSelectPage,
  onAddPage,
  onDuplicatePage,
  onDeletePage,
  onOpenGridView,
  zoom,
  onZoomChange,
  onFitZoom,
  showGrid,
  onToggleGrid,
  showRulers,
  onToggleRulers,
  snapping,
  onToggleSnapping,
}) {
  return (
    <footer className="glass-island rounded-2xl shrink-0 px-3 py-1.5 flex items-center justify-between gap-3 select-none">
      {/* Left: Prev/Next + Page Thumbnails Strip */}
      <div className="flex items-center gap-2 overflow-x-auto py-0.5 flex-1 min-w-0">
        <div className="hidden sm:inline-flex items-center gap-0.5 pr-1.5 border-r" style={{ borderColor: 'var(--border)' }}>
          <button
            type="button"
            disabled={currentPageIndex <= 0}
            onClick={() => onSelectPage(Math.max(0, currentPageIndex - 1))}
            aria-label="Previous page"
            className="h-7 w-7 rounded-lg inline-flex items-center justify-center hover:bg-[var(--glass-hover)] disabled:opacity-35"
            style={{ color: 'var(--ink-secondary)' }}
          >
            <MotionIcon variant="spring-pop"><ChevronLeft size={14} /></MotionIcon>
          </button>
          <span className="text-[11px] font-mono tabular-nums px-1" style={{ color: 'var(--ink-muted)' }}>
            {currentPageIndex + 1}/{pages.length}
          </span>
          <button
            type="button"
            disabled={currentPageIndex >= pages.length - 1}
            onClick={() => onSelectPage(Math.min(pages.length - 1, currentPageIndex + 1))}
            aria-label="Next page"
            className="h-7 w-7 rounded-lg inline-flex items-center justify-center hover:bg-[var(--glass-hover)] disabled:opacity-35"
            style={{ color: 'var(--ink-secondary)' }}
          >
            <MotionIcon variant="spring-pop"><ChevronRight size={14} /></MotionIcon>
          </button>
        </div>

        {pages.map((page, idx) => {
          const active = idx === currentPageIndex;
          return (
            <div key={page.id} className="group relative shrink-0 flex items-center">
              <button
                type="button"
                onClick={() => onSelectPage(idx)}
                className="relative w-[74px] h-[46px] rounded-xl overflow-hidden border transition-all flex items-center justify-center"
                style={{
                  borderColor: active ? 'var(--accent)' : 'var(--border-strong)',
                  boxShadow: active ? '0 0 0 2px var(--accent-soft)' : 'none',
                  backgroundColor: '#ffffff',
                }}
                aria-label={`Select ${page.label}`}
                aria-current={active ? 'page' : undefined}
              >
                {page.thumbnail ? (
                  <img src={page.thumbnail} alt={page.label} className="w-full h-full object-contain pointer-events-none" />
                ) : (
                  <span className="text-[10px] font-medium text-zinc-400">Page {idx + 1}</span>
                )}
                <span
                  className="absolute bottom-0.5 left-1 px-1 rounded text-[9px] font-mono font-bold leading-tight text-white"
                  style={{ backgroundColor: active ? 'var(--accent)' : 'rgba(20,22,27,0.72)' }}
                >
                  {idx + 1}
                </span>
              </button>

              {active && (
                <div className="ml-1 flex flex-col gap-0.5">
                  <button type="button" onClick={() => onDuplicatePage(idx)} title="Duplicate page" aria-label="Duplicate page" className="w-5 h-5 rounded-md inline-flex items-center justify-center hover:bg-[var(--glass-hover)]" style={{ color: 'var(--ink-secondary)' }}>
                    <MotionIcon variant="spring-pop"><Copy size={11} /></MotionIcon>
                  </button>
                  {pages.length > 1 && (
                    <button type="button" onClick={() => onDeletePage(idx)} title="Delete page" aria-label="Delete page" className="w-5 h-5 rounded-md inline-flex items-center justify-center text-rose-500 hover:bg-rose-500/15">
                      <MotionIcon variant="lid-shake"><Trash2 size={11} /></MotionIcon>
                    </button>
                  )}
                </div>
              )}
            </div>
          );
        })}

        <button
          type="button"
          onClick={onAddPage}
          className="shrink-0 h-[46px] px-3 rounded-xl border border-dashed inline-flex items-center gap-1.5 text-xs font-semibold transition-colors hover:bg-[var(--glass-hover)]"
          style={{ borderColor: 'var(--border-strong)', color: 'var(--ink-secondary)' }}
        >
          <MotionIcon variant="quarter-spin"><Plus size={14} /></MotionIcon>
          <span>Add page</span>
        </button>
      </div>

      {/* Right: Grid View, Rulers, Dot Grid, Snap, Zoom */}
      <div className="flex items-center gap-1 shrink-0 pl-2 border-l" style={{ borderColor: 'var(--border)' }}>
        <button
          type="button"
          onClick={onOpenGridView}
          title="Grid view (All pages)"
          aria-label="Open page grid overview"
          className="h-7 px-2 rounded-lg inline-flex items-center gap-1 text-[11px] font-semibold hover:bg-[var(--glass-hover)]"
          style={{ color: 'var(--ink-secondary)' }}
        >
          <MotionIcon variant="wiggle"><LayoutGrid size={13} /></MotionIcon>
          <span className="hidden lg:inline">Grid</span>
        </button>

        <button
          type="button"
          onClick={onToggleRulers}
          title={showRulers ? 'Hide rulers & safe margin' : 'Show rulers & safe margin'}
          aria-label="Toggle rulers and safe margin"
          className="h-7 w-7 rounded-lg inline-flex items-center justify-center hover:bg-[var(--glass-hover)]"
          style={{
            color: showRulers ? 'var(--accent-ink)' : 'var(--ink-muted)',
            backgroundColor: showRulers ? 'var(--accent-soft)' : 'transparent',
          }}
        >
          <MotionIcon variant="wiggle" activeKey={showRulers}><Ruler size={13} /></MotionIcon>
        </button>

        <button
          type="button"
          onClick={onToggleGrid}
          title={showGrid ? 'Hide dot grid' : 'Show dot grid'}
          aria-label="Toggle stage grid"
          className="h-7 w-7 rounded-lg inline-flex items-center justify-center hover:bg-[var(--glass-hover)]"
          style={{
            color: showGrid ? 'var(--accent-ink)' : 'var(--ink-muted)',
            backgroundColor: showGrid ? 'var(--accent-soft)' : 'transparent',
          }}
        >
          <MotionIcon variant="spring-pop" activeKey={showGrid}><Grid size={13} /></MotionIcon>
        </button>

        <button
          type="button"
          onClick={onToggleSnapping}
          title={snapping ? 'Smart snap guides ON' : 'Smart snap guides OFF'}
          aria-label="Toggle smart snapping guides"
          className="h-7 w-7 rounded-lg inline-flex items-center justify-center hover:bg-[var(--glass-hover)]"
          style={{
            color: snapping ? 'var(--accent-ink)' : 'var(--ink-muted)',
            backgroundColor: snapping ? 'var(--accent-soft)' : 'transparent',
          }}
        >
          <MotionIcon variant="orbital" activeKey={snapping}><Magnet size={13} /></MotionIcon>
        </button>

        <div className="h-4 w-px mx-1" style={{ backgroundColor: 'var(--border)' }} />

        <button type="button" onClick={() => onZoomChange(Math.max(0.25, Number((zoom - 0.1).toFixed(2))))} aria-label="Zoom out" className="h-7 w-7 rounded-lg inline-flex items-center justify-center hover:bg-[var(--glass-hover)]" style={{ color: 'var(--ink-secondary)' }}>
          <Minus size={13} />
        </button>

        <input
          type="range"
          aria-label="Zoom level"
          min={25}
          max={200}
          value={Math.round(zoom * 100)}
          onChange={(e) => onZoomChange(Number(e.target.value) / 100)}
          className="studio-range w-20 hidden sm:block"
        />

        <span className="text-xs font-mono font-medium tabular-nums w-10 text-center" style={{ color: 'var(--ink-primary)' }}>
          {Math.round(zoom * 100)}%
        </span>

        <button type="button" onClick={() => onZoomChange(Math.min(2, Number((zoom + 0.1).toFixed(2))))} aria-label="Zoom in" className="h-7 w-7 rounded-lg inline-flex items-center justify-center hover:bg-[var(--glass-hover)]" style={{ color: 'var(--ink-secondary)' }}>
          <Plus size={13} />
        </button>

        <button type="button" onClick={onFitZoom} title="Fit canvas to screen" aria-label="Fit canvas to screen" className="h-7 px-2 rounded-lg text-[11px] font-semibold inline-flex items-center gap-1 hover:bg-[var(--glass-hover)]" style={{ color: 'var(--ink-secondary)' }}>
          <MotionIcon variant="spring-pop"><Maximize2 size={12} /></MotionIcon>
          <span className="hidden md:inline">Fit</span>
        </button>
      </div>
    </footer>
  );
}
