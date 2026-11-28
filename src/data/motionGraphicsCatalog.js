// 1,152 Distinct Live-Animated Parametric Motion Graphics
// 24 Kinetic Vector Rigs × 6 Physics Presets × 8 Non-Purple Colorways = 1,152 Motion Assets!

export const MOTION_CATEGORIES = [
  'All',
  'Callout Badges',
  'Kinetic Rings',
  'Audio & Waves',
  'Arrows & Pointers',
  'Ambient Shapes',
  'Lower Thirds',
];

const MOTION_COLORWAYS = [
  { id: 'apple-blue', name: 'System Blue', primary: '#007aff', secondary: '#38bdf8', ink: '#ffffff' },
  { id: 'sea-teal', name: 'Sea Teal', primary: '#0d9488', secondary: '#2dd4bf', ink: '#ffffff' },
  { id: 'creator-coral', name: 'Creator Coral', primary: '#ff5a36', secondary: '#fb923c', ink: '#ffffff' },
  { id: 'sunlit-amber', name: 'Sunlit Amber', primary: '#f59e0b', secondary: '#fde047', ink: '#14161b' },
  { id: 'crimson-live', name: 'Broadcast Red', primary: '#e11d48', secondary: '#fb7185', ink: '#ffffff' },
  { id: 'botanical-mint', name: 'Emerald Mint', primary: '#10b981', secondary: '#6ee7b7', ink: '#064e3b' },
  { id: 'obsidian-gold', name: 'Obsidian Gold', primary: '#14161b', secondary: '#facc15', ink: '#facc15' },
  { id: 'arctic-slate', name: 'Arctic Ink', primary: '#0f172a', secondary: '#38bdf8', ink: '#f8fafc' },
];

const PHYSICS_MODES = [
  { id: 'float', label: 'Float', cssClass: 'mg-anim-float', speed: 1.0, intensity: 1.0 },
  { id: 'pulse', label: 'Pulse', cssClass: 'mg-anim-pulse', speed: 1.1, intensity: 1.1 },
  { id: 'spin', label: 'Spin', cssClass: 'mg-anim-spin', speed: 0.9, intensity: 1.0 },
  { id: 'pendulum', label: 'Swing', cssClass: 'mg-anim-pendulum', speed: 1.0, intensity: 1.0 },
  { id: 'bounce', label: 'Bounce', cssClass: 'mg-anim-bounce', speed: 1.1, intensity: 0.9 },
  { id: 'wiggle', label: 'Wiggle', cssClass: 'mg-anim-wave', speed: 1.0, intensity: 1.0 },
];

