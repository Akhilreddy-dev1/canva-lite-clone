import React, { useState } from 'react';
import {
  AlignCenter,
  AlignHorizontalJustifyCenter,
  AlignHorizontalJustifyEnd,
  AlignHorizontalJustifyStart,
  AlignLeft,
  AlignRight,
  AlignVerticalJustifyCenter,
  ArrowDownToLine,
  ArrowUpToLine,
  Bold,
  Copy,
  FlipHorizontal2,
  FlipVertical2,
  Group,
  Italic,
  Lock,
  Minus,
  MousePointer2,
  PaintRoller,
  PenTool,
  Pipette,
  Play,
  Plus,
  Strikethrough,
  Trash2,
  Underline,
  Ungroup,
  Unlock,
} from 'lucide-react';
import { FONT_FAMILIES } from '../data/elements.js';
import { TEXT_EFFECTS } from '../utils/creatorTools.js';
import { ELEMENT_ANIMATIONS } from '../engine/motionEngine.js';
import MotionIcon from './MotionIcon.jsx';

export default function EditorToolbar({
  toolMode,
  onSetToolMode,
  selection,
  onUpdateProp,
  onApplyTextEffect,
  onApplyElementAnimation,
  onDuplicate,
  onDelete,
  onToggleLock,
  onFlip,
  onArrange,
  onAlignCanvas,
  onGroup,
  onUngroup,
  onEyedropper,
  hasCopiedStyle,
  onCopyStyle,
  onPasteStyle,
  brushColor,
  brushWidth,
  onBrushColorChange,
  onBrushWidthChange,
  onToggleUppercase,
}) {
  const [effectsOpen, setEffectsOpen] = useState(false);
  const [animateOpen, setAnimateOpen] = useState(false);

  const iconBtnClass =
    'h-7 w-7 rounded-lg inline-flex items-center justify-center transition-colors hover:bg-[var(--glass-hover)]';

  return (
    <div
      role="toolbar"
      aria-label="Canvas formatting toolbar"
      className="glass-island rounded-2xl h-11 shrink-0 px-2.5 flex items-center justify-between gap-2 select-none relative z-20"
    >
      <div className="flex items-center gap-1 min-w-max overflow-x-auto">
        {/* Select / Draw segmented pill */}
        <div className="glass-pill inline-flex items-center p-0.5 rounded-xl">
          <button
            type="button"
            onClick={() => onSetToolMode('select')}
            aria-pressed={toolMode === 'select'}
            className="h-7 px-2.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
            style={{
              backgroundColor: toolMode === 'select' ? 'var(--surface)' : 'transparent',
              color: toolMode === 'select' ? 'var(--ink-primary)' : 'var(--ink-secondary)',
            }}
          >
            <MotionIcon variant="spring-pop" activeKey={toolMode === 'select'}><MousePointer2 size={13} /></MotionIcon>
            <span>Select</span>
          </button>
          <button
            type="button"
            onClick={() => onSetToolMode('draw')}
            aria-pressed={toolMode === 'draw'}
            className="h-7 px-2.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
            style={{
              backgroundColor: toolMode === 'draw' ? 'var(--surface)' : 'transparent',
              color: toolMode === 'draw' ? 'var(--accent-ink)' : 'var(--ink-secondary)',
            }}
          >
            <MotionIcon variant="wiggle" activeKey={toolMode === 'draw'}><PenTool size={13} /></MotionIcon>
            <span>Draw</span>
          </button>
        </div>

        {/* Eyedropper & Format Painter */}
        <button
          type="button"
          onClick={onEyedropper}
          title="Eyedropper color picker"
          aria-label="Eyedropper color picker"
          className={iconBtnClass}
          style={{ color: 'var(--ink-secondary)' }}
        >
          <MotionIcon variant="wiggle"><Pipette size={14} /></MotionIcon>
        </button>

        {selection && (
          <button
            type="button"
            onClick={hasCopiedStyle ? onPasteStyle : onCopyStyle}
            title={hasCopiedStyle ? 'Apply copied style' : 'Copy style (Format Painter)'}
            aria-label={hasCopiedStyle ? 'Apply copied style' : 'Copy style'}
            className={iconBtnClass}
            style={{
              color: hasCopiedStyle ? 'var(--accent-ink)' : 'var(--ink-secondary)',
              backgroundColor: hasCopiedStyle ? 'var(--accent-soft)' : 'transparent',
            }}
          >
            <MotionIcon variant="wiggle" activeKey={hasCopiedStyle}><PaintRoller size={14} /></MotionIcon>
          </button>
        )}

        {/* Draw brush controls */}
        {toolMode === 'draw' && (
          <>
            <div className="h-5 w-px mx-1" style={{ backgroundColor: 'var(--border)' }} />
            <label className="inline-flex items-center gap-1.5 text-xs font-medium" style={{ color: 'var(--ink-secondary)' }}>
              Ink
              <input type="color" aria-label="Brush color" value={brushColor} onChange={(e) => onBrushColorChange(e.target.value)} className="studio-color w-6 h-6" />
            </label>
            <label className="inline-flex items-center gap-2 text-xs font-medium ml-2" style={{ color: 'var(--ink-secondary)' }}>
              Size
              <input type="range" aria-label="Brush width" min={1} max={44} value={brushWidth} onChange={(e) => onBrushWidthChange(Number(e.target.value))} className="studio-range w-24" />
              <span className="font-mono text-[11px] tabular-nums w-6">{brushWidth}px</span>
            </label>
          </>
        )}

        {/* Text formatting controls */}
        {toolMode === 'select' && selection?.isText && (
          <>
            <div className="h-5 w-px mx-1" style={{ backgroundColor: 'var(--border)' }} />
            <select
              aria-label="Font family"
              value={selection.fontFamily}
              onChange={(e) => onUpdateProp('fontFamily', e.target.value)}
              className="h-7 px-2 rounded-lg border text-xs font-medium max-w-[144px]"
              style={{ borderColor: 'var(--border-strong)', color: 'var(--ink-primary)', backgroundColor: 'var(--surface)' }}
            >
              {FONT_FAMILIES.map((f) => (
                <option key={f} value={f} style={{ fontFamily: f }}>{f}</option>
              ))}
            </select>

            <div className="inline-flex items-center rounded-lg border h-7 overflow-hidden" style={{ borderColor: 'var(--border-strong)' }}>
              <button type="button" aria-label="Decrease font size" onClick={() => onUpdateProp('fontSize', Math.max(8, selection.fontSize - 2))} className="w-6 h-full inline-flex items-center justify-center hover:bg-[var(--glass-hover)]" style={{ color: 'var(--ink-secondary)' }}>
                <Minus size={11} />
              </button>
              <input
                aria-label="Font size"
                type="number"
                min={8}
                max={240}
                value={selection.fontSize}
                onChange={(e) => onUpdateProp('fontSize', Math.max(8, Number(e.target.value) || 16))}
                className="w-10 h-full text-center text-xs font-mono tabular-nums bg-transparent outline-none border-x"
                style={{ borderColor: 'var(--border)', color: 'var(--ink-primary)' }}
              />
              <button type="button" aria-label="Increase font size" onClick={() => onUpdateProp('fontSize', Math.min(240, selection.fontSize + 2))} className="w-6 h-full inline-flex items-center justify-center hover:bg-[var(--glass-hover)]" style={{ color: 'var(--ink-secondary)' }}>
                <Plus size={11} />
              </button>
            </div>

            <input type="color" aria-label="Text color" value={selection.fill.startsWith('#') ? selection.fill : '#14161b'} onChange={(e) => onUpdateProp('fill', e.target.value)} className="studio-color w-7 h-7" />

            <button type="button" title="Bold" aria-label="Bold" onClick={() => onUpdateProp('fontWeight', selection.fontWeight === '700' || selection.fontWeight === 'bold' ? '400' : '700')} className={iconBtnClass} style={{ color: selection.fontWeight === '700' || selection.fontWeight === 'bold' ? 'var(--accent-ink)' : 'var(--ink-secondary)', backgroundColor: selection.fontWeight === '700' || selection.fontWeight === 'bold' ? 'var(--accent-soft)' : 'transparent' }}>
              <MotionIcon variant="spring-pop" activeKey={selection.fontWeight}><Bold size={14} /></MotionIcon>
            </button>
            <button type="button" title="Italic" aria-label="Italic" onClick={() => onUpdateProp('fontStyle', selection.fontStyle === 'italic' ? 'normal' : 'italic')} className={iconBtnClass} style={{ color: selection.fontStyle === 'italic' ? 'var(--accent-ink)' : 'var(--ink-secondary)', backgroundColor: selection.fontStyle === 'italic' ? 'var(--accent-soft)' : 'transparent' }}>
              <MotionIcon variant="spring-pop" activeKey={selection.fontStyle}><Italic size={14} /></MotionIcon>
            </button>
            <button type="button" title="Underline" aria-label="Underline" onClick={() => onUpdateProp('underline', !selection.underline)} className={iconBtnClass} style={{ color: selection.underline ? 'var(--accent-ink)' : 'var(--ink-secondary)', backgroundColor: selection.underline ? 'var(--accent-soft)' : 'transparent' }}>
              <MotionIcon variant="spring-pop" activeKey={selection.underline}><Underline size={14} /></MotionIcon>
            </button>
            <button type="button" title="Strikethrough" aria-label="Strikethrough" onClick={() => onUpdateProp('linethrough', !selection.linethrough)} className={iconBtnClass} style={{ color: selection.linethrough ? 'var(--accent-ink)' : 'var(--ink-secondary)', backgroundColor: selection.linethrough ? 'var(--accent-soft)' : 'transparent' }}>
              <MotionIcon variant="spring-pop" activeKey={selection.linethrough}><Strikethrough size={14} /></MotionIcon>
            </button>
            <button type="button" title="Toggle uppercase" aria-label="Toggle uppercase" onClick={onToggleUppercase} className="h-7 px-1.5 rounded-lg text-[11px] font-bold hover:bg-[var(--glass-hover)]" style={{ color: 'var(--ink-secondary)' }}>
              AA
            </button>

            {[
              { align: 'left', label: 'Align text left', icon: AlignLeft },
              { align: 'center', label: 'Align text center', icon: AlignCenter },
              { align: 'right', label: 'Align text right', icon: AlignRight },
            ].map(({ align, label, icon: Icon }) => (
              <button key={align} type="button" title={label} aria-label={label} onClick={() => onUpdateProp('textAlign', align)} className={iconBtnClass} style={{ color: selection.textAlign === align ? 'var(--accent-ink)' : 'var(--ink-secondary)', backgroundColor: selection.textAlign === align ? 'var(--accent-soft)' : 'transparent' }}>
                <MotionIcon variant="spring-pop" activeKey={selection.textAlign === align}><Icon size={14} /></MotionIcon>
              </button>
            ))}

            <button
              type="button"
              onClick={() => { setEffectsOpen((v) => !v); setAnimateOpen(false); }}
              className="h-7 px-2.5 rounded-lg text-xs font-semibold hover:bg-[var(--glass-hover)]"
              style={{
                color: effectsOpen || (selection.textEffect && selection.textEffect !== 'none') ? 'var(--accent-ink)' : 'var(--ink-primary)',
                backgroundColor: effectsOpen ? 'var(--accent-soft)' : 'transparent',
              }}
            >
              Effects
            </button>
          </>
        )}

        {/* Shape / Image Quick Controls */}
        {toolMode === 'select' && selection && !selection.isText && !selection.isActiveSelection && (
          <>
            <div className="h-5 w-px mx-1" style={{ backgroundColor: 'var(--border)' }} />
            {!selection.isImage && (
              <label className="inline-flex items-center gap-1.5 text-xs font-medium" style={{ color: 'var(--ink-secondary)' }}>
                <span>{selection.isLine ? 'Stroke' : 'Fill'}</span>
                <input type="color" aria-label="Element fill color" value={selection.fill.startsWith('#') ? selection.fill : '#007aff'} onChange={(e) => onUpdateProp(selection.isLine ? 'stroke' : 'fill', e.target.value)} className="studio-color w-6 h-6" />
              </label>
            )}
            <button type="button" title="Flip horizontal" aria-label="Flip horizontal" onClick={() => onFlip('x')} className={iconBtnClass} style={{ color: 'var(--ink-secondary)' }}>
              <MotionIcon variant="arc-cw"><FlipHorizontal2 size={14} /></MotionIcon>
            </button>
            <button type="button" title="Flip vertical" aria-label="Flip vertical" onClick={() => onFlip('y')} className={iconBtnClass} style={{ color: 'var(--ink-secondary)' }}>
              <MotionIcon variant="arc-ccw"><FlipVertical2 size={14} /></MotionIcon>
            </button>
          </>
        )}

        {/* Animate + Align + Group */}
        {toolMode === 'select' && selection && (
          <>
            <div className="h-5 w-px mx-1" style={{ backgroundColor: 'var(--border)' }} />

            <button
              type="button"
              onClick={() => { setAnimateOpen((v) => !v); setEffectsOpen(false); }}
              className="h-7 px-2.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1 hover:bg-[var(--glass-hover)]"
              style={{
                color: animateOpen || (selection.motionConfig?.preset && selection.motionConfig.preset !== 'none') ? 'var(--accent-ink)' : 'var(--ink-primary)',
                backgroundColor: animateOpen ? 'var(--accent-soft)' : 'transparent',
              }}
            >
              <MotionIcon variant="pulse-play" activeKey={animateOpen}><Play size={12} /></MotionIcon>
              <span>Animate</span>
            </button>

            <button type="button" title="Align left" aria-label="Align left to canvas" onClick={() => onAlignCanvas('left')} className={iconBtnClass} style={{ color: 'var(--ink-secondary)' }}>
              <MotionIcon variant="spring-pop"><AlignHorizontalJustifyStart size={14} /></MotionIcon>
            </button>
            <button type="button" title="Center horizontally" aria-label="Center horizontally" onClick={() => onAlignCanvas('centerH')} className={iconBtnClass} style={{ color: 'var(--ink-secondary)' }}>
              <MotionIcon variant="spring-pop"><AlignHorizontalJustifyCenter size={14} /></MotionIcon>
            </button>
            <button type="button" title="Align right" aria-label="Align right to canvas" onClick={() => onAlignCanvas('right')} className={iconBtnClass} style={{ color: 'var(--ink-secondary)' }}>
              <MotionIcon variant="spring-pop"><AlignHorizontalJustifyEnd size={14} /></MotionIcon>
            </button>
            <button type="button" title="Center vertically" aria-label="Center vertically" onClick={() => onAlignCanvas('centerV')} className={iconBtnClass} style={{ color: 'var(--ink-secondary)' }}>
              <MotionIcon variant="spring-pop"><AlignVerticalJustifyCenter size={14} /></MotionIcon>
            </button>
            <button type="button" title="Bring forward" aria-label="Bring forward" onClick={() => onArrange('forward')} className={iconBtnClass} style={{ color: 'var(--ink-secondary)' }}>
              <MotionIcon variant="tray-lift"><ArrowUpToLine size={14} /></MotionIcon>
            </button>
            <button type="button" title="Send backward" aria-label="Send backward" onClick={() => onArrange('backward')} className={iconBtnClass} style={{ color: 'var(--ink-secondary)' }}>
              <MotionIcon variant="tray-drop"><ArrowDownToLine size={14} /></MotionIcon>
            </button>

            {selection.isActiveSelection && (
              <button type="button" onClick={onGroup} className="h-7 px-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1 hover:bg-[var(--glass-hover)]" style={{ color: 'var(--ink-primary)' }}>
                <MotionIcon variant="spring-pop"><Group size={13} /></MotionIcon>
                <span>Group</span>
              </button>
            )}
            {selection.isGroup && (
              <button type="button" onClick={onUngroup} className="h-7 px-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1 hover:bg-[var(--glass-hover)]" style={{ color: 'var(--ink-primary)' }}>
                <MotionIcon variant="spring-pop"><Ungroup size={13} /></MotionIcon>
                <span>Ungroup</span>
              </button>
            )}
          </>
        )}
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-1 shrink-0">
        {selection ? (
          <>
            <button type="button" onClick={onToggleLock} title={selection.locked ? 'Unlock' : 'Lock'} aria-label={selection.locked ? 'Unlock element' : 'Lock element'} className={iconBtnClass} style={{ color: selection.locked ? 'var(--accent-ink)' : 'var(--ink-secondary)', backgroundColor: selection.locked ? 'var(--accent-soft)' : 'transparent' }}>
              <MotionIcon variant="spring-pop" activeKey={selection.locked}>{selection.locked ? <Lock size={14} /> : <Unlock size={14} />}</MotionIcon>
            </button>
            <button type="button" onClick={onDuplicate} title="Duplicate (Ctrl+D)" aria-label="Duplicate" className={iconBtnClass} style={{ color: 'var(--ink-secondary)' }}>
              <MotionIcon variant="spring-pop"><Copy size={14} /></MotionIcon>
            </button>
            <button type="button" onClick={onDelete} title="Delete" aria-label="Delete" className="h-7 w-7 rounded-lg inline-flex items-center justify-center text-rose-500 hover:bg-rose-500/15">
              <MotionIcon variant="lid-shake"><Trash2 size={14} /></MotionIcon>
            </button>
          </>
        ) : (
          <span className="text-[11px] font-medium px-2 hidden sm:inline" style={{ color: 'var(--ink-muted)' }}>
            Right-click canvas for menu · Drag to snap
          </span>
        )}
      </div>

      {/* Text Effects Glass Popover */}
      {effectsOpen && selection?.isText && (
        <div className="glass-elevated absolute left-48 top-12 w-72 rounded-2xl p-3 z-50 space-y-2">
          <div className="text-[10px] font-bold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
            Typography Effects
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {TEXT_EFFECTS.map((fx) => {
              const active = (selection.textEffect || 'none') === fx.id;
              return (
                <button
                  key={fx.id}
                  type="button"
                  onClick={() => { onApplyTextEffect(fx.id); setEffectsOpen(false); }}
                  className="h-8 px-2.5 rounded-xl border text-xs font-semibold text-left transition-colors hover:border-[var(--accent)]"
                  style={{
                    borderColor: active ? 'var(--accent)' : 'var(--border)',
                    backgroundColor: active ? 'var(--accent-soft)' : 'var(--glass-subtle)',
                    color: active ? 'var(--accent-ink)' : 'var(--ink-primary)',
                  }}
                >
                  {fx.label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Animate Glass Popover */}
      {animateOpen && selection && (
        <div className="glass-elevated absolute right-12 top-12 w-80 rounded-2xl p-3 z-50 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
              Element Animation (60fps)
            </span>
            <span className="font-mono text-[10px]" style={{ color: 'var(--accent-ink)' }}>
              {selection.motionConfig?.preset || 'none'}
            </span>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {ELEMENT_ANIMATIONS.map((anim) => {
              const active = (selection.motionConfig?.preset || 'none') === anim.id;
              return (
                <button
                  key={anim.id}
                  type="button"
                  onClick={() => { onApplyElementAnimation(anim.id); setAnimateOpen(false); }}
                  className="h-8 px-2 rounded-xl border text-[11px] font-semibold transition-colors hover:border-[var(--accent)]"
                  style={{
                    borderColor: active ? 'var(--accent)' : 'var(--border)',
                    backgroundColor: active ? 'var(--accent-soft)' : 'var(--glass-subtle)',
                    color: active ? 'var(--accent-ink)' : 'var(--ink-primary)',
                  }}
                >
                  {anim.label}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
