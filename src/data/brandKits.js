// Strictly zero-purple Apple & Editorial studio palettes
export const QUICK_SWATCHES = [
  '#14161b',
  '#ffffff',
  '#007aff',
  '#0d9488',
  '#ff5a36',
  '#f59e0b',
  '#e11d48',
  '#10b981',
  '#f4f1ea',
  '#0284c7',
  '#b45309',
  '#64748b',
];

export const BRAND_PALETTES = [
  {
    id: 'cupertino-glass',
    name: 'Cupertino Glass',
    colors: ['#007aff', '#38bdf8', '#14161b', '#f2f5f9', '#ffffff'],
  },
  {
    id: 'atelier-teal',
    name: 'Atelier Sea Teal',
    colors: ['#0d9488', '#14b8a6', '#0f172a', '#f4f1ea', '#ffffff'],
  },
  {
    id: 'terracotta-sun',
    name: 'Terracotta Editorial',
    colors: ['#ea580c', '#ff5a36', '#facc15', '#29150e', '#fff7ed'],
  },
  {
    id: 'botanical-matcha',
    name: 'Botanical Matcha',
    colors: ['#1a2e05', '#4d7c0f', '#dce4d2', '#f5efe6', '#d97706'],
  },
  {
    id: 'swiss-crimson',
    name: 'Swiss Gallery',
    colors: ['#dc2626', '#111114', '#f8fafc', '#e2e8f0', '#0284c7'],
  },
  {
    id: 'monochrome-ink',
    name: 'Monochrome Ink',
    colors: ['#09090b', '#27272a', '#71717a', '#e4e4e7', '#fafafa'],
  },
];

export const CANVAS_GRADIENTS = [
  {
    id: 'dawn-peach',
    name: 'Dawn Peach',
    css: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
    stops: [
      { offset: 0, color: '#ffecd2' },
      { offset: 1, color: '#fcb69f' },
    ],
    fallbackHex: '#fcb69f',
  },
  {
    id: 'ocean-glass',
    name: 'Ocean Glass',
    css: 'linear-gradient(135deg, #0d9488 0%, #0284c7 100%)',
    stops: [
      { offset: 0, color: '#0d9488' },
      { offset: 1, color: '#0284c7' },
    ],
    fallbackHex: '#0d9488',
  },
  {
    id: 'coral-sunset',
    name: 'Coral Sunset',
    css: 'linear-gradient(135deg, #fb923c 0%, #e11d48 100%)',
    stops: [
      { offset: 0, color: '#fb923c' },
      { offset: 1, color: '#e11d48' },
    ],
    fallbackHex: '#e11d48',
  },
  {
    id: 'midnight-fjord',
    name: 'Midnight Fjord',
    css: 'linear-gradient(135deg, #0f172a 0%, #1e293b 55%, #0d9488 100%)',
    stops: [
      { offset: 0, color: '#0f172a' },
      { offset: 0.55, color: '#1e293b' },
      { offset: 1, color: '#0d9488' },
    ],
    fallbackHex: '#0f172a',
  },
  {
    id: 'sage-mist',
    name: 'Sage Mist',
    css: 'linear-gradient(135deg, #ecfdf5 0%, #bbf7d0 100%)',
    stops: [
      { offset: 0, color: '#ecfdf5' },
      { offset: 1, color: '#bbf7d0' },
    ],
    fallbackHex: '#bbf7d0',
  },
  {
    id: 'warm-linen',
    name: 'Warm Linen',
    css: 'linear-gradient(135deg, #faf7f2 0%, #e7dfd0 100%)',
    stops: [
      { offset: 0, color: '#faf7f2' },
      { offset: 1, color: '#e7dfd0' },
    ],
    fallbackHex: '#f4f1ea',
  },
  {
    id: 'arctic-sky',
    name: 'Arctic Sky',
    css: 'linear-gradient(135deg, #e0f2fe 0%, #bae6fd 50%, #f0fdf4 100%)',
    stops: [
      { offset: 0, color: '#e0f2fe' },
      { offset: 0.5, color: '#bae6fd' },
      { offset: 1, color: '#f0fdf4' },
    ],
    fallbackHex: '#bae6fd',
  },
  {
    id: 'amber-cinema',
    name: 'Amber Cinema',
    css: 'linear-gradient(135deg, #1c1917 0%, #7c2d12 58%, #f59e0b 100%)',
    stops: [
      { offset: 0, color: '#1c1917' },
      { offset: 0.58, color: '#7c2d12' },
      { offset: 1, color: '#f59e0b' },
    ],
    fallbackHex: '#7c2d12',
  },
];

export const BACKGROUND_PATTERNS = [
  {
    id: 'dot-matrix',
    name: 'Dot Matrix',
    bg: '#fafaf9',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"><rect width="24" height="24" fill="#fafaf9"/><circle cx="12" cy="12" r="1.4" fill="#cbd5e1"/></svg>`,
  },
  {
    id: 'architect-grid',
    name: 'Architect Grid',
    bg: '#f8fafc',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28"><rect width="28" height="28" fill="#f8fafc"/><path d="M 28 0 L 0 0 0 28" fill="none" stroke="#dbeafe" stroke-width="1"/></svg>`,
  },
  {
    id: 'blueprint',
    name: 'Studio Blueprint',
    bg: '#0c4a6e',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32"><rect width="32" height="32" fill="#0c4a6e"/><path d="M 32 0 L 0 0 0 32" fill="none" stroke="rgba(186,230,253,0.22)" stroke-width="1"/></svg>`,
  },
  {
    id: 'diagonal-linen',
    name: 'Diagonal Stripe',
    bg: '#f5efe6',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"><rect width="16" height="16" fill="#f5efe6"/><path d="M-4,4 l8,-8 M0,16 l16,-16 M12,20 l8,-8" stroke="#e2d9c8" stroke-width="1.5"/></svg>`,
  },
  {
    id: 'notebook-lines',
    name: 'Editorial Ledger',
    bg: '#fffdf7',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="26"><rect width="24" height="26" fill="#fffdf7"/><line x1="0" y1="25" x2="24" y2="25" stroke="#e7e5e4" stroke-width="1"/></svg>`,
  },
  {
    id: 'dark-carbon',
    name: 'Carbon Microdot',
    bg: '#111318',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"><rect width="20" height="20" fill="#111318"/><circle cx="10" cy="10" r="1.1" fill="rgba(255,255,255,0.14)"/></svg>`,
  },
];
