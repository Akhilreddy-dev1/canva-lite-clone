import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  BarChart3,
  Circle,
  Diamond,
  FilePlus2,
  FolderOpen,
  Heart,
  Hexagon,
  ImagePlus,
  LayoutTemplate,
  Minus,
  PenTool,
  Pentagon,
  Plus,
  QrCode,
  Save,
  Search,
  Square,
  Star,
  Table2,
  Trash2,
  Triangle,
  Type,
  X,
} from 'lucide-react';
import { STUDIO_CATEGORIES } from '../data/contentPacks.js';
import { getTemplateCatalog } from '../engine/templateCatalogEngine.js';
import { getMotionGraphicsCatalog, MOTION_CATEGORIES } from '../data/motionGraphicsCatalog.js';
import { getStickersCatalog, STICKER_CATEGORIES } from '../data/stickers.js';
import { FONT_PAIRINGS, VECTOR_STICKERS } from '../data/elements.js';
import {
  BACKGROUND_PATTERNS,
  BRAND_PALETTES,
  CANVAS_GRADIENTS,
  QUICK_SWATCHES,
} from '../data/brandKits.js';
import VirtualizedGrid from './VirtualizedGrid.jsx';
import MotionIcon from './MotionIcon.jsx';

const PANEL_TITLES = {
  templates: 'Templates (3,200+)',
  elements: 'Elements & Shapes',
  motion: 'Motion Graphics (1,152)',
  stickers: 'Creator Stickers',
  text: 'Typography',
  tools: 'Creator Tools',
  uploads: 'Media Uploads',
  draw: 'Freehand Draw',
  brand: 'Brand & Backgrounds',
  projects: 'Saved Projects',
};

const SHAPE_BUTTONS = [
  { id: 'rect', label: 'Rectangle', icon: Square },
  { id: 'roundedRect', label: 'Rounded', rounded: true },
  { id: 'pill', label: 'Pill Badge', pill: true },
  { id: 'circle', label: 'Circle', icon: Circle },
  { id: 'triangle', label: 'Triangle', icon: Triangle },
  { id: 'diamond', label: 'Diamond', icon: Diamond },
  { id: 'pentagon', label: 'Pentagon', icon: Pentagon },
  { id: 'hexagon', label: 'Hexagon', icon: Hexagon },
  { id: 'star', label: 'Star', icon: Star },
  { id: 'line', label: 'Line', icon: Minus },
  { id: 'dashedLine', label: 'Dashed', dashed: true },
  { id: 'arrow', label: 'Arrow', icon: ArrowRight },
];

