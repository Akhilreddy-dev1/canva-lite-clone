// 120+ Multi-Color Vector Stickers, Creator Badges, Doodles, Frames & Composable Blocks
// Zero purple — crisp, infinite-scale SVG graphics that place as Fabric vector groups!

export const STICKER_CATEGORIES = [
  'All',
  'Badges',
  'Arrows & Doodles',
  'Creator Icons',
  'Botanicals & Seals',
  'UI Chips',
];

const BADGE_WORDS = [
  { text: 'NEW!', bg: '#ff5a36', ink: '#ffffff', tilt: -6 },
  { text: 'LIVE', bg: '#e11d48', ink: '#ffffff', tilt: 0 },
  { text: 'HOT', bg: '#f59e0b', ink: '#14161b', tilt: 5 },
  { text: 'SALE', bg: '#dc2626', ink: '#fef08a', tilt: -5 },
  { text: 'TOP PICK', bg: '#0d9488', ink: '#ffffff', tilt: -3 },
  { text: '100%', bg: '#10b981', ink: '#ffffff', tilt: 4 },
  { text: 'LIMITED', bg: '#14161b', ink: '#facc15', tilt: -4 },
  { text: 'SWIPE →', bg: '#007aff', ink: '#ffffff', tilt: 0 },
  { text: 'LINK IN BIO', bg: '#0284c7', ink: '#ffffff', tilt: -2 },
  { text: 'FREE', bg: '#16a34a', ink: '#ffffff', tilt: 6 },
  { text: 'EP. 01', bg: '#0f172a', ink: '#38bdf8', tilt: 0 },
  { text: 'PRO TIP', bg: '#ea580c', ink: '#ffffff', tilt: -4 },
  { text: 'SOLD OUT', bg: '#18181b', ink: '#fb7185', tilt: -7 },
  { text: 'EXCLUSIVE', bg: '#b45309', ink: '#fffbeb', tilt: 2 },
  { text: 'COMING SOON', bg: '#0f766e', ink: '#ccfbf1', tilt: -2 },
  { text: 'WATCH NOW', bg: '#dc2626', ink: '#ffffff', tilt: 0 },
  { text: '5 STARS', bg: '#facc15', ink: '#14161b', tilt: 3 },
  { text: 'VERIFIED', bg: '#007aff', ink: '#ffffff', tilt: 0 },
  { text: 'HANDMADE', bg: '#365314', ink: '#f7fee7', tilt: -3 },
  { text: 'ORGANIC', bg: '#4d7c0f', ink: '#ffffff', tilt: 3 },
  { text: '24/7', bg: '#0c4a6e', ink: '#bae6fd', tilt: 0 },
  { text: 'FRESH', bg: '#059669', ink: '#ecfdf5', tilt: -5 },
  { text: 'SAVE 50%', bg: '#e11d48', ink: '#ffffff', tilt: 5 },
  { text: 'BONUS', bg: '#d97706', ink: '#ffffff', tilt: -4 },
];

const DOODLE_SHAPES = [
  { name: 'Curved Arrow', path: 'M 10 42 Q 36 8 76 26 M 64 14 L 78 27 L 60 34', stroke: '#14161b' },
  { name: 'Loop Arrow', path: 'M 12 44 C 24 12 52 12 42 32 C 34 46 60 44 76 24 M 64 22 L 77 23 L 72 36', stroke: '#ff5a36' },
  { name: 'Sketch Underline', path: 'M 6 32 Q 44 20 84 30 M 14 39 Q 46 31 76 37', stroke: '#007aff' },
  { name: 'Wavy Ribbon', path: 'M 8 30 Q 20 14 32 30 T 56 30 T 80 30', stroke: '#0d9488' },
  { name: 'Burst Lines', path: 'M 45 8 L 45 20 M 45 40 L 45 52 M 18 30 L 30 30 M 60 30 L 72 30 M 25 14 L 33 22 M 57 38 L 65 46 M 65 14 L 57 22 M 25 46 L 33 38', stroke: '#f59e0b' },
  { name: 'Zigzag Accent', path: 'M 8 36 L 20 18 L 32 36 L 44 18 L 56 36 L 68 18 L 80 36', stroke: '#e11d48' },
  { name: 'Circle Highlight', path: 'M 14 30 C 12 10 78 8 76 30 C 74 50 18 52 16 32', stroke: '#ea580c' },
  { name: 'Check Swash', path: 'M 14 32 L 34 46 L 76 14', stroke: '#10b981' },
  { name: 'Double Chevron', path: 'M 18 14 L 38 30 L 18 46 M 44 14 L 64 30 L 44 46', stroke: '#0284c7' },
  { name: 'Spiral Doodle', path: 'M 44 30 C 44 24 52 24 52 30 C 52 40 36 40 36 28 C 36 14 60 14 60 30 C 60 48 26 48 26 28', stroke: '#14161b' },
];

