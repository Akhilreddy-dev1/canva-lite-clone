import { ensureObjectMeta, fabric } from './fabricHelpers.js';

export const TEXT_EFFECTS = [
  { id: 'none', label: 'None' },
  { id: 'shadow', label: 'Shadow' },
  { id: 'lift', label: 'Lift' },
  { id: 'hollow', label: 'Hollow' },
  { id: 'splice', label: 'Splice' },
  { id: 'echo', label: 'Echo' },
  { id: 'extrude', label: '3D Block' },
  { id: 'pill', label: 'Highlight Pill' },
];

export const DUOTONE_PRESETS = [
  { id: 'none', label: 'Original', color: null },
  { id: 'ocean-teal', label: 'Ocean Teal', color: '#0d9488' },
  { id: 'apple-blue', label: 'Cobalt Ice', color: '#007aff' },
  { id: 'coral-film', label: 'Coral Film', color: '#ff5a36' },
  { id: 'amber-gold', label: 'Amber Gold', color: '#d97706' },
  { id: 'emerald-pine', label: 'Forest Mint', color: '#059669' },
  { id: 'crimson-noir', label: 'Crimson Noir', color: '#be123c' },
];

export function placeSvgStringOnCanvas(svgString, { canvasW, canvasH, name, maxWidth = 170, extraProps = {} }) {
  return new Promise((resolve) => {
    fabric.loadSVGFromString(svgString, (objects, options) => {
      if (!objects?.length) {
        resolve(null);
        return;
      }
      const group = fabric.util.groupSVGElements(objects, options);
      if (group.width > maxWidth) {
        group.scaleToWidth(maxWidth);
      } else if (group.width < 80) {
        group.scaleToWidth(120);
      }
      group.set({
        left: Math.round((canvasW - group.getScaledWidth()) / 2),
        top: Math.round((canvasH - group.getScaledHeight()) / 2),
        name: name || 'Vector Graphic',
        ...extraProps,
      });
      ensureObjectMeta(group, name || 'Vector Graphic');
      resolve(group);
    });
  });
}

export function applyTextEffect(textObj, effectId) {
  if (!textObj) return;
  const baseFill =
    (typeof textObj.__baseFill === 'string' && textObj.__baseFill) ||
    (typeof textObj.fill === 'string' && textObj.fill !== 'transparent' ? textObj.fill : '#14161b');
  textObj.__baseFill = baseFill;

  // Reset first
  textObj.set({
    fill: baseFill,
    stroke: null,
    strokeWidth: 0,
    shadow: null,
    textBackgroundColor: '',
    textEffect: effectId,
  });

  switch (effectId) {
    case 'shadow':
      textObj.set('shadow', new fabric.Shadow({ color: 'rgba(15,23,42,0.34)', blur: 10, offsetX: 4, offsetY: 6 }));
      break;
    case 'lift':
      textObj.set('shadow', new fabric.Shadow({ color: 'rgba(15,23,42,0.45)', blur: 28, offsetX: 0, offsetY: 12 }));
      break;
    case 'hollow':
      textObj.set({ fill: 'transparent', stroke: baseFill, strokeWidth: 2.2 });
      break;
    case 'splice':
      textObj.set({
        fill: 'transparent',
        stroke: baseFill,
        strokeWidth: 2,
        shadow: new fabric.Shadow({ color: '#007aff', blur: 0, offsetX: 5, offsetY: 5 }),
      });
      break;
    case 'echo':
      textObj.set({
        shadow: new fabric.Shadow({ color: 'rgba(255,90,54,0.42)', blur: 0, offsetX: 8, offsetY: 8 }),
      });
      break;
    case 'extrude':
      textObj.set({
        stroke: '#14161b',
        strokeWidth: 1.2,
        shadow: new fabric.Shadow({ color: '#14161b', blur: 0, offsetX: 6, offsetY: 6 }),
      });
      break;
    case 'pill':
      textObj.set({
        textBackgroundColor: '#fef08a',
        fill: '#14161b',
      });
      break;
    default:
      break;
  }
}

