import * as fabricModule from 'fabric';

export const fabric = fabricModule.fabric || fabricModule.default || fabricModule;

export const CUSTOM_SERIALIZE_PROPS = [
  'id',
  'name',
  'lockMovementX',
  'lockMovementY',
  'lockScalingX',
  'lockScalingY',
  'lockRotation',
  'hasControls',
  'selectable',
  'evented',
  'motionConfig',
  'textEffect',
  'frameId',
  'duotoneId',
];

let idCounter = 1;
export function nextObjectId(prefix = 'layer') {
  idCounter += 1;
  return `${prefix}-${Date.now().toString(36)}-${idCounter}`;
}

export function ensureObjectMeta(obj, fallbackName) {
  if (!obj) return obj;
  if (!obj.id) obj.set('id', nextObjectId(obj.type || 'obj'));
  if (!obj.name) {
    const label =
      fallbackName ||
      (obj.type === 'i-text' || obj.type === 'textbox'
        ? (obj.text || 'Text').split('\n')[0].slice(0, 22) || 'Text'
        : obj.type === 'image'
          ? 'Image'
          : obj.type === 'path'
            ? 'Vector'
            : obj.type
              ? obj.type.charAt(0).toUpperCase() + obj.type.slice(1)
              : 'Element');
    obj.set('name', label);
  }
  return obj;
}

export function configureCanvasDefaults() {
  if (!fabric?.Object?.prototype) return;
  fabric.Object.prototype.set({
    transparentCorners: false,
    cornerColor: '#ffffff',
    cornerStrokeColor: '#007aff',
    borderColor: '#007aff',
    cornerSize: 9,
    cornerStyle: 'circle',
    padding: 4,
    borderScaleFactor: 1.5,
  });
}

function makeRegularPolygonPoints(sides, radius, offsetAngle = -Math.PI / 2) {
  const pts = [];
  for (let i = 0; i < sides; i += 1) {
    const angle = offsetAngle + (i * 2 * Math.PI) / sides;
    pts.push({ x: radius * Math.cos(angle), y: radius * Math.sin(angle) });
  }
  return pts;
}

function makeStarPoints(spikes, outerR, innerR) {
  const pts = [];
  let rot = -Math.PI / 2;
  const step = Math.PI / spikes;
  for (let i = 0; i < spikes; i += 1) {
    pts.push({ x: Math.cos(rot) * outerR, y: Math.sin(rot) * outerR });
    rot += step;
    pts.push({ x: Math.cos(rot) * innerR, y: Math.sin(rot) * innerR });
    rot += step;
  }
  return pts;
}

export function createShape(shapeType, fillColor, canvasW, canvasH) {
  const cx = Math.round(canvasW / 2);
  const cy = Math.round(canvasH / 2);
  let obj = null;

  switch (shapeType) {
    case 'rect':
      obj = new fabric.Rect({
        left: cx - 120,
        top: cy - 85,
        width: 240,
        height: 170,
        rx: 0,
        ry: 0,
        fill: fillColor,
        name: 'Rectangle',
      });
      break;
    case 'roundedRect':
      obj = new fabric.Rect({
        left: cx - 130,
        top: cy - 90,
        width: 260,
        height: 180,
        rx: 20,
        ry: 20,
        fill: fillColor,
        name: 'Rounded Card',
      });
      break;
    case 'pill':
      obj = new fabric.Rect({
        left: cx - 120,
        top: cy - 34,
        width: 240,
        height: 68,
        rx: 34,
        ry: 34,
        fill: fillColor,
        name: 'Pill Badge',
      });
      break;
    case 'circle':
      obj = new fabric.Circle({
        left: cx - 95,
        top: cy - 95,
        radius: 95,
        fill: fillColor,
        name: 'Circle',
      });
      break;
    case 'triangle':
      obj = new fabric.Triangle({
        left: cx - 95,
        top: cy - 85,
        width: 190,
        height: 170,
        fill: fillColor,
        name: 'Triangle',
      });
      break;
    case 'diamond':
      obj = new fabric.Polygon(makeRegularPolygonPoints(4, 100), {
        left: cx - 100,
        top: cy - 100,
        fill: fillColor,
        name: 'Diamond',
      });
      break;
    case 'pentagon':
      obj = new fabric.Polygon(makeRegularPolygonPoints(5, 95), {
        left: cx - 95,
        top: cy - 95,
        fill: fillColor,
        name: 'Pentagon',
      });
      break;
    case 'hexagon':
      obj = new fabric.Polygon(makeRegularPolygonPoints(6, 95, 0), {
        left: cx - 95,
        top: cy - 95,
        fill: fillColor,
        name: 'Hexagon',
      });
      break;
    case 'star':
      obj = new fabric.Polygon(makeStarPoints(5, 105, 46), {
        left: cx - 105,
        top: cy - 105,
        fill: fillColor,
        name: 'Star',
      });
      break;
    case 'line':
      obj = new fabric.Line([cx - 170, cy, cx + 170, cy], {
        stroke: fillColor,
        strokeWidth: 6,
        strokeLineCap: 'round',
        name: 'Line',
      });
      break;
    case 'dashedLine':
      obj = new fabric.Line([cx - 170, cy, cx + 170, cy], {
        stroke: fillColor,
        strokeWidth: 5,
        strokeDashArray: [14, 10],
        strokeLineCap: 'round',
        name: 'Dashed Line',
      });
      break;
    case 'arrow':
      obj = new fabric.Path('M 0 18 L 190 18 L 190 0 L 240 28 L 190 56 L 190 38 L 0 38 Z', {
        left: cx - 120,
        top: cy - 28,
        fill: fillColor,
        name: 'Arrow',
      });
      break;
    default:
      obj = new fabric.Rect({
        left: cx - 100,
        top: cy - 75,
        width: 200,
        height: 150,
        rx: 12,
        ry: 12,
        fill: fillColor,
        name: 'Shape',
      });
  }

  return ensureObjectMeta(obj);
}

