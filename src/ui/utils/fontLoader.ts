const loadedFamilies = new Set<string>();
const pendingLoads = new Map<string, Promise<boolean>>();

export async function loadFontFileIntoDocument(family: string, filePath?: string): Promise<boolean> {
  if (!filePath || !family) return false;
  const key = family.toLowerCase();

  if (loadedFamilies.has(key)) {
    return true;
  }

  const existing = pendingLoads.get(key);
  if (existing) {
    return existing;
  }

  const task = (async () => {
    try {
      for (const fontFace of document.fonts) {
        if (fontFace.family.replace(/['"]/g, '').toLowerCase() === key && fontFace.status === 'loaded') {
          loadedFamilies.add(key);
          return true;
        }
      }

      const normalized = filePath.replace(/\\/g, '/').replace(/^\/+/, '');
      const encodedPath = normalized
        .split('/')
        .map((seg, idx) => (idx === 0 && /^[a-zA-Z]:$/.test(seg) ? seg : encodeURIComponent(seg)))
        .join('/');
      const fontUrl = `font-file://local/${encodedPath}`;
      const fontFace = new FontFace(family, `url("${fontUrl}")`);
      const loaded = await fontFace.load();
      document.fonts.add(loaded);
      loadedFamilies.add(key);
      return true;
    } catch (err) {
      console.warn(`[FontLoader] Dynamic FontFace load warning for "${family}":`, err);
      return false;
    } finally {
      pendingLoads.delete(key);
    }
  })();

  pendingLoads.set(key, task);
  return task;
}
