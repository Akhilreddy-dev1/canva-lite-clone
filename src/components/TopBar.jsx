import React, { useState, useRef, useEffect } from 'react';
import {
  Check,
  ChevronDown,
  Download,
  FileJson,
  Film,
  Home,
  Keyboard,
  Moon,
  PanelRight,
  Play,
  Redo2,
  Share2,
  Sun,
  Undo2,
  Upload,
} from 'lucide-react';
import { FORMAT_SPECS } from '../data/contentPacks.js';
import MotionIcon from './MotionIcon.jsx';

export default function TopBar({
  title,
  onTitleChange,
  canvasSize,
  onResizeCanvas,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  savedStatus,
  theme,
  onToggleTheme,
  inspectorOpen,
  onToggleInspector,
  timelineOpen,
  onToggleTimeline,
  onOpenHome,
  onOpenPresent,
  onOpenShare,
  onOpenExport,
  onDownloadJson,
  onImportJson,
  onOpenShortcuts,
}) {
  const [sizeMenuOpen, setSizeMenuOpen] = useState(false);
  const [customW, setCustomW] = useState(canvasSize.width);
  const [customH, setCustomH] = useState(canvasSize.height);
  const menuRef = useRef(null);
  const importRef = useRef(null);

  useEffect(() => {
    setCustomW(canvasSize.width);
    setCustomH(canvasSize.height);
  }, [canvasSize.width, canvasSize.height]);

  useEffect(() => {
    if (!sizeMenuOpen) return undefined;
    const onOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setSizeMenuOpen(false);
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, [sizeMenuOpen]);

  const applyCustomSize = (e) => {
    e.preventDefault();
    const w = Math.max(240, Math.min(2400, Number(customW) || 900));
    const h = Math.max(240, Math.min(2400, Number(customH) || 600));
    onResizeCanvas(w, h);
    setSizeMenuOpen(false);
  };

  return (
    <header className="glass-island rounded-2xl h-13 shrink-0 flex items-center justify-between px-3 py-1.5 gap-2.5 select-none z-30">
      {/* Left: Home + Brand + Editable Title */}
      <div className="flex items-center gap-2 min-w-0">
        <button
          type="button"
          onClick={onOpenHome}
          title="Creator Home Hub (3,200+ Templates)"
          aria-label="Open Creator Home"
          className="h-8 px-2.5 rounded-xl inline-flex items-center gap-1.5 hover:bg-[var(--glass-hover)] transition-colors shrink-0"
          style={{ color: 'var(--ink-primary)' }}
        >
          <MotionIcon variant="wiggle">
            <Home size={15} />
          </MotionIcon>
          <span className="hidden lg:inline text-xs font-semibold">Home</span>
        </button>

        <div className="flex items-center gap-2 shrink-0 pr-2 border-r" style={{ borderColor: 'var(--border)' }}>
          <div
            className="w-7 h-7 rounded-xl flex items-center justify-center font-extrabold text-sm text-white shadow-sm"
            style={{ background: 'linear-gradient(135deg, #007aff 0%, #0d9488 100%)' }}
          >
            A
          </div>
          <span className="font-bold text-sm tracking-tight hidden sm:inline" style={{ color: 'var(--ink-primary)' }}>
            Atelier
          </span>
        </div>

        <input
          type="text"
          value={title}
          onChange={(e) => onTitleChange(e.target.value)}
          aria-label="Design title"
          placeholder="Untitled design"
          className="w-32 sm:w-48 px-2 py-1 rounded-xl text-xs sm:text-sm font-semibold bg-transparent border border-transparent hover:border-[var(--border)] focus:border-[var(--accent)] focus:bg-[var(--glass-subtle)] outline-none transition-colors truncate"
          style={{ color: 'var(--ink-primary)' }}
        />

        <span
          className="hidden xl:inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-full"
          style={{ color: 'var(--ink-muted)' }}
        >
          <Check size={12} style={{ color: 'var(--accent-teal)' }} />
          {savedStatus}
        </span>
      </div>

      {/* Center: Canvas Format Picker + Undo / Redo */}
      <div className="flex items-center gap-1">
        <div className="relative" ref={menuRef}>
          <button
            type="button"
            onClick={() => setSizeMenuOpen((v) => !v)}
            className="glass-pill h-8 px-2.5 rounded-xl text-xs font-medium inline-flex items-center gap-1.5 hover:bg-[var(--glass-hover)] transition-colors tabular-nums"
            style={{ color: 'var(--ink-secondary)' }}
            aria-expanded={sizeMenuOpen}
            aria-haspopup="menu"
          >
            <span className="font-mono text-[11px]">
              {canvasSize.width} × {canvasSize.height}
            </span>
            <MotionIcon variant="spring-pop" activeKey={sizeMenuOpen}>
              <ChevronDown size={13} />
            </MotionIcon>
          </button>

          {sizeMenuOpen && (
            <div className="glass-elevated absolute left-1/2 -translate-x-1/2 top-10 w-68 rounded-2xl p-2 z-50">
              <p className="text-[10px] font-bold uppercase tracking-wider px-2 py-1" style={{ color: 'var(--ink-muted)' }}>
                Artboard Presets
              </p>
              <div className="max-h-60 overflow-y-auto space-y-0.5 mb-2">
                {FORMAT_SPECS.map((preset) => {
                  const active = preset.width === canvasSize.width && preset.height === canvasSize.height;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => {
                        onResizeCanvas(preset.width, preset.height);
                        setSizeMenuOpen(false);
                      }}
                      className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-xl text-xs transition-colors hover:bg-[var(--glass-hover)]"
                      style={{
                        color: active ? 'var(--accent-ink)' : 'var(--ink-primary)',
                        backgroundColor: active ? 'var(--accent-soft)' : 'transparent',
                      }}
                    >
                      <span className="font-medium">{preset.label}</span>
                      <span className="font-mono text-[10px] opacity-75">{preset.tag}</span>
                    </button>
                  );
                })}
              </div>
              <form onSubmit={applyCustomSize} className="pt-2 border-t flex items-end gap-1.5 px-1" style={{ borderColor: 'var(--border)' }}>
                <label className="flex-1 text-[10px] font-medium" style={{ color: 'var(--ink-muted)' }}>
                  W
                  <input
                    type="number"
                    min={240}
                    max={2400}
                    value={customW}
                    onChange={(e) => setCustomW(e.target.value)}
                    className="mt-0.5 w-full h-7 px-1.5 rounded-lg border text-xs font-mono bg-transparent"
                    style={{ borderColor: 'var(--border-strong)', color: 'var(--ink-primary)' }}
                  />
                </label>
                <label className="flex-1 text-[10px] font-medium" style={{ color: 'var(--ink-muted)' }}>
                  H
                  <input
                    type="number"
                    min={240}
                    max={2400}
                    value={customH}
                    onChange={(e) => setCustomH(e.target.value)}
                    className="mt-0.5 w-full h-7 px-1.5 rounded-lg border text-xs font-mono bg-transparent"
                    style={{ borderColor: 'var(--border-strong)', color: 'var(--ink-primary)' }}
                  />
                </label>
                <button
                  type="submit"
                  className="h-7 px-2.5 rounded-lg text-xs font-semibold"
                  style={{ backgroundColor: 'var(--cta-bg)', color: 'var(--cta-ink)' }}
                >
                  Apply
                </button>
              </form>
            </div>
          )}
        </div>

        <div className="h-5 w-px mx-1" style={{ backgroundColor: 'var(--border)' }} />

        <button
          type="button"
          onClick={onUndo}
          disabled={!canUndo}
          title="Undo (Ctrl+Z)"
          aria-label="Undo"
          className="h-8 w-8 rounded-xl inline-flex items-center justify-center hover:bg-[var(--glass-hover)] disabled:opacity-35 disabled:pointer-events-none"
          style={{ color: 'var(--ink-secondary)' }}
        >
          <MotionIcon variant="arc-ccw"><Undo2 size={15} /></MotionIcon>
        </button>
        <button
          type="button"
          onClick={onRedo}
          disabled={!canRedo}
          title="Redo (Ctrl+Shift+Z)"
          aria-label="Redo"
          className="h-8 w-8 rounded-xl inline-flex items-center justify-center hover:bg-[var(--glass-hover)] disabled:opacity-35 disabled:pointer-events-none"
          style={{ color: 'var(--ink-secondary)' }}
        >
          <MotionIcon variant="arc-cw"><Redo2 size={15} /></MotionIcon>
        </button>
      </div>

      {/* Right: Studio Controls + Present + Share + Export */}
      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={onToggleTimeline}
          title="Motion Timeline"
          aria-label="Toggle motion timeline"
          className="h-8 px-2.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-[var(--glass-hover)]"
          style={{
            color: timelineOpen ? 'var(--accent-ink)' : 'var(--ink-secondary)',
            backgroundColor: timelineOpen ? 'var(--accent-soft)' : 'transparent',
          }}
        >
          <MotionIcon variant="wiggle" activeKey={timelineOpen}><Film size={14} /></MotionIcon>
          <span className="hidden lg:inline">Timeline</span>
        </button>

        <button
          type="button"
          onClick={onOpenPresent}
          title="Present Fullscreen"
          aria-label="Present design fullscreen"
          className="h-8 px-2.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1 hover:bg-[var(--glass-hover)]"
          style={{ color: 'var(--ink-secondary)' }}
        >
          <MotionIcon variant="pulse-play"><Play size={13} /></MotionIcon>
          <span className="hidden xl:inline">Present</span>
        </button>

        <button
          type="button"
          onClick={() => importRef.current?.click()}
          title="Import project JSON"
          aria-label="Import project JSON"
          className="hidden md:inline-flex h-8 w-8 rounded-xl items-center justify-center hover:bg-[var(--glass-hover)]"
          style={{ color: 'var(--ink-secondary)' }}
        >
          <MotionIcon variant="tray-lift"><Upload size={14} /></MotionIcon>
        </button>
        <input
          ref={importRef}
          type="file"
          accept=".json,application/json"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) onImportJson(file);
            e.target.value = '';
          }}
        />

        <button
          type="button"
          onClick={onDownloadJson}
          title="Save project JSON"
          aria-label="Save project JSON"
          className="hidden md:inline-flex h-8 w-8 rounded-xl items-center justify-center hover:bg-[var(--glass-hover)]"
          style={{ color: 'var(--ink-secondary)' }}
        >
          <MotionIcon variant="tray-drop"><FileJson size={14} /></MotionIcon>
        </button>

        <button
          type="button"
          onClick={onOpenShortcuts}
          title="Keyboard shortcuts (?)"
          aria-label="Keyboard shortcuts"
          className="hidden lg:inline-flex h-8 w-8 rounded-xl items-center justify-center hover:bg-[var(--glass-hover)]"
          style={{ color: 'var(--ink-secondary)' }}
        >
          <MotionIcon variant="wiggle"><Keyboard size={14} /></MotionIcon>
        </button>

        <button
          type="button"
          onClick={onToggleTheme}
          title={theme === 'dark' ? 'Daylight Glass' : 'Obsidian Glass'}
          aria-label="Toggle studio theme"
          className="h-8 w-8 rounded-xl inline-flex items-center justify-center hover:bg-[var(--glass-hover)]"
          style={{ color: 'var(--ink-secondary)' }}
        >
          <MotionIcon variant="orbital" activeKey={theme}>
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
          </MotionIcon>
        </button>

        <button
          type="button"
          onClick={onToggleInspector}
          title={inspectorOpen ? 'Hide inspector' : 'Show inspector'}
          aria-label="Toggle right inspector"
          className="h-8 w-8 rounded-xl inline-flex items-center justify-center hover:bg-[var(--glass-hover)]"
          style={{
            color: inspectorOpen ? 'var(--accent-ink)' : 'var(--ink-secondary)',
            backgroundColor: inspectorOpen ? 'var(--accent-soft)' : 'transparent',
          }}
        >
          <MotionIcon variant="spring-pop" activeKey={inspectorOpen}>
            <PanelRight size={15} />
          </MotionIcon>
        </button>

        <button
          type="button"
          onClick={onOpenShare}
          className="glass-pill h-8 px-3 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-[var(--glass-hover)]"
          style={{ color: 'var(--ink-primary)' }}
        >
          <MotionIcon variant="wiggle"><Share2 size={13} /></MotionIcon>
          <span className="hidden sm:inline">Share</span>
        </button>

        <button
          type="button"
          onClick={onOpenExport}
          className="h-8 px-3.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition-transform active:scale-95"
          style={{ backgroundColor: 'var(--cta-bg)', color: 'var(--cta-ink)' }}
        >
          <MotionIcon variant="tray-drop"><Download size={13} /></MotionIcon>
          <span>Export</span>
        </button>
      </div>
    </header>
  );
}
