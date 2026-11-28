import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Clock,
  Film,
  Heart,
  LayoutTemplate,
  Moon,
  Plus,
  Search,
  Sun,
} from 'lucide-react';
import { FORMAT_SPECS, STUDIO_CATEGORIES } from '../data/contentPacks.js';
import { getTemplateCatalog } from '../engine/templateCatalogEngine.js';
import VirtualizedGrid from './VirtualizedGrid.jsx';
import MotionIcon from './MotionIcon.jsx';

export default function CreatorHome({
  theme,
  onToggleTheme,
  savedProjects,
  favorites,
  onToggleFavorite,
  onOpenEditor,
  onStartBlankFormat,
  onApplyTemplateAndOpen,
  onLoadProject,
}) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [onlyFavs, setOnlyFavs] = useState(false);

  const catalog = useMemo(() => getTemplateCatalog(), []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return catalog.filter((tpl) => {
      if (onlyFavs && !favorites.includes(tpl.id)) return false;
      if (category !== 'All' && tpl.category !== category) return false;
      if (q && !tpl.searchText.includes(q)) return false;
      return true;
    });
  }, [catalog, query, category, onlyFavs, favorites]);

  return (
    <div className="studio-desk h-screen w-screen flex flex-col p-3 gap-3 overflow-hidden select-none">
      {/* Floating Glass Header */}
      <header className="glass-island rounded-2xl h-14 px-5 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2.5">
          <div
            className="w-8 h-8 rounded-xl flex items-center justify-center font-extrabold text-sm text-white shadow-sm"
            style={{ background: 'linear-gradient(135deg, #007aff 0%, #0d9488 100%)' }}
          >
            A
          </div>
          <div>
            <span className="font-bold text-[15px] tracking-tight" style={{ color: 'var(--ink-primary)' }}>
              Atelier
            </span>
            <span className="ml-2 text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-full" style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent-ink)' }}>
              {catalog.length.toLocaleString()} Templates · 1,152 Motion
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle studio theme"
            className="h-9 w-9 rounded-xl inline-flex items-center justify-center hover:bg-[var(--glass-hover)]"
            style={{ color: 'var(--ink-secondary)' }}
          >
            <MotionIcon variant="orbital" activeKey={theme}>
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </MotionIcon>
          </button>
          <button
            type="button"
            onClick={onOpenEditor}
            className="h-9 px-4 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5"
            style={{ backgroundColor: 'var(--cta-bg)', color: 'var(--cta-ink)' }}
          >
            <span>Return to Studio</span>
            <MotionIcon variant="spring-pop"><ArrowRight size={14} /></MotionIcon>
          </button>
        </div>
      </header>

      {/* Main Scrollable Home Content */}
      <div className="flex-1 min-h-0 flex flex-col gap-3 overflow-hidden">
        {/* Hero Glass Format Launcher */}
        <section className="glass-island rounded-3xl p-5 shrink-0 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div>
              <h1 className="text-xl font-extrabold tracking-tight" style={{ color: 'var(--ink-primary)' }}>
                What will you craft today?
              </h1>
              <p className="text-xs mt-0.5" style={{ color: 'var(--ink-muted)' }}>
                Pick a format, jump into 3,200+ studio templates, or animate with 1,152 kinetic motion graphics.
              </p>
            </div>

            <div className="glass-pill rounded-2xl h-10 px-3.5 flex items-center gap-2.5 w-full md:w-80">
              <Search size={15} style={{ color: 'var(--ink-muted)' }} />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search 3,200+ templates (YouTube, Menu, CV...)"
                aria-label="Search all templates"
                className="w-full bg-transparent text-xs outline-none"
                style={{ color: 'var(--ink-primary)' }}
              />
            </div>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {FORMAT_SPECS.map((fmt) => (
              <button
                key={fmt.id}
                type="button"
                onClick={() => onStartBlankFormat(fmt)}
                className="shrink-0 px-3.5 py-2 rounded-2xl border text-left transition-all hover:-translate-y-0.5 hover:border-[var(--accent)]"
                style={{ borderColor: 'var(--border)', backgroundColor: 'var(--glass-subtle)' }}
              >
                <div className="flex items-center gap-1.5 text-xs font-bold" style={{ color: 'var(--ink-primary)' }}>
                  <MotionIcon variant="quarter-spin"><Plus size={12} style={{ color: 'var(--accent)' }} /></MotionIcon>
                  <span>{fmt.label}</span>
                </div>
                <div className="text-[10px] font-mono mt-0.5" style={{ color: 'var(--ink-muted)' }}>
                  {fmt.tag}
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Recent Designs Shelf (if any) */}
        {savedProjects.length > 0 && (
          <section className="glass-island rounded-2xl px-4 py-3 shrink-0">
            <div className="flex items-center gap-2 mb-2">
              <Clock size={13} style={{ color: 'var(--accent)' }} />
              <span className="text-[11px] font-bold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                Recent Designs ({savedProjects.length})
              </span>
            </div>
            <div className="flex items-center gap-2.5 overflow-x-auto pb-0.5">
              {savedProjects.slice(0, 8).map((proj) => (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => {
                    onLoadProject(proj);
                    onOpenEditor();
                  }}
                  className="shrink-0 w-44 rounded-xl border p-2 flex items-center gap-2.5 text-left hover:border-[var(--accent)] transition-colors"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'var(--glass-subtle)' }}
                >
                  <div className="w-12 h-9 rounded-lg bg-white overflow-hidden shrink-0 border" style={{ borderColor: 'var(--border)' }}>
                    {proj.thumbnail && <img src={proj.thumbnail} alt="" className="w-full h-full object-contain" />}
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-bold truncate" style={{ color: 'var(--ink-primary)' }}>{proj.title}</div>
                    <div className="text-[10px] font-mono" style={{ color: 'var(--ink-muted)' }}>{proj.width}×{proj.height}</div>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Virtualized 3,200+ Template Gallery */}
        <section className="glass-island rounded-3xl p-4 flex-1 min-h-0 flex flex-col gap-3 overflow-hidden">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 flex-1">
              <button
                type="button"
                onClick={() => setOnlyFavs((v) => !v)}
                className="px-3 py-1 rounded-full text-xs font-semibold shrink-0 inline-flex items-center gap-1 border"
                style={{
                  borderColor: onlyFavs ? 'var(--accent-coral)' : 'var(--border)',
                  backgroundColor: onlyFavs ? 'rgba(255,90,54,0.12)' : 'var(--glass-subtle)',
                  color: onlyFavs ? 'var(--accent-coral)' : 'var(--ink-secondary)',
                }}
              >
                <MotionIcon variant="spring-pop" activeKey={onlyFavs}><Heart size={12} /></MotionIcon>
                <span>Saved ({favorites.length})</span>
              </button>
              {STUDIO_CATEGORIES.map((cat) => {
                const active = cat === category;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className="px-3 py-1 rounded-full text-xs font-semibold shrink-0 transition-colors"
                    style={{
                      backgroundColor: active ? 'var(--cta-bg)' : 'var(--glass-subtle)',
                      color: active ? 'var(--cta-ink)' : 'var(--ink-secondary)',
                    }}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
            <span className="text-[11px] font-mono shrink-0" style={{ color: 'var(--ink-muted)' }}>
              {filtered.length.toLocaleString()} shown
            </span>
          </div>

          <VirtualizedGrid
            items={filtered}
            columns={4}
            rowHeight={168}
            gap={12}
            className="flex-1 min-h-0 pr-1"
            renderItem={(tpl) => {
              const isFav = favorites.includes(tpl.id);
              return (
                <div
                  className="group relative rounded-2xl border overflow-hidden flex flex-col transition-all hover:-translate-y-0.5 hover:shadow-lg"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'var(--glass-subtle)' }}
                >
                  <button
                    type="button"
                    onClick={() => onApplyTemplateAndOpen(tpl)}
                    className="flex-1 p-3 text-left flex flex-col justify-between relative overflow-hidden"
                    style={{
                      background: `linear-gradient(135deg, ${tpl.palette.bg} 0%, ${tpl.palette.bg2} 100%)`,
                      color: tpl.palette.ink,
                    }}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[9px] font-mono font-bold uppercase tracking-wider px-1.5 py-0.5 rounded" style={{ backgroundColor: tpl.palette.accent, color: tpl.palette.accentInk }}>
                        {tpl.badge}
                      </span>
                      <span className="text-[9px] font-mono opacity-75">{tpl.width}×{tpl.height}</span>
                    </div>
                    <div className="text-sm font-extrabold leading-tight line-clamp-2" style={{ fontFamily: tpl.fontCombo.heading }}>
                      {tpl.heading}
                    </div>
                  </button>
                  <div className="px-3 py-1.5 flex items-center justify-between gap-1" style={{ backgroundColor: 'var(--surface)' }}>
                    <span className="text-[11px] font-semibold truncate" style={{ color: 'var(--ink-primary)' }}>
                      {tpl.name}
                    </span>
                    <button
                      type="button"
                      onClick={() => onToggleFavorite(tpl.id)}
                      aria-label={isFav ? 'Remove from favorites' : 'Save template'}
                      className="w-6 h-6 rounded-full inline-flex items-center justify-center hover:bg-[var(--glass-hover)]"
                      style={{ color: isFav ? '#e11d48' : 'var(--ink-muted)' }}
                    >
                      <MotionIcon variant="spring-pop" activeKey={isFav}>
                        <Heart size={12} fill={isFav ? 'currentColor' : 'none'} />
                      </MotionIcon>
                    </button>
                  </div>
                </div>
              );
            }}
            emptyState={
              <div className="py-16 text-center space-y-2">
                <LayoutTemplate size={26} className="mx-auto opacity-40" style={{ color: 'var(--ink-muted)' }} />
                <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>No templates match your filter.</p>
              </div>
            }
          />
        </section>
      </div>
    </div>
  );
}