export function createCurvedTextGroup({ text = 'CURVED STUDIO TYPE', radius = 140, arcDeg = 150, fontSize = 28, fontFamily = 'Space Grotesk', fill = '#14161b' }, canvasW, canvasH) {
  const chars = [...(text || 'CURVED TYPE')];
  const totalRad = (arcDeg * Math.PI) / 180;
  const startAngle = -Math.PI / 2 - totalRad / 2;
  const step = chars.length > 1 ? totalRad / (chars.length - 1) : 0;

  const letters = chars.map((ch, i) => {
    const a = startAngle + i * step;
    const x = Math.cos(a) * radius;
    const y = Math.sin(a) * radius;
    const rotDeg = (a * 180) / Math.PI + 90;
    return new fabric.Text(ch, {
      left: x,
      top: y,
      angle: rotDeg,
      fontSize,
      fontFamily,
      fontWeight: '700',
      fill,
      originX: 'center',
      originY: 'center',
    });
  });

  const grp = new fabric.Group(letters, {
    left: Math.round(canvasW / 2 - radius),
    top: Math.round(canvasH / 2 - radius * 0.6),
    name: `Curved: ${text.slice(0, 14)}`,
  });
  return ensureObjectMeta(grp, 'Curved Text');
}

export function createVectorChartGroup({ chartType = 'bar', title = 'Monthly Growth', values = [42, 68, 54, 86, 74], labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May'], accent = '#007aff' }, canvasW, canvasH) {
  const items = [];
  const cardW = 360;
  const cardH = 230;
  items.push(new fabric.Rect({ left: 0, top: 0, width: cardW, height: cardH, rx: 18, ry: 18, fill: '#ffffff', stroke: '#e2e8f0', strokeWidth: 1.5 }));
  items.push(new fabric.Text(title, { left: 22, top: 18, fontSize: 16, fontFamily: 'Plus Jakarta Sans', fontWeight: '700', fill: '#14161b' }));

  const maxVal = Math.max(...values, 1);

  if (chartType === 'bar') {
    const barW = 36;
    const gap = 22;
    const baseY = 186;
    values.forEach((v, i) => {
      const h = Math.max(12, Math.round((v / maxVal) * 116));
      const x = 34 + i * (barW + gap);
      items.push(new fabric.Rect({ left: x, top: baseY - h, width: barW, height: h, rx: 7, ry: 7, fill: i === values.length - 2 ? '#ff5a36' : accent }));
      items.push(new fabric.Text(String(v), { left: x + barW / 2, top: baseY - h - 16, originX: 'center', fontSize: 11, fontFamily: 'JetBrains Mono', fontWeight: '600', fill: '#475569' }));
      items.push(new fabric.Text(labels[i] || `P${i + 1}`, { left: x + barW / 2, top: baseY + 8, originX: 'center', fontSize: 11, fontFamily: 'Plus Jakarta Sans', fill: '#64748b' }));
    });
  } else if (chartType === 'line') {
    const pts = values.map((v, i) => ({
      x: 38 + i * 70,
      y: 182 - Math.round((v / maxVal) * 112),
    }));
    items.push(new fabric.Polyline(pts, { fill: 'transparent', stroke: accent, strokeWidth: 4, strokeLineJoin: 'round', strokeLineCap: 'round' }));
    pts.forEach((pt, i) => {
      items.push(new fabric.Circle({ left: pt.x - 6, top: pt.y - 6, radius: 6, fill: '#ffffff', stroke: accent, strokeWidth: 3 }));
      items.push(new fabric.Text(labels[i] || '', { left: pt.x, top: 194, originX: 'center', fontSize: 11, fontFamily: 'Plus Jakarta Sans', fill: '#64748b' }));
    });
  } else if (chartType === 'donut') {
    const pct = Math.min(100, Math.max(5, values[0] || 78));
    items.push(new fabric.Circle({ left: 116, top: 62, radius: 64, fill: 'transparent', stroke: '#e2e8f0', strokeWidth: 16 }));
    items.push(new fabric.Circle({ left: 116, top: 62, radius: 64, fill: 'transparent', stroke: accent, strokeWidth: 16, startAngle: 0, endAngle: (pct / 100) * Math.PI * 2 }));
    items.push(new fabric.Text(`${pct}%`, { left: 180, top: 112, originX: 'center', fontSize: 30, fontFamily: 'Space Grotesk', fontWeight: '700', fill: '#14161b' }));
  }

  const grp = new fabric.Group(items, {
    left: Math.round((canvasW - cardW) / 2),
    top: Math.round((canvasH - cardH) / 2),
    name: `${chartType.toUpperCase()} Chart`,
  });
  return ensureObjectMeta(grp, 'Vector Chart');
}

export function createTableGridGroup({ rows = 4, cols = 3, headerBg = '#14161b', accent = '#0d9488' }, canvasW, canvasH) {
  const cellW = 128;
  const cellH = 42;
  const items = [];
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const isHeader = r === 0;
      items.push(new fabric.Rect({
        left: c * cellW,
        top: r * cellH,
        width: cellW,
        height: cellH,
        fill: isHeader ? headerBg : r % 2 === 0 ? '#f8fafc' : '#ffffff',
        stroke: '#cbd5e1',
        strokeWidth: 1,
      }));
      items.push(new fabric.Text(isHeader ? `Column ${c + 1}` : `Item ${r}.${c + 1}`, {
        left: c * cellW + 12,
        top: r * cellH + 13,
        fontSize: 12,
        fontFamily: isHeader ? 'Space Grotesk' : 'Plus Jakarta Sans',
        fontWeight: isHeader ? '700' : '400',
        fill: isHeader ? '#ffffff' : c === 0 ? accent : '#334155',
      }));
    }
  }
  const totalW = cols * cellW;
  const totalH = rows * cellH;
  const grp = new fabric.Group(items, {
    left: Math.round((canvasW - totalW) / 2),
    top: Math.round((canvasH - totalH) / 2),
    name: `Table ${rows}×${cols}`,
  });
  return ensureObjectMeta(grp, 'Table Grid');
}

