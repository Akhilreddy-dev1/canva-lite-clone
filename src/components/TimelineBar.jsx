import React from 'react';
import { Film, Pause, Play, RotateCcw, Video } from 'lucide-react';
import MotionIcon from './MotionIcon.jsx';

export default function TimelineBar({
  isPlaying,
  currentTime,
  duration,
  animatedLayers,
  onTogglePlay,
  onSeek,
  onResetTime,
  onSelectLayer,
  onExportVideo,
  isRecordingVideo,
}) {
  return (
    <div className="glass-island rounded-2xl px-3.5 py-2 flex flex-col gap-2 select-none">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={isPlaying ? 'Pause motion timeline' : 'Play motion timeline'}
            className="h-8 px-3 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition-transform active:scale-95"
            style={{ backgroundColor: 'var(--cta-bg)', color: 'var(--cta-ink)' }}
          >
            <MotionIcon variant="pulse-play" activeKey={isPlaying}>
              {isPlaying ? <Pause size={13} /> : <Play size={13} />}
            </MotionIcon>
            <span>{isPlaying ? 'Pause' : 'Play'}</span>
          </button>

          <button
            type="button"
            onClick={onResetTime}
            title="Restart timeline"
            aria-label="Restart timeline"
            className="h-8 w-8 rounded-xl inline-flex items-center justify-center hover:bg-[var(--glass-hover)]"
            style={{ color: 'var(--ink-secondary)' }}
          >
            <MotionIcon variant="arc-ccw">
              <RotateCcw size={14} />
            </MotionIcon>
          </button>

          <span className="font-mono text-xs tabular-nums px-2" style={{ color: 'var(--ink-primary)' }}>
            {currentTime.toFixed(1)}s <span style={{ color: 'var(--ink-muted)' }}>/ {duration.toFixed(1)}s</span>
          </span>
        </div>

        <input
          type="range"
          aria-label="Timeline playhead"
          min={0}
          max={Math.round(duration * 10)}
          value={Math.round(currentTime * 10)}
          onChange={(e) => onSeek(Number(e.target.value) / 10)}
          className="studio-range flex-1 max-w-md"
        />

        <div className="flex items-center gap-2">
          <span className="hidden md:inline-flex items-center gap-1 text-[11px] font-medium" style={{ color: 'var(--ink-muted)' }}>
            <Film size={13} />
            {animatedLayers.length} animated
          </span>
          <button
            type="button"
            disabled={isRecordingVideo}
            onClick={onExportVideo}
            className="h-8 px-3 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-[var(--glass-hover)] disabled:opacity-50"
            style={{ borderColor: 'var(--border-strong)', color: 'var(--ink-primary)' }}
          >
            <MotionIcon variant="tray-drop">
              <Video size={13} />
            </MotionIcon>
            <span>{isRecordingVideo ? 'Recording…' : 'Export WebM'}</span>
          </button>
        </div>
      </div>

      {animatedLayers.length > 0 && (
        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
          {animatedLayers.map((layer) => (
            <button
              key={layer.id}
              type="button"
              onClick={() => onSelectLayer(layer.id)}
              className="shrink-0 px-2.5 py-1 rounded-lg border text-[11px] font-medium inline-flex items-center gap-1.5 hover:border-[var(--accent)] transition-colors"
              style={{
                borderColor: 'var(--border)',
                backgroundColor: 'var(--glass-subtle)',
                color: 'var(--ink-primary)',
              }}
            >
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--accent)' }} />
              <span className="max-w-[110px] truncate">{layer.name}</span>
              <span className="font-mono text-[10px] uppercase" style={{ color: 'var(--accent-ink)' }}>
                {layer.motionPreset}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