export default function SideDrawer({
  activePanel,
  onClose,
  favorites,
  onToggleFavorite,
  onApplyTemplate,
  onAddShape,
  onAddSticker,
  onAddRichSticker,
  onAddMotionGraphic,
  fillColor,
  onFillColorChange,
  onAddText,
  onAddFontPairing,
  onAddCurvedText,
  onAddChart,
  onAddTable,
  onAddQrCode,
  onAddRosette,
  uploads,
  onUploadFiles,
  onPlaceUpload,
  onRemoveUpload,
  toolMode,
  onSetToolMode,
  brushColor,
  brushWidth,
  onBrushColorChange,
  onBrushWidthChange,
  brandColors,
  onAddBrandColor,
  onRemoveBrandColor,
  onApplyColorSwatch,
  onSetCanvasGradient,
  onSetCanvasPattern,
  savedProjects,
  currentProjectId,
  onNewProject,
  onSaveProjectNow,
  onLoadProject,
  onDeleteProject,
}) {
  const [templateQuery, setTemplateQuery] = useState('');
  const [tplCategory, setTplCategory] = useState('All');
  const [onlyFavs, setOnlyFavs] = useState(false);

  const [motionQuery, setMotionQuery] = useState('');
  const [motionCat, setMotionCat] = useState('All');

  const [stickerQuery, setStickerQuery] = useState('');
  const [stickerCat, setStickerCat] = useState('All');

  const [draggingOver, setDraggingOver] = useState(false);
  const [newBrandHex, setNewBrandHex] = useState('#007aff');

  // Tool generator states
  const [curvedStr, setCurvedStr] = useState('ATELIER CREATOR STUDIO');
  const [curvedArc, setCurvedArc] = useState(160);
  const [qrText, setQrText] = useState('https://atelier.studio');
  const [tableRows, setTableRows] = useState(4);
  const [tableCols, setTableCols] = useState(3);
  const [sealLabel, setSealLabel] = useState('OFFICIAL');

  const fileInputRef = useRef(null);

  const allTemplates = useMemo(() => getTemplateCatalog(), []);
  const allMotion = useMemo(() => getMotionGraphicsCatalog(), []);
  const allStickers = useMemo(() => getStickersCatalog(), []);

  const filteredTemplates = useMemo(() => {
    const q = templateQuery.trim().toLowerCase();
    return allTemplates.filter((t) => {
      if (onlyFavs && !favorites.includes(t.id)) return false;
      if (tplCategory !== 'All' && t.category !== tplCategory) return false;
      if (q && !t.searchText.includes(q)) return false;
      return true;
    });
  }, [allTemplates, templateQuery, tplCategory, onlyFavs, favorites]);

  const filteredMotion = useMemo(() => {
    const q = motionQuery.trim().toLowerCase();
    return allMotion.filter((m) => {
      if (motionCat !== 'All' && m.category !== motionCat) return false;
      if (q && !m.searchText.includes(q)) return false;
      return true;
    });
  }, [allMotion, motionQuery, motionCat]);

  const filteredStickers = useMemo(() => {
    const q = stickerQuery.trim().toLowerCase();
    return allStickers.filter((s) => {
      if (stickerCat !== 'All' && s.category !== stickerCat) return false;
      if (q && !`${s.name} ${s.category}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [allStickers, stickerQuery, stickerCat]);

  const isVirtualizedPanel = activePanel === 'templates' || activePanel === 'motion' || activePanel === 'stickers';

  return (
    <aside
      aria-label={PANEL_TITLES[activePanel] || 'Tools panel'}
      className="glass-island rounded-2xl w-[296px] shrink-0 flex flex-col min-h-0 select-none z-10 overflow-hidden"
    >
      {/* Header */}
      <div className="h-11 shrink-0 px-3.5 flex items-center justify-between border-b" style={{ borderColor: 'var(--border)' }}>
        <h2 className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--ink-primary)' }}>
          {PANEL_TITLES[activePanel]}
        </h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close side panel"
          className="h-7 w-7 rounded-lg inline-flex items-center justify-center hover:bg-[var(--glass-hover)]"
          style={{ color: 'var(--ink-muted)' }}
        >
          <MotionIcon variant="quarter-spin"><X size={15} /></MotionIcon>
        </button>
      </div>

      {/* 1. TEMPLATES (3,200+ Virtualized) */}
      {activePanel === 'templates' && (
        <div className="flex-1 min-h-0 flex flex-col p-3 gap-2.5 overflow-hidden">
          <div className="glass-pill flex items-center gap-2 px-3 h-9 rounded-xl shrink-0">
            <Search size={14} style={{ color: 'var(--ink-muted)' }} />
            <input
              type="search"
              value={templateQuery}
              onChange={(e) => setTemplateQuery(e.target.value)}
              placeholder="Search 3,200+ templates..."
              aria-label="Search templates"
              className="w-full bg-transparent text-xs outline-none"
              style={{ color: 'var(--ink-primary)' }}
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 shrink-0">
            <button
              type="button"
              onClick={() => setOnlyFavs((v) => !v)}
              className="px-2 py-1 rounded-full text-[10px] font-bold shrink-0 inline-flex items-center gap-1 border"
              style={{
                borderColor: onlyFavs ? 'var(--accent-coral)' : 'var(--border)',
                color: onlyFavs ? 'var(--accent-coral)' : 'var(--ink-secondary)',
                backgroundColor: onlyFavs ? 'rgba(255,90,54,0.12)' : 'transparent',
              }}
            >
              <Heart size={10} fill={onlyFavs ? 'currentColor' : 'none'} />
              <span>{favorites.length}</span>
            </button>
            {STUDIO_CATEGORIES.map((cat) => {
              const active = cat === tplCategory;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setTplCategory(cat)}
                  className="px-2.5 py-1 rounded-full text-[10px] font-semibold shrink-0 transition-colors"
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

          <div className="flex items-center justify-between text-[10px] font-mono px-0.5 shrink-0" style={{ color: 'var(--ink-muted)' }}>
            <span>{filteredTemplates.length.toLocaleString()} templates</span>
            <span>60fps virtual scroll</span>
          </div>

          <VirtualizedGrid
            items={filteredTemplates}
            columns={2}
            rowHeight={122}
            gap={8}
            className="flex-1 min-h-0 pr-0.5"
            renderItem={(tpl) => {
              const isFav = favorites.includes(tpl.id);
              return (
                <div
                  className="group relative rounded-xl border overflow-hidden flex flex-col transition-all hover:border-[var(--accent)]"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'var(--glass-subtle)' }}
                >
                  <button
                    type="button"
                    data-testid={`template-${tpl.index}`}
                    onClick={() => onApplyTemplate(tpl)}
                    className="flex-1 p-2 text-left flex flex-col justify-between overflow-hidden"
                    style={{
                      background: `linear-gradient(135deg, ${tpl.palette.bg} 0%, ${tpl.palette.bg2} 100%)`,
                      color: tpl.palette.ink,
                    }}
                  >
                    <span
                      className="text-[8px] font-mono font-bold uppercase px-1.5 py-0.5 rounded w-fit"
                      style={{ backgroundColor: tpl.palette.accent, color: tpl.palette.accentInk }}
                    >
                      {tpl.badge}
                    </span>
                    <div className="text-[11px] font-extrabold leading-tight line-clamp-2" style={{ fontFamily: tpl.fontCombo.heading }}>
                      {tpl.heading}
                    </div>
                  </button>
                  <div className="px-2 py-1 flex items-center justify-between gap-1" style={{ backgroundColor: 'var(--surface)' }}>
                    <span className="text-[9px] font-semibold truncate" style={{ color: 'var(--ink-secondary)' }}>
                      {tpl.category}
                    </span>
                    <button
                      type="button"
                      onClick={() => onToggleFavorite(tpl.id)}
                      aria-label={isFav ? 'Remove favorite' : 'Favorite template'}
                      className="w-5 h-5 rounded-full inline-flex items-center justify-center"
                      style={{ color: isFav ? '#e11d48' : 'var(--ink-muted)' }}
                    >
                      <Heart size={10} fill={isFav ? 'currentColor' : 'none'} />
                    </button>
                  </div>
                </div>
              );
            }}
          />
        </div>
      )}

      {/* 2. MOTION GRAPHICS (1,152+ Virtualized Live Previews) */}
      {activePanel === 'motion' && (
        <div className="flex-1 min-h-0 flex flex-col p-3 gap-2.5 overflow-hidden">
          <div className="glass-pill flex items-center gap-2 px-3 h-9 rounded-xl shrink-0">
            <Search size={14} style={{ color: 'var(--ink-muted)' }} />
            <input
              type="search"
              value={motionQuery}
              onChange={(e) => setMotionQuery(e.target.value)}
              placeholder="Search 1,152 motion graphics..."
              aria-label="Search motion graphics"
              className="w-full bg-transparent text-xs outline-none"
              style={{ color: 'var(--ink-primary)' }}
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 shrink-0">
            {MOTION_CATEGORIES.map((cat) => {
              const active = cat === motionCat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setMotionCat(cat)}
                  className="px-2.5 py-1 rounded-full text-[10px] font-semibold shrink-0"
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

          <div className="text-[10px] font-mono px-0.5 shrink-0" style={{ color: 'var(--ink-muted)' }}>
            {filteredMotion.length.toLocaleString()} live 60fps assets · Click to add
          </div>

          <VirtualizedGrid
            items={filteredMotion}
            columns={2}
            rowHeight={116}
            gap={8}
            className="flex-1 min-h-0 pr-0.5"
            renderItem={(mg) => (
              <button
                key={mg.id}
                type="button"
                onClick={() => onAddMotionGraphic(mg)}
                className="group rounded-xl border p-2 flex flex-col items-center justify-between gap-1 hover:border-[var(--accent)] transition-colors overflow-hidden"
                style={{ borderColor: 'var(--border)', backgroundColor: 'var(--glass-subtle)' }}
              >
                <div className="flex-1 w-full flex items-center justify-center overflow-hidden">
                  <div
                    className={`w-16 h-14 flex items-center justify-center ${mg.cssClass}`}
                    dangerouslySetInnerHTML={{ __html: mg.svg }}
                  />
                </div>
                <div className="w-full flex items-center justify-between gap-1 pt-1 border-t" style={{ borderColor: 'var(--border)' }}>
                  <span className="text-[9px] font-semibold truncate" style={{ color: 'var(--ink-primary)' }}>
                    {mg.shortName}
                  </span>
                  <span className="text-[8px] font-mono uppercase px-1 rounded" style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent-ink)' }}>
                    {mg.physicsLabel}
                  </span>
                </div>
              </button>
            )}
          />
        </div>
      )}

      {/* 3. STICKERS (100+ Multi-Color SVG Stickers) */}
      {activePanel === 'stickers' && (
        <div className="flex-1 min-h-0 flex flex-col p-3 gap-2.5 overflow-hidden">
          <div className="glass-pill flex items-center gap-2 px-3 h-9 rounded-xl shrink-0">
            <Search size={14} style={{ color: 'var(--ink-muted)' }} />
            <input
              type="search"
              value={stickerQuery}
              onChange={(e) => setStickerQuery(e.target.value)}
              placeholder="Search creator stickers..."
              aria-label="Search stickers"
              className="w-full bg-transparent text-xs outline-none"
              style={{ color: 'var(--ink-primary)' }}
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 shrink-0">
            {STICKER_CATEGORIES.map((cat) => {
              const active = cat === stickerCat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setStickerCat(cat)}
                  className="px-2.5 py-1 rounded-full text-[10px] font-semibold shrink-0"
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

          <VirtualizedGrid
            items={filteredStickers}
            columns={2}
            rowHeight={96}
            gap={8}
            className="flex-1 min-h-0 pr-0.5"
            renderItem={(stk) => (
              <button
                type="button"
                onClick={() => onAddRichSticker(stk)}
                className="rounded-xl border p-2 flex flex-col items-center justify-between gap-1 hover:border-[var(--accent)] hover:scale-[1.02] transition-all"
                style={{ borderColor: 'var(--border)', backgroundColor: 'var(--glass-subtle)' }}
              >
                <div
                  className="h-14 w-full flex items-center justify-center [&>svg]:max-h-12 [&>svg]:max-w-full"
                  dangerouslySetInnerHTML={{ __html: stk.svg }}
                />
                <span className="text-[9px] font-semibold truncate w-full text-center" style={{ color: 'var(--ink-secondary)' }}>
                  {stk.name}
                </span>
              </button>
            )}
          />
        </div>
      )}

      {/* Standard Scrollable Drawers */}
      {!isVirtualizedPanel && (
        <div className="flex-1 overflow-y-auto p-3.5 space-y-5">
          {/* ELEMENTS */}
          {activePanel === 'elements' && (
            <>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>Default Fill</span>
                  <input type="color" aria-label="Default element color" value={fillColor} onChange={(e) => onFillColorChange(e.target.value)} className="studio-color w-7 h-6" />
                </div>
                <div className="grid grid-cols-6 gap-1.5">
                  {QUICK_SWATCHES.map((hex) => (
                    <button
                      key={hex}
                      type="button"
                      onClick={() => onFillColorChange(hex)}
                      aria-label={`Select color ${hex}`}
                      className="h-7 rounded-lg border transition-transform hover:scale-105"
                      style={{ backgroundColor: hex, borderColor: fillColor.toLowerCase() === hex.toLowerCase() ? 'var(--accent)' : 'var(--border-strong)' }}
                    />
                  ))}
                </div>
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--ink-muted)' }}>Geometric Shapes</p>
                <div className="grid grid-cols-3 gap-2">
                  {SHAPE_BUTTONS.map((shape) => {
                    const Icon = shape.icon;
                    return (
                      <button
                        key={shape.id}
                        type="button"
                        onClick={() => onAddShape(shape.id)}
                        className="h-[68px] rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-all hover:border-[var(--accent)] hover:bg-[var(--glass-hover)]"
                        style={{ borderColor: 'var(--border)', color: 'var(--ink-secondary)' }}
                      >
                        <MotionIcon variant="spring-pop">
                          {shape.pill ? (
                            <span className="w-7 h-3.5 rounded-full border-2 border-current" />
                          ) : shape.dashed ? (
                            <span className="w-7 border-t-2 border-dashed border-current" />
                          ) : shape.rounded ? (
                            <span className="w-5 h-5 rounded-md border-2 border-current" />
                          ) : (
                            <Icon size={19} />
                          )}
                        </MotionIcon>
                        <span className="text-[10px] font-semibold">{shape.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--ink-muted)' }}>Vector Marks</p>
                <div className="grid grid-cols-4 gap-2">
                  {VECTOR_STICKERS.map((sticker) => (
                    <button
                      key={sticker.id}
                      type="button"
                      onClick={() => onAddSticker(sticker)}
                      aria-label={`Add ${sticker.label}`}
                      className="h-14 rounded-xl border flex flex-col items-center justify-center gap-1 hover:border-[var(--accent)] hover:bg-[var(--glass-hover)]"
                      style={{ borderColor: 'var(--border)', color: 'var(--ink-primary)' }}
                    >
                      <MotionIcon variant="wiggle">
                        <svg viewBox={sticker.viewBox} className="w-5 h-5 fill-current"><path d={sticker.path} /></svg>
                      </MotionIcon>
                      <span className="text-[9px] font-medium" style={{ color: 'var(--ink-muted)' }}>{sticker.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* TEXT */}
          {activePanel === 'text' && (
            <>
              <div className="space-y-2">
                <p className="text-[10px] font-bold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>Text Hierarchy</p>
                <button type="button" onClick={() => onAddText('Add a heading', 'heading')} className="w-full px-3.5 py-3 rounded-xl border text-left hover:border-[var(--accent)] hover:bg-[var(--glass-hover)] flex items-center gap-2.5" style={{ borderColor: 'var(--border)', color: 'var(--ink-primary)' }}>
                  <MotionIcon variant="spring-pop"><Type size={18} style={{ color: 'var(--accent)' }} /></MotionIcon>
                  <span className="text-base font-extrabold tracking-tight">Add a heading</span>
                </button>
                <button type="button" onClick={() => onAddText('Add a subheading', 'subheading')} className="w-full px-3.5 py-2.5 rounded-xl border text-left hover:border-[var(--accent)] hover:bg-[var(--glass-hover)] flex items-center gap-2.5" style={{ borderColor: 'var(--border)', color: 'var(--ink-primary)' }}>
                  <MotionIcon variant="spring-pop"><Type size={15} style={{ color: 'var(--ink-secondary)' }} /></MotionIcon>
                  <span className="text-sm font-semibold">Add a subheading</span>
                </button>
                <button type="button" onClick={() => onAddText('Add a little bit of body text', 'body')} className="w-full px-3.5 py-2.5 rounded-xl border text-left hover:border-[var(--accent)] hover:bg-[var(--glass-hover)] flex items-center gap-2.5" style={{ borderColor: 'var(--border)', color: 'var(--ink-secondary)' }}>
                  <MotionIcon variant="spring-pop"><Type size={13} style={{ color: 'var(--ink-muted)' }} /></MotionIcon>
                  <span className="text-xs">Add body text</span>
                </button>
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--ink-muted)' }}>Font Pairings</p>
                <div className="space-y-2">
                  {FONT_PAIRINGS.map((pair) => (
                    <button key={pair.id} type="button" onClick={() => onAddFontPairing(pair)} className="w-full p-3 rounded-xl border text-left hover:border-[var(--accent)] hover:bg-[var(--glass-hover)] space-y-1" style={{ borderColor: 'var(--border)' }}>
                      <div className="text-base font-bold" style={{ fontFamily: pair.headingFont, color: 'var(--ink-primary)' }}>{pair.headingText}</div>
                      <div className="text-[11px]" style={{ fontFamily: pair.bodyFont, color: 'var(--ink-secondary)' }}>{pair.bodyText}</div>
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* CREATOR TOOLS (Charts, Tables, QR, Curved Text, Rosette Seals) */}
          {activePanel === 'tools' && (
            <div className="space-y-4">
              {/* Charts */}
              <div className="p-3 rounded-2xl border space-y-2.5" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--glass-subtle)' }}>
                <div className="flex items-center gap-2 text-xs font-bold" style={{ color: 'var(--ink-primary)' }}>
                  <BarChart3 size={14} style={{ color: 'var(--accent)' }} />
                  <span>Live Vector Charts</span>
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  {['bar', 'line', 'donut'].map((ct) => (
                    <button key={ct} type="button" onClick={() => onAddChart(ct)} className="h-8 rounded-xl border text-xs font-semibold capitalize hover:border-[var(--accent)]" style={{ borderColor: 'var(--border-strong)', color: 'var(--ink-primary)', backgroundColor: 'var(--surface)' }}>
                      {ct}
                    </button>
                  ))}
                </div>
              </div>

              {/* Curved Text */}
              <div className="p-3 rounded-2xl border space-y-2.5" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--glass-subtle)' }}>
                <div className="flex items-center gap-2 text-xs font-bold" style={{ color: 'var(--ink-primary)' }}>
                  <Type size={14} style={{ color: 'var(--accent-teal)' }} />
                  <span>Curved Arc Text</span>
                </div>
                <input
                  type="text"
                  value={curvedStr}
                  onChange={(e) => setCurvedStr(e.target.value)}
                  aria-label="Curved text content"
                  className="w-full h-8 px-2.5 rounded-xl border text-xs bg-transparent"
                  style={{ borderColor: 'var(--border-strong)', color: 'var(--ink-primary)' }}
                />
                <div className="flex items-center justify-between text-[11px]" style={{ color: 'var(--ink-secondary)' }}>
                  <span>Arc Sweep</span>
                  <span className="font-mono">{curvedArc}°</span>
                </div>
                <input type="range" min={60} max={320} value={curvedArc} onChange={(e) => setCurvedArc(Number(e.target.value))} className="studio-range w-full" />
                <button
                  type="button"
                  onClick={() => onAddCurvedText({ text: curvedStr, arcDeg: curvedArc, fill: fillColor })}
                  className="w-full h-8 rounded-xl text-xs font-semibold"
                  style={{ backgroundColor: 'var(--cta-bg)', color: 'var(--cta-ink)' }}
                >
                  Insert Curved Text
                </button>
              </div>

              {/* Table Grid Builder */}
              <div className="p-3 rounded-2xl border space-y-2.5" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--glass-subtle)' }}>
                <div className="flex items-center gap-2 text-xs font-bold" style={{ color: 'var(--ink-primary)' }}>
                  <Table2 size={14} style={{ color: 'var(--accent)' }} />
                  <span>Table & Schedule Grid</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <label className="text-[10px] font-semibold" style={{ color: 'var(--ink-muted)' }}>
                    Rows
                    <input type="number" min={2} max={8} value={tableRows} onChange={(e) => setTableRows(Number(e.target.value) || 3)} className="mt-1 w-full h-7 px-2 rounded-lg border font-mono text-xs bg-transparent" style={{ borderColor: 'var(--border-strong)', color: 'var(--ink-primary)' }} />
                  </label>
                  <label className="text-[10px] font-semibold" style={{ color: 'var(--ink-muted)' }}>
                    Columns
                    <input type="number" min={2} max={6} value={tableCols} onChange={(e) => setTableCols(Number(e.target.value) || 3)} className="mt-1 w-full h-7 px-2 rounded-lg border font-mono text-xs bg-transparent" style={{ borderColor: 'var(--border-strong)', color: 'var(--ink-primary)' }} />
                  </label>
                </div>
                <button type="button" onClick={() => onAddTable({ rows: tableRows, cols: tableCols })} className="w-full h-8 rounded-xl border text-xs font-semibold hover:border-[var(--accent)]" style={{ borderColor: 'var(--border-strong)', color: 'var(--ink-primary)', backgroundColor: 'var(--surface)' }}>
                  Insert {tableRows}×{tableCols} Table
                </button>
              </div>

              {/* QR Code Generator */}
              <div className="p-3 rounded-2xl border space-y-2.5" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--glass-subtle)' }}>
                <div className="flex items-center gap-2 text-xs font-bold" style={{ color: 'var(--ink-primary)' }}>
                  <QrCode size={14} style={{ color: 'var(--accent-coral)' }} />
                  <span>QR Code Badge</span>
                </div>
                <input type="text" value={qrText} onChange={(e) => setQrText(e.target.value)} aria-label="QR link or text" className="w-full h-8 px-2.5 rounded-xl border text-xs font-mono bg-transparent" style={{ borderColor: 'var(--border-strong)', color: 'var(--ink-primary)' }} />
                <button type="button" onClick={() => onAddQrCode({ text: qrText })} className="w-full h-8 rounded-xl border text-xs font-semibold hover:border-[var(--accent)]" style={{ borderColor: 'var(--border-strong)', color: 'var(--ink-primary)', backgroundColor: 'var(--surface)' }}>
                  Generate QR Badge
                </button>
              </div>

              {/* Rosette Seal Stamp */}
              <div className="p-3 rounded-2xl border space-y-2.5" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--glass-subtle)' }}>
                <div className="flex items-center gap-2 text-xs font-bold" style={{ color: 'var(--ink-primary)' }}>
                  <Award size={14} style={{ color: 'var(--accent-amber)' }} />
                  <span>Rosette Seal Stamp</span>
                </div>
                <input type="text" value={sealLabel} onChange={(e) => setSealLabel(e.target.value)} aria-label="Seal label" className="w-full h-8 px-2.5 rounded-xl border text-xs bg-transparent" style={{ borderColor: 'var(--border-strong)', color: 'var(--ink-primary)' }} />
                <button type="button" onClick={() => onAddRosette({ label: sealLabel, color: fillColor })} className="w-full h-8 rounded-xl border text-xs font-semibold hover:border-[var(--accent)]" style={{ borderColor: 'var(--border-strong)', color: 'var(--ink-primary)', backgroundColor: 'var(--surface)' }}>
                  Insert Seal Stamp
                </button>
              </div>
            </div>
          )}

          {/* UPLOADS */}
          {activePanel === 'uploads' && (
            <>
              <div
                onDragOver={(e) => { e.preventDefault(); setDraggingOver(true); }}
                onDragLeave={() => setDraggingOver(false)}
                onDrop={(e) => { e.preventDefault(); setDraggingOver(false); if (e.dataTransfer.files?.length) onUploadFiles(e.dataTransfer.files); }}
                onClick={() => fileInputRef.current?.click()}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fileInputRef.current?.click(); } }}
                className="w-full py-7 px-4 rounded-2xl border-2 border-dashed flex flex-col items-center justify-center gap-2 cursor-pointer text-center"
                style={{ borderColor: draggingOver ? 'var(--accent)' : 'var(--border-strong)', backgroundColor: draggingOver ? 'var(--accent-soft)' : 'var(--glass-subtle)' }}
              >
                <MotionIcon variant="tray-lift"><ImagePlus size={26} style={{ color: 'var(--accent)' }} /></MotionIcon>
                <div className="text-xs font-bold" style={{ color: 'var(--ink-primary)' }}>Upload media or drop files</div>
                <div className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>PNG, JPG, SVG, WebP</div>
              </div>
              <input ref={fileInputRef} type="file" accept="image/*" multiple className="hidden" onChange={(e) => { if (e.target.files?.length) onUploadFiles(e.target.files); e.target.value = ''; }} />

              {uploads.length > 0 && (
                <div className="grid grid-cols-2 gap-2">
                  {uploads.map((item) => (
                    <div key={item.id} className="group relative rounded-xl border overflow-hidden" style={{ borderColor: 'var(--border)' }}>
                      <button type="button" onClick={() => onPlaceUpload(item)} className="w-full text-left">
                        <img src={item.url} alt={item.name} className="w-full h-24 object-cover block" />
                        <span className="block px-2 py-1 text-[10px] truncate" style={{ color: 'var(--ink-secondary)', backgroundColor: 'var(--surface)' }}>{item.name}</span>
                      </button>
                      <button type="button" onClick={() => onRemoveUpload(item.id)} aria-label={`Remove ${item.name}`} className="absolute top-1.5 right-1.5 w-6 h-6 rounded-lg bg-black/65 text-white opacity-0 group-hover:opacity-100 inline-flex items-center justify-center">
                        <Trash2 size={12} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {/* DRAW */}
          {activePanel === 'draw' && (
            <>
              <div className="p-3.5 rounded-2xl border space-y-2" style={{ borderColor: toolMode === 'draw' ? 'var(--accent)' : 'var(--border)', backgroundColor: toolMode === 'draw' ? 'var(--accent-soft)' : 'var(--glass-subtle)' }}>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold" style={{ color: 'var(--ink-primary)' }}>{toolMode === 'draw' ? 'Brush Active' : 'Brush Standby'}</span>
                  <button type="button" onClick={() => onSetToolMode(toolMode === 'draw' ? 'select' : 'draw')} className="px-2.5 py-1 rounded-lg text-xs font-semibold" style={{ backgroundColor: 'var(--cta-bg)', color: 'var(--cta-ink)' }}>
                    {toolMode === 'draw' ? 'Done' : 'Start'}
                  </button>
                </div>
                <p className="text-[11px]" style={{ color: 'var(--ink-secondary)' }}>Sketch organic lines directly on the artboard.</p>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {[{ label: 'Fine Pen', size: 2 }, { label: 'Marker', size: 7 }, { label: 'Bold Brush', size: 15 }, { label: 'Highlighter', size: 28 }].map((preset) => (
                  <button key={preset.label} type="button" onClick={() => { onBrushWidthChange(preset.size); onSetToolMode('draw'); }} className="p-2.5 rounded-xl border text-left hover:border-[var(--accent)]" style={{ borderColor: brushWidth === preset.size ? 'var(--accent)' : 'var(--border)', backgroundColor: 'var(--glass-subtle)' }}>
                    <div className="flex items-center gap-1.5 text-xs font-semibold" style={{ color: 'var(--ink-primary)' }}>
                      <PenTool size={12} style={{ color: 'var(--accent)' }} /> {preset.label}
                    </div>
                    <span className="text-[10px] font-mono" style={{ color: 'var(--ink-muted)' }}>{preset.size}px</span>
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-6 gap-1.5">
                {QUICK_SWATCHES.map((hex) => (
                  <button key={hex} type="button" onClick={() => onBrushColorChange(hex)} aria-label={`Ink ${hex}`} className="h-7 rounded-lg border" style={{ backgroundColor: hex, borderColor: brushColor === hex ? 'var(--accent)' : 'var(--border-strong)' }} />
                ))}
              </div>
            </>
          )}

          {/* BRAND & BACKGROUNDS */}
          {activePanel === 'brand' && (
            <>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--ink-muted)' }}>Brand Swatches</p>
                <div className="grid grid-cols-4 gap-2 mb-2">
                  {brandColors.map((hex) => (
                    <div key={hex} className="group relative">
                      <button type="button" onClick={() => onApplyColorSwatch(hex)} aria-label={`Apply ${hex}`} className="w-full h-9 rounded-xl border" style={{ backgroundColor: hex, borderColor: 'var(--border-strong)' }} />
                      {brandColors.length > 1 && (
                        <button type="button" onClick={() => onRemoveBrandColor(hex)} aria-label={`Remove ${hex}`} className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-zinc-900 text-white text-[10px] hidden group-hover:flex items-center justify-center">×</button>
                      )}
                    </div>
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <input type="color" aria-label="New brand color" value={newBrandHex} onChange={(e) => setNewBrandHex(e.target.value)} className="studio-color w-8 h-8" />
                  <button type="button" onClick={() => onAddBrandColor(newBrandHex)} className="flex-1 h-8 rounded-xl border text-xs font-semibold inline-flex items-center justify-center gap-1 hover:bg-[var(--glass-hover)]" style={{ borderColor: 'var(--border-strong)', color: 'var(--ink-primary)' }}>
                    <Plus size={13} /> Save Swatch
                  </button>
                </div>
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--ink-muted)' }}>Studio Palettes</p>
                <div className="space-y-2">
                  {BRAND_PALETTES.map((pal) => (
                    <div key={pal.id} className="p-2 rounded-xl border space-y-1.5" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--glass-subtle)' }}>
                      <div className="text-[11px] font-semibold" style={{ color: 'var(--ink-primary)' }}>{pal.name}</div>
                      <div className="flex rounded-lg overflow-hidden h-6 border" style={{ borderColor: 'var(--border-strong)' }}>
                        {pal.colors.map((c) => (
                          <button key={c} type="button" onClick={() => onApplyColorSwatch(c)} aria-label={`Apply ${c}`} className="flex-1 h-full" style={{ backgroundColor: c }} />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--ink-muted)' }}>Studio Gradients</p>
                <div className="grid grid-cols-2 gap-2">
                  {CANVAS_GRADIENTS.map((grad) => (
                    <button key={grad.id} type="button" onClick={() => onSetCanvasGradient(grad)} className="h-12 rounded-xl border p-2 flex items-end text-left" style={{ background: grad.css, borderColor: 'var(--border-strong)' }}>
                      <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-black/45 text-white">{grad.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--ink-muted)' }}>Background Patterns</p>
                <div className="grid grid-cols-2 gap-2">
                  {BACKGROUND_PATTERNS.map((pat) => (
                    <button
                      key={pat.id}
                      type="button"
                      onClick={() => onSetCanvasPattern(pat)}
                      className="h-12 rounded-xl border p-2 flex items-end text-left"
                      style={{
                        backgroundColor: pat.bg,
                        backgroundImage: `url("data:image/svg+xml;utf8,${encodeURIComponent(pat.svg)}")`,
                        borderColor: 'var(--border-strong)',
                      }}
                    >
                      <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-black/55 text-white">{pat.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* PROJECTS */}
          {activePanel === 'projects' && (
            <>
              <div className="grid grid-cols-2 gap-2">
                <button type="button" onClick={onNewProject} className="h-9 rounded-xl border text-xs font-semibold inline-flex items-center justify-center gap-1.5 hover:bg-[var(--glass-hover)]" style={{ borderColor: 'var(--border-strong)', color: 'var(--ink-primary)' }}>
                  <MotionIcon variant="quarter-spin"><FilePlus2 size={14} /></MotionIcon> New Blank
                </button>
                <button type="button" onClick={onSaveProjectNow} className="h-9 rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-1.5" style={{ backgroundColor: 'var(--cta-bg)', color: 'var(--cta-ink)' }}>
                  <MotionIcon variant="spring-pop"><Save size={14} /></MotionIcon> Save Copy
                </button>
              </div>
              {savedProjects.length === 0 ? (
                <div className="py-10 text-center space-y-2">
                  <FolderOpen size={24} className="mx-auto opacity-40" style={{ color: 'var(--ink-muted)' }} />
                  <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>Saved designs appear here automatically.</p>
                </div>
              ) : (
                <div className="space-y-2">
                  {savedProjects.map((proj) => {
                    const active = proj.id === currentProjectId;
                    return (
                      <div key={proj.id} className="rounded-xl border p-2 flex items-center gap-2" style={{ borderColor: active ? 'var(--accent)' : 'var(--border)', backgroundColor: active ? 'var(--accent-soft)' : 'var(--glass-subtle)' }}>
                        <button type="button" onClick={() => onLoadProject(proj)} className="flex-1 min-w-0 text-left flex items-center gap-2">
                          <div className="w-12 h-9 rounded-lg border bg-white overflow-hidden shrink-0 flex items-center justify-center">
                            {proj.thumbnail ? <img src={proj.thumbnail} alt="" className="w-full h-full object-contain" /> : <LayoutTemplate size={13} className="text-zinc-400" />}
                          </div>
                          <div className="min-w-0">
                            <div className="text-xs font-bold truncate" style={{ color: 'var(--ink-primary)' }}>{proj.title}</div>
                            <div className="text-[10px] font-mono" style={{ color: 'var(--ink-muted)' }}>{proj.width}×{proj.height} · {proj.pages?.length || 1}p</div>
                          </div>
                        </button>
                        <button type="button" onClick={() => onDeleteProject(proj.id)} aria-label={`Delete ${proj.title}`} className="h-7 w-7 rounded-lg inline-flex items-center justify-center text-rose-500 hover:bg-rose-500/15">
                          <MotionIcon variant="lid-shake"><Trash2 size={13} /></MotionIcon>
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </div>
      )}
    </aside>
  );
}
