import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  fabric,
  CUSTOM_SERIALIZE_PROPS,
  configureCanvasDefaults,
  ensureObjectMeta,
  createShape,
  createStickerObject,
  extractSelectionState,
  applyImageFiltersToObject,
  attachSmartGuides,
} from './utils/fabricHelpers.js';
import {
  loadSavedProjects,
  saveProjectsList,
  loadCustomBrandColors,
  saveCustomBrandColors,
  loadTheme,
  saveTheme,
  createBlankPageJson,
  parseImportedProject,
} from './utils/storage.js';
import {
  exportCanvasImage,
  exportCanvasWebMVideo,
  exportProjectFile,
  captureCanvasThumbnail,
} from './utils/exportHelpers.js';
import {
  placeSvgStringOnCanvas,
  applyTextEffect,
  createCurvedTextGroup,
  createVectorChartGroup,
  createTableGridGroup,
  createQrBadgeGroup,
  createRosetteStamp,
  applyPhotoFrameClip,
  applyDuotoneToImage,
  applyColorKeyCutout,
} from './utils/creatorTools.js';
import { getTemplateCatalog } from './engine/templateCatalogEngine.js';
import { captureRestingPose, createMotionController } from './engine/motionEngine.js';

import TopBar from './components/TopBar.jsx';
import LeftRail from './components/LeftRail.jsx';
import SideDrawer from './components/SideDrawer.jsx';
import EditorToolbar from './components/EditorToolbar.jsx';
import InspectorPanel from './components/InspectorPanel.jsx';
import PagesBar from './components/PagesBar.jsx';
import TimelineBar from './components/TimelineBar.jsx';
import FloatingObjectBar from './components/FloatingObjectBar.jsx';
import CanvasContextMenu from './components/CanvasContextMenu.jsx';
import CreatorHome from './components/CreatorHome.jsx';
import LandingPage3D from './components/LandingPage3D.jsx';
import { GridSorterModal, PresentOverlay } from './components/StudioOverlays.jsx';
import { ExportModal, ShareModal, ShortcutsModal, Toast } from './components/Modals.jsx';

const MAX_HISTORY = 50;
const FAVS_KEY = 'atelier_favorite_templates_v1';

