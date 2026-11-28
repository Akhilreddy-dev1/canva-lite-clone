import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Eye,
  EyeOff,
  Layers,
  Lock,
  Play,
  RotateCcw,
  Scissors,
  Sliders,
  Trash2,
  Unlock,
} from 'lucide-react';
import { FORMAT_SPECS } from '../data/contentPacks.js';
import { CANVAS_GRADIENTS, QUICK_SWATCHES } from '../data/brandKits.js';
import { PHOTO_CLIP_FRAMES } from '../data/stickers.js';
import { DUOTONE_PRESETS } from '../utils/creatorTools.js';
import { ELEMENT_ANIMATIONS } from '../engine/motionEngine.js';
import MotionIcon from './MotionIcon.jsx';

export default function InspectorPanel({
  selection,
  onUpdateProp,
  onRenameObject,
  onToggleShadow,
  onUpdateShadow,
  onUpdateImageFilter,
  onResetImageFilters,
  onApplyPhotoFrame,
  onApplyDuotone,
  onColorKeyCutout,
  onApplyElementAnimation,
  onUpdateMotionConfig,
  onDelete,
  canvasBackground,
  onSetCanvasBackground,
  onSetCanvasGradient,
  canvasSize,
  onResizeCanvas,
  layers,
  onSelectLayer,
  onToggleLayerVisibility,
  onToggleLayerLock,
  onMoveLayer,
  onDeleteLayer,
}) {
  const [tab, setTab] = useState('properties');
  const [chromaHex, setChromaHex] = useState('#ffffff');
  const [chromaTol, setChromaTol] = useState(42);

  return (
    <aside
      aria-label="Design inspector"
      className="glass-island rounded-2xl w-[268px] shrink-0 flex flex-col min-h-0 select-none z-10 overflow-hidden"
    >
      {/* Segmented Header */}
      <div className="p-2 border-b" style={{ borderColor: 'var(--border)' }}>
        <div className="glass-pill grid grid-cols-2 p-0.5 rounded-xl">
          <button
            type="button"
            onClick={() => setTab('properties')}
            className="h-7 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
            style={{
              backgroundColor: tab === 'properties' ? 'var(--surface)' : 'transparent',
              color: tab === 'properties' ? 'var(--ink-primary)' : 'var(--ink-secondary)',
            }}
          >
            <MotionIcon variant="wiggle" activeKey={tab === 'properties'}><Sliders size={13} /></MotionIcon>
            <span>Inspector</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('layers')}
            className="h-7 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
            style={{
              backgroundColor: tab === 'layers' ? 'var(--surface)' : 'transparent',
              color: tab === 'layers' ? 'var(--ink-primary)' : 'var(--ink-secondary)',
            }}
          >
            <MotionIcon variant="spring-pop" activeKey={tab === 'layers'}><Layers size={13} /></MotionIcon>
            <span>Layers ({layers.length})</span>
          </button>
        </div>
      </div>

      {/* Tab Body */}
      <div className="flex-1 overflow-y-auto p-3.5 space-y-4">
        {tab === 'layers' ? (
          layers.length === 0 ? (
            <div className="py-12 text-center space-y-2">
              <Layers size={24} className="mx-auto opacity-40" style={{ color: 'var(--ink-muted)' }} />
              <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>No elements on this page yet.</p>
            </div>
          ) : (
            <div className="space-y-1.5">
              {layers.map((layer, idx) => {
                const isSelected = selection?.id && selection.id === layer.id;
                return (
                  <div
                    key={layer.id}
                    className="rounded-xl border px-2.5 py-2 flex items-center gap-2 transition-colors"
                    style={{
                      borderColor: isSelected ? 'var(--accent)' : 'var(--border)',
                      backgroundColor: isSelected ? 'var(--accent-soft)' : 'var(--glass-subtle)',
                    }}
                  >
                    <button type="button" onClick={() => onSelectLayer(layer.id)} className="flex-1 min-w-0 text-left">
                      <div className="text-xs font-semibold truncate" style={{ color: 'var(--ink-primary)' }}>{layer.name}</div>
                      <div className="text-[10px] font-mono uppercase flex items-center gap-1.5" style={{ color: 'var(--ink-muted)' }}>
                        <span>{layer.type}</span>
                        {layer.motionPreset && layer.motionPreset !== 'none' && (
                          <span className="px-1 rounded" style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent-ink)' }}>
                            {layer.motionPreset}
                          </span>
                        )}
                      </div>
                    </button>
                    <div className="flex items-center gap-0.5 shrink-0">
                      <button type="button" disabled={idx === 0} onClick={() => onMoveLayer(layer.id, 'up')} aria-label="Move layer up" className="w-6 h-6 rounded-lg inline-flex items-center justify-center hover:bg-[var(--glass-hover)] disabled:opacity-30" style={{ color: 'var(--ink-secondary)' }}><ArrowUp size={12} /></button>
                      <button type="button" disabled={idx === layers.length - 1} onClick={() => onMoveLayer(layer.id, 'down')} aria-label="Move layer down" className="w-6 h-6 rounded-lg inline-flex items-center justify-center hover:bg-[var(--glass-hover)] disabled:opacity-30" style={{ color: 'var(--ink-secondary)' }}><ArrowDown size={12} /></button>
                      <button type="button" onClick={() => onToggleLayerVisibility(layer.id)} aria-label={layer.visible ? 'Hide layer' : 'Show layer'} className="w-6 h-6 rounded-lg inline-flex items-center justify-center hover:bg-[var(--glass-hover)]" style={{ color: layer.visible ? 'var(--ink-secondary)' : 'var(--ink-muted)' }}>{layer.visible ? <Eye size={12} /> : <EyeOff size={12} />}</button>
                      <button type="button" onClick={() => onToggleLayerLock(layer.id)} aria-label={layer.locked ? 'Unlock layer' : 'Lock layer'} className="w-6 h-6 rounded-lg inline-flex items-center justify-center hover:bg-[var(--glass-hover)]" style={{ color: layer.locked ? 'var(--accent-ink)' : 'var(--ink-secondary)' }}>{layer.locked ? <Lock size={12} /> : <Unlock size={12} />}</button>
                      <button type="button" onClick={() => onDeleteLayer(layer.id)} aria-label="Delete layer" className="w-6 h-6 rounded-lg inline-flex items-center justify-center text-rose-500 hover:bg-rose-500/15"><Trash2 size={12} /></button>
                    </div>
                  </div>
                );
              })}
            </div>
          )
        ) : selection ? (
          <>
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider mb-1" style={{ color: 'var(--ink-muted)' }}>Element Name</label>
              <input type="text" value={selection.name} disabled={selection.isActiveSelection} onChange={(e) => onRenameObject(e.target.value)} className="w-full h-8 px-2.5 rounded-xl border text-xs font-medium bg-transparent" style={{ borderColor: 'var(--border-strong)', color: 'var(--ink-primary)' }} />
            </div>

            {/* Transform */}
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--ink-muted)' }}>Transform</p>
              <div className="grid grid-cols-2 gap-1.5">
                {[
                  { k: 'left', lbl: 'X', v: selection.left },
                  { k: 'top', lbl: 'Y', v: selection.top },
                  { k: 'scaledWidth', lbl: 'W', v: selection.width },
                  { k: 'scaledHeight', lbl: 'H', v: selection.height },
                ].map(({ k, lbl, v }) => (
                  <label key={k} className="flex items-center justify-between px-2.5 h-8 rounded-xl border text-xs" style={{ borderColor: 'var(--border-strong)' }}>
                    <span className="font-mono text-[10px]" style={{ color: 'var(--ink-muted)' }}>{lbl}</span>
                    <input type="number" aria-label={lbl} value={v} onChange={(e) => onUpdateProp(k, Number(e.target.value))} className="w-14 text-right font-mono text-xs bg-transparent outline-none tabular-nums" style={{ color: 'var(--ink-primary)' }} />
                  </label>
                ))}
              </div>
              <div className="mt-2 space-y-1">
                <div className="flex justify-between text-xs"><span style={{ color: 'var(--ink-secondary)' }}>Rotation</span><span className="font-mono text-[11px]">{selection.angle}°</span></div>
                <input type="range" aria-label="Rotation" min={-180} max={180} value={selection.angle > 180 ? selection.angle - 360 : selection.angle} onChange={(e) => onUpdateProp('angle', Number(e.target.value))} className="studio-range w-full" />
              </div>
            </div>

            {/* Motion Control */}
            <div className="space-y-2 pt-3 border-t" style={{ borderColor: 'var(--border)' }}>
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider inline-flex items-center gap-1" style={{ color: 'var(--ink-muted)' }}>
                  <Play size={10} style={{ color: 'var(--accent)' }} /> Motion
                </span>
                <select
                  aria-label="Animation preset"
                  value={selection.motionConfig?.preset || 'none'}
                  onChange={(e) => onApplyElementAnimation(e.target.value)}
                  className="h-7 px-2 rounded-lg border text-[11px] font-semibold"
                  style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--surface)', color: 'var(--ink-primary)' }}
                >
                  {ELEMENT_ANIMATIONS.map((a) => (
                    <option key={a.id} value={a.id}>{a.label}</option>
                  ))}
                </select>
              </div>
              {selection.motionConfig?.preset && selection.motionConfig.preset !== 'none' && (
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px]" style={{ color: 'var(--ink-secondary)' }}>
                    <span>Speed</span>
                    <span className="font-mono">{(selection.motionConfig.speed || 1).toFixed(1)}x</span>
                  </div>
                  <input
                    type="range"
                    min={2}
                    max={30}
                    value={Math.round((selection.motionConfig.speed || 1) * 10)}
                    onChange={(e) => onUpdateMotionConfig({ speed: Number(e.target.value) / 10 })}
                    className="studio-range w-full"
                  />
                </div>
              )}
            </div>

            {/* Appearance */}
            <div className="space-y-2.5 pt-3 border-t" style={{ borderColor: 'var(--border)' }}>
              <p className="text-[10px] font-bold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>Appearance</p>
              <div className="space-y-1">
                <div className="flex justify-between text-xs"><span style={{ color: 'var(--ink-secondary)' }}>Opacity</span><span className="font-mono text-[11px]">{selection.opacity}%</span></div>
                <input type="range" aria-label="Opacity" min={5} max={100} value={selection.opacity} onChange={(e) => onUpdateProp('opacity', Number(e.target.value) / 100)} className="studio-range w-full" />
              </div>

              {!selection.isImage && !selection.isActiveSelection && (
                <div className="flex items-center justify-between text-xs">
                  <span style={{ color: 'var(--ink-secondary)' }}>{selection.isLine ? 'Line Color' : 'Fill'}</span>
                  <input type="color" aria-label="Fill color" value={selection.fill.startsWith('#') ? selection.fill : '#007aff'} onChange={(e) => onUpdateProp(selection.isLine ? 'stroke' : 'fill', e.target.value)} className="studio-color w-7 h-6" />
                </div>
              )}

              {!selection.isLine && !selection.isActiveSelection && (
                <div className="flex items-center justify-between text-xs">
                  <span style={{ color: 'var(--ink-secondary)' }}>Stroke</span>
                  <div className="flex items-center gap-1.5">
                    <input type="number" aria-label="Stroke width" min={0} max={40} value={selection.strokeWidth} onChange={(e) => onUpdateProp('strokeWidth', Math.max(0, Number(e.target.value)))} className="w-12 h-6 px-1.5 rounded-lg border text-right font-mono text-xs bg-transparent" style={{ borderColor: 'var(--border-strong)', color: 'var(--ink-primary)' }} />
                    <input type="color" aria-label="Stroke color" value={selection.stroke.startsWith('#') ? selection.stroke : '#14161b'} onChange={(e) => onUpdateProp('stroke', e.target.value)} className="studio-color w-7 h-6" />
                  </div>
                </div>
              )}

              {selection.isRect && (
                <div className="space-y-1">
                  <div className="flex justify-between text-xs"><span style={{ color: 'var(--ink-secondary)' }}>Corner Radius</span><span className="font-mono text-[11px]">{selection.rx}px</span></div>
                  <input type="range" aria-label="Corner radius" min={0} max={120} value={selection.rx} onChange={(e) => onUpdateProp('cornerRadius', Number(e.target.value))} className="studio-range w-full" />
                </div>
              )}
            </div>

            {/* Text spacing */}
            {selection.isText && (
              <div className="space-y-2.5 pt-3 border-t" style={{ borderColor: 'var(--border)' }}>
                <p className="text-[10px] font-bold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>Text Spacing</p>
                <div className="space-y-1">
                  <div className="flex justify-between text-xs"><span style={{ color: 'var(--ink-secondary)' }}>Line Height</span><span className="font-mono text-[11px]">{selection.lineHeight}</span></div>
                  <input type="range" min={80} max={220} value={Math.round(selection.lineHeight * 100)} onChange={(e) => onUpdateProp('lineHeight', Number(e.target.value) / 100)} className="studio-range w-full" />
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-xs"><span style={{ color: 'var(--ink-secondary)' }}>Letter Spacing</span><span className="font-mono text-[11px]">{selection.charSpacing}</span></div>
                  <input type="range" min={-80} max={600} step={10} value={selection.charSpacing} onChange={(e) => onUpdateProp('charSpacing', Number(e.target.value))} className="studio-range w-full" />
                </div>
              </div>
            )}

            {/* Photo Studio: Clipping Frames, Duotone, Color-Key Cutout & Grading */}
            {selection.isImage && (
              <div className="space-y-3 pt-3 border-t" style={{ borderColor: 'var(--border)' }}>
                <div className="flex items-center justify-between">
                  <p className="text-[10px] font-bold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>Photo Studio</p>
                  <button type="button" onClick={onResetImageFilters} className="text-[11px] font-semibold inline-flex items-center gap-1" style={{ color: 'var(--accent)' }}>
                    <RotateCcw size={11} /> Reset
                  </button>
                </div>

                <div>
                  <span className="block text-[11px] font-medium mb-1.5" style={{ color: 'var(--ink-secondary)' }}>Frame Mask</span>
                  <div className="grid grid-cols-2 gap-1.5">
                    {PHOTO_CLIP_FRAMES.map((fr) => (
                      <button key={fr.id} type="button" onClick={() => onApplyPhotoFrame(fr.id)} className="h-7 rounded-lg border text-[11px] font-medium" style={{ borderColor: selection.frameId === fr.id ? 'var(--accent)' : 'var(--border)', backgroundColor: selection.frameId === fr.id ? 'var(--accent-soft)' : 'transparent', color: 'var(--ink-primary)' }}>
                        {fr.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block text-[11px] font-medium mb-1.5" style={{ color: 'var(--ink-secondary)' }}>Duotone Look</span>
                  <div className="grid grid-cols-2 gap-1.5">
                    {DUOTONE_PRESETS.map((dt) => (
                      <button key={dt.id} type="button" onClick={() => onApplyDuotone(dt.id)} className="h-7 rounded-lg border text-[11px] font-medium inline-flex items-center justify-center gap-1.5" style={{ borderColor: selection.duotoneId === dt.id ? 'var(--accent)' : 'var(--border)', backgroundColor: selection.duotoneId === dt.id ? 'var(--accent-soft)' : 'transparent', color: 'var(--ink-primary)' }}>
                        {dt.color && <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: dt.color }} />}
                        <span>{dt.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {[{ key: 'brightness', label: 'Brightness' }, { key: 'contrast', label: 'Contrast' }, { key: 'saturation', label: 'Saturation' }].map(({ key, label }) => (
                  <div key={key} className="space-y-1">
                    <div className="flex justify-between text-xs"><span style={{ color: 'var(--ink-secondary)' }}>{label}</span><span className="font-mono text-[11px]">{selection.imageFilters[key]}%</span></div>
                    <input type="range" min={-60} max={60} value={selection.imageFilters[key]} onChange={(e) => onUpdateImageFilter(key, Number(e.target.value))} className="studio-range w-full" />
                  </div>
                ))}

                {/* Optical Color-Key Cutout */}
                <div className="p-2.5 rounded-xl border space-y-2" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--glass-subtle)' }}>
                  <div className="flex items-center justify-between text-[11px] font-semibold" style={{ color: 'var(--ink-primary)' }}>
                    <span className="inline-flex items-center gap-1"><Scissors size={12} /> Color-Key Cutout</span>
                    <input type="color" aria-label="Background color to remove" value={chromaHex} onChange={(e) => setChromaHex(e.target.value)} className="studio-color w-6 h-5" />
                  </div>
                  <input type="range" min={10} max={110} value={chromaTol} onChange={(e) => setChromaTol(Number(e.target.value))} className="studio-range w-full" />
                  <button type="button" onClick={() => onColorKeyCutout({ targetHex: chromaHex, tolerance: chromaTol })} className="w-full h-7 rounded-lg text-[11px] font-semibold" style={{ backgroundColor: 'var(--cta-bg)', color: 'var(--cta-ink)' }}>
                    Knock Out Color
                  </button>
                </div>
              </div>
            )}

            {/* Drop Shadow */}
            <div className="space-y-2 pt-3 border-t" style={{ borderColor: 'var(--border)' }}>
              <label className="flex items-center justify-between cursor-pointer">
                <span className="text-xs font-semibold" style={{ color: 'var(--ink-primary)' }}>Drop Shadow</span>
                <input type="checkbox" checked={selection.shadowEnabled} onChange={(e) => onToggleShadow(e.target.checked)} className="accent-sky-600 w-4 h-4" />
              </label>
              {selection.shadowEnabled && (
                <div className="space-y-2 pl-1">
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px]" style={{ color: 'var(--ink-secondary)' }}><span>Blur</span><span className="font-mono">{selection.shadowBlur}px</span></div>
                    <input type="range" min={0} max={60} value={selection.shadowBlur} onChange={(e) => onUpdateShadow({ blur: Number(e.target.value), offsetY: selection.shadowOffsetY })} className="studio-range w-full" />
                  </div>
                </div>
              )}
            </div>

            <button type="button" onClick={onDelete} className="w-full h-9 rounded-xl border border-rose-500/30 bg-rose-500/10 text-rose-500 text-xs font-semibold inline-flex items-center justify-center gap-1.5 hover:bg-rose-500/15">
              <MotionIcon variant="lid-shake"><Trash2 size={14} /></MotionIcon>
              <span>Delete Element</span>
            </button>
          </>
        ) : (
          /* ARTBOARD SETTINGS */
          <>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--ink-muted)' }}>Page Background</p>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium" style={{ color: 'var(--ink-secondary)' }}>Solid Color</span>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[11px] uppercase" style={{ color: 'var(--ink-muted)' }}>{canvasBackground}</span>
                  <input type="color" aria-label="Page background color" value={canvasBackground} onChange={(e) => onSetCanvasBackground(e.target.value)} className="studio-color w-7 h-6" />
                </div>
              </div>
              <div className="grid grid-cols-6 gap-1.5 mb-3">
                {QUICK_SWATCHES.map((hex) => (
                  <button key={hex} type="button" onClick={() => onSetCanvasBackground(hex)} aria-label={`Page color ${hex}`} className="h-7 rounded-lg border transition-transform hover:scale-105" style={{ backgroundColor: hex, borderColor: canvasBackground.toLowerCase() === hex.toLowerCase() ? 'var(--accent)' : 'var(--border-strong)' }} />
                ))}
              </div>
              <p className="text-[10px] font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--ink-muted)' }}>Studio Gradients</p>
              <div className="grid grid-cols-4 gap-1.5">
                {CANVAS_GRADIENTS.map((grad) => (
                  <button key={grad.id} type="button" onClick={() => onSetCanvasGradient(grad)} title={grad.name} aria-label={`Gradient ${grad.name}`} className="h-8 rounded-lg border transition-transform hover:scale-105" style={{ background: grad.css, borderColor: 'var(--border-strong)' }} />
                ))}
              </div>
            </div>

            <div className="pt-3 border-t" style={{ borderColor: 'var(--border)' }}>
              <p className="text-[10px] font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--ink-muted)' }}>Artboard Formats</p>
              <div className="space-y-1">
                {FORMAT_SPECS.slice(0, 8).map((preset) => {
                  const active = preset.width === canvasSize.width && preset.height === canvasSize.height;
                  return (
                    <button key={preset.id} type="button" onClick={() => onResizeCanvas(preset.width, preset.height)} className="w-full px-2.5 py-1.5 rounded-xl text-xs flex items-center justify-between hover:bg-[var(--glass-hover)]" style={{ backgroundColor: active ? 'var(--accent-soft)' : 'transparent', color: active ? 'var(--accent-ink)' : 'var(--ink-secondary)' }}>
                      <span className="font-medium">{preset.label}</span>
                      <span className="font-mono text-[10px]">{preset.tag}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </>
        )}
      </div>
    </aside>
  );
}