export function createQrBadgeGroup({ text = 'https://atelier.studio', fg = '#14161b', bg = '#ffffff' }, canvasW, canvasH) {
  const size = 15;
  const cell = 10;
  const pad = 16;
  const items = [
    new fabric.Rect({ left: 0, top: 0, width: size * cell + pad * 2, height: size * cell + pad * 2 + 24, rx: 14, ry: 14, fill: bg, stroke: '#cbd5e1', strokeWidth: 1.5 }),
  ];

  let hash = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  const isFinder = (r, c) =>
    (r < 5 && c < 5) || (r < 5 && c >= size - 5) || (r >= size - 5 && c < 5);

  for (let r = 0; r < size; r += 1) {
    for (let c = 0; c < size; c += 1) {
      let on = false;
      if (isFinder(r, c)) {
        const lr = r < 5 ? r : r - (size - 5);
        const lc = c < 5 ? c : c - (size - 5);
        on = lr === 0 || lr === 4 || lc === 0 || lc === 4 || (lr === 2 && lc === 2);
      } else {
        const bit = ((hash >>> ((r * size + c) % 29)) ^ (r * 31 + c * 17)) & 1;
        on = Boolean(bit);
      }
      if (on) {
        items.push(new fabric.Rect({ left: pad + c * cell, top: pad + r * cell, width: cell - 1.5, height: cell - 1.5, rx: 2, ry: 2, fill: fg }));
      }
    }
  }

  items.push(new fabric.Text(text.replace(/^https?:\/\//, '').slice(0, 22), {
    left: (size * cell + pad * 2) / 2,
    top: size * cell + pad + 6,
    originX: 'center',
    fontSize: 10,
    fontFamily: 'JetBrains Mono',
    fontWeight: '600',
    fill: fg,
  }));

  const grp = new fabric.Group(items, {
    left: Math.round(canvasW / 2 - 90),
    top: Math.round(canvasH / 2 - 100),
    name: 'QR Badge',
  });
  return ensureObjectMeta(grp, 'QR Code');
}

export function createRosetteStamp({ points = 12, innerRatio = 0.78, color = '#007aff', label = 'OFFICIAL' }, canvasW, canvasH) {
  const outerR = 72;
  const innerR = outerR * innerRatio;
  const pts = [];
  for (let i = 0; i < points * 2; i += 1) {
    const r = i % 2 === 0 ? outerR : innerR;
    const a = (i * Math.PI) / points - Math.PI / 2;
    pts.push({ x: Math.cos(a) * r, y: Math.sin(a) * r });
  }
  const poly = new fabric.Polygon(pts, { fill: color, originX: 'center', originY: 'center' });
  const ring = new fabric.Circle({ radius: innerR * 0.82, fill: 'transparent', stroke: '#ffffff', strokeWidth: 2, strokeDashArray: [5, 4], originX: 'center', originY: 'center' });
  const txt = new fabric.Text(label.toUpperCase(), { fontSize: 14, fontFamily: 'Space Grotesk', fontWeight: '800', fill: '#ffffff', originX: 'center', originY: 'center' });
  const grp = new fabric.Group([poly, ring, txt], {
    left: Math.round(canvasW / 2 - outerR),
    top: Math.round(canvasH / 2 - outerR),
    name: `Seal: ${label}`,
  });
  return ensureObjectMeta(grp, 'Rosette Stamp');
}