export function createStickerObject(sticker, fillColor, canvasW, canvasH) {
  const pathObj = new fabric.Path(sticker.path, {
    fill: fillColor,
    left: Math.round(canvasW / 2 - 48),
    top: Math.round(canvasH / 2 - 48),
    scaleX: 4,
    scaleY: 4,
    name: sticker.label,
  });
  return ensureObjectMeta(pathObj, sticker.label);
}

export function extractSelectionState(obj) {
  if (!obj) return null;

  const isLine = obj.type === 'line';
  const isText = obj.type === 'i-text' || obj.type === 'textbox' || obj.type === 'text';
  const isImage = obj.type === 'image';
  const isRect = obj.type === 'rect';
  const isActiveSelection = obj.type === 'activeSelection';
  const isGroup = obj.type === 'group';

  const rawFill = typeof obj.fill === 'string' ? obj.fill : '#0f766e';
  const rawStroke = typeof obj.stroke === 'string' ? obj.stroke : '#141418';
  const shadow = obj.shadow || null;

  let brightness = 0;
  let contrast = 0;
  let saturation = 0;
  let grayscale = false;
  let sepia = false;

  if (isImage && Array.isArray(obj.filters)) {
    obj.filters.forEach((f) => {
      if (!f) return;
      if (f.type === 'Brightness') brightness = Math.round((f.brightness || 0) * 100);
      if (f.type === 'Contrast') contrast = Math.round((f.contrast || 0) * 100);
      if (f.type === 'Saturation') saturation = Math.round((f.saturation || 0) * 100);
      if (f.type === 'Grayscale') grayscale = true;
      if (f.type === 'Sepia') sepia = true;
    });
  }

  return {
    id: obj.id || '',
    type: obj.type,
    name: obj.name || (isActiveSelection ? `${obj._objects?.length || 2} elements` : 'Element'),
    isText,
    isImage,
    isRect,
    isLine,
    isGroup,
    isActiveSelection,
    fill: isLine ? rawStroke : rawFill,
    stroke: rawStroke,
    strokeWidth: obj.strokeWidth || 0,
    opacity: Math.round((obj.opacity ?? 1) * 100),
    rx: isRect ? Math.round(obj.rx || 0) : 0,
    left: Math.round(obj.left || 0),
    top: Math.round(obj.top || 0),
    width: Math.round(obj.getScaledWidth ? obj.getScaledWidth() : obj.width || 0),
    height: Math.round(obj.getScaledHeight ? obj.getScaledHeight() : obj.height || 0),
    angle: Math.round(obj.angle || 0),
    flipX: Boolean(obj.flipX),
    flipY: Boolean(obj.flipY),
    locked: Boolean(obj.lockMovementX && obj.lockMovementY),
    shadowEnabled: Boolean(shadow),
    shadowBlur: shadow ? Math.round(shadow.blur || 16) : 16,
    shadowOffsetY: shadow ? Math.round(shadow.offsetY ?? 8) : 8,
    shadowColor: shadow?.color || 'rgba(0,0,0,0.25)',
    fontFamily: obj.fontFamily || 'Plus Jakarta Sans',
    fontSize: Math.round(obj.fontSize || 32),
    fontWeight: String(obj.fontWeight || '400'),
    fontStyle: obj.fontStyle || 'normal',
    underline: Boolean(obj.underline),
    linethrough: Boolean(obj.linethrough),
    textAlign: obj.textAlign || 'left',
    charSpacing: Math.round(obj.charSpacing || 0),
    lineHeight: Number((obj.lineHeight || 1.16).toFixed(2)),
    textBackgroundColor: obj.textBackgroundColor || '',
    textEffect: obj.textEffect || 'none',
    frameId: obj.frameId || 'none',
    duotoneId: obj.duotoneId || 'none',
    motionConfig: obj.motionConfig || { preset: 'none', speed: 1, intensity: 1, delay: 0 },
    imageFilters: { brightness, contrast, saturation, grayscale, sepia },
  };
}

