import fs from 'fs';
import path from 'path';
import { exec } from 'child_process';
import { promisify } from 'util';
import opentype from 'opentype.js';
import { FontCategory, FontFormat, FontMetadata } from '../types';

const execAsync = promisify(exec);

// Curated creative starter fonts so user immediately has great styles out of the box
const CURATED_FONTS: FontMetadata[] = [
  {
    id: 'font-inter',
    family: 'Inter',
    fullName: 'Inter Variable',
    style: 'Regular',
    weight: 400,
    format: 'WebFont',
    category: 'Sans Serif',
    isSystem: true
  },
  {
    id: 'font-orbitron',
    family: 'Orbitron',
    fullName: 'Orbitron Futuristic',
    style: 'Bold',
    weight: 700,
    format: 'WebFont',
    category: 'Display',
    isSystem: true
  },
  {
    id: 'font-space-grotesk',
    family: 'Space Grotesk',
    fullName: 'Space Grotesk Modern',
    style: 'Bold',
    weight: 700,
    format: 'WebFont',
    category: 'Sans Serif',
    isSystem: true
  },
  {
    id: 'font-cinzel',
    family: 'Cinzel',
    fullName: 'Cinzel Classic Roman',
    style: 'Bold',
    weight: 700,
    format: 'WebFont',
    category: 'Serif',
    isSystem: true
  },
  {
    id: 'font-syne',
    family: 'Syne',
    fullName: 'Syne Extra Bold',
    style: 'ExtraBold',
    weight: 800,
    format: 'WebFont',
    category: 'Display',
    isSystem: true
  },
  {
    id: 'font-permanent-marker',
    family: 'Permanent Marker',
    fullName: 'Permanent Marker Brush',
    style: 'Regular',
    weight: 400,
    format: 'WebFont',
    category: 'Handwritten',
    isSystem: true
  },
  {
    id: 'font-jetbrains-mono',
    family: 'JetBrains Mono',
    fullName: 'JetBrains Mono Code',
    style: 'Regular',
    weight: 400,
    format: 'WebFont',
    category: 'Monospace',
    isSystem: true
  },
  {
    id: 'font-playfair-display',
    family: 'Playfair Display',
    fullName: 'Playfair Display Editorial',
    style: 'Bold Italic',
    weight: 700,
    format: 'WebFont',
    category: 'Serif',
    isSystem: true
  },
  {
    id: 'font-segoe-ui',
    family: 'Segoe UI',
    fullName: 'Segoe UI Windows Native',
    style: 'Regular',
    weight: 400,
    format: 'System',
    category: 'Sans Serif',
    isSystem: true
  },
  {
    id: 'font-arial',
    family: 'Arial',
    fullName: 'Arial Standard',
    style: 'Regular',
    weight: 400,
    format: 'TrueType',
    category: 'Sans Serif',
    isSystem: true
  },
  {
    id: 'font-consolas',
    family: 'Consolas',
    fullName: 'Consolas Terminal',
    style: 'Regular',
    weight: 400,
    format: 'TrueType',
    category: 'Monospace',
    isSystem: true
  },
  {
    id: 'font-impact',
    family: 'Impact',
    fullName: 'Impact Poster',
    style: 'Regular',
    weight: 900,
    format: 'TrueType',
    category: 'Display',
    isSystem: true
  },
  {
    id: 'font-georgia',
    family: 'Georgia',
    fullName: 'Georgia Elegant Serif',
    style: 'Regular',
    weight: 400,
    format: 'TrueType',
    category: 'Serif',
    isSystem: true
  },
  {
    id: 'font-segoe-ui-symbol',
    family: 'Segoe UI Symbol',
    fullName: 'Segoe UI Symbol Glyph Set',
    style: 'Regular',
    weight: 400,
    format: 'System',
    category: 'Symbols',
    isSystem: true
  }
];

export class FontScanner {
  private cachePath: string;
  private bundledFontsDir: string;
  private isScanning: boolean = false;
  private cachedFonts: FontMetadata[] = [];

