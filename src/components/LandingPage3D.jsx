import React, { useState, useMemo } from 'react';
import { ArrowRight, LayoutTemplate, Moon, Play, Sun } from 'lucide-react';
import AtelierLogo from './AtelierLogo.jsx';
import MotionIcon from './MotionIcon.jsx';
import { getTemplateCatalog } from '../engine/templateCatalogEngine.js';

export default function LandingPage3D({
  theme,
  onToggleTheme,
  onEnterEditor,
  onOpenTemplates,
  onPickTemplate,
}) {
  const [tilt, setTilt] = useState({ rx: 4, ry: -6 });

  const showcaseTemplates = useMemo(() => {
    const all = getTemplateCatalog();
    return all.slice(0, 4);
  }, []);

  const handleMouseMove = (e) => {
    const { innerWidth, innerHeight } = window;
    const nx = (e.clientX / innerWidth - 0.5) * 2; // -1..1
    const ny = (e.clientY / innerHeight - 0.5) * 2;
    setTilt({
      rx: Number((-ny * 10).toFixed(2)),
      ry: Number((nx * 13).toFixed(2)),
    });
  };

  const handleMouseLeave = () => setTilt({ rx: 4, ry: -6 });

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="studio-desk h-screen w-screen flex flex-col p-4 overflow-hidden relative select-none"
    >
      {/* Floating Apple Liquid Glass Header */}
      <header className="glass-island rounded-2xl h-14 px-5 flex items-center justify-between shrink-0 z-30">
        <AtelierLogo size={32} />

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenTemplates}
            className="glass-pill h-9 px-3.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-[var(--glass-hover)] transition-colors"
            style={{ color: 'var(--ink-primary)' }}
          >
            <MotionIcon variant="wiggle"><LayoutTemplate size={14} /></MotionIcon>
            <span>Templates</span>
          </button>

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
            onClick={onEnterEditor}
            className="h-9 px-4 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition-transform active:scale-95"
            style={{ backgroundColor: 'var(--cta-bg)', color: 'var(--cta-ink)' }}
          >
            <span>Open Studio</span>
            <MotionIcon variant="spring-pop"><ArrowRight size={14} /></MotionIcon>
          </button>
        </div>
      </header>

      {/* Interactive 3D Perspective Stage */}
      <main
        className="flex-1 min-h-0 flex items-center justify-center relative"
        style={{ perspective: '1400px' }}
      >
        <div
          className="relative w-full max-w-6xl h-[580px] flex items-center justify-center transition-transform duration-200 ease-out"
          style={{
            transformStyle: 'preserve-3d',
            transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          }}
        >
          {/* Floating 3D Geometric Sculptures in Deep Z-Space */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-6 left-12 w-24 h-24 rounded-full shadow-2xl mg-anim-float"
            style={{
              background: 'radial-gradient(circle at 32% 30%, #ff9a76, #ff5a36 58%, #9a240e 100%)',
              transform: 'translateZ(75px)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-10 right-14 w-28 h-28 rounded-3xl shadow-2xl mg-anim-pendulum"
            style={{
              background: 'linear-gradient(135deg, rgba(0,122,255,0.88), rgba(13,148,136,0.88))',
              border: '1px solid rgba(255,255,255,0.45)',
              transform: 'translateZ(90px) rotate(16deg)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-16 right-28 w-16 h-16 rounded-2xl shadow-xl mg-anim-bounce"
            style={{
              background: 'linear-gradient(135deg, #fde047, #f59e0b)',
              transform: 'translateZ(110px) rotate(-18deg)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-14 left-24 w-20 h-20 rounded-full border-[6px] opacity-80 mg-anim-spin"
            style={{
              borderColor: 'var(--accent-teal)',
              borderStyle: 'dashed',
              transform: 'translateZ(60px)',
            }}
          />

          {/* 4 Orbiting 3D Floating Liquid Glass Template Artboards */}
          {showcaseTemplates[0] && (
            <button
              type="button"
              onClick={() => onPickTemplate(showcaseTemplates[0])}
              className="hidden lg:block glass-elevated absolute left-2 top-8 w-52 h-64 rounded-3xl p-2.5 text-left transition-all duration-300 hover:scale-105 cursor-pointer"
              style={{ transform: 'translateZ(55px) rotateY(16deg) rotateZ(-5deg)' }}
            >
              <div
                className="w-full h-full rounded-2xl overflow-hidden [&>svg]:w-full [&>svg]:h-full"
                dangerouslySetInnerHTML={{ __html: showcaseTemplates[0].previewSvg }}
              />
            </button>
          )}

          {showcaseTemplates[1] && (
            <button
              type="button"
              onClick={() => onPickTemplate(showcaseTemplates[1])}
              className="hidden lg:block glass-elevated absolute right-2 top-6 w-56 h-60 rounded-3xl p-2.5 text-left transition-all duration-300 hover:scale-105 cursor-pointer"
              style={{ transform: 'translateZ(65px) rotateY(-16deg) rotateZ(5deg)' }}
            >
              <div
                className="w-full h-full rounded-2xl overflow-hidden [&>svg]:w-full [&>svg]:h-full"
                dangerouslySetInnerHTML={{ __html: showcaseTemplates[1].previewSvg }}
              />
            </button>
          )}

          {showcaseTemplates[2] && (
            <button
              type="button"
              onClick={() => onPickTemplate(showcaseTemplates[2])}
              className="hidden xl:block glass-elevated absolute left-10 bottom-4 w-56 h-36 rounded-3xl p-2.5 text-left transition-all duration-300 hover:scale-105 cursor-pointer"
              style={{ transform: 'translateZ(80px) rotateY(12deg) rotateZ(3deg)' }}
            >
              <div
                className="w-full h-full rounded-2xl overflow-hidden [&>svg]:w-full [&>svg]:h-full"
                dangerouslySetInnerHTML={{ __html: showcaseTemplates[2].previewSvg }}
              />
            </button>
          )}

          {showcaseTemplates[3] && (
            <button
              type="button"
              onClick={() => onPickTemplate(showcaseTemplates[3])}
              className="hidden xl:block glass-elevated absolute right-12 bottom-4 w-56 h-36 rounded-3xl p-2.5 text-left transition-all duration-300 hover:scale-105 cursor-pointer"
              style={{ transform: 'translateZ(75px) rotateY(-14deg) rotateZ(-4deg)' }}
            >
              <div
                className="w-full h-full rounded-2xl overflow-hidden [&>svg]:w-full [&>svg]:h-full"
                dangerouslySetInnerHTML={{ __html: showcaseTemplates[3].previewSvg }}
              />
            </button>
          )}

          {/* Center 3D Liquid Glass Monolith */}
          <div
            className="glass-elevated rounded-[36px] px-10 py-12 sm:px-16 sm:py-14 max-w-2xl w-full text-center flex flex-col items-center gap-7 relative"
            style={{ transform: 'translateZ(120px)' }}
          >
            <h1
              className="text-5xl sm:text-7xl font-black tracking-tight leading-[0.94] lowercase"
              style={{
                fontFamily: '"Archivo Black", Syne, sans-serif',
                color: 'var(--ink-primary)',
                textShadow:
                  theme === 'dark'
                    ? '0 2px 0 #007aff, 0 5px 0 #0d9488, 0 18px 36px rgba(0,0,0,0.65)'
                    : '0 2px 0 #cbd5e1, 0 5px 0 #94a3b8, 0 16px 32px rgba(15,23,42,0.18)',
              }}
            >
              canva my ass
            </h1>

            <p
              className="text-sm sm:text-base font-medium max-w-md leading-relaxed"
              style={{ color: 'var(--ink-secondary)' }}
            >
              Design posters, reels, thumbnails, and live motion graphics in liquid glass — zero paywalls, zero clutter.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={onEnterEditor}
                className="h-12 px-7 rounded-2xl text-sm font-bold inline-flex items-center gap-2 shadow-lg transition-transform hover:scale-[1.03] active:scale-95"
                style={{ backgroundColor: 'var(--cta-bg)', color: 'var(--cta-ink)' }}
              >
                <MotionIcon variant="pulse-play"><Play size={15} /></MotionIcon>
                <span>Start Designing</span>
              </button>

              <button
                type="button"
                onClick={onOpenTemplates}
                className="glass-pill h-12 px-6 rounded-2xl text-sm font-bold inline-flex items-center gap-2 hover:bg-[var(--glass-hover)] transition-transform hover:scale-[1.03]"
                style={{ color: 'var(--ink-primary)' }}
              >
                <MotionIcon variant="wiggle"><LayoutTemplate size={16} /></MotionIcon>
                <span>Browse Templates</span>
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
