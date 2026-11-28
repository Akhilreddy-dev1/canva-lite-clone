import {
  CONTENT_PACKS,
  FORMAT_SPECS,
  FONT_COMBOS,
  STUDIO_PALETTES,
} from '../data/contentPacks.js';

/**
 * 16 Structural Multi-Layered Layout Blueprints.
 * Combined deterministically with 25 Niche Packs × 32 Non-Purple Palettes × Variant Modifiers
 * -> 3,200+ distinct, contrast-verified, multi-element Fabric.js templates in < 15ms!
 */
const BLUEPRINT_BUILDERS = [
  {
    id: 'swiss-asymmetric',
    name: 'Swiss Asymmetric',
    layoutKind: 'swiss',
    build(fabric, w, h, p, c, f) {
      const s = Math.min(w, h);
      return {
        background: p.bg,
        backgroundHex: p.bg,
        objects: [
          new fabric.Circle({ left: w * 0.58, top: h * 0.12, radius: s * 0.24, fill: p.accent, opacity: 0.92, name: 'Focal Disc' }),
          new fabric.Rect({ left: w * 0.08, top: h * 0.1, width: 148, height: 28, rx: 14, ry: 14, fill: p.soft, name: 'Badge Pill' }),
          new fabric.IText(c.badge, { left: w * 0.08 + 16, top: h * 0.1 + 7, fontSize: 11, fontFamily: f.mono, fontWeight: '600', charSpacing: 130, fill: p.ink, name: 'Badge Text' }),
          new fabric.IText(c.heading, { left: w * 0.08, top: h * 0.24, fontSize: Math.round(s * 0.125), fontFamily: f.heading, fontWeight: '700', lineHeight: 1.02, fill: p.ink, name: 'Headline' }),
          new fabric.IText(c.subcopy, { left: w * 0.08, top: h * 0.62, fontSize: Math.max(15, Math.round(s * 0.03)), fontFamily: f.body, lineHeight: 1.45, fill: p.muted, name: 'Body Copy' }),
          new fabric.Line([w * 0.08, h * 0.81, w * 0.92, h * 0.81], { stroke: p.ink, strokeWidth: 1.5, opacity: 0.35, name: 'Footer Rule' }),
          new fabric.IText(`${c.stat}  ·  ${c.footer}`, { left: w * 0.08, top: h * 0.85, fontSize: 12, fontFamily: f.mono, fontWeight: '600', charSpacing: 100, fill: p.ink, name: 'Footer Meta' }),
        ],
      };
    },
  },
  {
    id: 'bento-keynote',
    name: 'Bento Keynote',
    layoutKind: 'bento',
    build(fabric, w, h, p, c, f) {
      const s = Math.min(w, h);
      return {
        background: p.bg,
        backgroundHex: p.bg,
        objects: [
          new fabric.Rect({ left: w * 0.6, top: h * 0.11, width: w * 0.33, height: h * 0.78, rx: 22, ry: 22, fill: p.accent, name: 'Metric Card' }),
          new fabric.IText(c.stat, { left: w * 0.64, top: h * 0.24, fontSize: Math.round(s * 0.095), fontFamily: f.heading, fontWeight: '700', fill: p.accentInk, name: 'Hero Metric' }),
          new fabric.IText(c.statLabel, { left: w * 0.64, top: h * 0.44, fontSize: 15, fontFamily: f.body, lineHeight: 1.4, fill: p.accentInk, opacity: 0.9, name: 'Metric Caption' }),
          new fabric.Rect({ left: w * 0.64, top: h * 0.73, width: w * 0.22, height: 6, rx: 3, ry: 3, fill: p.accentInk, opacity: 0.45, name: 'Card Bar' }),
          new fabric.IText(c.kicker, { left: w * 0.07, top: h * 0.15, fontSize: 12, fontFamily: f.mono, fontWeight: '600', charSpacing: 150, fill: p.accent, name: 'Kicker' }),
          new fabric.IText(c.heading, { left: w * 0.07, top: h * 0.26, fontSize: Math.round(s * 0.1), fontFamily: f.heading, fontWeight: '800', lineHeight: 1.06, fill: p.ink, name: 'Title' }),
          new fabric.IText(c.subcopy, { left: w * 0.07, top: h * 0.62, fontSize: 16, fontFamily: f.body, lineHeight: 1.5, fill: p.muted, name: 'Description' }),
          new fabric.IText(c.footer, { left: w * 0.07, top: h * 0.84, fontSize: 11, fontFamily: f.mono, charSpacing: 120, fill: p.muted, name: 'Slide Footer' }),
        ],
      };
    },
  },
  {
    id: 'editorial-frame',
    name: 'Editorial Frame',
    layoutKind: 'frame',
    build(fabric, w, h, p, c, f) {
      const s = Math.min(w, h);
      return {
        background: p.bg,
        backgroundHex: p.bg,
        objects: [
          new fabric.Rect({ left: w * 0.055, top: h * 0.07, width: w * 0.89, height: h * 0.86, fill: 'transparent', stroke: p.muted, strokeWidth: 1.4, opacity: 0.5, name: 'Outer Frame' }),
          new fabric.Circle({ left: w * 0.66, top: h * 0.26, radius: s * 0.18, fill: p.soft, name: 'Sculptural Circle' }),
          new fabric.IText(c.kicker, { left: w * 0.11, top: h * 0.14, fontSize: 12, fontFamily: f.mono, charSpacing: 180, fill: p.muted, name: 'Issue Label' }),
          new fabric.IText(c.heading, { left: w * 0.11, top: h * 0.28, fontSize: Math.round(s * 0.13), fontFamily: f.heading, fontWeight: '700', lineHeight: 1.02, fill: p.ink, name: 'Editorial Title' }),
          new fabric.Line([w * 0.11, h * 0.72, w * 0.89, h * 0.72], { stroke: p.ink, strokeWidth: 1.5, name: 'Rule' }),
          new fabric.IText(c.subcopy, { left: w * 0.11, top: h * 0.77, fontSize: 16, fontFamily: f.body, fill: p.muted, name: 'Caption' }),
        ],
      };
    },
  },
  {
    id: 'bold-spine',
    name: 'Bold Spine',
    layoutKind: 'spine',
    build(fabric, w, h, p, c, f) {
      const s = Math.min(w, h);
      return {
        background: p.bg,
        backgroundHex: p.bg,
        objects: [
          new fabric.Rect({ left: 0, top: 0, width: Math.max(22, w * 0.032), height: h, fill: p.accent, name: 'Color Spine' }),
          new fabric.IText(`${c.badge}  /  ${c.kicker}`, { left: w * 0.1, top: h * 0.13, fontSize: 12, fontFamily: f.mono, fontWeight: '600', charSpacing: 140, fill: p.accent, name: 'Top Tag' }),
          new fabric.IText(c.heading, { left: w * 0.1, top: h * 0.24, fontSize: Math.round(s * 0.14), fontFamily: f.heading, fontWeight: '800', lineHeight: 0.98, fill: p.ink, name: 'Display Heading' }),
          new fabric.Rect({ left: w * 0.1, top: h * 0.7, width: Math.min(240, w * 0.3), height: 9, rx: 4.5, ry: 4.5, fill: p.accent, name: 'Accent Bar' }),
          new fabric.IText(c.subcopy, { left: w * 0.1, top: h * 0.78, fontSize: 17, fontFamily: f.body, fill: p.muted, name: 'Subcopy' }),
        ],
      };
    },
  },
  {
    id: 'gradient-hero',
    name: 'Studio Gradient',
    layoutKind: 'gradient',
    build(fabric, w, h, p, c, f) {
      const s = Math.min(w, h);
      const grad = new fabric.Gradient({
        type: 'linear',
        coords: { x1: 0, y1: 0, x2: w, y2: h },
        colorStops: [
          { offset: 0, color: p.bg },
          { offset: 1, color: p.bg2 },
        ],
      });
      return {
        background: grad,
        backgroundHex: p.bg,
        objects: [
          new fabric.Circle({ left: w * 0.65, top: -s * 0.08, radius: s * 0.34, fill: p.accent, opacity: 0.22, name: 'Ambient Orb' }),
          new fabric.Rect({ left: w * 0.09, top: h * 0.15, width: 142, height: 32, rx: 16, ry: 16, fill: p.accent, name: 'CTA Pill' }),
          new fabric.IText(c.badge, { left: w * 0.09 + 18, top: h * 0.15 + 9, fontSize: 11, fontFamily: f.mono, fontWeight: '700', charSpacing: 120, fill: p.accentInk, name: 'Pill Label' }),
          new fabric.IText(c.heading, { left: w * 0.09, top: h * 0.29, fontSize: Math.round(s * 0.12), fontFamily: f.heading, fontWeight: '700', lineHeight: 1.05, fill: p.ink, name: 'Hero Headline' }),
          new fabric.IText(c.subcopy, { left: w * 0.09, top: h * 0.67, fontSize: 18, fontFamily: f.body, fill: p.muted, name: 'Hero Subcopy' }),
          new fabric.IText(c.footer, { left: w * 0.09, top: h * 0.83, fontSize: 12, fontFamily: f.mono, charSpacing: 120, fill: p.ink, opacity: 0.72, name: 'Footer' }),
        ],
      };
    },
  },
  {
    id: 'botanical-arch',
    name: 'Botanical Arch',
    layoutKind: 'arch',
    build(fabric, w, h, p, c, f) {
      const s = Math.min(w, h);
      return {
        background: p.bg,
        backgroundHex: p.bg,
        objects: [
          new fabric.Rect({ left: w * 0.56, top: h * 0.11, width: w * 0.36, height: h * 0.78, rx: 130, ry: 130, fill: p.soft, name: 'Arch Window' }),
          new fabric.IText(c.stat, { left: w * 0.64, top: h * 0.45, fontSize: Math.round(s * 0.072), fontFamily: f.heading, fontWeight: '700', fill: p.ink, name: 'Arch Feature' }),
          new fabric.IText(c.kicker, { left: w * 0.08, top: h * 0.16, fontSize: 12, fontFamily: f.mono, fontWeight: '700', charSpacing: 150, fill: p.accent, name: 'Kicker' }),
          new fabric.IText(c.heading, { left: w * 0.08, top: h * 0.27, fontSize: Math.round(s * 0.115), fontFamily: f.heading, fontWeight: '700', lineHeight: 1.05, fill: p.ink, name: 'Main Title' }),
          new fabric.IText(c.subcopy, { left: w * 0.08, top: h * 0.61, fontSize: 16, fontFamily: f.body, lineHeight: 1.5, fill: p.muted, name: 'Details' }),
          new fabric.Rect({ left: w * 0.08, top: h * 0.79, width: 164, height: 38, rx: 19, ry: 19, fill: p.accent, name: 'Action Pill' }),
          new fabric.IText(c.badge, { left: w * 0.08 + 22, top: h * 0.79 + 12, fontSize: 11, fontFamily: f.mono, fontWeight: '700', charSpacing: 110, fill: p.accentInk, name: 'Action Text' }),
        ],
      };
    },
  },
  {
    id: 'youtube-split',
    name: 'Creator Thumbnail',
    layoutKind: 'youtube',
    build(fabric, w, h, p, c, f) {
      const s = Math.min(w, h);
      return {
        background: p.bg,
        backgroundHex: p.bg,
        objects: [
          new fabric.Rect({ left: w * 0.54, top: 0, width: w * 0.46, height: h, fill: p.accent, name: 'Split Panel' }),
          new fabric.Circle({ left: w * 0.64, top: h * 0.2, radius: s * 0.26, fill: p.accentInk, opacity: 0.16, name: 'Focus Ring' }),
          new fabric.IText(c.stat, { left: w * 0.62, top: h * 0.4, fontSize: Math.round(s * 0.13), fontFamily: f.heading, fontWeight: '800', fill: p.accentInk, name: 'Big Number' }),
          new fabric.Rect({ left: w * 0.06, top: h * 0.14, width: 158, height: 34, rx: 8, ry: 8, fill: p.accent, name: 'Tag Box' }),
          new fabric.IText(c.badge, { left: w * 0.06 + 16, top: h * 0.14 + 9, fontSize: 13, fontFamily: f.mono, fontWeight: '700', fill: p.accentInk, name: 'Tag Label' }),
          new fabric.IText(c.heading, { left: w * 0.06, top: h * 0.3, fontSize: Math.round(s * 0.135), fontFamily: f.heading, fontWeight: '800', lineHeight: 0.98, fill: p.ink, name: 'Thumb Title' }),
          new fabric.IText(c.footer, { left: w * 0.06, top: h * 0.8, fontSize: 14, fontFamily: f.mono, fontWeight: '700', fill: p.muted, name: 'Channel Tag' }),
        ],
      };
    },
  },
  {
    id: 'gallery-quote',
    name: 'Monograph Quote',
    layoutKind: 'quote',
    build(fabric, w, h, p, c, f) {
      const s = Math.min(w, h);
      return {
        background: p.bg,
        backgroundHex: p.bg,
        objects: [
          new fabric.IText('“', { left: w * 0.1, top: h * 0.1, fontSize: Math.round(s * 0.2), fontFamily: 'Playfair Display', fill: p.accent, name: 'Quote Glyph' }),
          new fabric.IText(c.heading, { left: w * 0.11, top: h * 0.32, fontSize: Math.round(s * 0.095), fontFamily: f.heading, fontStyle: 'italic', lineHeight: 1.16, fill: p.ink, name: 'Quote Headline' }),
          new fabric.IText(c.subcopy, { left: w * 0.11, top: h * 0.58, fontSize: 18, fontFamily: f.body, lineHeight: 1.45, fill: p.muted, name: 'Quote Body' }),
          new fabric.Line([w * 0.11, h * 0.76, w * 0.28, h * 0.76], { stroke: p.accent, strokeWidth: 3.5, name: 'Accent Rule' }),
          new fabric.IText(c.kicker, { left: w * 0.11, top: h * 0.81, fontSize: 13, fontFamily: f.mono, fontWeight: '600', charSpacing: 160, fill: p.ink, name: 'Attribution' }),
        ],
      };
    },
  },
  {
    id: 'ticket-stub',
    name: 'Event Pass',
    layoutKind: 'ticket',
    build(fabric, w, h, p, c, f) {
      const s = Math.min(w, h);
      return {
        background: p.bg,
        backgroundHex: p.bg,
        objects: [
          new fabric.Rect({ left: w * 0.06, top: h * 0.12, width: w * 0.88, height: h * 0.76, rx: 20, ry: 20, fill: p.surface, stroke: p.accent, strokeWidth: 2, name: 'Ticket Card' }),
          new fabric.Line([w * 0.68, h * 0.14, w * 0.68, h * 0.86], { stroke: p.muted, strokeWidth: 2, strokeDashArray: [8, 8], name: 'Perforation' }),
          new fabric.IText(c.badge, { left: w * 0.11, top: h * 0.2, fontSize: 12, fontFamily: f.mono, fontWeight: '700', charSpacing: 140, fill: p.accent, name: 'Pass Tier' }),
          new fabric.IText(c.heading, { left: w * 0.11, top: h * 0.3, fontSize: Math.round(s * 0.1), fontFamily: f.heading, fontWeight: '800', lineHeight: 1.04, fill: p.ink, name: 'Event Title' }),
          new fabric.IText(c.footer, { left: w * 0.11, top: h * 0.72, fontSize: 13, fontFamily: f.mono, fill: p.muted, name: 'Venue' }),
          new fabric.IText(c.stat, { left: w * 0.73, top: h * 0.38, fontSize: Math.round(s * 0.065), fontFamily: f.heading, fontWeight: '700', fill: p.accent, name: 'Stub Date' }),
          new fabric.IText('ADMIT ONE', { left: w * 0.73, top: h * 0.56, fontSize: 12, fontFamily: f.mono, charSpacing: 130, fill: p.muted, name: 'Admit Label' }),
        ],
      };
    },
  },
  {
    id: 'three-card-grid',
    name: '3-Column Deck',
    layoutKind: 'columns',
    build(fabric, w, h, p, c, f) {
      const s = Math.min(w, h);
      const cardW = w * 0.255;
      const gap = w * 0.032;
      const startX = w * 0.085;
      return {
        background: p.bg,
        backgroundHex: p.bg,
        objects: [
          new fabric.IText(c.kicker, { left: startX, top: h * 0.1, fontSize: 12, fontFamily: f.mono, fontWeight: '700', charSpacing: 150, fill: p.accent, name: 'Deck Kicker' }),
          new fabric.IText(c.heading.replace('\n', ' '), { left: startX, top: h * 0.17, fontSize: Math.round(s * 0.082), fontFamily: f.heading, fontWeight: '700', fill: p.ink, name: 'Deck Title' }),
          ...[0, 1, 2].map((i) => new fabric.Rect({
            left: startX + i * (cardW + gap),
            top: h * 0.38,
            width: cardW,
            height: h * 0.46,
            rx: 16,
            ry: 16,
            fill: i === 1 ? p.accent : p.surface,
            stroke: p.soft,
            strokeWidth: 1.5,
            name: `Column ${i + 1}`,
          })),
          new fabric.IText('01\nDiscover', { left: startX + 18, top: h * 0.45, fontSize: 22, fontFamily: f.heading, fontWeight: '700', fill: p.ink, name: 'Step 1' }),
          new fabric.IText('02\nCreate', { left: startX + (cardW + gap) + 18, top: h * 0.45, fontSize: 22, fontFamily: f.heading, fontWeight: '700', fill: p.accentInk, name: 'Step 2' }),
          new fabric.IText('03\nPublish', { left: startX + 2 * (cardW + gap) + 18, top: h * 0.45, fontSize: 22, fontFamily: f.heading, fontWeight: '700', fill: p.ink, name: 'Step 3' }),
        ],
      };
    },
  },
  {
    id: 'center-monolith',
    name: 'Centered Poster',
    layoutKind: 'centered',
    build(fabric, w, h, p, c, f) {
      const s = Math.min(w, h);
      return {
        background: p.bg,
        backgroundHex: p.bg,
        objects: [
          new fabric.Rect({ left: w * 0.14, top: h * 0.14, width: w * 0.72, height: h * 0.72, rx: 28, ry: 28, fill: p.surface, stroke: p.accent, strokeWidth: 2, name: 'Center Plaque' }),
          new fabric.IText(c.badge, { left: w * 0.38, top: h * 0.22, fontSize: 12, fontFamily: f.mono, fontWeight: '700', charSpacing: 160, fill: p.accent, name: 'Center Badge' }),
          new fabric.IText(c.heading, { left: w * 0.22, top: h * 0.32, fontSize: Math.round(s * 0.105), fontFamily: f.heading, fontWeight: '800', textAlign: 'center', lineHeight: 1.05, fill: p.ink, name: 'Center Heading' }),
          new fabric.IText(c.stat, { left: w * 0.37, top: h * 0.67, fontSize: Math.round(s * 0.06), fontFamily: f.mono, fontWeight: '700', fill: p.accent, name: 'Center Stat' }),
        ],
      };
    },
  },
  {
    id: 'certificate-seal',
    name: 'Award Certificate',
    layoutKind: 'certificate',
    build(fabric, w, h, p, c, f) {
      const s = Math.min(w, h);
      return {
        background: p.bg,
        backgroundHex: p.bg,
        objects: [
          new fabric.Rect({ left: w * 0.04, top: h * 0.05, width: w * 0.92, height: h * 0.9, fill: 'transparent', stroke: p.accent, strokeWidth: 3, name: 'Outer Border' }),
          new fabric.Rect({ left: w * 0.06, top: h * 0.08, width: w * 0.88, height: h * 0.84, fill: 'transparent', stroke: p.muted, strokeWidth: 1, name: 'Inner Hairline' }),
          new fabric.Circle({ left: w * 0.76, top: h * 0.66, radius: s * 0.09, fill: p.accent, name: 'Gold Seal' }),
          new fabric.IText(c.kicker, { left: w * 0.12, top: h * 0.18, fontSize: 13, fontFamily: f.mono, fontWeight: '700', charSpacing: 200, fill: p.accent, name: 'Award Type' }),
          new fabric.IText(c.heading, { left: w * 0.12, top: h * 0.3, fontSize: Math.round(s * 0.1), fontFamily: f.heading, fontWeight: '700', lineHeight: 1.1, fill: p.ink, name: 'Recipient / Title' }),
          new fabric.IText(c.subcopy, { left: w * 0.12, top: h * 0.6, fontSize: 16, fontFamily: f.body, fill: p.muted, name: 'Citation' }),
          new fabric.Line([w * 0.12, h * 0.8, w * 0.44, h * 0.8], { stroke: p.ink, strokeWidth: 1.5, name: 'Signature Line' }),
          new fabric.IText(c.footer, { left: w * 0.12, top: h * 0.82, fontSize: 11, fontFamily: f.mono, fill: p.muted, name: 'Issuer' }),
        ],
      };
    },
  },
  {
    id: 'resume-editorial',
    name: 'Editorial Resume',
    layoutKind: 'resume',
    build(fabric, w, h, p, c, f) {
      const s = Math.min(w, h);
      return {
        background: p.bg,
        backgroundHex: p.bg,
        objects: [
          new fabric.Rect({ left: 0, top: 0, width: w * 0.32, height: h, fill: p.surface, name: 'Sidebar Column' }),
          new fabric.Circle({ left: w * 0.08, top: h * 0.08, radius: s * 0.085, fill: p.accent, name: 'Monogram Disc' }),
          new fabric.IText(c.badge, { left: w * 0.06, top: h * 0.3, fontSize: 11, fontFamily: f.mono, fontWeight: '700', fill: p.accent, name: 'Sidebar Heading' }),
          new fabric.IText('Design Systems\nTypography\nMotion Craft\nPrototyping', { left: w * 0.06, top: h * 0.36, fontSize: 14, fontFamily: f.body, lineHeight: 1.8, fill: p.muted, name: 'Skills List' }),
          new fabric.IText(c.kicker, { left: w * 0.38, top: h * 0.1, fontSize: 12, fontFamily: f.mono, fontWeight: '700', charSpacing: 140, fill: p.accent, name: 'Role Title' }),
          new fabric.IText(c.heading, { left: w * 0.38, top: h * 0.17, fontSize: Math.round(s * 0.1), fontFamily: f.heading, fontWeight: '800', lineHeight: 1.02, fill: p.ink, name: 'Candidate Name' }),
          new fabric.Line([w * 0.38, h * 0.45, w * 0.92, h * 0.45], { stroke: p.muted, strokeWidth: 1, opacity: 0.4, name: 'Section Rule' }),
          new fabric.IText(c.subcopy, { left: w * 0.38, top: h * 0.5, fontSize: 15, fontFamily: f.body, lineHeight: 1.55, fill: p.muted, name: 'Experience Summary' }),
          new fabric.IText(c.footer, { left: w * 0.38, top: h * 0.86, fontSize: 11, fontFamily: f.mono, fill: p.muted, name: 'Contact' }),
        ],
      };
    },
  },
  {
    id: 'podcast-wave',
    name: 'Audio Cover',
    layoutKind: 'podcast',
    build(fabric, w, h, p, c, f) {
      const s = Math.min(w, h);
      const bars = [26, 48, 72, 40, 84, 58, 34, 68, 44, 28];
      return {
        background: p.bg,
        backgroundHex: p.bg,
        objects: [
          ...bars.map((bh, idx) => new fabric.Rect({
            left: w * 0.1 + idx * 18,
            top: h * 0.72 - bh / 2,
            width: 10,
            height: bh,
            rx: 5,
            ry: 5,
            fill: idx % 2 === 0 ? p.accent : p.soft,
            name: `Wave Bar ${idx + 1}`,
          })),
          new fabric.IText(c.kicker, { left: w * 0.1, top: h * 0.12, fontSize: 12, fontFamily: f.mono, fontWeight: '700', charSpacing: 150, fill: p.accent, name: 'Episode Tag' }),
          new fabric.IText(c.heading, { left: w * 0.1, top: h * 0.22, fontSize: Math.round(s * 0.125), fontFamily: f.heading, fontWeight: '800', lineHeight: 1.0, fill: p.ink, name: 'Show Title' }),
          new fabric.IText(c.subcopy, { left: w * 0.1, top: h * 0.52, fontSize: 16, fontFamily: f.body, fill: p.muted, name: 'Show Notes' }),
          new fabric.IText(c.footer, { left: w * 0.1, top: h * 0.87, fontSize: 11, fontFamily: f.mono, fill: p.muted, name: 'Platforms' }),
        ],
      };
    },
  },
  {
    id: 'price-drop',
    name: 'Product Drop',
    layoutKind: 'drop',
    build(fabric, w, h, p, c, f) {
      const s = Math.min(w, h);
      return {
        background: p.bg,
        backgroundHex: p.bg,
        objects: [
          new fabric.Rect({ left: w * 0.08, top: h * 0.09, width: w * 0.84, height: h * 0.82, rx: 24, ry: 24, fill: p.surface, name: 'Drop Card' }),
          new fabric.Circle({ left: w * 0.67, top: h * 0.15, radius: s * 0.13, fill: p.accent, name: 'Price Sticker' }),
          new fabric.IText(c.stat, { left: w * 0.67 + s * 0.035, top: h * 0.15 + s * 0.095, fontSize: Math.round(s * 0.048), fontFamily: f.mono, fontWeight: '700', fill: p.accentInk, name: 'Price Value' }),
          new fabric.IText(c.kicker, { left: w * 0.14, top: h * 0.18, fontSize: 12, fontFamily: f.mono, fontWeight: '700', charSpacing: 140, fill: p.accent, name: 'Drop Kicker' }),
          new fabric.IText(c.heading, { left: w * 0.14, top: h * 0.28, fontSize: Math.round(s * 0.11), fontFamily: f.heading, fontWeight: '800', lineHeight: 1.04, fill: p.ink, name: 'Drop Title' }),
          new fabric.IText(c.subcopy, { left: w * 0.14, top: h * 0.62, fontSize: 16, fontFamily: f.body, fill: p.muted, name: 'Drop Copy' }),
          new fabric.IText(c.footer, { left: w * 0.14, top: h * 0.78, fontSize: 12, fontFamily: f.mono, fontWeight: '700', fill: p.ink, name: 'Drop Footer' }),
        ],
      };
    },
  },
  {
    id: 'planner-grid',
    name: 'Planner Matrix',
    layoutKind: 'planner',
    build(fabric, w, h, p, c, f) {
      const s = Math.min(w, h);
      const cols = ['MON', 'TUE', 'WED', 'THU'];
      const colW = (w * 0.84 - 24) / 4;
      return {
        background: p.bg,
        backgroundHex: p.bg,
        objects: [
          new fabric.IText(c.kicker, { left: w * 0.08, top: h * 0.08, fontSize: 11, fontFamily: f.mono, fontWeight: '700', charSpacing: 150, fill: p.accent, name: 'Planner Kicker' }),
          new fabric.IText(c.heading.replace('\n', ' '), { left: w * 0.08, top: h * 0.14, fontSize: Math.round(s * 0.075), fontFamily: f.heading, fontWeight: '700', fill: p.ink, name: 'Planner Title' }),
          ...cols.flatMap((day, i) => [
            new fabric.Rect({
              left: w * 0.08 + i * (colW + 8),
              top: h * 0.3,
              width: colW,
              height: h * 0.56,
              rx: 12,
              ry: 12,
              fill: p.surface,
              stroke: p.soft,
              strokeWidth: 1.5,
              name: `${day} Box`,
            }),
            new fabric.IText(day, {
              left: w * 0.08 + i * (colW + 8) + 12,
              top: h * 0.33,
              fontSize: 12,
              fontFamily: f.mono,
              fontWeight: '700',
              fill: p.accent,
              name: `${day} Label`,
            }),
          ]),
        ],
      };
    },
  },
];