export default function App() {
  const canvasElRef = useRef(null);
  const fabricRef = useRef(null);
  const stageRef = useRef(null);
  const frameWrapRef = useRef(null);
  const motionCtrlRef = useRef(null);
  const clipboardRef = useRef(null);

  const isRestoringRef = useRef(false);
  const logicalSizeRef = useRef({ width: 900, height: 600 });
  const zoomRef = useRef(0.76);
  const snappingRef = useRef(true);
  const currentPageIdxRef = useRef(0);
  const pagesRef = useRef([]);
  const historiesRef = useRef({});

  const [viewMode, setViewMode] = useState('landing'); // 'landing' | 'home' | 'editor'
  const [theme, setTheme] = useState(() => loadTheme());
  const [projectId, setProjectId] = useState(() => `proj-${Date.now()}`);
  const [title, setTitle] = useState('Atelier Editorial Concept');
  const [canvasSize, setCanvasSize] = useState({ width: 900, height: 600 });
  const [zoom, setZoom] = useState(0.76);
  const [canvasBackground, setCanvasBackground] = useState('#f4f1ea');

  const [activePanel, setActivePanel] = useState('templates');
  const [drawerOpen, setDrawerOpen] = useState(true);
  const [inspectorOpen, setInspectorOpen] = useState(true);
  const [timelineOpen, setTimelineOpen] = useState(false);

  const [toolMode, setToolMode] = useState('select');
  const [fillColor, setFillColor] = useState('#007aff');
  const [brushColor, setBrushColor] = useState('#14161b');
  const [brushWidth, setBrushWidth] = useState(6);
  const [copiedStyle, setCopiedStyle] = useState(null);

  const [showGrid, setShowGrid] = useState(true);
  const [showRulers, setShowRulers] = useState(false);
  const [snapping, setSnapping] = useState(true);

  const [selection, setSelection] = useState(null);
  const [floatingCoords, setFloatingCoords] = useState(null);
  const [contextMenu, setContextMenu] = useState(null);
  const [layers, setLayers] = useState([]);
  const [pages, setPages] = useState(() => [
    { id: 'page-1', label: 'Page 1', data: createBlankPageJson('#ffffff'), thumbnail: '' },
  ]);
  const [currentPageIdx, setCurrentPageIdx] = useState(0);
  const [canUndo, setCanUndo] = useState(false);
  const [canRedo, setCanRedo] = useState(false);

  // Motion timeline state
  const [isPlayingMotion, setIsPlayingMotion] = useState(false);
  const [motionTime, setMotionTime] = useState(0);
  const [motionDuration] = useState(6);
  const [isRecordingVideo, setIsRecordingVideo] = useState(false);

  // Libraries & Modals
  const [uploads, setUploads] = useState([]);
  const [brandColors, setBrandColors] = useState(() => loadCustomBrandColors());
  const [savedProjects, setSavedProjects] = useState(() => loadSavedProjects());
  const [favorites, setFavorites] = useState(() => {
    try {
      const raw = localStorage.getItem(FAVS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  const [savedStatus, setSavedStatus] = useState('Saved');

  const [exportOpen, setExportOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [gridViewOpen, setGridViewOpen] = useState(false);
  const [presentOpen, setPresentOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  const showToast = useCallback((msg) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? '' : prev));
    }, 2400);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    saveTheme(theme);
  }, [theme]);

  useEffect(() => {
    snappingRef.current = snapping;
  }, [snapping]);

  useEffect(() => {
    pagesRef.current = pages;
  }, [pages]);

  useEffect(() => {
    currentPageIdxRef.current = currentPageIdx;
  }, [currentPageIdx]);

  const serializeCanvas = useCallback(() => {
    const canvas = fabricRef.current;
    if (!canvas) return createBlankPageJson('#ffffff');
    return JSON.stringify(canvas.toJSON(CUSTOM_SERIALIZE_PROPS));
  }, []);

  const updateUndoRedoFlags = useCallback((pageId) => {
    const entry = historiesRef.current[pageId];
    if (!entry) {
      setCanUndo(false);
      setCanRedo(false);
      return;
    }
    setCanUndo(entry.index > 0);
    setCanRedo(entry.index < entry.stack.length - 1);
  }, []);

  const updateFloatingBarPosition = useCallback(() => {
    const canvas = fabricRef.current;
    const active = canvas?.getActiveObject();
    if (!canvas || !active) {
      setFloatingCoords(null);
      return;
    }
    const rect = active.getBoundingRect(false, true);
    setFloatingCoords({
      x: Math.round(rect.left + rect.width / 2),
      y: Math.round(rect.top),
    });
  }, []);

  const syncLayersAndSelection = useCallback(() => {
    const canvas = fabricRef.current;
    if (!canvas) return;
    const active = canvas.getActiveObject();
    setSelection(extractSelectionState(active));
    updateFloatingBarPosition();

    const objs = canvas.getObjects();
    const list = [...objs].reverse().map((obj) => {
      ensureObjectMeta(obj);
      return {
        id: obj.id,
        name: obj.name || 'Element',
        type: obj.type || 'object',
        visible: obj.visible !== false,
        locked: Boolean(obj.lockMovementX && obj.lockMovementY),
        motionPreset: obj.motionConfig?.preset || 'none',
      };
    });
    setLayers(list);
  }, [updateFloatingBarPosition]);

  const syncSelectionOnly = useCallback(() => {
    const canvas = fabricRef.current;
    if (!canvas) return;
    setSelection(extractSelectionState(canvas.getActiveObject()));
    updateFloatingBarPosition();
  }, [updateFloatingBarPosition]);

  const commitHistory = useCallback(() => {
    const canvas = fabricRef.current;
    if (!canvas || isRestoringRef.current) return;

    const pIdx = currentPageIdxRef.current;
    const currentPages = pagesRef.current;
    const activePage = currentPages[pIdx];
    if (!activePage) return;

    const json = serializeCanvas();
    const { width, height } = logicalSizeRef.current;
    const thumb = captureCanvasThumbnail(canvas, width, height);

    let hist = historiesRef.current[activePage.id];
    if (!hist) {
      hist = { stack: [json], index: 0 };
      historiesRef.current[activePage.id] = hist;
    } else if (hist.stack[hist.index] !== json) {
      const nextStack = hist.stack.slice(0, hist.index + 1);
      nextStack.push(json);
      hist.stack = nextStack.slice(-MAX_HISTORY);
      hist.index = hist.stack.length - 1;
    }
    updateUndoRedoFlags(activePage.id);

    setSavedStatus('Saving…');
    setPages((prev) =>
      prev.map((item, i) => (i === pIdx ? { ...item, data: json, thumbnail: thumb || item.thumbnail } : item))
    );
  }, [serializeCanvas, updateUndoRedoFlags]);

  const fitZoomToStage = useCallback((targetW, targetH) => {
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    if (rect.width < 100 || rect.height < 100) return;
    const w = targetW || logicalSizeRef.current.width;
    const h = targetH || logicalSizeRef.current.height;
    const computed = Math.min((rect.width - 104) / w, (rect.height - 104) / h, 1.12);
    const clamped = Math.max(0.28, Math.min(1.5, Number(computed.toFixed(2))));
    zoomRef.current = clamped;
    setZoom(clamped);
  }, []);

  // Initialize Fabric Canvas & Motion Controller once
  useEffect(() => {
    if (!canvasElRef.current) return undefined;
    configureCanvasDefaults();

    const { width, height } = logicalSizeRef.current;
    const z = zoomRef.current;

    const canvas = new fabric.Canvas(canvasElRef.current, {
      width: width * z,
      height: height * z,
      backgroundColor: '#ffffff',
      preserveObjectStacking: true,
      selectionColor: 'rgba(0, 122, 255, 0.10)',
      selectionBorderColor: '#007aff',
      selectionLineWidth: 1.25,
    });
    canvas.setZoom(z);
    fabricRef.current = canvas;

    const detachGuides = attachSmartGuides(
      canvas,
      () => logicalSizeRef.current,
      () => snappingRef.current
    );

    const motionCtrl = createMotionController(canvas, {
      duration: 6,
      onTick: (t, playing) => {
        setMotionTime(t);
        setIsPlayingMotion(playing);
      },
    });
    motionCtrlRef.current = motionCtrl;

    const onSelectionEvent = () => syncLayersAndSelection();
    const onTransformLive = () => syncSelectionOnly();
    const onObjectMutated = (e) => {
      if (isRestoringRef.current) return;
      if (e?.target) {
        ensureObjectMeta(e.target);
        captureRestingPose(e.target);
      }
      syncLayersAndSelection();
      commitHistory();
    };
    const onPathCreated = (e) => {
      if (e?.path) ensureObjectMeta(e.path, 'Brush Stroke');
      syncLayersAndSelection();
      commitHistory();
    };

    canvas.on('selection:created', onSelectionEvent);
    canvas.on('selection:updated', onSelectionEvent);
    canvas.on('selection:cleared', onSelectionEvent);
    canvas.on('object:moving', onTransformLive);
    canvas.on('object:scaling', onTransformLive);
    canvas.on('object:rotating', onTransformLive);
    canvas.on('text:changed', onTransformLive);
    canvas.on('object:modified', onObjectMutated);
    canvas.on('object:added', onObjectMutated);
    canvas.on('object:removed', onObjectMutated);
    canvas.on('path:created', onPathCreated);

    // Load an iconic starter template on the canvas
    isRestoringRef.current = true;
    const catalog = getTemplateCatalog();
    const starter = catalog.find((t) => t.id === 'apple-keynote-slide') || catalog[0];
    const built = starter.build(fabric, width, height);
    canvas.setBackgroundColor(built.background, () => {});
    setCanvasBackground(built.backgroundHex || '#f4f1ea');
    built.objects.forEach((o) => {
      ensureObjectMeta(o);
      captureRestingPose(o);
      canvas.add(o);
    });
    canvas.renderAll();
    isRestoringRef.current = false;

    const initialJson = JSON.stringify(canvas.toJSON(CUSTOM_SERIALIZE_PROPS));
    const initialThumb = captureCanvasThumbnail(canvas, width, height);
    historiesRef.current['page-1'] = { stack: [initialJson], index: 0 };
    setPages([{ id: 'page-1', label: 'Page 1', data: initialJson, thumbnail: initialThumb }]);
    syncLayersAndSelection();
    fitZoomToStage(width, height);

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!fabricRef.current) return;
        fabric.util.clearFabricFontCache?.();
        fabricRef.current.getObjects().forEach((o) => {
          if (typeof o.initDimensions === 'function') {
            o.initDimensions();
            o.setCoords();
          }
        });
        fabricRef.current.requestRenderAll();
      });
    }

    return () => {
      motionCtrl.dispose();
      detachGuides();
      canvas.dispose();
      fabricRef.current = null;
    };
  }, [commitHistory, fitZoomToStage, syncLayersAndSelection, syncSelectionOnly]);

  // Sync Zoom & Dimensions
  useEffect(() => {
    const canvas = fabricRef.current;
    if (!canvas) return;
    zoomRef.current = zoom;
    logicalSizeRef.current = canvasSize;
    canvas.setZoom(zoom);
    canvas.setDimensions({
      width: Math.round(canvasSize.width * zoom),
      height: Math.round(canvasSize.height * zoom),
    });
    canvas.requestRenderAll();
    updateFloatingBarPosition();
  }, [zoom, canvasSize, updateFloatingBarPosition]);

  // Sync Brush
  useEffect(() => {
    const canvas = fabricRef.current;
    if (!canvas) return;
    canvas.isDrawingMode = toolMode === 'draw';
    if (canvas.freeDrawingBrush) {
      canvas.freeDrawingBrush.color = brushColor;
      canvas.freeDrawingBrush.width = brushWidth;
    }
    if (toolMode === 'draw') {
      canvas.discardActiveObject();
      canvas.requestRenderAll();
      setSelection(null);
      setFloatingCoords(null);
    }
  }, [toolMode, brushColor, brushWidth]);

  // Auto-save to browser localStorage
  useEffect(() => {
    const timer = setTimeout(() => {
      const snapshot = {
        id: projectId,
        title: title || 'Untitled design',
        width: canvasSize.width,
        height: canvasSize.height,
        updatedAt: new Date().toISOString(),
        thumbnail: pages[0]?.thumbnail || '',
        pages,
      };
      setSavedProjects((prev) => {
        const filtered = prev.filter((p) => p.id !== projectId);
        const updated = [snapshot, ...filtered].slice(0, 20);
        saveProjectsList(updated);
        return updated;
      });
      setSavedStatus('Saved');
    }, 650);
    return () => clearTimeout(timer);
  }, [projectId, title, canvasSize, pages]);

  const loadJsonIntoCanvas = useCallback(
    (jsonStr, onDone) => {
      const canvas = fabricRef.current;
      if (!canvas) return;
      motionCtrlRef.current?.pause();
      isRestoringRef.current = true;
      canvas.loadFromJSON(jsonStr, () => {
        canvas.getObjects().forEach((o) => {
          ensureObjectMeta(o);
          captureRestingPose(o);
        });
        if (typeof canvas.backgroundColor === 'string' && canvas.backgroundColor.startsWith('#')) {
          setCanvasBackground(canvas.backgroundColor);
        }
        canvas.renderAll();
        isRestoringRef.current = false;
        syncLayersAndSelection();
        onDone?.();
      });
    },
    [syncLayersAndSelection]
  );

  // Undo / Redo
  const handleUndo = useCallback(() => {
    const activePage = pagesRef.current[currentPageIdxRef.current];
    if (!activePage) return;
    const hist = historiesRef.current[activePage.id];
    if (!hist || hist.index <= 0) return;
    hist.index -= 1;
    const targetJson = hist.stack[hist.index];
    loadJsonIntoCanvas(targetJson, () => {
      const { width, height } = logicalSizeRef.current;
      const thumb = captureCanvasThumbnail(fabricRef.current, width, height);
      updateUndoRedoFlags(activePage.id);
      setPages((prev) => prev.map((p, idx) => (idx === currentPageIdxRef.current ? { ...p, data: targetJson, thumbnail: thumb } : p)));
    });
  }, [loadJsonIntoCanvas, updateUndoRedoFlags]);

  const handleRedo = useCallback(() => {
    const activePage = pagesRef.current[currentPageIdxRef.current];
    if (!activePage) return;
    const hist = historiesRef.current[activePage.id];
    if (!hist || hist.index >= hist.stack.length - 1) return;
    hist.index += 1;
    const targetJson = hist.stack[hist.index];
    loadJsonIntoCanvas(targetJson, () => {
      const { width, height } = logicalSizeRef.current;
      const thumb = captureCanvasThumbnail(fabricRef.current, width, height);
      updateUndoRedoFlags(activePage.id);
      setPages((prev) => prev.map((p, idx) => (idx === currentPageIdxRef.current ? { ...p, data: targetJson, thumbnail: thumb } : p)));
    });
  }, [loadJsonIntoCanvas, updateUndoRedoFlags]);

  const addCanvasObject = useCallback(
    (obj) => {
      const canvas = fabricRef.current;
      if (!canvas || !obj) return;
      setToolMode('select');
      ensureObjectMeta(obj);
      captureRestingPose(obj);
      isRestoringRef.current = true;
      canvas.add(obj);
      canvas.setActiveObject(obj);
      canvas.renderAll();
      isRestoringRef.current = false;
      syncLayersAndSelection();
      commitHistory();
    },
    [commitHistory, syncLayersAndSelection]
  );

  const handleAddShape = useCallback(
    (shapeType) => {
      const { width, height } = logicalSizeRef.current;
      addCanvasObject(createShape(shapeType, fillColor, width, height));
    },
    [addCanvasObject, fillColor]
  );

  const handleAddSticker = useCallback(
    (sticker) => {
      const { width, height } = logicalSizeRef.current;
      addCanvasObject(createStickerObject(sticker, fillColor, width, height));
    },
    [addCanvasObject, fillColor]
  );

  const handleAddRichSticker = useCallback(
    async (stk) => {
      const { width, height } = logicalSizeRef.current;
      const grp = await placeSvgStringOnCanvas(stk.svg, { canvasW: width, canvasH: height, name: stk.name, maxWidth: 165 });
      if (grp) {
        addCanvasObject(grp);
        showToast(`Added “${stk.name}”`);
      }
    },
    [addCanvasObject, showToast]
  );

  const handleAddMotionGraphic = useCallback(
    async (mg) => {
      const { width, height } = logicalSizeRef.current;
      const grp = await placeSvgStringOnCanvas(mg.svg, {
        canvasW: width,
        canvasH: height,
        name: mg.name,
        maxWidth: 170,
        extraProps: { motionConfig: { ...mg.motionConfig } },
      });
      if (grp) {
        addCanvasObject(grp);
        setTimelineOpen(true);
        motionCtrlRef.current?.play();
        showToast(`Added motion “${mg.shortName}”`);
      }
    },
    [addCanvasObject, showToast]
  );

  const handleAddText = useCallback(
    (textValue, variant = 'heading') => {
      const { width, height } = logicalSizeRef.current;
      const styles =
        variant === 'heading'
          ? { fontSize: 52, fontWeight: '700', fontFamily: 'Plus Jakarta Sans', name: 'Heading' }
          : variant === 'subheading'
            ? { fontSize: 30, fontWeight: '600', fontFamily: 'Plus Jakarta Sans', name: 'Subheading' }
            : { fontSize: 20, fontWeight: '400', fontFamily: 'Plus Jakarta Sans', name: 'Body Text' };

      addCanvasObject(
        new fabric.IText(textValue, {
          left: Math.round(width * 0.22),
          top: Math.round(height * 0.36),
          fill: '#14161b',
          ...styles,
        })
      );
    },
    [addCanvasObject]
  );

  const handleAddFontPairing = useCallback(
    (pair) => {
      const canvas = fabricRef.current;
      if (!canvas) return;
      setToolMode('select');
      const { width, height } = logicalSizeRef.current;
      isRestoringRef.current = true;
      const heading = ensureObjectMeta(
        new fabric.IText(pair.headingText, {
          left: Math.round(width * 0.16),
          top: Math.round(height * 0.32),
          fontFamily: pair.headingFont,
          fontSize: 54,
          fontWeight: '700',
          fill: '#14161b',
          name: `${pair.label} Heading`,
        })
      );
      const body = ensureObjectMeta(
        new fabric.IText(pair.bodyText, {
          left: Math.round(width * 0.16),
          top: Math.round(height * 0.32) + 74,
          fontFamily: pair.bodyFont,
          fontSize: 18,
          fill: '#52525b',
          name: `${pair.label} Subcopy`,
        })
      );
      captureRestingPose(heading);
      captureRestingPose(body);
      canvas.add(heading, body);
      canvas.setActiveObject(heading);
      canvas.renderAll();
      isRestoringRef.current = false;
      syncLayersAndSelection();
      commitHistory();
    },
    [commitHistory, syncLayersAndSelection]
  );

  const handleApplyTemplate = useCallback(
    (tpl) => {
      const canvas = fabricRef.current;
      if (!canvas) return;
      motionCtrlRef.current?.pause();
      setToolMode('select');
      const { width, height } = logicalSizeRef.current;

      isRestoringRef.current = true;
      canvas.discardActiveObject();
      canvas.getObjects().slice().forEach((o) => canvas.remove(o));

      const built = tpl.build(fabric, width, height);
      canvas.setBackgroundColor(built.background, () => {});
      setCanvasBackground(built.backgroundHex || '#ffffff');
      built.objects.forEach((o) => {
        ensureObjectMeta(o);
        captureRestingPose(o);
        canvas.add(o);
      });
      canvas.renderAll();
      isRestoringRef.current = false;

      syncLayersAndSelection();
      commitHistory();
      showToast(`Applied “${tpl.name}”`);
    },
    [commitHistory, showToast, syncLayersAndSelection]
  );

  const handleDeleteSelected = useCallback(() => {
    const canvas = fabricRef.current;
    if (!canvas) return;
    const activeObjects = canvas.getActiveObjects();
    if (!activeObjects.length) return;
    isRestoringRef.current = true;
    activeObjects.forEach((o) => canvas.remove(o));
    canvas.discardActiveObject();
    canvas.renderAll();
    isRestoringRef.current = false;
    syncLayersAndSelection();
    commitHistory();
  }, [commitHistory, syncLayersAndSelection]);

  const handleCopySelected = useCallback(() => {
    const active = fabricRef.current?.getActiveObject();
    if (!active) return;
    active.clone((cloned) => {
      clipboardRef.current = cloned;
      showToast('Copied to clipboard');
    }, CUSTOM_SERIALIZE_PROPS);
  }, [showToast]);

  const handlePasteClipboard = useCallback(() => {
    const canvas = fabricRef.current;
    if (!canvas || !clipboardRef.current) return;
    clipboardRef.current.clone((cloned) => {
      canvas.discardActiveObject();
      cloned.set({ left: (cloned.left || 40) + 24, top: (cloned.top || 40) + 24, evented: true });
      if (cloned.type === 'activeSelection') {
        cloned.canvas = canvas;
        isRestoringRef.current = true;
        cloned.forEachObject((obj) => {
          obj.set('id', undefined);
          ensureObjectMeta(obj);
          captureRestingPose(obj);
          canvas.add(obj);
        });
        cloned.setCoords();
        isRestoringRef.current = false;
      } else {
        cloned.set('id', undefined);
        ensureObjectMeta(cloned);
        captureRestingPose(cloned);
        isRestoringRef.current = true;
        canvas.add(cloned);
        isRestoringRef.current = false;
      }
      canvas.setActiveObject(cloned);
      canvas.requestRenderAll();
      syncLayersAndSelection();
      commitHistory();
    }, CUSTOM_SERIALIZE_PROPS);
  }, [commitHistory, syncLayersAndSelection]);

  const handleDuplicateSelected = useCallback(() => {
    const canvas = fabricRef.current;
    const active = canvas?.getActiveObject();
    if (!canvas || !active) return;
    active.clone((cloned) => {
      canvas.discardActiveObject();
      cloned.set({ left: (active.left || 0) + 24, top: (active.top || 0) + 24, evented: true });
      if (cloned.type === 'activeSelection') {
        cloned.canvas = canvas;
        isRestoringRef.current = true;
        cloned.forEachObject((obj) => {
          obj.set('id', undefined);
          ensureObjectMeta(obj);
          captureRestingPose(obj);
          canvas.add(obj);
        });
        cloned.setCoords();
        isRestoringRef.current = false;
      } else {
        cloned.set('id', undefined);
        ensureObjectMeta(cloned, `${active.name || 'Element'} copy`);
        captureRestingPose(cloned);
        isRestoringRef.current = true;
        canvas.add(cloned);
        isRestoringRef.current = false;
      }
      canvas.setActiveObject(cloned);
      canvas.requestRenderAll();
      syncLayersAndSelection();
      commitHistory();
    }, CUSTOM_SERIALIZE_PROPS);
  }, [commitHistory, syncLayersAndSelection]);

  const handleUpdateProp = useCallback(
    (prop, value) => {
      const canvas = fabricRef.current;
      const active = canvas?.getActiveObject();
      if (!canvas || !active) return;
      if (prop === 'scaledWidth') active.set('scaleX', value / (active.width || 1));
      else if (prop === 'scaledHeight') active.set('scaleY', value / (active.height || 1));
      else if (prop === 'cornerRadius') active.set({ rx: value, ry: value });
      else active.set(prop, value);
      active.setCoords();
      captureRestingPose(active);
      canvas.requestRenderAll();
      syncLayersAndSelection();
      commitHistory();
    },
    [commitHistory, syncLayersAndSelection]
  );

  const handleApplyElementAnimation = useCallback(
    (presetId) => {
      const canvas = fabricRef.current;
      const active = canvas?.getActiveObject();
      if (!canvas || !active) return;
      captureRestingPose(active);
      active.set('motionConfig', {
        ...(active.motionConfig || { speed: 1, intensity: 1, delay: 0 }),
        preset: presetId,
      });
      syncLayersAndSelection();
      commitHistory();
      if (presetId !== 'none') {
        setTimelineOpen(true);
        motionCtrlRef.current?.play();
        showToast(`Animation: ${presetId}`);
      } else {
        showToast('Animation cleared');
      }
    },
    [commitHistory, showToast, syncLayersAndSelection]
  );

  const handleUpdateMotionConfig = useCallback(
    (patch) => {
      const active = fabricRef.current?.getActiveObject();
      if (!active) return;
      active.set('motionConfig', { ...(active.motionConfig || { preset: 'float', speed: 1, intensity: 1, delay: 0 }), ...patch });
      syncLayersAndSelection();
      commitHistory();
    },
    [commitHistory, syncLayersAndSelection]
  );

  const handleEyedropper = useCallback(async () => {
    if (typeof window !== 'undefined' && 'EyeDropper' in window) {
      try {
        const dropper = new window.EyeDropper();
        const res = await dropper.open();
        if (res?.sRGBHex) {
          setFillColor(res.sRGBHex);
          const active = fabricRef.current?.getActiveObject();
          if (active && !active.isActiveSelection && active.type !== 'image') {
            handleUpdateProp(active.type === 'line' ? 'stroke' : 'fill', res.sRGBHex);
          }
          showToast(`Picked ${res.sRGBHex}`);
        }
      } catch {
        // User cancelled eyedropper
      }
    } else {
      showToast('Use the color swatches in Elements or Inspector');
    }
  }, [handleUpdateProp, showToast]);

  const handleCopyStyle = useCallback(() => {
    const active = fabricRef.current?.getActiveObject();
    if (!active) return;
    setCopiedStyle({
      fill: active.fill,
      stroke: active.stroke,
      strokeWidth: active.strokeWidth,
      opacity: active.opacity,
      shadow: active.shadow,
      fontFamily: active.fontFamily,
      fontWeight: active.fontWeight,
    });
    showToast('Style copied — select target and click Format Painter');
  }, [showToast]);

  const handlePasteStyle = useCallback(() => {
    const canvas = fabricRef.current;
    const active = canvas?.getActiveObject();
    if (!canvas || !active || !copiedStyle) return;
    if (active.type !== 'image' && copiedStyle.fill) active.set('fill', copiedStyle.fill);
    if (copiedStyle.stroke !== undefined) active.set('stroke', copiedStyle.stroke);
    if (copiedStyle.strokeWidth !== undefined) active.set('strokeWidth', copiedStyle.strokeWidth);
    if (copiedStyle.opacity !== undefined) active.set('opacity', copiedStyle.opacity);
    if (copiedStyle.shadow !== undefined) active.set('shadow', copiedStyle.shadow);
    if ((active.type === 'i-text' || active.type === 'textbox') && copiedStyle.fontFamily) {
      active.set({ fontFamily: copiedStyle.fontFamily, fontWeight: copiedStyle.fontWeight });
    }
    canvas.requestRenderAll();
    setCopiedStyle(null);
    syncLayersAndSelection();
    commitHistory();
    showToast('Style applied');
  }, [commitHistory, copiedStyle, showToast, syncLayersAndSelection]);

  const handleToggleUppercase = useCallback(() => {
    const canvas = fabricRef.current;
    const active = canvas?.getActiveObject();
    if (!active || typeof active.text !== 'string') return;
    active.set('text', active.text === active.text.toUpperCase() ? active.text.toLowerCase() : active.text.toUpperCase());
    canvas.requestRenderAll();
    syncLayersAndSelection();
    commitHistory();
  }, [commitHistory, syncLayersAndSelection]);

  const handleRenameObject = useCallback(
    (newName) => {
      const active = fabricRef.current?.getActiveObject();
      if (!active) return;
      active.set('name', newName);
      syncLayersAndSelection();
      commitHistory();
    },
    [commitHistory, syncLayersAndSelection]
  );

  const handleToggleLock = useCallback(() => {
    const canvas = fabricRef.current;
    const active = canvas?.getActiveObject();
    if (!active) return;
    const nextLocked = !(active.lockMovementX && active.lockMovementY);
    active.set({
      lockMovementX: nextLocked,
      lockMovementY: nextLocked,
      lockScalingX: nextLocked,
      lockScalingY: nextLocked,
      lockRotation: nextLocked,
      hasControls: !nextLocked,
    });
    canvas.requestRenderAll();
    syncLayersAndSelection();
    commitHistory();
    showToast(nextLocked ? 'Element locked' : 'Element unlocked');
  }, [commitHistory, showToast, syncLayersAndSelection]);

  const handleFlip = useCallback(
    (axis) => {
      const canvas = fabricRef.current;
      const active = canvas?.getActiveObject();
      if (!active) return;
      if (axis === 'x') active.set('flipX', !active.flipX);
      if (axis === 'y') active.set('flipY', !active.flipY);
      canvas.requestRenderAll();
      syncLayersAndSelection();
      commitHistory();
    },
    [commitHistory, syncLayersAndSelection]
  );

  const handleArrange = useCallback(
    (dir) => {
      const canvas = fabricRef.current;
      const active = canvas?.getActiveObject();
      if (!canvas || !active) return;
      if (dir === 'forward') canvas.bringForward(active);
      if (dir === 'backward') canvas.sendBackwards(active);
      if (dir === 'front') canvas.bringToFront(active);
      if (dir === 'back') canvas.sendToBack(active);
      canvas.requestRenderAll();
      syncLayersAndSelection();
      commitHistory();
    },
    [commitHistory, syncLayersAndSelection]
  );

  const handleAlignCanvas = useCallback(
    (mode) => {
      const canvas = fabricRef.current;
      const active = canvas?.getActiveObject();
      if (!canvas || !active) return;
      const { width: cw, height: ch } = logicalSizeRef.current;
      const bound = active.getBoundingRect(true, true);
      if (mode === 'left') active.set('left', active.left - bound.left);
      if (mode === 'centerH') active.set('left', active.left + (cw / 2 - (bound.left + bound.width / 2)));
      if (mode === 'right') active.set('left', active.left + (cw - (bound.left + bound.width)));
      if (mode === 'centerV') active.set('top', active.top + (ch / 2 - (bound.top + bound.height / 2)));
      active.setCoords();
      captureRestingPose(active);
      canvas.requestRenderAll();
      syncLayersAndSelection();
      commitHistory();
    },
    [commitHistory, syncLayersAndSelection]
  );

  const handleGroup = useCallback(() => {
    const canvas = fabricRef.current;
    const active = canvas?.getActiveObject();
    if (!canvas || !active || active.type !== 'activeSelection') return;
    isRestoringRef.current = true;
    const grp = active.toGroup();
    ensureObjectMeta(grp, 'Group');
    captureRestingPose(grp);
    canvas.requestRenderAll();
    isRestoringRef.current = false;
    syncLayersAndSelection();
    commitHistory();
    showToast('Grouped elements');
  }, [commitHistory, showToast, syncLayersAndSelection]);

  const handleUngroup = useCallback(() => {
    const canvas = fabricRef.current;
    const active = canvas?.getActiveObject();
    if (!canvas || !active || active.type !== 'group') return;
    isRestoringRef.current = true;
    active.toActiveSelection();
    canvas.requestRenderAll();
    isRestoringRef.current = false;
    syncLayersAndSelection();
    commitHistory();
    showToast('Ungrouped elements');
  }, [commitHistory, showToast, syncLayersAndSelection]);

  const handleToggleShadow = useCallback(
    (enabled) => {
      const canvas = fabricRef.current;
      const active = canvas?.getActiveObject();
      if (!active) return;
      active.set(
        'shadow',
        enabled ? new fabric.Shadow({ color: 'rgba(15, 23, 42, 0.25)', blur: 20, offsetX: 0, offsetY: 8 }) : null
      );
      canvas.requestRenderAll();
      syncLayersAndSelection();
      commitHistory();
    },
    [commitHistory, syncLayersAndSelection]
  );

  const handleUpdateShadow = useCallback(
    ({ blur, offsetY }) => {
      const canvas = fabricRef.current;
      const active = canvas?.getActiveObject();
      if (!active) return;
      active.set('shadow', new fabric.Shadow({ color: 'rgba(15, 23, 42, 0.25)', blur, offsetX: 0, offsetY }));
      canvas.requestRenderAll();
      syncLayersAndSelection();
      commitHistory();
    },
    [commitHistory, syncLayersAndSelection]
  );

  const handleUpdateImageFilter = useCallback(
    (key, value) => {
      const canvas = fabricRef.current;
      const active = canvas?.getActiveObject();
      if (!active || active.type !== 'image' || !selection) return;
      applyImageFiltersToObject(active, { ...selection.imageFilters, [key]: value }, canvas);
      syncLayersAndSelection();
      commitHistory();
    },
    [commitHistory, selection, syncLayersAndSelection]
  );

  const handleResetImageFilters = useCallback(() => {
    const canvas = fabricRef.current;
    const active = canvas?.getActiveObject();
    if (!active || active.type !== 'image') return;
    applyImageFiltersToObject(active, { brightness: 0, contrast: 0, saturation: 0, grayscale: false, sepia: false }, canvas);
    applyPhotoFrameClip(active, 'none');
    applyDuotoneToImage(active, 'none', canvas);
    syncLayersAndSelection();
    commitHistory();
  }, [commitHistory, syncLayersAndSelection]);

  // Uploads
  const placeImageUrl = useCallback(
    (url, name = 'Uploaded Image') => {
      const { width, height } = logicalSizeRef.current;
      fabric.Image.fromURL(
        url,
        (img) => {
          if (!img) return;
          const targetW = Math.min(width * 0.45, 380);
          if (img.width > targetW) img.scaleToWidth(targetW);
          img.set({
            left: Math.round((width - img.getScaledWidth()) / 2),
            top: Math.round((height - img.getScaledHeight()) / 2),
            name,
          });
          addCanvasObject(img);
        },
        { crossOrigin: 'anonymous' }
      );
    },
    [addCanvasObject]
  );

  const handleUploadFiles = useCallback(
    (fileList) => {
      Array.from(fileList).forEach((file) => {
        if (!file.type.startsWith('image/')) return;
        const reader = new FileReader();
        reader.onload = () => {
          const dataUrl = reader.result;
          setUploads((prev) => [{ id: `up-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, name: file.name, url: dataUrl }, ...prev]);
          placeImageUrl(dataUrl, file.name);
        };
        reader.readAsDataURL(file);
      });
    },
    [placeImageUrl]
  );

  // Canvas Background, Gradients & Patterns
  const handleSetCanvasBackground = useCallback(
    (hex) => {
      const canvas = fabricRef.current;
      setCanvasBackground(hex);
      if (!canvas) return;
      canvas.setBackgroundColor(hex, () => {
        canvas.renderAll();
        commitHistory();
      });
    },
    [commitHistory]
  );

  const handleSetCanvasGradient = useCallback(
    (gradSpec) => {
      const canvas = fabricRef.current;
      if (!canvas) return;
      const { width, height } = logicalSizeRef.current;
      const grad = new fabric.Gradient({
        type: 'linear',
        coords: { x1: 0, y1: 0, x2: width, y2: height },
        colorStops: gradSpec.stops,
      });
      setCanvasBackground(gradSpec.fallbackHex || '#ffffff');
      canvas.setBackgroundColor(grad, () => {
        canvas.renderAll();
        commitHistory();
      });
    },
    [commitHistory]
  );

  const handleSetCanvasPattern = useCallback(
    (pat) => {
      const canvas = fabricRef.current;
      if (!canvas) return;
      const url = `data:image/svg+xml;utf8,${encodeURIComponent(pat.svg)}`;
      fabric.util.loadImage(url, (img) => {
        if (!img) return;
        const pattern = new fabric.Pattern({ source: img, repeat: 'repeat' });
        setCanvasBackground(pat.bg || '#ffffff');
        canvas.setBackgroundColor(pattern, () => {
          canvas.renderAll();
          commitHistory();
        });
      });
      showToast(`Applied pattern “${pat.name}”`);
    },
    [commitHistory, showToast]
  );

  const handleApplyColorSwatch = useCallback(
    (hex) => {
      const active = fabricRef.current?.getActiveObject();
      if (active && !active.isActiveSelection && active.type !== 'image') {
        handleUpdateProp(active.type === 'line' ? 'stroke' : 'fill', hex);
      } else {
        handleSetCanvasBackground(hex);
      }
    },
    [handleSetCanvasBackground, handleUpdateProp]
  );

  // Layers helpers
  const findObjectById = (id) => fabricRef.current?.getObjects().find((o) => o.id === id);

  const handleSelectLayer = useCallback(
    (id) => {
      const canvas = fabricRef.current;
      const obj = findObjectById(id);
      if (!canvas || !obj || obj.visible === false) return;
      canvas.setActiveObject(obj);
      canvas.requestRenderAll();
      syncLayersAndSelection();
    },
    [syncLayersAndSelection]
  );

  const handleToggleLayerVisibility = useCallback(
    (id) => {
      const canvas = fabricRef.current;
      const obj = findObjectById(id);
      if (!canvas || !obj) return;
      const nextVis = obj.visible === false;
      obj.set('visible', nextVis);
      if (!nextVis && canvas.getActiveObject() === obj) canvas.discardActiveObject();
      canvas.requestRenderAll();
      syncLayersAndSelection();
      commitHistory();
    },
    [commitHistory, syncLayersAndSelection]
  );

  const handleToggleLayerLock = useCallback(
    (id) => {
      const canvas = fabricRef.current;
      const obj = findObjectById(id);
      if (!canvas || !obj) return;
      const nextLock = !(obj.lockMovementX && obj.lockMovementY);
      obj.set({
        lockMovementX: nextLock,
        lockMovementY: nextLock,
        lockScalingX: nextLock,
        lockScalingY: nextLock,
        lockRotation: nextLock,
        hasControls: !nextLock,
      });
      canvas.requestRenderAll();
      syncLayersAndSelection();
      commitHistory();
    },
    [commitHistory, syncLayersAndSelection]
  );

  const handleMoveLayer = useCallback(
    (id, direction) => {
      const canvas = fabricRef.current;
      const obj = findObjectById(id);
      if (!canvas || !obj) return;
      if (direction === 'up') canvas.bringForward(obj);
      if (direction === 'down') canvas.sendBackwards(obj);
      canvas.requestRenderAll();
      syncLayersAndSelection();
      commitHistory();
    },
    [commitHistory, syncLayersAndSelection]
  );

  const handleDeleteLayer = useCallback(
    (id) => {
      const canvas = fabricRef.current;
      const obj = findObjectById(id);
      if (!canvas || !obj) return;
      isRestoringRef.current = true;
      canvas.remove(obj);
      canvas.discardActiveObject();
      canvas.requestRenderAll();
      isRestoringRef.current = false;
      syncLayersAndSelection();
      commitHistory();
    },
    [commitHistory, syncLayersAndSelection]
  );

  // Multi-page management
  const handleSelectPage = useCallback(
    (nextIdx) => {
      if (nextIdx === currentPageIdxRef.current) return;
      const target = pagesRef.current[nextIdx];
      if (!target) return;
      const outgoingJson = serializeCanvas();
      const { width, height } = logicalSizeRef.current;
      const outgoingThumb = captureCanvasThumbnail(fabricRef.current, width, height);
      const prevIdx = currentPageIdxRef.current;

      setPages((prev) => prev.map((p, i) => (i === prevIdx ? { ...p, data: outgoingJson, thumbnail: outgoingThumb || p.thumbnail } : p)));
      currentPageIdxRef.current = nextIdx;
      setCurrentPageIdx(nextIdx);
      loadJsonIntoCanvas(target.data, () => {
        if (!historiesRef.current[target.id]) historiesRef.current[target.id] = { stack: [target.data], index: 0 };
        updateUndoRedoFlags(target.id);
      });
    },
    [loadJsonIntoCanvas, serializeCanvas, updateUndoRedoFlags]
  );

  const handleAddPage = useCallback(() => {
    const outgoingJson = serializeCanvas();
    const { width, height } = logicalSizeRef.current;
    const outgoingThumb = captureCanvasThumbnail(fabricRef.current, width, height);
    const prevIdx = currentPageIdxRef.current;
    const newId = `page-${Date.now()}`;
    const blankData = createBlankPageJson('#ffffff');
    historiesRef.current[newId] = { stack: [blankData], index: 0 };

    setPages((prev) => {
      const updated = prev.map((p, i) => (i === prevIdx ? { ...p, data: outgoingJson, thumbnail: outgoingThumb || p.thumbnail } : p));
      const nextPages = [...updated, { id: newId, label: `Page ${updated.length + 1}`, data: blankData, thumbnail: '' }];
      currentPageIdxRef.current = nextPages.length - 1;
      setCurrentPageIdx(nextPages.length - 1);
      return nextPages;
    });

    loadJsonIntoCanvas(blankData, () => {
      setCanvasBackground('#ffffff');
      updateUndoRedoFlags(newId);
    });
  }, [loadJsonIntoCanvas, serializeCanvas, updateUndoRedoFlags]);

  const handleDuplicatePage = useCallback(
    (idx) => {
      const source = pagesRef.current[idx];
      if (!source) return;
      const currentJson = idx === currentPageIdxRef.current ? serializeCanvas() : source.data;
      const { width, height } = logicalSizeRef.current;
      const currentThumb = idx === currentPageIdxRef.current ? captureCanvasThumbnail(fabricRef.current, width, height) : source.thumbnail;
      const newId = `page-${Date.now()}`;
      historiesRef.current[newId] = { stack: [currentJson], index: 0 };

      setPages((prev) => {
        const clone = { id: newId, label: `Page ${prev.length + 1}`, data: currentJson, thumbnail: currentThumb };
        const copy = [...prev];
        copy.splice(idx + 1, 0, clone);
        return copy.map((p, i) => ({ ...p, label: `Page ${i + 1}` }));
      });
      currentPageIdxRef.current = idx + 1;
      setCurrentPageIdx(idx + 1);
      loadJsonIntoCanvas(currentJson, () => updateUndoRedoFlags(newId));
      showToast('Page duplicated');
    },
    [loadJsonIntoCanvas, serializeCanvas, showToast, updateUndoRedoFlags]
  );

  const handleDeletePage = useCallback(
    (idx) => {
      if (pagesRef.current.length <= 1) return;
      const remaining = pagesRef.current.filter((_, i) => i !== idx).map((p, i) => ({ ...p, label: `Page ${i + 1}` }));
      const nextIdx = Math.min(idx, remaining.length - 1);
      const nextPage = remaining[nextIdx];
      currentPageIdxRef.current = nextIdx;
      setCurrentPageIdx(nextIdx);
      setPages(remaining);
      loadJsonIntoCanvas(nextPage.data, () => updateUndoRedoFlags(nextPage.id));
      showToast('Page deleted');
    },
    [loadJsonIntoCanvas, showToast, updateUndoRedoFlags]
  );

  const handleResizeCanvas = useCallback(
    (width, height) => {
      logicalSizeRef.current = { width, height };
      setCanvasSize({ width, height });
      fitZoomToStage(width, height);
      setTimeout(() => commitHistory(), 60);
      showToast(`Resized to ${width} × ${height}`);
    },
    [commitHistory, fitZoomToStage, showToast]
  );

  const handleNewProject = useCallback(
    (customSize) => {
      const w = customSize?.width || 900;
      const h = customSize?.height || 600;
      logicalSizeRef.current = { width: w, height: h };
      setCanvasSize({ width: w, height: h });
      const newProjId = `proj-${Date.now()}`;
      const newPageId = `page-${Date.now()}`;
      const blank = createBlankPageJson('#ffffff');
      historiesRef.current = { [newPageId]: { stack: [blank], index: 0 } };
      setProjectId(newProjId);
      setTitle(customSize?.label ? `Untitled ${customSize.label}` : 'Untitled design');
      setPages([{ id: newPageId, label: 'Page 1', data: blank, thumbnail: '' }]);
      currentPageIdxRef.current = 0;
      setCurrentPageIdx(0);
      loadJsonIntoCanvas(blank, () => {
        setCanvasBackground('#ffffff');
        updateUndoRedoFlags(newPageId);
        fitZoomToStage(w, h);
      });
    },
    [fitZoomToStage, loadJsonIntoCanvas, updateUndoRedoFlags]
  );

  const handleLoadProject = useCallback(
    (proj) => {
      if (!proj?.pages?.length) return;
      const w = proj.width || 900;
      const h = proj.height || 600;
      logicalSizeRef.current = { width: w, height: h };
      setCanvasSize({ width: w, height: h });
      setProjectId(proj.id || `proj-${Date.now()}`);
      setTitle(proj.title || 'Untitled design');
      setPages(proj.pages);
      currentPageIdxRef.current = 0;
      setCurrentPageIdx(0);
      const first = proj.pages[0];
      historiesRef.current[first.id] = { stack: [first.data], index: 0 };
      loadJsonIntoCanvas(first.data, () => {
        updateUndoRedoFlags(first.id);
        fitZoomToStage(w, h);
      });
      showToast(`Opened “${proj.title}”`);
    },
    [fitZoomToStage, loadJsonIntoCanvas, showToast, updateUndoRedoFlags]
  );

  const handleImportJson = useCallback(
    (file) => {
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const imported = parseImportedProject(String(reader.result));
          handleLoadProject({ id: `proj-${Date.now()}`, ...imported });
        } catch {
          showToast('Could not parse project JSON');
        }
      };
      reader.readAsText(file);
    },
    [handleLoadProject, showToast]
  );

  const handleToggleFavorite = useCallback((tplId) => {
    setFavorites((prev) => {
      const next = prev.includes(tplId) ? prev.filter((id) => id !== tplId) : [tplId, ...prev];
      try {
        localStorage.setItem(FAVS_KEY, JSON.stringify(next));
      } catch {
        // Ignore quota
      }
      return next;
    });
  }, []);

  const handleExportVideo = useCallback(
    async (durationSec = 4) => {
      try {
        setIsRecordingVideo(true);
        showToast(`Recording ${durationSec}s 60fps WebM…`);
        await exportCanvasWebMVideo(fabricRef.current, motionCtrlRef.current, { durationSec, title });
        showToast('Exported WebM motion video');
      } catch (err) {
        showToast(err?.message || 'Video export unavailable');
      } finally {
        setIsRecordingVideo(false);
      }
    },
    [showToast, title]
  );

  // Global Keyboard Shortcuts
  useEffect(() => {
    const onKeyDown = (e) => {
      if (viewMode !== 'editor') return;
      const tag = e.target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || e.target?.isContentEditable) return;
      const active = fabricRef.current?.getActiveObject();
      if (active?.isEditing) return;

      const mod = e.ctrlKey || e.metaKey;
      const key = e.key.toLowerCase();

      if (mod && key === 'z') {
        e.preventDefault();
        if (e.shiftKey) handleRedo();
        else handleUndo();
      } else if (mod && key === 'y') {
        e.preventDefault();
        handleRedo();
      } else if (mod && key === 'c') {
        e.preventDefault();
        handleCopySelected();
      } else if (mod && key === 'v') {
        e.preventDefault();
        handlePasteClipboard();
      } else if (mod && key === 'd') {
        e.preventDefault();
        handleDuplicateSelected();
      } else if (mod && key === 'g') {
        e.preventDefault();
        if (active?.type === 'group') handleUngroup();
        else handleGroup();
      } else if (e.key === ' ') {
        if (timelineOpen || layers.some((l) => l.motionPreset !== 'none')) {
          e.preventDefault();
          if (motionCtrlRef.current?.isPlaying()) motionCtrlRef.current.pause();
          else motionCtrlRef.current?.play();
        }
      } else if (e.key === 'Delete' || e.key === 'Backspace') {
        if (active) {
          e.preventDefault();
          handleDeleteSelected();
        }
      } else if (e.key === 'Escape') {
        setContextMenu(null);
        if (toolMode === 'draw') setToolMode('select');
        else if (fabricRef.current) {
          fabricRef.current.discardActiveObject();
          fabricRef.current.requestRenderAll();
          setSelection(null);
          setFloatingCoords(null);
        }
      } else if (e.key === '?') {
        setShortcutsOpen((v) => !v);
      } else if (active && ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) {
        e.preventDefault();
        const delta = e.shiftKey ? 10 : 1;
        if (e.key === 'ArrowLeft') active.set('left', (active.left || 0) - delta);
        if (e.key === 'ArrowRight') active.set('left', (active.left || 0) + delta);
        if (e.key === 'ArrowUp') active.set('top', (active.top || 0) - delta);
        if (e.key === 'ArrowDown') active.set('top', (active.top || 0) + delta);
        active.setCoords();
        captureRestingPose(active);
        fabricRef.current.requestRenderAll();
        syncLayersAndSelection();
        commitHistory();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    commitHistory,
    handleCopySelected,
    handleDeleteSelected,
    handleDuplicateSelected,
    handleGroup,
    handlePasteClipboard,
    handleRedo,
    handleUndo,
    handleUngroup,
    layers,
    syncLayersAndSelection,
    timelineOpen,
    toolMode,
    viewMode,
  ]);

  const handleSelectRailPanel = (panelId) => {
    if (drawerOpen && activePanel === panelId) {
      setDrawerOpen(false);
    } else {
      setActivePanel(panelId);
      setDrawerOpen(true);
      if (panelId === 'draw') setToolMode('draw');
    }
  };

  const animatedLayers = layers.filter((l) => l.motionPreset && l.motionPreset !== 'none');

  return (
    <div className="studio-desk h-screen w-screen overflow-hidden relative">
      {/* 3D Interactive Landing Page ("canva my ass") */}
      {viewMode === 'landing' && (
        <div className="absolute inset-0 z-50">
          <LandingPage3D
            theme={theme}
            onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
            onEnterEditor={() => setViewMode('editor')}
            onOpenTemplates={() => setViewMode('home')}
            onPickTemplate={(tpl) => {
              logicalSizeRef.current = { width: tpl.width, height: tpl.height };
              setCanvasSize({ width: tpl.width, height: tpl.height });
              setTitle(tpl.name);
              setViewMode('editor');
              setTimeout(() => {
                handleApplyTemplate(tpl);
                fitZoomToStage(tpl.width, tpl.height);
              }, 40);
            }}
          />
        </div>
      )}

      {/* Creator Home Hub Overlay (keeps Fabric canvas mounted underneath cleanly) */}
      {viewMode === 'home' && (
        <div className="absolute inset-0 z-40">
          <CreatorHome
            theme={theme}
            onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
            savedProjects={savedProjects}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onOpenLanding={() => setViewMode('landing')}
            onOpenEditor={() => setViewMode('editor')}
            onStartBlankFormat={(fmt) => {
              handleNewProject(fmt);
              setViewMode('editor');
              showToast(`New ${fmt.label} (${fmt.tag})`);
            }}
            onApplyTemplateAndOpen={(tpl) => {
              logicalSizeRef.current = { width: tpl.width, height: tpl.height };
              setCanvasSize({ width: tpl.width, height: tpl.height });
              setTitle(tpl.name);
              setViewMode('editor');
              setTimeout(() => {
                handleApplyTemplate(tpl);
                fitZoomToStage(tpl.width, tpl.height);
              }, 40);
            }}
            onLoadProject={handleLoadProject}
          />
        </div>
      )}

      {/* Floating Apple Liquid Glass Editor Shell */}
      <div className="h-full w-full flex flex-col p-2.5 gap-2.5 overflow-hidden">
        <TopBar
          title={title}
          onTitleChange={setTitle}
          canvasSize={canvasSize}
          onResizeCanvas={handleResizeCanvas}
          canUndo={canUndo}
          canRedo={canRedo}
          onUndo={handleUndo}
          onRedo={handleRedo}
          savedStatus={savedStatus}
          theme={theme}
          onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
          inspectorOpen={inspectorOpen}
          onToggleInspector={() => setInspectorOpen((v) => !v)}
          timelineOpen={timelineOpen}
          onToggleTimeline={() => setTimelineOpen((v) => !v)}
          onOpenLanding={() => setViewMode('landing')}
          onOpenHome={() => setViewMode('home')}
          onOpenPresent={() => setPresentOpen(true)}
          onOpenShare={() => setShareOpen(true)}
          onOpenExport={() => setExportOpen(true)}
          onDownloadJson={() => {
            const syncedPages = pages.map((p, i) => (i === currentPageIdx ? { ...p, data: serializeCanvas() } : p));
            exportProjectFile({ title, width: canvasSize.width, height: canvasSize.height, pages: syncedPages });
            showToast('Saved project JSON');
          }}
          onImportJson={handleImportJson}
          onOpenShortcuts={() => setShortcutsOpen(true)}
        />

        <main className="flex-1 min-h-0 flex gap-2.5 overflow-hidden">
          <LeftRail activePanel={activePanel} drawerOpen={drawerOpen} onSelectPanel={handleSelectRailPanel} />

          {drawerOpen && (
            <SideDrawer
              activePanel={activePanel}
              onClose={() => setDrawerOpen(false)}
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
              onApplyTemplate={handleApplyTemplate}
              onAddShape={handleAddShape}
              onAddSticker={handleAddSticker}
              onAddRichSticker={handleAddRichSticker}
              onAddMotionGraphic={handleAddMotionGraphic}
              fillColor={fillColor}
              onFillColorChange={(hex) => {
                setFillColor(hex);
                const active = fabricRef.current?.getActiveObject();
                if (active && !active.isActiveSelection && active.type !== 'image') {
                  handleUpdateProp(active.type === 'line' ? 'stroke' : 'fill', hex);
                }
              }}
              onAddText={handleAddText}
              onAddFontPairing={handleAddFontPairing}
              onAddCurvedText={(opts) => {
                const { width, height } = logicalSizeRef.current;
                addCanvasObject(createCurvedTextGroup(opts, width, height));
                showToast('Added Curved Text');
              }}
              onAddChart={(chartType) => {
                const { width, height } = logicalSizeRef.current;
                addCanvasObject(createVectorChartGroup({ chartType, accent: fillColor }, width, height));
                showToast(`Added ${chartType} chart`);
              }}
              onAddTable={(opts) => {
                const { width, height } = logicalSizeRef.current;
                addCanvasObject(createTableGridGroup({ ...opts, accent: fillColor }, width, height));
                showToast(`Added ${opts.rows}×${opts.cols} table`);
              }}
              onAddQrCode={(opts) => {
                const { width, height } = logicalSizeRef.current;
                addCanvasObject(createQrBadgeGroup(opts, width, height));
                showToast('Added QR Code Badge');
              }}
              onAddRosette={(opts) => {
                const { width, height } = logicalSizeRef.current;
                addCanvasObject(createRosetteStamp(opts, width, height));
                showToast('Added Seal Stamp');
              }}
              uploads={uploads}
              onUploadFiles={handleUploadFiles}
              onPlaceUpload={(item) => placeImageUrl(item.url, item.name)}
              onRemoveUpload={(id) => setUploads((prev) => prev.filter((u) => u.id !== id))}
              toolMode={toolMode}
              onSetToolMode={setToolMode}
              brushColor={brushColor}
              brushWidth={brushWidth}
              onBrushColorChange={setBrushColor}
              onBrushWidthChange={setBrushWidth}
              brandColors={brandColors}
              onAddBrandColor={(hex) => {
                setBrandColors((prev) => {
                  if (prev.includes(hex)) return prev;
                  const next = [...prev, hex];
                  saveCustomBrandColors(next);
                  return next;
                });
                showToast(`Added ${hex} to Brand Kit`);
              }}
              onRemoveBrandColor={(hex) => {
                setBrandColors((prev) => {
                  const next = prev.filter((c) => c !== hex);
                  saveCustomBrandColors(next);
                  return next;
                });
              }}
              onApplyColorSwatch={handleApplyColorSwatch}
              onSetCanvasGradient={handleSetCanvasGradient}
              onSetCanvasPattern={handleSetCanvasPattern}
              savedProjects={savedProjects}
              currentProjectId={projectId}
              onNewProject={() => {
                handleNewProject();
                showToast('Started blank design');
              }}
              onSaveProjectNow={() => {
                setProjectId(`proj-${Date.now()}`);
                showToast('Saved new project copy');
              }}
              onLoadProject={handleLoadProject}
              onDeleteProject={(id) => {
                setSavedProjects((prev) => {
                  const next = prev.filter((p) => p.id !== id);
                  saveProjectsList(next);
                  return next;
                });
                showToast('Removed project');
              }}
            />
          )}

          {/* Center Workspace */}
          <section className="flex-1 min-w-0 flex flex-col gap-2.5 overflow-hidden">
            <EditorToolbar
              toolMode={toolMode}
              onSetToolMode={setToolMode}
              selection={selection}
              onUpdateProp={handleUpdateProp}
              onApplyTextEffect={(fx) => {
                const active = fabricRef.current?.getActiveObject();
                if (!active) return;
                applyTextEffect(active, fx);
                fabricRef.current.requestRenderAll();
                syncLayersAndSelection();
                commitHistory();
                showToast(`Text effect: ${fx}`);
              }}
              onApplyElementAnimation={handleApplyElementAnimation}
              onDuplicate={handleDuplicateSelected}
              onDelete={handleDeleteSelected}
              onToggleLock={handleToggleLock}
              onFlip={handleFlip}
              onArrange={handleArrange}
              onAlignCanvas={handleAlignCanvas}
              onGroup={handleGroup}
              onUngroup={handleUngroup}
              onEyedropper={handleEyedropper}
              hasCopiedStyle={Boolean(copiedStyle)}
              onCopyStyle={handleCopyStyle}
              onPasteStyle={handlePasteStyle}
              brushColor={brushColor}
              brushWidth={brushWidth}
              onBrushColorChange={setBrushColor}
              onBrushWidthChange={setBrushWidth}
              onToggleUppercase={handleToggleUppercase}
            />

            {/* Stage */}
            <div
              ref={stageRef}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                if (e.dataTransfer.files?.length) handleUploadFiles(e.dataTransfer.files);
              }}
              onContextMenu={(e) => {
                e.preventDefault();
                setContextMenu({ x: Math.min(e.clientX, window.innerWidth - 220), y: Math.min(e.clientY, window.innerHeight - 300) });
              }}
              onWheel={(e) => {
                if (e.ctrlKey || e.metaKey) {
                  e.preventDefault();
                  const delta = e.deltaY < 0 ? 0.08 : -0.08;
                  setZoom((z) => Math.max(0.25, Math.min(2, Number((z + delta).toFixed(2)))));
                }
              }}
              className={`flex-1 rounded-2xl overflow-auto flex items-center justify-center p-10 relative ${
                showGrid ? 'stage-grid' : 'stage-plain'
              }`}
            >
              <div
                ref={frameWrapRef}
                className="relative shrink-0 rounded-sm"
                style={{
                  boxShadow:
                    theme === 'dark'
                      ? '0 24px 60px rgba(0, 0, 0, 0.60), 0 0 0 1px rgba(255,255,255,0.08)'
                      : '0 18px 46px rgba(15, 23, 42, 0.14), 0 2px 8px rgba(15, 23, 42, 0.06)',
                }}
              >
                <canvas ref={canvasElRef} />

                {/* Optional Safe-Margin & Rule-of-Thirds Overlay */}
                {showRulers && (
                  <div className="pointer-events-none absolute inset-0 border-2 border-dashed border-sky-500/40">
                    <div className="absolute inset-6 border border-dashed border-teal-500/40" />
                    <div className="absolute left-1/3 top-0 bottom-0 w-px bg-sky-500/20" />
                    <div className="absolute left-2/3 top-0 bottom-0 w-px bg-sky-500/20" />
                    <div className="absolute top-1/3 left-0 right-0 h-px bg-sky-500/20" />
                    <div className="absolute top-2/3 left-0 right-0 h-px bg-sky-500/20" />
                  </div>
                )}

                {/* Floating Glass Selection Quick-Action Pill */}
                <FloatingObjectBar
                  coords={floatingCoords}
                  selection={selection}
                  hasCopiedStyle={Boolean(copiedStyle)}
                  onDuplicate={handleDuplicateSelected}
                  onToggleLock={handleToggleLock}
                  onArrange={handleArrange}
                  onOpenAnimate={() => {
                    setTimelineOpen(true);
                    handleApplyElementAnimation(selection?.motionConfig?.preset && selection.motionConfig.preset !== 'none' ? selection.motionConfig.preset : 'float');
                  }}
                  onCopyStyle={handleCopyStyle}
                  onPasteStyle={handlePasteStyle}
                  onDelete={handleDeleteSelected}
                />
              </div>
            </div>

            {timelineOpen && (
              <TimelineBar
                isPlaying={isPlayingMotion}
                currentTime={motionTime}
                duration={motionDuration}
                animatedLayers={animatedLayers}
                onTogglePlay={() => {
                  if (motionCtrlRef.current?.isPlaying()) motionCtrlRef.current.pause();
                  else motionCtrlRef.current?.play();
                }}
                onSeek={(t) => motionCtrlRef.current?.seek(t)}
                onResetTime={() => motionCtrlRef.current?.seek(0)}
                onSelectLayer={handleSelectLayer}
                onExportVideo={() => handleExportVideo(4)}
                isRecordingVideo={isRecordingVideo}
              />
            )}

            <PagesBar
              pages={pages}
              currentPageIndex={currentPageIdx}
              onSelectPage={handleSelectPage}
              onAddPage={handleAddPage}
              onDuplicatePage={handleDuplicatePage}
              onDeletePage={handleDeletePage}
              onOpenGridView={() => setGridViewOpen(true)}
              zoom={zoom}
              onZoomChange={setZoom}
              onFitZoom={() => fitZoomToStage(canvasSize.width, canvasSize.height)}
              showGrid={showGrid}
              onToggleGrid={() => setShowGrid((v) => !v)}
              showRulers={showRulers}
              onToggleRulers={() => setShowRulers((v) => !v)}
              snapping={snapping}
              onToggleSnapping={() => setSnapping((v) => !v)}
            />
          </section>

          {inspectorOpen && (
            <InspectorPanel
              selection={selection}
              onUpdateProp={handleUpdateProp}
              onRenameObject={handleRenameObject}
              onToggleShadow={handleToggleShadow}
              onUpdateShadow={handleUpdateShadow}
              onUpdateImageFilter={handleUpdateImageFilter}
              onResetImageFilters={handleResetImageFilters}
              onApplyPhotoFrame={(frameId) => {
                const active = fabricRef.current?.getActiveObject();
                if (!active || active.type !== 'image') return;
                applyPhotoFrameClip(active, frameId);
                fabricRef.current.requestRenderAll();
                syncLayersAndSelection();
                commitHistory();
              }}
              onApplyDuotone={(duotoneId) => {
                const active = fabricRef.current?.getActiveObject();
                if (!active || active.type !== 'image') return;
                applyDuotoneToImage(active, duotoneId, fabricRef.current);
                syncLayersAndSelection();
                commitHistory();
              }}
              onColorKeyCutout={(opts) => {
                const active = fabricRef.current?.getActiveObject();
                if (!active || active.type !== 'image') return;
                applyColorKeyCutout(active, opts, fabricRef.current);
                showToast('Color-key cutout applied');
              }}
              onApplyElementAnimation={handleApplyElementAnimation}
              onUpdateMotionConfig={handleUpdateMotionConfig}
              onDelete={handleDeleteSelected}
              canvasBackground={canvasBackground}
              onSetCanvasBackground={handleSetCanvasBackground}
              onSetCanvasGradient={handleSetCanvasGradient}
              canvasSize={canvasSize}
              onResizeCanvas={handleResizeCanvas}
              layers={layers}
              onSelectLayer={handleSelectLayer}
              onToggleLayerVisibility={handleToggleLayerVisibility}
              onToggleLayerLock={handleToggleLayerLock}
              onMoveLayer={handleMoveLayer}
              onDeleteLayer={handleDeleteLayer}
            />
          )}
        </main>
      </div>

      <CanvasContextMenu
        menu={contextMenu}
        hasSelection={Boolean(selection)}
        hasClipboard={Boolean(clipboardRef.current)}
        onClose={() => setContextMenu(null)}
        onCopy={handleCopySelected}
        onPaste={handlePasteClipboard}
        onDuplicate={handleDuplicateSelected}
        onArrange={handleArrange}
        onCenterBoth={() => {
          handleAlignCanvas('centerH');
          handleAlignCanvas('centerV');
        }}
        onToggleLock={handleToggleLock}
        onDelete={handleDeleteSelected}
      />

      <GridSorterModal
        isOpen={gridViewOpen}
        onClose={() => setGridViewOpen(false)}
        pages={pages}
        currentPageIndex={currentPageIdx}
        onSelectPage={handleSelectPage}
        onAddPage={handleAddPage}
        onDuplicatePage={handleDuplicatePage}
        onDeletePage={handleDeletePage}
      />

      <PresentOverlay
        isOpen={presentOpen}
        onClose={() => setPresentOpen(false)}
        pages={pages}
        initialIndex={currentPageIdx}
        title={title}
      />

      <ExportModal
        isOpen={exportOpen}
        onClose={() => setExportOpen(false)}
        title={title}
        canvasSize={canvasSize}
        onExportImage={(opts) => {
          exportCanvasImage(fabricRef.current, { ...opts, title, logicalWidth: canvasSize.width, logicalHeight: canvasSize.height });
          showToast(`Exported ${opts.format.toUpperCase()}`);
        }}
        onExportVideo={handleExportVideo}
        onExportJson={() => {
          const syncedPages = pages.map((p, i) => (i === currentPageIdx ? { ...p, data: serializeCanvas() } : p));
          exportProjectFile({ title, width: canvasSize.width, height: canvasSize.height, pages: syncedPages });
          showToast('Exported project JSON');
        }}
      />

      <ShareModal isOpen={shareOpen} onClose={() => setShareOpen(false)} title={title} pagesCount={pages.length} canvasSize={canvasSize} onCopyLink={() => showToast('Share link copied')} />

      <ShortcutsModal isOpen={shortcutsOpen} onClose={() => setShortcutsOpen(false)} />

      <Toast message={toastMsg} />
    </div>
  );
}
