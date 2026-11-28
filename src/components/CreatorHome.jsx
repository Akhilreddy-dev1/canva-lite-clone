import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Clock,
  Heart,
  LayoutTemplate,
  Moon,
  Plus,
  Search,
  Sun,
} from 'lucide-react';
import { FORMAT_SPECS, STUDIO_CATEGORIES } from '../data/contentPacks.js';
import { getTemplateCatalog } from '../engine/templateCatalogEngine.js';
import AtelierLogo from './AtelierLogo.jsx';
import MotionIcon from './MotionIcon.jsx';

export default function CreatorHome({
  theme,
  onToggleTheme,
  savedProjects,
  favorites,
  onToggleFavorite,
  onOpenLanding,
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
      if (q && !`${tpl.name} ${tpl.category}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [catalog, query, category, onlyFavs, favorites]);

  return (
    <div className="studio-desk h-screen w-screen flex flex-col p-3 gap-3 overflow-hidden select-none">
      {/* Floating Glass Header */}
      <header className="glass-island rounded-2xl h-14 px-5 flex items-center justify-between shrink-0">
        <button type="button" onClick={onOpenLanding} aria-label="Back to landing page">
          <AtelierLogo size={32} />
        </button>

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
            className="h-9 px-4 rounded-xl text-xs font-bold inline-flex items-center gap-1.5"
            style={{ backgroundColor: 'var(--cta-bg)', color: 'var(--cta-ink)' }}
          >
            <span>Open Studio</span>
            <MotionIcon variant="spring-pop"><ArrowRight size={14} /></MotionIcon>
          </button>
        </div>
      </header>

      <div className="flex-1 min-h-0 flex flex-col gap-3 overflow-hidden">
        {/* Format Launcher */}
        <section className="glass-island rounded-3xl p-5 shrink-0 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <h1 className="text-2xl font-extrabold tracking-tight" style={{ color: 'var(--ink-primary)' }}>
              Start something iconic
            </h1>

            <div className="glass-pill rounded-2xl h-10 px-3.5 flex items-center gap-2.5 w-full md:w-80">
              <Search size={15} style={{ color: 'var(--ink-muted)' }} />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search templates..."
                aria-label="Search templates"
                className="w-full bg-transparent text-sm outline-none"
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
                className="shrink-0 px-3.5 py-2.5 rounded-2xl border text-left transition-all hover:-translate-y-0.5 hover:border-[var(--accent)]"
                style={{ borderColor: 'var(--border)', backgroundColor: 'var(--glass-subtle)' }}
              >
                <div className="flex items-center gap-1.5 text-xs font-bold" style={{ color: 'var(--ink-primary)' }}>
                  <MotionIcon variant="quarter-spin"><Plus size={13} style={{ color: 'var(--accent)' }} /></MotionIcon>
                  <span>{fmt.label}</span>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Recent Designs Shelf */}
        {savedProjects.length > 0 && (
          <section className="glass-island rounded-2xl px-4 py-3 shrink-0">
            <div className="flex items-center gap-2 mb-2">
              <Clock size={14} style={{ color: 'var(--accent)' }} />
              <span className="text-xs font-bold" style={{ color: 'var(--ink-secondary)' }}>
                Recent Designs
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
                  className="shrink-0 w-48 rounded-xl border p-2 flex items-center gap-2.5 text-left hover:border-[var(--accent)] transition-colors"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'var(--glass-subtle)' }}
                >
                  <div className="w-12 h-9 rounded-lg bg-white overflow-hidden shrink-0 border" style={{ borderColor: 'var(--border)' }}>
                    {proj.thumbnail && <img src={proj.thumbnail} alt="" className="w-full h-full object-contain" />}
                  </div>
                  <span className="text-xs font-bold truncate" style={{ color: 'var(--ink-primary)' }}>
                    {proj.title}
                  </span>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Pinterest & Canva Curated Templates Grid */}
        <section className="glass-island rounded-3xl p-4 flex-1 min-h-0 flex flex-col gap-3 overflow-hidden">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 shrink-0">
            <button
              type="button"
              onClick={() => setOnlyFavs((v) => !v)}
              className="px-3 py-1.5 rounded-full text-xs font-semibold shrink-0 inline-flex items-center gap-1.5 border"
              style={{
                borderColor: onlyFavs ? 'var(--accent-coral)' : 'var(--border)',
                backgroundColor: onlyFavs ? 'rgba(255,90,54,0.12)' : 'var(--glass-subtle)',
                color: onlyFavs ? 'var(--accent-coral)' : 'var(--ink-secondary)',
              }}
            >
              <MotionIcon variant="spring-pop" activeKey={onlyFavs}><Heart size={12} fill={onlyFavs ? 'currentColor' : 'none'} /></MotionIcon>
              <span>Saved</span>
            </button>
            {STUDIO_CATEGORIES.map((cat) => {
              const active = cat === category;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className="px-3.5 py-1.5 rounded-full text-xs font-semibold shrink-0 transition-colors"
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

          {filtered.length === 0 ? (
            <div className="py-16 text-center space-y-2">
              <LayoutTemplate size={28} className="mx-auto opacity-40" style={{ color: 'var(--ink-muted)' }} />
              <p className="text-sm" style={{ color: 'var(--ink-muted)' }}>No templates found.</p>
            </div>
          ) : (
            <div className="flex-1 overflow-y-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 pr-1 content-start">
              {filtered.map((tpl) => {
                const isFav = favorites.includes(tpl.id);
                return (
                  <div
                    key={tpl.id}
                    className="group rounded-2xl border overflow-hidden flex flex-col transition-all hover:-translate-y-1 hover:shadow-xl"
                    style={{ borderColor: 'var(--border)', backgroundColor: 'var(--glass-subtle)' }}
                  >
                    <button
                      type="button"
                      onClick={() => onApplyTemplateAndOpen(tpl)}
                      className="w-full aspect-[4/5] overflow-hidden block [&>svg]:w-full [&>svg]:h-full [&>svg]:block"
                      dangerouslySetInnerHTML={{ __html: tpl.previewSvg }}
                    />
                    <div className="px-3 py-2 flex items-center justify-between gap-2" style={{ backgroundColor: 'var(--surface)' }}>
                      <span className="text-xs font-bold truncate" style={{ color: 'var(--ink-primary)' }}>
                        {tpl.name}
                      </span>
                      <button
                        type="button"
                        onClick={() => onToggleFavorite(tpl.id)}
                        aria-label={isFav ? 'Remove from favorites' : 'Save template'}
                        className="w-6 h-6 rounded-full inline-flex items-center justify-center hover:bg-[var(--glass-hover)] shrink-0"
                        style={{ color: isFav ? '#e11d48' : 'var(--ink-muted)' }}
                      >
                        <MotionIcon variant="spring-pop" activeKey={isFav}>
                          <Heart size={13} fill={isFav ? 'currentColor' : 'none'} />
                        </MotionIcon>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
