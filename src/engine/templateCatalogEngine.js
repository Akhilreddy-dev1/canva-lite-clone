// 18 Hand-Crafted, Visually Distinct Pinterest & Canva-Famous Templates
// Zero purple, zero repetitive boilerplate, each with bespoke SVG preview & multi-layer Fabric builder.

const TEMPLATES_DATA = [
  {
    id: 'italian-aperitivo',
    name: 'Italian Aperitivo Print',
    category: 'Posters',
    width: 640,
    height: 860,
    previewSvg: `<svg viewBox="0 0 200 260" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="260" fill="#fbf5e6"/><rect x="10" y="10" width="180" height="240" fill="none" stroke="#0c4a6e" stroke-width="4"/><text x="100" y="54" text-anchor="middle" font-family="Abril Fatface, serif" font-size="24" fill="#0c4a6e">APERITIVO</text><circle cx="100" cy="134" r="46" fill="#ff7a2f"/><circle cx="100" cy="134" r="36" fill="none" stroke="#fff7ed" stroke-width="2" stroke-dasharray="4 4"/><path d="M100 86 Q128 62 140 82 Q120 96 100 86 Z" fill="#15803d"/><text x="100" y="216" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="700" letter-spacing="3" fill="#0c4a6e">MILANO · EST. 1962</text></svg>`,
    build(fabric, w, h) {
      const s = Math.min(w, h);
      return {
        background: '#fbf5e6',
        backgroundHex: '#fbf5e6',
        objects: [
          new fabric.Rect({ left: w * 0.05, top: h * 0.04, width: w * 0.9, height: h * 0.92, fill: 'transparent', stroke: '#0c4a6e', strokeWidth: 6, name: 'Cobalt Frame' }),
          new fabric.IText('APERITIVO', { left: w * 0.14, top: h * 0.1, fontSize: Math.round(s * 0.13), fontFamily: 'Abril Fatface', fill: '#0c4a6e', name: 'Poster Title' }),
          new fabric.Circle({ left: w * 0.5 - s * 0.23, top: h * 0.34, radius: s * 0.23, fill: '#ff7a2f', name: 'Citrus Fruit' }),
          new fabric.Circle({ left: w * 0.5 - s * 0.17, top: h * 0.34 + s * 0.06, radius: s * 0.17, fill: 'transparent', stroke: '#fff7ed', strokeWidth: 3, strokeDashArray: [8, 8], name: 'Citrus Slice' }),
          new fabric.Path('M 0 36 Q 48 0 92 26 Q 52 54 0 36 Z', { left: w * 0.5, top: h * 0.28, fill: '#15803d', name: 'Citrus Leaf' }),
          new fabric.IText('MILANO  ·  EST. 1962', { left: w * 0.25, top: h * 0.83, fontSize: 18, fontFamily: 'Plus Jakarta Sans', fontWeight: '700', charSpacing: 220, fill: '#0c4a6e', name: 'City Footer' }),
        ],
      };
    },
  },
  {
    id: 'vogue-editorial',
    name: 'Magazine Cover',
    category: 'Instagram',
    width: 800,
    height: 800,
    previewSvg: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="200" fill="#121316"/><text x="100" y="50" text-anchor="middle" font-family="Abril Fatface, serif" font-size="38" fill="#ffffff" letter-spacing="2">ATELIER</text><rect x="34" y="62" width="132" height="106" fill="#e7dfd0"/><circle cx="100" cy="112" r="32" fill="#d97706"/><text x="42" y="156" font-family="Playfair Display, serif" font-style="italic" font-size="13" fill="#14161b">Autumn Issue</text><text x="166" y="186" text-anchor="end" font-family="monospace" font-size="8" fill="#a1a1aa">VOL. 09 — $14</text></svg>`,
    build(fabric, w, h) {
      const s = Math.min(w, h);
      return {
        background: '#121316',
        backgroundHex: '#121316',
        objects: [
          new fabric.IText('ATELIER', { left: w * 0.13, top: h * 0.05, fontSize: Math.round(s * 0.17), fontFamily: 'Abril Fatface', charSpacing: 80, fill: '#ffffff', name: 'Masthead' }),
          new fabric.Rect({ left: w * 0.14, top: h * 0.27, width: w * 0.72, height: h * 0.56, fill: '#e7dfd0', name: 'Editorial Frame' }),
          new fabric.Circle({ left: w * 0.5 - s * 0.16, top: h * 0.36, radius: s * 0.16, fill: '#d97706', name: 'Accent Sun' }),
          new fabric.IText('The Autumn\nDesign Issue', { left: w * 0.18, top: h * 0.63, fontSize: Math.round(s * 0.055), fontFamily: 'Playfair Display', fontStyle: 'italic', fill: '#14161b', name: 'Cover Story' }),
          new fabric.IText('VOL. 09  ·  AUTUMN 2026', { left: w * 0.14, top: h * 0.87, fontSize: 15, fontFamily: 'JetBrains Mono', charSpacing: 160, fill: '#a1a1aa', name: 'Issue Meta' }),
        ],
      };
    },
  },
  {
    id: 'polaroid-moodboard',
    name: 'Polaroid Photo Dump',
    category: 'Stories',
    width: 540,
    height: 960,
    previewSvg: `<svg viewBox="0 0 180 260" xmlns="http://www.w3.org/2000/svg"><rect width="180" height="260" fill="#efe9df"/><g transform="rotate(-7 70 82)"><rect x="24" y="34" width="94" height="106" rx="4" fill="#ffffff" stroke="#d6cfc2"/><rect x="31" y="42" width="80" height="72" fill="#0d9488"/><rect x="52" y="26" width="38" height="14" fill="#fde68a" opacity="0.85"/></g><g transform="rotate(6 112 162)"><rect x="64" y="108" width="94" height="106" rx="4" fill="#ffffff" stroke="#d6cfc2"/><rect x="71" y="116" width="80" height="72" fill="#ff7a2f"/><rect x="92" y="100" width="38" height="14" fill="#fde68a" opacity="0.85"/></g><text x="90" y="242" text-anchor="middle" font-family="Caveat, cursive" font-size="22" fill="#292524">sunday moodboard</text></svg>`,
    build(fabric, w, h) {
      return {
        background: '#efe9df',
        backgroundHex: '#efe9df',
        objects: [
          new fabric.Rect({ left: w * 0.12, top: h * 0.14, width: w * 0.56, height: h * 0.34, rx: 6, ry: 6, fill: '#ffffff', angle: -6, shadow: new fabric.Shadow({ color: 'rgba(0,0,0,0.14)', blur: 18, offsetY: 8 }), name: 'Polaroid 1' }),
          new fabric.Rect({ left: w * 0.16, top: h * 0.17, width: w * 0.48, height: h * 0.24, fill: '#0d9488', angle: -6, name: 'Photo Slot 1' }),
          new fabric.Rect({ left: w * 0.32, top: h * 0.11, width: 92, height: 24, fill: '#fde68a', opacity: 0.82, angle: -10, name: 'Masking Tape 1' }),
          new fabric.Rect({ left: w * 0.34, top: h * 0.44, width: w * 0.56, height: h * 0.34, rx: 6, ry: 6, fill: '#ffffff', angle: 5, shadow: new fabric.Shadow({ color: 'rgba(0,0,0,0.14)', blur: 18, offsetY: 8 }), name: 'Polaroid 2' }),
          new fabric.Rect({ left: w * 0.38, top: h * 0.47, width: w * 0.48, height: h * 0.24, fill: '#ff7a2f', angle: 5, name: 'Photo Slot 2' }),
          new fabric.IText('sunday moodboard', { left: w * 0.2, top: h * 0.83, fontSize: 44, fontFamily: 'Caveat', fontWeight: '700', fill: '#292524', name: 'Handwritten Note' }),
        ],
      };
    },
  },
  {
    id: 'youtube-vs-split',
    name: '$10 vs $1000 Split',
    category: 'YouTube',
    width: 1280,
    height: 720,
    previewSvg: `<svg viewBox="0 0 260 150" xmlns="http://www.w3.org/2000/svg"><rect width="130" height="150" fill="#dc2626"/><rect x="130" width="130" height="150" fill="#059669"/><line x1="130" y1="0" x2="130" y2="150" stroke="#ffffff" stroke-width="5"/><circle cx="130" cy="75" r="24" fill="#facc15" stroke="#14161b" stroke-width="4"/><text x="130" y="82" text-anchor="middle" font-family="Archivo Black, sans-serif" font-size="18" fill="#14161b">VS</text><text x="64" y="88" text-anchor="middle" font-family="Archivo Black, sans-serif" font-size="28" fill="#ffffff">$10</text><text x="196" y="88" text-anchor="middle" font-family="Archivo Black, sans-serif" font-size="26" fill="#ffffff">$1000</text></svg>`,
    build(fabric, w, h) {
      return {
        background: '#dc2626',
        backgroundHex: '#dc2626',
        objects: [
          new fabric.Rect({ left: w * 0.5, top: 0, width: w * 0.5, height: h, fill: '#059669', name: 'Right Half' }),
          new fabric.Rect({ left: w * 0.5 - 6, top: 0, width: 12, height: h, fill: '#ffffff', name: 'Center Divider' }),
          new fabric.Circle({ left: w * 0.5 - 64, top: h * 0.5 - 64, radius: 64, fill: '#facc15', stroke: '#14161b', strokeWidth: 8, name: 'VS Badge' }),
          new fabric.IText('VS', { left: w * 0.5 - 38, top: h * 0.5 - 28, fontSize: 50, fontFamily: 'Archivo Black', fill: '#14161b', name: 'VS Label' }),
          new fabric.IText('$10', { left: w * 0.14, top: h * 0.36, fontSize: 120, fontFamily: 'Archivo Black', fill: '#ffffff', shadow: new fabric.Shadow({ color: 'rgba(0,0,0,0.35)', blur: 12, offsetY: 8 }), name: 'Left Price' }),
          new fabric.IText('$1000', { left: w * 0.58, top: h * 0.36, fontSize: 112, fontFamily: 'Archivo Black', fill: '#ffffff', shadow: new fabric.Shadow({ color: 'rgba(0,0,0,0.35)', blur: 12, offsetY: 8 }), name: 'Right Price' }),
        ],
      };
    },
  },
  {
    id: 'bauhaus-1926',
    name: 'Bauhaus Exhibition',
    category: 'Posters',
    width: 640,
    height: 860,
    previewSvg: `<svg viewBox="0 0 200 260" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="260" fill="#f4efe4"/><circle cx="122" cy="112" r="56" fill="#dc2626"/><polygon points="24,186 112,72 146,186" fill="#007aff" opacity="0.92"/><rect x="24" y="186" width="152" height="14" fill="#f59e0b"/><text x="24" y="42" font-family="Archivo Black, sans-serif" font-size="22" fill="#14161b">BAUHAUS</text><text x="24" y="230" font-family="monospace" font-size="11" font-weight="700" fill="#14161b">WEIMAR · 1926</text></svg>`,
    build(fabric, w, h) {
      const s = Math.min(w, h);
      return {
        background: '#f4efe4',
        backgroundHex: '#f4efe4',
        objects: [
          new fabric.Circle({ left: w * 0.36, top: h * 0.22, radius: s * 0.27, fill: '#dc2626', name: 'Red Circle' }),
          new fabric.Triangle({ left: w * 0.1, top: h * 0.32, width: s * 0.55, height: s * 0.48, fill: '#007aff', opacity: 0.92, name: 'Blue Triangle' }),
          new fabric.Rect({ left: w * 0.1, top: h * 0.72, width: w * 0.8, height: 22, fill: '#f59e0b', name: 'Yellow Bar' }),
          new fabric.IText('BAUHAUS', { left: w * 0.1, top: h * 0.08, fontSize: Math.round(s * 0.13), fontFamily: 'Archivo Black', fill: '#14161b', name: 'Title' }),
          new fabric.IText('EXHIBITION  ·  WEIMAR 1926', { left: w * 0.1, top: h * 0.82, fontSize: 20, fontFamily: 'JetBrains Mono', fontWeight: '700', fill: '#14161b', name: 'Footer' }),
        ],
      };
    },
  },
  {
    id: 'tokyo-vinyl-bar',
    name: 'Tokyo Vinyl Jazz Bar',
    category: 'Posters',
    width: 640,
    height: 860,
    previewSvg: `<svg viewBox="0 0 200 260" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="260" fill="#14161b"/><circle cx="100" cy="116" r="64" fill="#dc2626"/><circle cx="100" cy="116" r="46" fill="#09090b"/><circle cx="100" cy="116" r="32" fill="none" stroke="#3f3f46" stroke-width="1.5"/><circle cx="100" cy="116" r="14" fill="#f59e0b"/><circle cx="100" cy="116" r="4" fill="#14161b"/><text x="100" y="214" text-anchor="middle" font-family="Bebas Neue, sans-serif" font-size="30" letter-spacing="3" fill="#ffffff">ANALOG JAZZ</text><text x="100" y="236" text-anchor="middle" font-family="monospace" font-size="9" fill="#a1a1aa">SHIBUYA · HI-FI ROOM</text></svg>`,
    build(fabric, w, h) {
      const s = Math.min(w, h);
      return {
        background: '#14161b',
        backgroundHex: '#14161b',
        objects: [
          new fabric.Circle({ left: w * 0.5 - s * 0.32, top: h * 0.18, radius: s * 0.32, fill: '#dc2626', name: 'Crimson Sun' }),
          new fabric.Circle({ left: w * 0.5 - s * 0.24, top: h * 0.18 + s * 0.08, radius: s * 0.24, fill: '#09090b', name: 'Vinyl Record' }),
          new fabric.Circle({ left: w * 0.5 - s * 0.16, top: h * 0.18 + s * 0.16, radius: s * 0.16, fill: 'transparent', stroke: '#3f3f46', strokeWidth: 2, name: 'Groove Ring' }),
          new fabric.Circle({ left: w * 0.5 - s * 0.07, top: h * 0.18 + s * 0.25, radius: s * 0.07, fill: '#f59e0b', name: 'Center Label' }),
          new fabric.IText('ANALOG JAZZ', { left: w * 0.16, top: h * 0.72, fontSize: Math.round(s * 0.145), fontFamily: 'Bebas Neue', charSpacing: 160, fill: '#ffffff', name: 'Event Title' }),
          new fabric.IText('SHIBUYA  ·  HI-FI LISTENING BAR', { left: w * 0.18, top: h * 0.87, fontSize: 16, fontFamily: 'JetBrains Mono', charSpacing: 140, fill: '#a1a1aa', name: 'Location' }),
        ],
      };
    },
  },
  {
    id: 'skincare-arch',
    name: 'Minimal Skincare Arch',
    category: 'Instagram',
    width: 800,
    height: 800,
    previewSvg: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="200" fill="#f6efe6"/><rect x="106" y="24" width="70" height="152" rx="35" fill="#d8cbb8"/><rect x="131" y="88" width="22" height="58" rx="6" fill="#0d9488"/><rect x="136" y="76" width="12" height="12" rx="2" fill="#14161b"/><text x="20" y="76" font-family="DM Serif Display, serif" font-size="24" fill="#291f17">Pure</text><text x="20" y="104" font-family="DM Serif Display, serif" font-size="24" fill="#291f17">Ritual.</text><rect x="20" y="130" width="66" height="20" rx="10" fill="#291f17"/><text x="53" y="143" text-anchor="middle" font-family="sans-serif" font-size="8" font-weight="700" fill="#f6efe6">SHOP NOW</text></svg>`,
    build(fabric, w, h) {
      const s = Math.min(w, h);
      return {
        background: '#f6efe6',
        backgroundHex: '#f6efe6',
        objects: [
          new fabric.Rect({ left: w * 0.54, top: h * 0.11, width: w * 0.36, height: h * 0.78, rx: 160, ry: 160, fill: '#d8cbb8', name: 'Arch Niche' }),
          new fabric.Rect({ left: w * 0.67, top: h * 0.42, width: 84, height: 190, rx: 20, ry: 20, fill: '#0d9488', name: 'Serum Bottle' }),
          new fabric.Rect({ left: w * 0.67 + 20, top: h * 0.42 - 36, width: 44, height: 36, rx: 6, ry: 6, fill: '#14161b', name: 'Bottle Cap' }),
          new fabric.IText('Pure\nRitual.', { left: w * 0.09, top: h * 0.24, fontSize: Math.round(s * 0.13), fontFamily: 'DM Serif Display', lineHeight: 1.04, fill: '#291f17', name: 'Brand Headline' }),
          new fabric.Rect({ left: w * 0.09, top: h * 0.66, width: 170, height: 46, rx: 23, ry: 23, fill: '#291f17', name: 'CTA Pill' }),
          new fabric.IText('SHOP NOW', { left: w * 0.09 + 38, top: h * 0.66 + 15, fontSize: 15, fontFamily: 'Plus Jakarta Sans', fontWeight: '700', charSpacing: 120, fill: '#f6efe6', name: 'CTA Text' }),
        ],
      };
    },
  },
  {
    id: 'wedding-arch-invite',
    name: 'Botanical Wedding Invite',
    category: 'Invitations',
    width: 640,
    height: 860,
    previewSvg: `<svg viewBox="0 0 200 260" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="260" fill="#faf7f0"/><rect x="20" y="20" width="160" height="220" rx="80" fill="none" stroke="#4d7c0f" stroke-width="2"/><text x="100" y="72" text-anchor="middle" font-family="sans-serif" font-size="8" letter-spacing="3" fill="#4d7c0f">SAVE THE DATE</text><text x="100" y="132" text-anchor="middle" font-family="Great Vibes, cursive" font-size="34" fill="#1a2e05">Clara &amp; Julian</text><line x1="64" y1="158" x2="136" y2="158" stroke="#4d7c0f" stroke-width="1"/><text x="100" y="186" text-anchor="middle" font-family="Lora, serif" font-size="12" fill="#365314">SEPTEMBER 19 · SONOMA</text></svg>`,
    build(fabric, w, h) {
      const s = Math.min(w, h);
      return {
        background: '#faf7f0',
        backgroundHex: '#faf7f0',
        objects: [
          new fabric.Rect({ left: w * 0.09, top: h * 0.06, width: w * 0.82, height: h * 0.88, rx: 260, ry: 260, fill: 'transparent', stroke: '#4d7c0f', strokeWidth: 3, name: 'Arch Border' }),
          new fabric.IText('SAVE THE DATE', { left: w * 0.31, top: h * 0.22, fontSize: 16, fontFamily: 'Plus Jakarta Sans', fontWeight: '700', charSpacing: 260, fill: '#4d7c0f', name: 'Kicker' }),
          new fabric.IText('Clara & Julian', { left: w * 0.14, top: h * 0.38, fontSize: Math.round(s * 0.15), fontFamily: 'Great Vibes', fill: '#1a2e05', name: 'Couple Script' }),
          new fabric.Line([w * 0.32, h * 0.59, w * 0.68, h * 0.59], { stroke: '#4d7c0f', strokeWidth: 2, name: 'Divider' }),
          new fabric.IText('SEPTEMBER 19, 2026\nSONOMA VALLEY, CA', { left: w * 0.27, top: h * 0.65, fontSize: 20, fontFamily: 'Lora', textAlign: 'center', lineHeight: 1.6, fill: '#365314', name: 'Date Details' }),
        ],
      };
    },
  },
  {
    id: 'scrapbook-quote',
    name: 'Taped Note Quote',
    category: 'Instagram',
    width: 800,
    height: 800,
    previewSvg: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="200" fill="#dfe6e1"/><rect x="28" y="34" width="144" height="132" rx="4" fill="#fffdf7" stroke="#d6d3d1"/><rect x="74" y="22" width="52" height="18" fill="#fcd34d" opacity="0.82" transform="rotate(-4 100 31)"/><text x="100" y="96" text-anchor="middle" font-family="Caveat, cursive" font-size="22" fill="#1c1917">Make things people</text><text x="100" y="122" text-anchor="middle" font-family="Caveat, cursive" font-size="22" fill="#1c1917">actually love.</text></svg>`,
    build(fabric, w, h) {
      return {
        background: '#dfe6e1',
        backgroundHex: '#dfe6e1',
        objects: [
          new fabric.Rect({ left: w * 0.14, top: h * 0.17, width: w * 0.72, height: h * 0.66, rx: 6, ry: 6, fill: '#fffdf7', shadow: new fabric.Shadow({ color: 'rgba(0,0,0,0.12)', blur: 22, offsetY: 10 }), name: 'Paper Note' }),
          new fabric.Rect({ left: w * 0.39, top: h * 0.12, width: 170, height: 42, fill: '#fcd34d', opacity: 0.82, angle: -3, name: 'Washi Tape' }),
          new fabric.IText('Make things people\nactually love.', { left: w * 0.21, top: h * 0.38, fontSize: 64, fontFamily: 'Caveat', fontWeight: '700', textAlign: 'center', lineHeight: 1.18, fill: '#1c1917', name: 'Quote Text' }),
        ],
      };
    },
  },
  {
    id: 'youtube-tech-review',
    name: 'Tech Review Verdict',
    category: 'YouTube',
    width: 1280,
    height: 720,
    previewSvg: `<svg viewBox="0 0 260 150" xmlns="http://www.w3.org/2000/svg"><rect width="260" height="150" fill="#0b1120"/><rect x="134" y="18" width="108" height="114" rx="14" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/><text x="188" y="84" text-anchor="middle" font-family="Bebas Neue, sans-serif" font-size="34" fill="#38bdf8">9.5/10</text><text x="20" y="66" font-family="Bebas Neue, sans-serif" font-size="38" fill="#ffffff">WORTH IT?</text><rect x="20" y="84" width="88" height="22" rx="6" fill="#ff5a36"/><text x="64" y="99" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="800" fill="#ffffff">30 DAYS LATER</text></svg>`,
    build(fabric, w, h) {
      return {
        background: '#0b1120',
        backgroundHex: '#0b1120',
        objects: [
          new fabric.Rect({ left: w * 0.54, top: h * 0.12, width: w * 0.4, height: h * 0.76, rx: 28, ry: 28, fill: '#1e293b', stroke: '#38bdf8', strokeWidth: 5, name: 'Score Card' }),
          new fabric.IText('9.5/10', { left: w * 0.62, top: h * 0.37, fontSize: 112, fontFamily: 'Bebas Neue', fill: '#38bdf8', name: 'Score Value' }),
          new fabric.IText('WORTH IT?', { left: w * 0.06, top: h * 0.24, fontSize: 132, fontFamily: 'Bebas Neue', fill: '#ffffff', name: 'Headline' }),
          new fabric.Rect({ left: w * 0.06, top: h * 0.62, width: 290, height: 56, rx: 14, ry: 14, fill: '#ff5a36', name: 'Tag Pill' }),
          new fabric.IText('30 DAYS LATER', { left: w * 0.06 + 38, top: h * 0.62 + 15, fontSize: 26, fontFamily: 'Plus Jakarta Sans', fontWeight: '800', fill: '#ffffff', name: 'Tag Text' }),
        ],
      };
    },
  },
  {
    id: 'artisan-cafe-menu',
    name: 'Espresso & Bakery Menu',
    category: 'Menus',
    width: 640,
    height: 860,
    previewSvg: `<svg viewBox="0 0 200 260" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="260" fill="#f7f2e7"/><text x="100" y="42" text-anchor="middle" font-family="Playfair Display, serif" font-size="22" font-weight="700" fill="#291c12">CAFE MENU</text><line x1="26" y1="56" x2="174" y2="56" stroke="#b45309" stroke-width="2"/><text x="26" y="86" font-family="sans-serif" font-size="10" font-weight="700" fill="#291c12">Cortado</text><text x="174" y="86" text-anchor="end" font-family="monospace" font-size="10" fill="#b45309">$4.50</text><text x="26" y="114" font-family="sans-serif" font-size="10" font-weight="700" fill="#291c12">Matcha Latte</text><text x="174" y="114" text-anchor="end" font-family="monospace" font-size="10" fill="#b45309">$5.50</text><text x="26" y="142" font-family="sans-serif" font-size="10" font-weight="700" fill="#291c12">Cardamom Bun</text><text x="174" y="142" text-anchor="end" font-family="monospace" font-size="10" fill="#b45309">$5.00</text><circle cx="100" cy="206" r="24" fill="#ea580c"/></svg>`,
    build(fabric, w, h) {
      return {
        background: '#f7f2e7',
        backgroundHex: '#f7f2e7',
        objects: [
          new fabric.IText('CAFE MENU', { left: w * 0.24, top: h * 0.08, fontSize: 54, fontFamily: 'Playfair Display', fontWeight: '700', fill: '#291c12', name: 'Menu Title' }),
          new fabric.Line([w * 0.1, h * 0.18, w * 0.9, h * 0.18], { stroke: '#b45309', strokeWidth: 3, name: 'Header Rule' }),
          new fabric.IText('Espresso Cortado ..................... $4.50\nIced Oat Matcha ...................... $5.50\nPour Over Single Origin ............ $6.00\nWarm Cardamom Bun ............. $5.00\nPistachio Croissant .................. $5.75', { left: w * 0.1, top: h * 0.24, fontSize: 23, fontFamily: 'Lora', lineHeight: 2.0, fill: '#291c12', name: 'Menu Items' }),
          new fabric.IText('OPEN DAILY  ·  7:00 AM – 4:00 PM', { left: w * 0.22, top: h * 0.87, fontSize: 16, fontFamily: 'JetBrains Mono', fontWeight: '700', fill: '#b45309', name: 'Hours' }),
        ],
      };
    },
  },
  {
    id: 'apple-keynote-slide',
    name: 'Keynote Hero Slide',
    category: 'Presentations',
    width: 960,
    height: 540,
    previewSvg: `<svg viewBox="0 0 260 150" xmlns="http://www.w3.org/2000/svg"><rect width="260" height="150" fill="#f8fafc"/><rect x="160" y="18" width="84" height="114" rx="14" fill="#0f172a"/><text x="202" y="72" text-anchor="middle" font-family="Space Grotesk, sans-serif" font-size="22" font-weight="700" fill="#38bdf8">99.4%</text><text x="20" y="64" font-family="Plus Jakarta Sans, sans-serif" font-size="22" font-weight="800" fill="#0f172a">Scale with</text><text x="20" y="90" font-family="Plus Jakarta Sans, sans-serif" font-size="22" font-weight="800" fill="#007aff">clarity.</text></svg>`,
    build(fabric, w, h) {
      return {
        background: '#f8fafc',
        backgroundHex: '#f8fafc',
        objects: [
          new fabric.Rect({ left: w * 0.62, top: h * 0.12, width: w * 0.31, height: h * 0.76, rx: 24, ry: 24, fill: '#0f172a', name: 'KPI Card' }),
          new fabric.IText('99.4%', { left: w * 0.67, top: h * 0.28, fontSize: 64, fontFamily: 'Space Grotesk', fontWeight: '700', fill: '#38bdf8', name: 'KPI Metric' }),
          new fabric.IText('Adoption across\ncreative teams', { left: w * 0.67, top: h * 0.5, fontSize: 20, fontFamily: 'Plus Jakarta Sans', fill: '#cbd5e1', name: 'KPI Sub' }),
          new fabric.IText('Scale design\nwith clarity.', { left: w * 0.07, top: h * 0.26, fontSize: 64, fontFamily: 'Plus Jakarta Sans', fontWeight: '800', lineHeight: 1.06, fill: '#0f172a', name: 'Slide Headline' }),
        ],
      };
    },
  },
  {
    id: 'brand-guidelines-slide',
    name: 'Brand Specimen Board',
    category: 'Presentations',
    width: 960,
    height: 540,
    previewSvg: `<svg viewBox="0 0 260 150" xmlns="http://www.w3.org/2000/svg"><rect width="260" height="150" fill="#ffffff"/><text x="22" y="76" font-family="Playfair Display, serif" font-size="48" font-weight="700" fill="#14161b">Aa Bb</text><rect x="22" y="102" width="38" height="28" rx="6" fill="#14161b"/><rect x="66" y="102" width="38" height="28" rx="6" fill="#007aff"/><rect x="110" y="102" width="38" height="28" rx="6" fill="#0d9488"/><rect x="154" y="102" width="38" height="28" rx="6" fill="#ff5a36"/><rect x="198" y="102" width="38" height="28" rx="6" fill="#f59e0b"/></svg>`,
    build(fabric, w, h) {
      const swatches = ['#14161b', '#007aff', '#0d9488', '#ff5a36', '#f59e0b'];
      return {
        background: '#ffffff',
        backgroundHex: '#ffffff',
        objects: [
          new fabric.IText('BRAND GUIDELINES  ·  01', { left: w * 0.07, top: h * 0.1, fontSize: 14, fontFamily: 'JetBrains Mono', charSpacing: 160, fill: '#64748b', name: 'Header' }),
          new fabric.IText('Aa Bb Cc', { left: w * 0.07, top: h * 0.2, fontSize: 112, fontFamily: 'Playfair Display', fontWeight: '700', fill: '#14161b', name: 'Type Specimen' }),
          ...swatches.map((hex, i) => new fabric.Rect({
            left: w * 0.07 + i * 165,
            top: h * 0.64,
            width: 145,
            height: 110,
            rx: 16,
            ry: 16,
            fill: hex,
            name: `Swatch ${i + 1}`,
          })),
        ],
      };
    },
  },
  {
    id: 'supper-club-checker',
    name: 'Supper Club Invite',
    category: 'Invitations',
    width: 640,
    height: 860,
    previewSvg: `<svg viewBox="0 0 200 260" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="260" fill="#dc2626"/><rect x="16" y="16" width="168" height="228" rx="14" fill="#fffbeb"/><text x="100" y="92" text-anchor="middle" font-family="Abril Fatface, serif" font-size="28" fill="#dc2626">DINNER</text><text x="100" y="122" text-anchor="middle" font-family="Abril Fatface, serif" font-size="28" fill="#dc2626">AT EIGHT</text><circle cx="100" cy="172" r="24" fill="#f59e0b"/><text x="100" y="220" text-anchor="middle" font-family="monospace" font-size="10" fill="#14161b">SATURDAY · ROOFTOP</text></svg>`,
    build(fabric, w, h) {
      return {
        background: '#dc2626',
        backgroundHex: '#dc2626',
        objects: [
          new fabric.Rect({ left: w * 0.07, top: h * 0.05, width: w * 0.86, height: h * 0.9, rx: 24, ry: 24, fill: '#fffbeb', name: 'Cream Card' }),
          new fabric.IText('DINNER\nAT EIGHT', { left: w * 0.17, top: h * 0.22, fontSize: 92, fontFamily: 'Abril Fatface', textAlign: 'center', lineHeight: 1.02, fill: '#dc2626', name: 'Invite Headline' }),
          new fabric.Circle({ left: w * 0.5 - 52, top: h * 0.56, radius: 52, fill: '#f59e0b', name: 'Sun Stamp' }),
          new fabric.IText('SATURDAY NIGHT  ·  NATURAL WINE & PASTA', { left: w * 0.15, top: h * 0.82, fontSize: 16, fontFamily: 'JetBrains Mono', fontWeight: '700', fill: '#14161b', name: 'Footer' }),
        ],
      };
    },
  },
  {
    id: 'film-vlog-35mm',
    name: '35mm Film Vlog',
    category: 'YouTube',
    width: 1280,
    height: 720,
    previewSvg: `<svg viewBox="0 0 260 150" xmlns="http://www.w3.org/2000/svg"><rect width="260" height="150" fill="#1c1917"/><rect x="18" y="22" width="224" height="106" rx="4" fill="#e7dfd0"/><text x="130" y="80" text-anchor="middle" font-family="Playfair Display, serif" font-style="italic" font-size="24" fill="#1c1917">A Week in Tokyo</text><text x="22" y="142" font-family="monospace" font-size="9" fill="#f59e0b">KODAK 400 · FRAME 24A</text></svg>`,
    build(fabric, w, h) {
      return {
        background: '#1c1917',
        backgroundHex: '#1c1917',
        objects: [
          new fabric.Rect({ left: w * 0.06, top: h * 0.12, width: w * 0.88, height: h * 0.74, rx: 8, ry: 8, fill: '#e7dfd0', name: 'Film Frame' }),
          new fabric.IText('A Week in Tokyo', { left: w * 0.22, top: h * 0.4, fontSize: 96, fontFamily: 'Playfair Display', fontStyle: 'italic', fontWeight: '700', fill: '#1c1917', name: 'Vlog Title' }),
          new fabric.IText('PORTRA 400   ·   FRAME 24A   ·   4K', { left: w * 0.06, top: h * 0.9, fontSize: 20, fontFamily: 'JetBrains Mono', fontWeight: '700', charSpacing: 160, fill: '#f59e0b', name: 'Film Code' }),
        ],
      };
    },
  },
  {
    id: 'vip-ticket-pass',
    name: 'VIP Launch Ticket',
    category: 'Invitations',
    width: 900,
    height: 500,
    previewSvg: `<svg viewBox="0 0 260 144" xmlns="http://www.w3.org/2000/svg"><rect width="260" height="144" fill="#0f172a"/><rect x="14" y="16" width="232" height="112" rx="14" fill="#f8fafc"/><line x1="176" y1="20" x2="176" y2="124" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5 4"/><text x="30" y="64" font-family="Syne, sans-serif" font-size="20" font-weight="800" fill="#0f172a">VIP PASS</text><text x="30" y="92" font-family="monospace" font-size="10" fill="#007aff">ROOFTOP LAUNCH · 8PM</text><text x="210" y="78" text-anchor="middle" font-family="monospace" font-size="14" font-weight="800" fill="#ff5a36">#042</text></svg>`,
    build(fabric, w, h) {
      return {
        background: '#0f172a',
        backgroundHex: '#0f172a',
        objects: [
          new fabric.Rect({ left: w * 0.05, top: h * 0.1, width: w * 0.9, height: h * 0.8, rx: 24, ry: 24, fill: '#f8fafc', name: 'Ticket Body' }),
          new fabric.Line([w * 0.68, h * 0.12, w * 0.68, h * 0.88], { stroke: '#94a3b8', strokeWidth: 3, strokeDashArray: [10, 8], name: 'Tear Line' }),
          new fabric.IText('VIP LAUNCH\nPASS', { left: w * 0.1, top: h * 0.22, fontSize: 64, fontFamily: 'Syne', fontWeight: '800', lineHeight: 1.0, fill: '#0f172a', name: 'Pass Title' }),
          new fabric.IText('ADMIT ONE  ·  ROOFTOP STUDIO', { left: w * 0.1, top: h * 0.72, fontSize: 18, fontFamily: 'JetBrains Mono', fontWeight: '700', fill: '#007aff', name: 'Event Meta' }),
          new fabric.IText('#042', { left: w * 0.74, top: h * 0.42, fontSize: 54, fontFamily: 'JetBrains Mono', fontWeight: '700', fill: '#ff5a36', name: 'Seat Number' }),
        ],
      };
    },
  },
  {
    id: 'swiss-resume-cv',
    name: 'Editorial Resume CV',
    category: 'Business',
    width: 640,
    height: 880,
    previewSvg: `<svg viewBox="0 0 200 260" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="260" fill="#ffffff"/><rect width="66" height="260" fill="#f1f5f9"/><circle cx="33" cy="40" r="16" fill="#007aff"/><text x="80" y="42" font-family="Plus Jakarta Sans, sans-serif" font-size="16" font-weight="800" fill="#0f172a">MAYA LIN</text><text x="80" y="58" font-family="monospace" font-size="8" fill="#007aff">DESIGN DIRECTOR</text><rect x="80" y="82" width="102" height="5" rx="2" fill="#e2e8f0"/><rect x="80" y="96" width="84" height="5" rx="2" fill="#e2e8f0"/><rect x="80" y="128" width="102" height="5" rx="2" fill="#e2e8f0"/></svg>`,
    build(fabric, w, h) {
      return {
        background: '#ffffff',
        backgroundHex: '#ffffff',
        objects: [
          new fabric.Rect({ left: 0, top: 0, width: w * 0.32, height: h, fill: '#f1f5f9', name: 'Sidebar' }),
          new fabric.Circle({ left: w * 0.1, top: h * 0.07, radius: 44, fill: '#007aff', name: 'Avatar Disc' }),
          new fabric.IText('SKILLS\n\nTypography\nBrand Identity\nMotion Design\nUI Systems', { left: w * 0.06, top: h * 0.24, fontSize: 17, fontFamily: 'Plus Jakarta Sans', lineHeight: 1.5, fill: '#334155', name: 'Skills' }),
          new fabric.IText('MAYA LINDSAY', { left: w * 0.38, top: h * 0.08, fontSize: 44, fontFamily: 'Plus Jakarta Sans', fontWeight: '800', fill: '#0f172a', name: 'Full Name' }),
          new fabric.IText('CREATIVE DIRECTOR  ·  SAN FRANCISCO', { left: w * 0.38, top: h * 0.15, fontSize: 14, fontFamily: 'JetBrains Mono', fontWeight: '700', fill: '#007aff', name: 'Role' }),
          new fabric.IText('EXPERIENCE\n\nLead Brand Designer — Northstar Studio (2022–2026)\nSenior Visual Designer — Mono Lab (2019–2022)', { left: w * 0.38, top: h * 0.26, fontSize: 17, fontFamily: 'Inter', lineHeight: 1.7, fill: '#334155', name: 'Experience' }),
        ],
      };
    },
  },
  {
    id: 'podcast-waveform-cover',
    name: 'Podcast Audio Cover',
    category: 'Podcasts',
    width: 800,
    height: 800,
    previewSvg: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="200" fill="#072f29"/><text x="20" y="64" font-family="Oswald, sans-serif" font-size="34" font-weight="700" fill="#ecfdf5">CRAFT &amp;</text><text x="20" y="100" font-family="Oswald, sans-serif" font-size="34" font-weight="700" fill="#34d399">CURIOSITY</text><rect x="22" y="132" width="12" height="34" rx="6" fill="#34d399"/><rect x="42" y="118" width="12" height="48" rx="6" fill="#ecfdf5"/><rect x="62" y="126" width="12" height="40" rx="6" fill="#34d399"/><rect x="82" y="112" width="12" height="54" rx="6" fill="#facc15"/><rect x="102" y="128" width="12" height="38" rx="6" fill="#34d399"/></svg>`,
    build(fabric, w, h) {
      const heights = [90, 150, 120, 180, 110, 140, 80];
      return {
        background: '#072f29',
        backgroundHex: '#072f29',
        objects: [
          new fabric.IText('CRAFT &\nCURIOSITY', { left: w * 0.1, top: h * 0.12, fontSize: 108, fontFamily: 'Oswald', fontWeight: '700', lineHeight: 1.0, fill: '#ecfdf5', name: 'Show Title' }),
          ...heights.map((bh, i) => new fabric.Rect({
            left: w * 0.1 + i * 56,
            top: h * 0.72 - bh / 2,
            width: 34,
            height: bh,
            rx: 17,
            ry: 17,
            fill: i === 3 ? '#facc15' : i % 2 === 0 ? '#34d399' : '#ecfdf5',
            name: `Wave ${i + 1}`,
          })),
        ],
      };
    },
  },
];

export function getTemplateCatalog() {
  return TEMPLATES_DATA;
}

export function getFeaturedTemplates(count = 8) {
  return TEMPLATES_DATA.slice(0, count);
}