  constructor(userDataDir: string, bundledFontsDir?: string) {
    this.cachePath = path.join(userDataDir, 'fonts_cache.json');
    this.bundledFontsDir = bundledFontsDir || path.join(process.cwd(), 'assets', 'fonts');
    this.loadCache();
  }

  private loadBundledFonts(): FontMetadata[] {
    const bundled: FontMetadata[] = [];
    const manifestPath = path.join(this.bundledFontsDir, 'manifest.json');
    try {
      if (fs.existsSync(manifestPath)) {
        const raw = fs.readFileSync(manifestPath, 'utf-8');
        const entries = JSON.parse(raw);
        if (Array.isArray(entries)) {
          for (const entry of entries) {
            const fullPath = path.join(this.bundledFontsDir, entry.fileName);
            if (!fs.existsSync(fullPath)) continue;
            const weight = entry.weight || 400;
            const style = weight >= 800 ? 'ExtraBold' : weight >= 700 ? 'Bold' : 'Regular';
            bundled.push({
              id: `bundled-${entry.family.toLowerCase().replace(/[^a-z0-9]/g, '-')}`,
              family: entry.family,
              fullName: `${entry.family} ${style}`,
              style,
              weight,
              format: 'TrueType',
              category: entry.category || 'Display',
              path: fullPath,
              isSystem: false,
              fileSize: entry.fileSize
            });
          }
        }
      }
    } catch (err) {
      console.warn('[FontScanner] Failed reading bundled font manifest:', err);
    }
    return bundled;
  }

  private loadCache(): void {
    const bundled = this.loadBundledFonts();
    const initialMap = new Map<string, FontMetadata>();

    for (const f of CURATED_FONTS) {
      initialMap.set(f.family.toLowerCase(), f);
    }
    for (const f of bundled) {
      initialMap.set(f.family.toLowerCase(), f);
    }

    try {
      if (fs.existsSync(this.cachePath)) {
        const raw = fs.readFileSync(this.cachePath, 'utf-8');
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          for (const f of parsed) {
            const key = f.family.toLowerCase();
            if (!initialMap.has(key)) {
              initialMap.set(key, f);
            }
          }
        }
      }
    } catch (err) {
      console.warn('[FontScanner] Could not load font cache:', err);
    }

