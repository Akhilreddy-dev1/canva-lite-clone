import React from 'react';
import {
  Clapperboard,
  FolderOpen,
  Grid2X2,
  LayoutTemplate,
  Palette,
  PenTool,
  Sticker,
  Type,
  Upload,
  Wrench,
} from 'lucide-react';
import MotionIcon from './MotionIcon.jsx';

const RAIL_ITEMS = [
  { id: 'templates', label: 'Design', icon: LayoutTemplate, motion: 'wiggle' },
  { id: 'elements', label: 'Elements', icon: Grid2X2, motion: 'spring-pop' },
  { id: 'motion', label: 'Motion', icon: Clapperboard, motion: 'wiggle' },
  { id: 'stickers', label: 'Stickers', icon: Sticker, motion: 'wiggle' },
  { id: 'text', label: 'Text', icon: Type, motion: 'spring-pop' },
  { id: 'tools', label: 'Tools', icon: Wrench, motion: 'wiggle' },
  { id: 'uploads', label: 'Uploads', icon: Upload, motion: 'tray-lift' },
  { id: 'draw', label: 'Draw', icon: PenTool, motion: 'wiggle' },
  { id: 'brand', label: 'Brand', icon: Palette, motion: 'orbital' },
];

export default function LeftRail({ activePanel, drawerOpen, onSelectPanel }) {
  return (
    <nav
      aria-label="Studio tools"
      className="glass-island rounded-2xl w-[72px] shrink-0 flex flex-col items-center py-2 px-1.5 gap-0.5 select-none z-20 overflow-y-auto"
    >
      {RAIL_ITEMS.map(({ id, label, icon: Icon, motion }) => {
        const isActive = drawerOpen && activePanel === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => onSelectPanel(id)}
            aria-pressed={isActive}
            className="relative w-full py-2 rounded-xl flex flex-col items-center justify-center gap-0.5 transition-colors hover:bg-[var(--glass-hover)]"
            style={{
              color: isActive ? 'var(--accent-ink)' : 'var(--ink-secondary)',
              backgroundColor: isActive ? 'var(--accent-soft)' : 'transparent',
            }}
          >
            {isActive && (
              <span
                className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full"
                style={{ backgroundColor: 'var(--accent)' }}
              />
            )}
            <MotionIcon variant={motion} activeKey={isActive ? id : undefined}>
              <Icon size={18} strokeWidth={isActive ? 2.15 : 1.75} />
            </MotionIcon>
            <span className="text-[10px] font-semibold tracking-tight">{label}</span>
          </button>
        );
      })}

      <div className="mt-auto w-full pt-1.5 border-t" style={{ borderColor: 'var(--border)' }}>
        <button
          type="button"
          onClick={() => onSelectPanel('projects')}
          aria-pressed={drawerOpen && activePanel === 'projects'}
          className="relative w-full py-2 rounded-xl flex flex-col items-center justify-center gap-0.5 transition-colors hover:bg-[var(--glass-hover)]"
          style={{
            color: drawerOpen && activePanel === 'projects' ? 'var(--accent-ink)' : 'var(--ink-secondary)',
            backgroundColor: drawerOpen && activePanel === 'projects' ? 'var(--accent-soft)' : 'transparent',
          }}
        >
          <MotionIcon variant="wiggle" activeKey={drawerOpen && activePanel === 'projects' ? 'projects' : undefined}>
            <FolderOpen size={18} strokeWidth={1.75} />
          </MotionIcon>
          <span className="text-[10px] font-semibold tracking-tight">Projects</span>
        </button>
      </div>
    </nav>
  );
}