export function applyImageFiltersToObject(imgObj, nextFilters, canvas) {
  if (!imgObj || imgObj.type !== 'image' || !fabric.Image?.filters) return;
  const list = [];
  if (nextFilters.brightness) {
    list.push(new fabric.Image.filters.Brightness({ brightness: nextFilters.brightness / 100 }));
  }
  if (nextFilters.contrast) {
    list.push(new fabric.Image.filters.Contrast({ contrast: nextFilters.contrast / 100 }));
  }
  if (nextFilters.saturation) {
    list.push(new fabric.Image.filters.Saturation({ saturation: nextFilters.saturation / 100 }));
  }
  if (nextFilters.grayscale) {
    list.push(new fabric.Image.filters.Grayscale());
  }
  if (nextFilters.sepia) {
    list.push(new fabric.Image.filters.Sepia());
  }
  imgObj.filters = list;
  imgObj.applyFilters();
  canvas?.requestRenderAll();
}

export function attachSmartGuides(canvas, getLogicalSize, isSnappingEnabled) {
  const SNAP_THRESHOLD = 6;
  let verticalGuides = [];
  let horizontalGuides = [];

  const clearGuides = () => {
    verticalGuides = [];
    horizontalGuides = [];
  };

  const onMoving = (e) => {
    clearGuides();
    if (!isSnappingEnabled()) return;

    const target = e.target;
    if (!target) return;

    const { width: cw, height: ch } = getLogicalSize();
    const bound = target.getBoundingRect(true, true);
    const objCenterX = bound.left + bound.width / 2;
    const objCenterY = bound.top + bound.height / 2;
    const objRight = bound.left + bound.width;
    const objBottom = bound.top + bound.height;

    const vCandidates = [cw / 2, 0, cw];
    const hCandidates = [ch / 2, 0, ch];

    canvas.getObjects().forEach((other) => {
      if (other === target || !other.visible) return;
      const ob = other.getBoundingRect(true, true);
      vCandidates.push(ob.left, ob.left + ob.width / 2, ob.left + ob.width);
      hCandidates.push(ob.top, ob.top + ob.height / 2, ob.top + ob.height);
    });

    let snappedX = false;
    for (const x of vCandidates) {
      if (Math.abs(objCenterX - x) < SNAP_THRESHOLD) {
        target.set('left', target.left + (x - objCenterX));
        verticalGuides.push(x);
        snappedX = true;
        break;
      }
      if (Math.abs(bound.left - x) < SNAP_THRESHOLD) {
        target.set('left', target.left + (x - bound.left));
        verticalGuides.push(x);
        snappedX = true;
        break;
      }
      if (Math.abs(objRight - x) < SNAP_THRESHOLD) {
        target.set('left', target.left + (x - objRight));
        verticalGuides.push(x);
        snappedX = true;
        break;
      }
    }

    let snappedY = false;
    for (const y of hCandidates) {
      if (Math.abs(objCenterY - y) < SNAP_THRESHOLD) {
        target.set('top', target.top + (y - objCenterY));
        horizontalGuides.push(y);
        snappedY = true;
        break;
      }
      if (Math.abs(bound.top - y) < SNAP_THRESHOLD) {
        target.set('top', target.top + (y - bound.top));
        horizontalGuides.push(y);
        snappedY = true;
        break;
      }
      if (Math.abs(objBottom - y) < SNAP_THRESHOLD) {
        target.set('top', target.top + (y - objBottom));
        horizontalGuides.push(y);
        snappedY = true;
        break;
      }
    }

    if (snappedX || snappedY) {
      target.setCoords();
    }
  };

  const onAfterRender = () => {
    if (!verticalGuides.length && !horizontalGuides.length) return;
    const ctx = canvas.getContext();
    if (!ctx) return;
    const zoom = canvas.getZoom();
    const { width: cw, height: ch } = getLogicalSize();

    ctx.save();
    ctx.strokeStyle = '#f43f5e';
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 3]);

    verticalGuides.forEach((x) => {
      ctx.beginPath();
      ctx.moveTo(x * zoom + 0.5, 0);
      ctx.lineTo(x * zoom + 0.5, ch * zoom);
      ctx.stroke();
    });

    horizontalGuides.forEach((y) => {
      ctx.beginPath();
      ctx.moveTo(0, y * zoom + 0.5);
      ctx.lineTo(cw * zoom, y * zoom + 0.5);
      ctx.stroke();
    });

    ctx.restore();
  };

  canvas.on('object:moving', onMoving);
  canvas.on('mouse:up', clearGuides);
  canvas.on('selection:cleared', clearGuides);
  canvas.on('after:render', onAfterRender);

  return () => {
    canvas.off('object:moving', onMoving);
    canvas.off('mouse:up', clearGuides);
    canvas.off('selection:cleared', clearGuides);
    canvas.off('after:render', onAfterRender);
  };
}