    this.cachedFonts = Array.from(initialMap.values()).sort((a, b) =>
      a.family.localeCompare(b.family)
    );
  }

  private saveCache(): void {
    try {
      const dir = path.dirname(this.cachePath);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      fs.writeFileSync(this.cachePath, JSON.stringify(this.cachedFonts, null, 2), 'utf-8');
    } catch (err) {
      console.error('[FontScanner] Failed to save font cache:', err);
    }
  }

  public getCachedFonts(): FontMetadata[] {
    return this.cachedFonts;
  }

  public async scanFonts(onProgress?: (count: number) => void): Promise<FontMetadata[]> {
    if (this.isScanning) {
      return this.cachedFonts;
    }

    this.isScanning = true;
    const fontMap = new Map<string, FontMetadata>();
    const bundledKeys = new Set<string>();

    // Start with curated starter fonts
    for (const font of CURATED_FONTS) {
      fontMap.set(font.family.toLowerCase(), font);
    }

    // Load all bundled offline creative fonts (76+ TTF fonts)
    const bundledFonts = this.loadBundledFonts();
    for (const font of bundledFonts) {
      const key = font.family.toLowerCase();
      fontMap.set(key, font);
      bundledKeys.add(key);
    }
    if (onProgress) onProgress(fontMap.size);

    try {
      // 1. Scan Windows Registry for installed fonts
      const registryFonts = await this.scanRegistry();
      for (const f of registryFonts) {
        const key = f.family.toLowerCase();
        if (!bundledKeys.has(key)) {
          fontMap.set(key, f);
        }
      }
      if (onProgress) onProgress(fontMap.size);

      // 2. Scan %LOCALAPPDATA%\Microsoft\Windows\Fonts and C:\Windows\Fonts
      const diskFonts = await this.scanDirectories();
      for (const f of diskFonts) {
        const key = f.family.toLowerCase();
        if (bundledKeys.has(key)) continue;
        if (!fontMap.has(key) || (f.path && !fontMap.get(key)?.path)) {
          fontMap.set(key, f);
        }
      }
      if (onProgress) onProgress(fontMap.size);

      this.cachedFonts = Array.from(fontMap.values()).sort((a, b) =>
        a.family.localeCompare(b.family)
      );
      this.saveCache();
    } catch (err) {
      console.error('[FontScanner] Error during font scanning:', err);
    } finally {
      this.isScanning = false;
    }

    return this.cachedFonts;
  }

  private async scanRegistry(): Promise<FontMetadata[]> {
    const results: FontMetadata[] = [];
    const keys = [
      'HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Fonts',
      'HKCU\\Software\\Microsoft\\Windows NT\\CurrentVersion\\Fonts'
    ];

    const systemFontsDir = path.join(process.env.WINDIR || 'C:\\Windows', 'Fonts');
    const userFontsDir = path.join(
      process.env.LOCALAPPDATA || '',
      'Microsoft',
      'Windows',
      'Fonts'
    );

    for (const regKey of keys) {
      try {
        const { stdout } = await execAsync(`reg query "${regKey}"`);
        const lines = stdout.split('\r\n');

        for (const line of lines) {
          const match = line.trim().match(/^(.+?)\s+REG_SZ\s+(.+)$/i);
          if (!match) continue;

          const rawName = match[1].trim();
          const fileName = match[2].trim();

          // Parse name and format, e.g. "Arial Bold (TrueType)" -> name: "Arial Bold", format: "TrueType"
          const formatMatch = rawName.match(/\((TrueType|OpenType|PostScript)\)$/i);
          const format: FontFormat = formatMatch
            ? (formatMatch[1] === 'TrueType' ? 'TrueType' : 'OpenType')
            : 'TrueType';

          const cleanName = rawName.replace(/\((TrueType|OpenType|PostScript)\)$/i, '').trim();

          // Resolve full path
          let fontPath: string | undefined;
          if (path.isAbsolute(fileName)) {
            fontPath = fileName;
          } else if (regKey.startsWith('HKCU') && fs.existsSync(path.join(userFontsDir, fileName))) {
            fontPath = path.join(userFontsDir, fileName);
          } else if (fs.existsSync(path.join(systemFontsDir, fileName))) {
            fontPath = path.join(systemFontsDir, fileName);
          }

          const { family, style, weight } = this.parseFamilyAndStyle(cleanName);
          const category = this.categorizeFont(family, style);

          const id = `font-${family.toLowerCase().replace(/[^a-z0-9]/g, '-')}-${style.toLowerCase().replace(/[^a-z0-9]/g, '-')}`;

          results.push({
            id,
            family,
            fullName: cleanName,
            style,
            weight,
            format,
            category,
            path: fontPath,
            isSystem: true
          });
        }
      } catch (err) {
        // Registry key might not exist or permissions issue, continue gracefully
      }
    }

    return results;
  }

  private async scanDirectories(): Promise<FontMetadata[]> {
    const results: FontMetadata[] = [];
    const dirs = [
      path.join(process.env.WINDIR || 'C:\\Windows', 'Fonts'),
      path.join(process.env.LOCALAPPDATA || '', 'Microsoft', 'Windows', 'Fonts'),
      this.bundledFontsDir
    ];

    for (const dir of dirs) {
      if (!fs.existsSync(dir)) continue;

      try {
        const files = await fs.promises.readdir(dir);
        const targetFiles = files.filter(f => /\.(ttf|otf|ttc)$/i.test(f));

        for (const file of targetFiles) {
          const filePath = path.join(dir, file);
          try {
            const fontMeta = await this.readFontFileQuick(filePath);
            if (fontMeta) {
              results.push(fontMeta);
            }
          } catch {
            // Ignore corrupted or unreadable font files
          }
        }
      } catch (err) {
        console.warn(`[FontScanner] Error reading directory ${dir}:`, err);
      }
    }

    return results;
  }

  public async readFontFileQuick(filePath: string): Promise<FontMetadata | null> {
    try {
      const ext = path.extname(filePath).toLowerCase();
      const stats = await fs.promises.stat(filePath);

      let family = path.basename(filePath, ext);
      let style = 'Regular';
      let weight = 400;

      // Try reading with opentype.js
      try {
        const buffer = await fs.promises.readFile(filePath);
        const arrayBuffer = buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength);
        const font = opentype.parse(arrayBuffer);

        if (font.names && font.names.fontFamily) {
          const famObj = font.names.fontFamily;
          family = famObj.en || famObj[Object.keys(famObj)[0]] || family;
        }
        if (font.names && font.names.fontSubfamily) {
          const subObj = font.names.fontSubfamily;
          style = subObj.en || subObj[Object.keys(subObj)[0]] || style;
        }
        if (font.tables?.os2?.usWeightClass) {
          weight = font.tables.os2.usWeightClass;
        }
      } catch {
        // Fallback to name parsing if opentype fails
        const parsed = this.parseFamilyAndStyle(family);
        family = parsed.family;
        style = parsed.style;
        weight = parsed.weight;
      }

      const format: FontFormat = ext === '.otf' ? 'OpenType' : ext === '.ttc' ? 'TrueType Collection' : 'TrueType';
      const category = this.categorizeFont(family, style);
      const id = `local-${family.toLowerCase().replace(/[^a-z0-9]/g, '-')}-${style.toLowerCase().replace(/[^a-z0-9]/g, '-')}`;

      return {
        id,
        family,
        fullName: `${family} ${style}`.trim(),
        style,
        weight,
        format,
        category,
        path: filePath,
        isSystem: filePath.toLowerCase().includes('windows'),
        fileSize: stats.size
      };
    } catch {
      return null;
    }
  }

  private parseFamilyAndStyle(rawName: string): { family: string; style: string; weight: number } {
    let family = rawName;
    let style = 'Regular';
    let weight = 400;

    const styles = [
      { name: 'ExtraBold', weight: 800, regex: /\b(Extra\s*Bold|Ultra\s*Bold)\b/i },
      { name: 'SemiBold', weight: 600, regex: /\b(Semi\s*Bold|Demi\s*Bold)\b/i },
      { name: 'Bold', weight: 700, regex: /\bBold\b/i },
      { name: 'Black', weight: 900, regex: /\b(Black|Heavy)\b/i },
      { name: 'ExtraLight', weight: 200, regex: /\b(Extra\s*Light|Ultra\s*Light)\b/i },
      { name: 'Light', weight: 300, regex: /\bLight\b/i },
      { name: 'Thin', weight: 100, regex: /\bThin\b/i },
      { name: 'Medium', weight: 500, regex: /\bMedium\b/i },
      { name: 'Italic', weight: 400, regex: /\b(Italic|Oblique)\b/i },
      { name: 'Regular', weight: 400, regex: /\bRegular\b/i }
    ];

    for (const s of styles) {
      if (s.regex.test(family)) {
        style = s.name;
        weight = s.weight;
        family = family.replace(s.regex, '').trim();
        break;
      }
    }

    if (!family) family = rawName;

    return { family, style, weight };
  }

  private categorizeFont(family: string, style: string): FontCategory {
    const combined = `${family} ${style}`.toLowerCase();

    if (/mono|code|console|courier|terminal/i.test(combined)) {
      return 'Monospace';
    }
    if (/symbol|wingdings|webdings|emoji|dingbat|math/i.test(combined)) {
      return 'Symbols';
    }
    if (/serif|roman|times|garamond|baskerville|georgia|minion|cinzel|playfair/i.test(combined)) {
      return 'Serif';
    }
    if (/script|hand|brush|pen|marker|comic|calligraph/i.test(combined)) {
      return 'Handwritten';
    }
    if (/fraktur|unifraktur|creep|nosifer|metal|pirat|glitch|medieval|uncial|decorative|eater|shojumaru|reggae|monoton|shade|inline/i.test(combined)) {
      return 'Decorative';
    }
    if (/black|heavy|impact|poster|orbitron|syne|futura|stencil|gothic|bebas|bungee|anton|bangers|audiowide|russo|silkscreen/i.test(combined)) {
      return 'Display';
    }
    return 'Sans Serif';
  }
}