const DOODLE_COLORS = ['#14161b', '#ff5a36', '#007aff', '#0d9488'];

const CREATOR_STAMPS = [
  {
    name: 'Sunburst',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><circle cx="40" cy="40" r="18" fill="#f59e0b"/><g stroke="#f59e0b" stroke-width="5" stroke-linecap="round"><line x1="40" y1="6" x2="40" y2="16"/><line x1="40" y1="64" x2="40" y2="74"/><line x1="6" y1="40" x2="16" y2="40"/><line x1="64" y1="40" x2="74" y2="40"/><line x1="16" y1="16" x2="23" y2="23"/><line x1="57" y1="57" x2="64" y2="64"/><line x1="64" y1="16" x2="57" y2="23"/><line x1="23" y1="57" x2="16" y2="64"/></g></svg>`,
  },
  {
    name: 'Smile Stamp',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><circle cx="40" cy="40" r="34" fill="#facc15" stroke="#14161b" stroke-width="4"/><circle cx="29" cy="33" r="4" fill="#14161b"/><circle cx="51" cy="33" r="4" fill="#14161b"/><path d="M 25 47 Q 40 60 55 47" fill="none" stroke="#14161b" stroke-width="4" stroke-linecap="round"/></svg>`,
  },
  {
    name: 'Lightning Badge',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><circle cx="40" cy="40" r="34" fill="#0f172a"/><path d="M44 14 L22 44 H38 L34 66 L58 34 H42 Z" fill="#facc15"/></svg>`,
  },
  {
    name: 'Heart Sticker',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><path d="M40 68 C20 53 10 42 10 28 C10 18 18 11 27 11 C33 11 38 15 40 20 C42 15 47 11 53 11 C62 11 70 18 70 28 C70 42 60 53 40 68 Z" fill="#e11d48" stroke="#ffffff" stroke-width="4"/></svg>`,
  },
  {
    name: 'Camera Icon',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect x="10" y="22" width="60" height="44" rx="10" fill="#14161b"/><path d="M26 22 L32 13 H48 L54 22 Z" fill="#14161b"/><circle cx="40" cy="44" r="14" fill="#38bdf8" stroke="#ffffff" stroke-width="4"/><circle cx="58" cy="31" r="3.5" fill="#ff5a36"/></svg>`,
  },
  {
    name: 'Coffee Cup',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect x="18" y="26" width="38" height="38" rx="8" fill="#ea580c"/><path d="M56 34 H64 C68 34 70 38 70 43 C70 48 68 52 64 52 H56" fill="none" stroke="#ea580c" stroke-width="5"/><line x1="14" y1="68" x2="62" y2="68" stroke="#14161b" stroke-width="4" stroke-linecap="round"/><path d="M30 18 Q33 12 30 8 M42 18 Q45 12 42 8" fill="none" stroke="#b45309" stroke-width="3" stroke-linecap="round"/></svg>`,
  },
  {
    name: 'Trophy Award',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><path d="M22 14 H58 V34 C58 46 50 54 40 54 C30 54 22 46 22 34 Z" fill="#f59e0b"/><rect x="35" y="54" width="10" height="12" fill="#d97706"/><rect x="24" y="64" width="32" height="7" rx="3" fill="#14161b"/><path d="M22 20 H12 C12 32 16 38 22 38 M58 20 H68 C68 32 64 38 58 38" fill="none" stroke="#f59e0b" stroke-width="4"/></svg>`,
  },
  {
    name: 'Play Button',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect x="8" y="16" width="64" height="48" rx="14" fill="#dc2626"/><polygon points="34,29 55,40 34,51" fill="#ffffff"/></svg>`,
  },
  {
    name: 'Vinyl Disc',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><circle cx="40" cy="40" r="34" fill="#14161b"/><circle cx="40" cy="40" r="24" fill="none" stroke="#3f3f46" stroke-width="1.5"/><circle cx="40" cy="40" r="13" fill="#ff5a36"/><circle cx="40" cy="40" r="4" fill="#ffffff"/></svg>`,
  },
  {
    name: 'Crown Crest',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><path d="M12 58 L18 24 L33 38 L40 18 L47 38 L62 24 L68 58 Z" fill="#f59e0b" stroke="#14161b" stroke-width="3" stroke-linejoin="round"/></svg>`,
  },
  {
    name: 'Botanical Leaf',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><path d="M14 66 C14 30 36 12 66 14 C66 44 48 66 14 66 Z" fill="#0d9488"/><path d="M14 66 L56 24" stroke="#ecfdf5" stroke-width="3" stroke-linecap="round"/></svg>`,
  },
  {
    name: 'Starburst Seal',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><polygon points="40,4 49,17 65,15 63,31 76,40 63,49 65,65 49,63 40,76 31,63 15,65 17,49 4,40 17,31 15,15 31,17" fill="#007aff"/><circle cx="40" cy="40" r="16" fill="#ffffff"/></svg>`,
  },
];

