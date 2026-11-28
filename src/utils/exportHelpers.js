function slugify(title) {
  return (title || 'design')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '') || 'design';
}

function triggerDownload(href, filename) {
  const link = document.createElement('a');
  link.href = href;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function exportCanvasImage(
  canvas,
  { format = 'png', scale = 2, quality = 0.92, transparent = false, title = 'design', logicalWidth, logicalHeight }
) {
  if (!canvas) return;
  const prevZoom = canvas.getZoom();
  const prevBg = canvas.backgroundColor;
  const activeObj = canvas.getActiveObject();

  canvas.discardActiveObject();
  canvas.setZoom(1);
  canvas.setDimensions({ width: logicalWidth, height: logicalHeight });

  if (format === 'png' && transparent) {
    canvas.backgroundColor = null;
  }
  canvas.renderAll();

  try {
    if (format === 'svg') {
      const svgText = canvas.toSVG();
      const blob = new Blob([svgText], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      triggerDownload(url, `${slugify(title)}.svg`);
      setTimeout(() => URL.revokeObjectURL(url), 2000);
    } else {
      const dataUrl = canvas.toDataURL({
        format: format === 'jpg' ? 'jpeg' : 'png',
        quality: format === 'jpg' ? quality : 1,
        multiplier: scale,
      });
      triggerDownload(dataUrl, `${slugify(title)}.${format}`);
    }
  } finally {
    canvas.backgroundColor = prevBg;
    canvas.setZoom(prevZoom);
    canvas.setDimensions({ width: logicalWidth * prevZoom, height: logicalHeight * prevZoom });
    if (activeObj) canvas.setActiveObject(activeObj);
    canvas.renderAll();
  }
}

export async function exportCanvasWebMVideo(canvas, motionController, { durationSec = 4, title = 'motion-design' } = {}) {
  if (!canvas || typeof MediaRecorder === 'undefined') {
    throw new Error('WebM video recording is not supported in this browser.');
  }
  const el = canvas.getElement();
  if (!el?.captureStream) {
    throw new Error('Canvas stream capture is unavailable.');
  }

  canvas.discardActiveObject();
  canvas.renderAll();

  const stream = el.captureStream(60);
  const mimeType = MediaRecorder.isTypeSupported('video/webm;codecs=vp9')
    ? 'video/webm;codecs=vp9'
    : 'video/webm';
  const recorder = new MediaRecorder(stream, { mimeType, videoBitsPerSecond: 5_000_000 });
  const chunks = [];

  return new Promise((resolve, reject) => {
    recorder.ondataavailable = (e) => {
      if (e.data?.size > 0) chunks.push(e.data);
    };
    recorder.onerror = (err) => reject(err);
    recorder.onstop = () => {
      const blob = new Blob(chunks, { type: 'video/webm' });
      const url = URL.createObjectURL(blob);
      triggerDownload(url, `${slugify(title)}.webm`);
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      resolve();
    };

    const wasPlaying = motionController?.isPlaying?.() || false;
    motionController?.seek?.(0);
    motionController?.play?.();
    recorder.start();

    setTimeout(() => {
      recorder.stop();
      if (!wasPlaying) motionController?.pause?.();
    }, durationSec * 1000);
  });
}

export function exportProjectFile({ title, width, height, pages }) {
  const payload = JSON.stringify(
    {
      schema: 'atelier-studio/v2',
      title,
      width,
      height,
      exportedAt: new Date().toISOString(),
      pages: pages.map((p) => ({
        id: p.id,
        label: p.label,
        data: p.data,
      })),
    },
    null,
    2
  );
  const blob = new Blob([payload], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  triggerDownload(url, `${slugify(title)}.json`);
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

export function captureCanvasThumbnail(canvas, logicalWidth, logicalHeight) {
  if (!canvas) return '';
  try {
    const zoom = canvas.getZoom() || 1;
    const multiplier = Math.min(0.28, 180 / Math.max(logicalWidth * zoom, logicalHeight * zoom, 1));
    return canvas.toDataURL({
      format: 'jpeg',
      quality: 0.72,
      multiplier,
    });
  } catch {
    return '';
  }
}