const KINETIC_RIGS = [
  // Callout Badges (4)
  { id: 'live-pill', name: 'LIVE Pulse', category: 'Callout Badges', svg: (c) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 52"><rect x="4" y="6" width="132" height="40" rx="20" fill="${c.primary}"/><circle cx="28" cy="26" r="7" fill="${c.secondary}"/><text x="46" y="32" font-size="16" font-weight="800" letter-spacing="2" fill="${c.ink}" font-family="sans-serif">LIVE</text></svg>` },
  { id: 'new-burst', name: 'NEW Starburst', category: 'Callout Badges', svg: (c) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 90"><polygon points="45,4 54,19 72,16 69,34 86,45 69,56 72,74 54,71 45,86 36,71 18,74 21,56 4,45 21,34 18,16 36,19" fill="${c.primary}"/><text x="45" y="51" text-anchor="middle" font-size="16" font-weight="900" fill="${c.ink}" font-family="sans-serif">NEW</text></svg>` },
  { id: 'rec-dot', name: 'REC Indicator', category: 'Callout Badges', svg: (c) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 130 48"><rect x="4" y="4" width="122" height="40" rx="10" fill="${c.primary}" stroke="${c.secondary}" stroke-width="2.5"/><circle cx="26" cy="24" r="7" fill="${c.secondary}"/><text x="44" y="30" font-size="15" font-weight="800" fill="${c.ink}" font-family="monospace">REC 00:12</text></svg>` },
  { id: 'sale-tag', name: 'Flash Tag', category: 'Callout Badges', svg: (c) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 54"><path d="M12 8 H114 L132 27 L114 46 H12 Z" fill="${c.primary}"/><circle cx="26" cy="27" r="5" fill="${c.secondary}"/><text x="42" y="33" font-size="15" font-weight="800" fill="${c.ink}" font-family="sans-serif">DROP</text></svg>` },

  // Kinetic Rings (4)
  { id: 'dashed-orbit', name: 'Dashed Orbit', category: 'Kinetic Rings', svg: (c) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 90"><circle cx="45" cy="45" r="34" fill="none" stroke="${c.primary}" stroke-width="5" stroke-dasharray="14 10" stroke-linecap="round"/><circle cx="45" cy="45" r="18" fill="none" stroke="${c.secondary}" stroke-width="4"/></svg>` },
  { id: 'radar-ripple', name: 'Radar Ripple', category: 'Kinetic Rings', svg: (c) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 90"><circle cx="45" cy="45" r="36" fill="none" stroke="${c.secondary}" stroke-width="2.5" opacity="0.45"/><circle cx="45" cy="45" r="24" fill="none" stroke="${c.primary}" stroke-width="3.5" opacity="0.75"/><circle cx="45" cy="45" r="11" fill="${c.primary}"/></svg>` },
  { id: 'segmented-arc', name: 'Progress Ring', category: 'Kinetic Rings', svg: (c) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 90"><circle cx="45" cy="45" r="32" fill="none" stroke="${c.secondary}" stroke-width="7" opacity="0.28"/><path d="M45 13 A32 32 0 1 1 16 58" fill="none" stroke="${c.primary}" stroke-width="7" stroke-linecap="round"/></svg>` },
  { id: 'orbital-sat', name: 'Orbital Planet', category: 'Kinetic Rings', svg: (c) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 90"><ellipse cx="45" cy="45" rx="38" ry="18" fill="none" stroke="${c.primary}" stroke-width="3"/><circle cx="45" cy="45" r="14" fill="${c.primary}"/><circle cx="79" cy="45" r="6" fill="${c.secondary}"/></svg>` },

  // Audio & Waves (4)
  { id: 'eq-bars-5', name: '5-Bar Equalizer', category: 'Audio & Waves', svg: (c) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 70"><rect x="10" y="28" width="11" height="32" rx="5" fill="${c.primary}"/><rect x="27" y="14" width="11" height="46" rx="5" fill="${c.secondary}"/><rect x="44" y="6" width="11" height="54" rx="5" fill="${c.primary}"/><rect x="61" y="20" width="11" height="40" rx="5" fill="${c.secondary}"/><rect x="78" y="32" width="11" height="28" rx="5" fill="${c.primary}"/></svg>` },
  { id: 'sound-wave', name: 'Sine Wave', category: 'Audio & Waves', svg: (c) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 60"><path d="M6 30 Q20 6 34 30 T62 30 T90 30 T114 30" fill="none" stroke="${c.primary}" stroke-width="5.5" stroke-linecap="round"/><path d="M6 30 Q20 54 34 30 T62 30 T90 30 T114 30" fill="none" stroke="${c.secondary}" stroke-width="3" stroke-linecap="round" opacity="0.65"/></svg>` },
  { id: 'vinyl-spin', name: 'Spinning Vinyl', category: 'Audio & Waves', svg: (c) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 90"><circle cx="45" cy="45" r="38" fill="${c.primary}"/><circle cx="45" cy="45" r="27" fill="none" stroke="${c.secondary}" stroke-width="1.5" opacity="0.5"/><circle cx="45" cy="45" r="14" fill="${c.secondary}"/><circle cx="45" cy="45" r="4" fill="${c.primary}"/></svg>` },
  { id: 'speaker-pulse', name: 'Audio Pulse', category: 'Audio & Waves', svg: (c) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 80"><polygon points="14,30 32,30 50,14 50,66 32,50 14,50" fill="${c.primary}"/><path d="M60 28 Q72 40 60 52 M68 20 Q86 40 68 60" fill="none" stroke="${c.secondary}" stroke-width="5" stroke-linecap="round"/></svg>` },

  // Arrows & Pointers (4)
  { id: 'triple-chevron', name: 'Swipe Chevrons', category: 'Arrows & Pointers', svg: (c) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 110 60"><path d="M16 12 L34 30 L16 48" fill="none" stroke="${c.secondary}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M44 12 L62 30 L44 48" fill="none" stroke="${c.primary}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M72 12 L90 30 L72 48" fill="none" stroke="${c.primary}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>` },
  { id: 'arc-pointer', name: 'Curved Pointer', category: 'Arrows & Pointers', svg: (c) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 70"><path d="M12 52 Q36 10 82 26 M68 12 L84 26 L66 38" fill="none" stroke="${c.primary}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>` },
  { id: 'cursor-tap', name: 'Click Pointer', category: 'Arrows & Pointers', svg: (c) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 90"><circle cx="28" cy="28" r="18" fill="none" stroke="${c.secondary}" stroke-width="3" stroke-dasharray="6 4"/><polygon points="28,28 74,44 54,52 46,72" fill="${c.primary}"/></svg>` },
  { id: 'bold-arrow', name: 'Kinetic Arrow', category: 'Arrows & Pointers', svg: (c) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 60"><path d="M10 22 H74 V8 L108 30 L74 52 V38 H10 Z" fill="${c.primary}"/></svg>` },

  // Ambient Shapes (4)
  { id: 'twinkle-4pt', name: '4-Point Star', category: 'Ambient Shapes', svg: (c) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 90"><path d="M45 6 L54 36 L84 45 L54 54 L45 84 L36 54 L6 45 L36 36 Z" fill="${c.primary}"/><circle cx="70" cy="20" r="6" fill="${c.secondary}"/></svg>` },
  { id: 'confetti-cluster', name: 'Confetti Burst', category: 'Ambient Shapes', svg: (c) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 80"><rect x="14" y="16" width="14" height="8" rx="3" transform="rotate(-24 21 20)" fill="${c.primary}"/><circle cx="52" cy="18" r="7" fill="${c.secondary}"/><polygon points="78,14 90,30 70,32" fill="${c.primary}"/><rect x="30" y="48" width="16" height="8" rx="3" transform="rotate(28 38 52)" fill="${c.secondary}"/><circle cx="74" cy="56" r="8" fill="${c.primary}"/></svg>` },
  { id: 'kinetic-cross', name: 'Swiss Plus', category: 'Ambient Shapes', svg: (c) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect x="31" y="10" width="18" height="60" rx="6" fill="${c.primary}"/><rect x="10" y="31" width="60" height="18" rx="6" fill="${c.secondary}"/></svg>` },
  { id: 'blob-orb', name: 'Organic Pebble', category: 'Ambient Shapes', svg: (c) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 90"><path d="M46 10 C70 10 82 28 78 52 C74 74 52 84 30 78 C12 72 6 50 14 30 C20 14 32 10 46 10 Z" fill="${c.primary}"/><circle cx="34" cy="34" r="10" fill="${c.secondary}" opacity="0.65"/></svg>` },

  // Lower Thirds (4)
  { id: 'lower-creator', name: 'Creator Nameplate', category: 'Lower Thirds', svg: (c) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 64"><rect x="4" y="6" width="202" height="52" rx="14" fill="${c.primary}"/><rect x="14" y="16" width="8" height="32" rx="4" fill="${c.secondary}"/><text x="34" y="32" font-size="14" font-weight="800" fill="${c.ink}" font-family="sans-serif">ALEX RIVERA</text><text x="34" y="48" font-size="10" font-weight="600" fill="${c.secondary}" font-family="monospace">CREATIVE DIRECTOR</text></svg>` },
  { id: 'lower-subscribe', name: 'Follow Bar', category: 'Lower Thirds', svg: (c) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 54"><rect x="4" y="5" width="192" height="44" rx="22" fill="${c.primary}"/><circle cx="28" cy="27" r="13" fill="${c.secondary}"/><text x="52" y="32" font-size="13" font-weight="800" fill="${c.ink}" font-family="sans-serif">FOLLOW @STUDIO</text></svg>` },
  { id: 'lower-chapter', name: 'Chapter Marker', category: 'Lower Thirds', svg: (c) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 54"><rect x="4" y="6" width="52" height="42" rx="10" fill="${c.secondary}"/><text x="30" y="33" text-anchor="middle" font-size="16" font-weight="900" fill="${c.primary}" font-family="monospace">01</text><rect x="64" y="6" width="132" height="42" rx="10" fill="${c.primary}"/><text x="78" y="32" font-size="13" font-weight="700" fill="${c.ink}" font-family="sans-serif">INTRODUCTION</text></svg>` },
  { id: 'lower-quote', name: 'Ticker Pill', category: 'Lower Thirds', svg: (c) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 50"><rect x="4" y="5" width="192" height="40" rx="20" fill="${c.primary}" stroke="${c.secondary}" stroke-width="2"/><text x="100" y="30" text-anchor="middle" font-size="12" font-weight="700" letter-spacing="1.5" fill="${c.ink}" font-family="monospace">BREAKING STORY →</text></svg>` },
];

let cachedMotionCatalog = null;

/**
 * Generates 1,152 live-animated motion graphics (24 rigs × 6 physics × 8 colorways = 1,152).
 */
export function getMotionGraphicsCatalog() {
  if (cachedMotionCatalog) return cachedMotionCatalog;

  const list = [];
  let idx = 0;

  for (let rIdx = 0; rIdx < KINETIC_RIGS.length; rIdx += 1) {
    const rig = KINETIC_RIGS[rIdx];
    for (let pIdx = 0; pIdx < PHYSICS_MODES.length; pIdx += 1) {
      const phys = PHYSICS_MODES[pIdx];
      for (let cIdx = 0; cIdx < MOTION_COLORWAYS.length; cIdx += 1) {
        const col = MOTION_COLORWAYS[cIdx];
        const svg = rig.svg(col);
        list.push({
          id: `mg-${rig.id}-${phys.id}-${col.id}-${idx}`,
          name: `${rig.name} · ${phys.label}`,
          shortName: rig.name,
          category: rig.category,
          physicsLabel: phys.label,
          cssClass: phys.cssClass,
          colorName: col.name,
          primaryColor: col.primary,
          svg,
          motionConfig: {
            preset: phys.id,
            speed: phys.speed,
            intensity: phys.intensity,
            delay: 0,
          },
          searchText: `${rig.name} ${rig.category} ${phys.label} ${col.name}`.toLowerCase(),
        });
        idx += 1;
      }
    }
  }

  cachedMotionCatalog = list;
  return cachedMotionCatalog;
}