export function applyPhotoFrameClip(imgObj, frameId) {
  if (!imgObj || imgObj.type !== 'image') return;
  const w = imgObj.width || 200;
  const h = imgObj.height || 200;
  const minDim = Math.min(w, h);

  if (frameId === 'none') {
    imgObj.set({ clipPath: null, frameId: 'none' });
    return;
  }

  let clip = null;
  if (frameId === 'rounded') {
    clip = new fabric.Rect({ width: w, height: h, rx: minDim * 0.14, ry: minDim * 0.14, originX: 'center', originY: 'center' });
  } else if (frameId === 'circle') {
    clip = new fabric.Circle({ radius: minDim / 2, originX: 'center', originY: 'center' });
  } else if (frameId === 'pill') {
    clip = new fabric.Rect({ width: w, height: h, rx: minDim / 2, ry: minDim / 2, originX: 'center', originY: 'center' });
  } else if (frameId === 'arch') {
    clip = new fabric.Rect({ width: w * 0.92, height: h * 0.96, rx: w * 0.45, ry: w * 0.45, originX: 'center', originY: 'center' });
  } else if (frameId === 'diamond') {
    clip = new fabric.Polygon([
      { x: 0, y: -minDim / 2 },
      { x: minDim / 2, y: 0 },
      { x: 0, y: minDim / 2 },
      { x: -minDim / 2, y: 0 },
    ], { originX: 'center', originY: 'center' });
  } else if (frameId === 'hexagon') {
    const pts = [];
    for (let i = 0; i < 6; i += 1) {
      const a = (i * Math.PI) / 3;
      pts.push({ x: Math.cos(a) * (minDim / 2), y: Math.sin(a) * (minDim / 2) });
    }
    clip = new fabric.Polygon(pts, { originX: 'center', originY: 'center' });
  } else if (frameId === 'star') {
    const pts = [];
    for (let i = 0; i < 10; i += 1) {
      const r = i % 2 === 0 ? minDim / 2 : minDim * 0.23;
      const a = (i * Math.PI) / 5 - Math.PI / 2;
      pts.push({ x: Math.cos(a) * r, y: Math.sin(a) * r });
    }
    clip = new fabric.Polygon(pts, { originX: 'center', originY: 'center' });
  }

  imgObj.set({ clipPath: clip, frameId });
}

export function applyDuotoneToImage(imgObj, duotoneId, canvas) {
  if (!imgObj || imgObj.type !== 'image' || !fabric.Image?.filters) return;
  const preset = DUOTONE_PRESETS.find((d) => d.id === duotoneId);
  const kept = (imgObj.filters || []).filter((f) => f && f.type !== 'BlendColor' && !f.__isDuotoneGray);
  if (preset?.color) {
    const gray = new fabric.Image.filters.Grayscale();
    gray.__isDuotoneGray = true;
    const blend = new fabric.Image.filters.BlendColor({ color: preset.color, mode: 'tint', alpha: 0.58 });
    imgObj.filters = [...kept, gray, blend];
  } else {
    imgObj.filters = kept;
  }
  imgObj.set('duotoneId', duotoneId);
  imgObj.applyFilters();
  canvas?.requestRenderAll();
}

export function applyColorKeyCutout(imgObj, { targetHex = '#ffffff', tolerance = 42 }, canvas) {
  if (!imgObj || imgObj.type !== 'image') return;
  const el = imgObj.getElement?.();
  if (!el) return;

  const off = document.createElement('canvas');
  off.width = el.naturalWidth || el.width;
  off.height = el.naturalHeight || el.height;
  const ctx = off.getContext('2d');
  ctx.drawImage(el, 0, 0, off.width, off.height);

  const imgData = ctx.getImageData(0, 0, off.width, off.height);
  const d = imgData.data;
  const tr = parseInt(targetHex.slice(1, 3), 16);
  const tg = parseInt(targetHex.slice(3, 5), 16);
  const tb = parseInt(targetHex.slice(5, 7), 16);
  const tolSq = tolerance * tolerance * 3;

  for (let i = 0; i < d.length; i += 4) {
    const dr = d[i] - tr;
    const dg = d[i + 1] - tg;
    const db = d[i + 2] - tb;
    if (dr * dr + dg * dg + db * db <= tolSq) {
      d[i + 3] = 0;
    }
  }
  ctx.putImageData(imgData, 0, 0);
  const dataUrl = off.toDataURL('image/png');
  imgObj.setSrc(dataUrl, () => {
    canvas?.requestRenderAll();
  });
}