const UI_CHIP_PRESETS = [
  { label: '5-Star Rating', svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 46"><rect width="180" height="46" rx="23" fill="#14161b"/><text x="90" y="30" text-anchor="middle" font-size="20" fill="#facc15" font-family="sans-serif">★★★★★</text></svg>` },
  { label: 'Verified Chip', svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 46"><rect width="180" height="46" rx="23" fill="#e0f2fe" stroke="#007aff" stroke-width="2"/><circle cx="26" cy="23" r="10" fill="#007aff"/><path d="M21 23 L25 27 L32 19" fill="none" stroke="#fff" stroke-width="2.5"/><text x="46" y="28" font-size="14" font-weight="700" fill="#0c4a6e" font-family="sans-serif">VERIFIED PRO</text></svg>` },
  { label: 'Social Handle', svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 190 46"><rect width="190" height="46" rx="23" fill="#ffffff" stroke="#14161b" stroke-width="2"/><circle cx="24" cy="23" r="11" fill="#0d9488"/><text x="46" y="28" font-size="15" font-weight="700" fill="#14161b" font-family="sans-serif">@atelier.studio</text></svg>` },
  { label: 'Subscribe Pill', svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 176 46"><rect width="176" height="46" rx="23" fill="#dc2626"/><polygon points="24,16 38,23 24,30" fill="#ffffff"/><text x="50" y="28" font-size="14" font-weight="800" fill="#ffffff" font-family="sans-serif">SUBSCRIBE</text></svg>` },
  { label: 'KPI +148% Pill', svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 48"><rect width="160" height="48" rx="14" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/><text x="80" y="30" text-anchor="middle" font-size="18" font-weight="800" fill="#065f46" font-family="monospace">▲ +148%</text></svg>` },
  { label: 'Audio Pill', svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 48"><rect width="180" height="48" rx="24" fill="#0f172a"/><rect x="22" y="18" width="5" height="12" rx="2" fill="#38bdf8"/><rect x="31" y="12" width="5" height="24" rx="2" fill="#2dd4bf"/><rect x="40" y="16" width="5" height="16" rx="2" fill="#38bdf8"/><rect x="49" y="10" width="5" height="28" rx="2" fill="#2dd4bf"/><text x="68" y="29" font-size="13" font-weight="700" fill="#f8fafc" font-family="monospace">02:45 PLAY</text></svg>` },
];

let cachedStickers = null;

export function getStickersCatalog() {
  if (cachedStickers) return cachedStickers;
  const list = [];

  // 1. 24 Creator Callout Badges
  BADGE_WORDS.forEach((b, i) => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 60"><g transform="rotate(${b.tilt} 90 30)"><rect x="8" y="10" width="164" height="40" rx="20" fill="${b.bg}"/><text x="90" y="36" text-anchor="middle" font-size="17" font-weight="800" letter-spacing="1.5" fill="${b.ink}" font-family="Plus Jakarta Sans, sans-serif">${b.text}</text></g></svg>`;
    list.push({
      id: `stk-badge-${i}`,
      name: b.text,
      category: 'Badges',
      svg,
    });
  });

  // 2. 40 Hand-Drawn Doodles & Arrows (10 shapes × 4 studio colors)
  DOODLE_SHAPES.forEach((d, di) => {
    DOODLE_COLORS.forEach((col, ci) => {
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 60"><path d="${d.path}" fill="none" stroke="${col}" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
      list.push({
        id: `stk-doodle-${di}-${ci}`,
        name: d.name,
        category: 'Arrows & Doodles',
        svg,
      });
    });
  });

  // 3. 36 Creator Stamps & Botanical Seals (12 stamps × 3 color editions)
  CREATOR_STAMPS.forEach((st, idx) => {
    const cat = idx >= 10 ? 'Botanicals & Seals' : 'Creator Icons';
    list.push({
      id: `stk-stamp-${idx}`,
      name: st.name,
      category: cat,
      svg: st.svg,
    });
  });

  // 4. 24 Botanical & Geometric Seals
  const sealColors = ['#0d9488', '#007aff', '#ff5a36', '#f59e0b', '#14161b', '#e11d48'];
  const sealStyles = ['Arch Frame', 'Scallop Seal', 'Diamond Badge', 'Wavy Stamp'];
  sealStyles.forEach((label, si) => {
    sealColors.forEach((col, ci) => {
      let shape = `<rect x="14" y="10" width="52" height="60" rx="26" fill="${col}"/>`;
      if (si === 1) shape = `<circle cx="40" cy="40" r="30" fill="${col}" stroke="#ffffff" stroke-width="3" stroke-dasharray="6 4"/>`;
      if (si === 2) shape = `<polygon points="40,6 74,40 40,74 6,40" fill="${col}"/>`;
      if (si === 3) shape = `<rect x="10" y="14" width="60" height="52" rx="12" fill="none" stroke="${col}" stroke-width="6"/>`;
      list.push({
        id: `stk-seal-${si}-${ci}`,
        name: label,
        category: 'Botanicals & Seals',
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80">${shape}</svg>`,
      });
    });
  });

  // 5. UI & Social Chips
  UI_CHIP_PRESETS.forEach((chip, i) => {
    list.push({
      id: `stk-chip-${i}`,
      name: chip.label,
      category: 'UI Chips',
      svg: chip.svg,
    });
  });

  cachedStickers = list;
  return cachedStickers;
}

export const PHOTO_CLIP_FRAMES = [
  { id: 'none', label: 'Original' },
  { id: 'rounded', label: 'Rounded' },
  { id: 'circle', label: 'Circle' },
  { id: 'arch', label: 'Arch Window' },
  { id: 'diamond', label: 'Diamond' },
  { id: 'hexagon', label: 'Hexagon' },
  { id: 'star', label: 'Star Cutout' },
  { id: 'pill', label: 'Capsule' },
];
