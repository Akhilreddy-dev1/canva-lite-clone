const PROJECTS_KEY = 'atelier_studio_projects_v1';
const BRAND_COLORS_KEY = 'atelier_brand_colors_v1';
const THEME_KEY = 'atelier_theme_v1';

export function loadSavedProjects() {
  try {
    const raw = localStorage.getItem(PROJECTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveProjectsList(projects) {
  try {
    localStorage.setItem(PROJECTS_KEY, JSON.stringify(projects.slice(0, 24)));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function loadCustomBrandColors() {
  try {
    const raw = localStorage.getItem(BRAND_COLORS_KEY);
    if (!raw) return ['#0f766e', '#141418', '#f4f1ea', '#e11d48', '#f59e0b', '#2563eb'];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length ? parsed : ['#0f766e', '#141418', '#f4f1ea'];
  } catch {
    return ['#0f766e', '#141418', '#f4f1ea', '#e11d48', '#f59e0b', '#2563eb'];
  }
}

export function saveCustomBrandColors(colors) {
  try {
    localStorage.setItem(BRAND_COLORS_KEY, JSON.stringify(colors));
  } catch {
    // Ignore
  }
}

export function loadTheme() {
  try {
    return localStorage.getItem(THEME_KEY) || 'light';
  } catch {
    return 'light';
  }
}

export function saveTheme(theme) {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Ignore
  }
}

export function createBlankPageJson(background = '#ffffff') {
  return JSON.stringify({
    version: '5.3.0',
    objects: [],
    background,
  });
}

export function parseImportedProject(rawText) {
  const parsed = JSON.parse(rawText);
  if (!parsed || typeof parsed !== 'object') {
    throw new Error('Invalid project file.');
  }

  const title = typeof parsed.title === 'string' && parsed.title.trim() ? parsed.title.trim() : 'Imported design';
  const width = Number(parsed.width) > 100 ? Number(parsed.width) : 900;
  const height = Number(parsed.height) > 100 ? Number(parsed.height) : 600;

  let pages = [];
  if (Array.isArray(parsed.pages) && parsed.pages.length > 0) {
    pages = parsed.pages.map((entry, idx) => {
      if (typeof entry === 'string') {
        return {
          id: `page-${Date.now()}-${idx + 1}`,
          label: `Page ${idx + 1}`,
          data: entry,
          thumbnail: '',
        };
      }
      return {
        id: entry.id || `page-${Date.now()}-${idx + 1}`,
        label: entry.label || `Page ${idx + 1}`,
        data: typeof entry.data === 'string' ? entry.data : JSON.stringify(entry.data || { objects: [], background: '#ffffff' }),
        thumbnail: entry.thumbnail || '',
      };
    });
  } else {
    pages = [
      {
        id: `page-${Date.now()}-1`,
        label: 'Page 1',
        data: createBlankPageJson('#ffffff'),
        thumbnail: '',
      },
    ];
  }

  return { title, width, height, pages };
}