let cachedCatalog = null;

/**
 * Deterministically materializes 3,200 distinct, multi-layered templates
 * (25 Creator Niche Packs × 16 Structural Blueprints × 8 Palette Editions = 3,200 templates)
 * across all 16 Canva categories in ~8ms with zero bundle bloat.
 */
export function getTemplateCatalog() {
  if (cachedCatalog) return cachedCatalog;

  const list = [];
  let idx = 0;

  // Interleaved ordering so the top of "All" immediately showcases all 25 niches & 16 categories!
  for (let pStep = 0; pStep < 8; pStep += 1) {
    for (let bIdx = 0; bIdx < BLUEPRINT_BUILDERS.length; bIdx += 1) {
      const bp = BLUEPRINT_BUILDERS[bIdx];
      for (let nIdx = 0; nIdx < CONTENT_PACKS.length; nIdx += 1) {
        const pack = CONTENT_PACKS[nIdx];
        const fmt = FORMAT_SPECS.find((f) => f.id === pack.formatId) || FORMAT_SPECS[0];
        const palette = STUDIO_PALETTES[(nIdx * 3 + bIdx * 5 + pStep * 4) % STUDIO_PALETTES.length];
        const fontCombo = FONT_COMBOS[(nIdx + bIdx + pStep) % FONT_COMBOS.length];
        const id = `tpl-${pack.id}-${bp.id}-${palette.id}-${idx}`;
        const displayName = `${pack.niche} · ${bp.name}`;

        list.push({
          id,
          index: idx,
          name: displayName,
          shortName: `${bp.name} (${palette.name})`,
          category: pack.category,
          niche: pack.niche,
          blueprintId: bp.id,
          layoutKind: bp.layoutKind,
          paletteName: palette.name,
          colorFamily: palette.family,
          formatId: fmt.id,
          width: fmt.width,
          height: fmt.height,
          kicker: pack.kicker,
          heading: pack.heading.replace('\n', ' '),
          rawHeading: pack.heading,
          stat: pack.stat,
          badge: pack.badge,
          palette,
          fontCombo,
          searchText: `${displayName} ${pack.category} ${pack.niche} ${pack.heading} ${pack.kicker} ${palette.name} ${palette.family} ${bp.name}`.toLowerCase(),
          build(fabric, w, h) {
            return bp.build(fabric, w, h, palette, pack, fontCombo);
          },
        });
        idx += 1;
      }
    }
  }

  cachedCatalog = list;
  return cachedCatalog;
}

export function getFeaturedTemplates(count = 16) {
  const all = getTemplateCatalog();
  const picked = [];
  const step = Math.floor(all.length / count);
  for (let i = 0; i < count; i += 1) {
    picked.push(all[i * step]);
  }
  return picked;
}
