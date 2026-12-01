import fs from 'fs';
import path from 'path';
import { execFile } from 'child_process';
import { promisify } from 'util';
import opentype from 'opentype.js';
import { FontMetadata } from '../types';

const execFileAsync = promisify(execFile);

export class FontInstaller {
  private userFontsDir: string;

  constructor() {
    this.userFontsDir = path.join(
      process.env.LOCALAPPDATA || path.join(process.env.USERPROFILE || 'C:\\Users\\Default', 'AppData', 'Local'),
      'Microsoft',
      'Windows',
      'Fonts'
    );
  }

  public async installFont(sourcePath: string): Promise<{ success: boolean; font?: FontMetadata; error?: string }> {
    try {
      if (!fs.existsSync(sourcePath)) {
        return { success: false, error: 'Font file does not exist.' };
      }

      const ext = path.extname(sourcePath).toLowerCase();
      if (!['.ttf', '.otf', '.ttc'].includes(ext)) {
        return { success: false, error: 'Unsupported format. AstriaxFontzz supports .ttf, .otf, and .ttc.' };
      }

      // Read font details with opentype
      let family = path.basename(sourcePath, ext);
      let style = 'Regular';
      let weight = 400;

      try {
        const buffer = await fs.promises.readFile(sourcePath);
        const arrayBuffer = buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength);
        const parsed = opentype.parse(arrayBuffer);

        if (parsed.names?.fontFamily) {
          const famObj = parsed.names.fontFamily;
          family = famObj.en || famObj[Object.keys(famObj)[0]] || family;
        }
        if (parsed.names?.fontSubfamily) {
          const subObj = parsed.names.fontSubfamily;
          style = subObj.en || subObj[Object.keys(subObj)[0]] || style;
        }
        if (parsed.tables?.os2?.usWeightClass) {
          weight = parsed.tables.os2.usWeightClass;
        }
      } catch (e) {
        console.warn('[FontInstaller] Opentype parse warning, using fallback name:', e);
      }

      // Sanitize font family and style strings (strip newlines, quotes)
      family = family.replace(/["\r\n]/g, '').trim();
      style = style.replace(/["\r\n]/g, '').trim();

      // Ensure user fonts directory exists
      if (!fs.existsSync(this.userFontsDir)) {
        fs.mkdirSync(this.userFontsDir, { recursive: true });
      }

      const safeBaseName = path.basename(sourcePath).replace(/[^\w\s.-]/gi, '_');
      const destinationPath = path.join(this.userFontsDir, safeBaseName);

      // Copy font file to Windows User Fonts directory
      await fs.promises.copyFile(sourcePath, destinationPath);

      // Register font in Windows Registry for Current User using execFile (NO shell interpolation)
      const fontFormatLabel = ext === '.otf' ? 'OpenType' : 'TrueType';
      const regValueName = `${family} ${style !== 'Regular' ? style : ''} (${fontFormatLabel})`.trim();

      await execFileAsync('reg.exe', [
        'add',
        'HKCU\\Software\\Microsoft\\Windows NT\\CurrentVersion\\Fonts',
        '/v',
        regValueName,
        '/t',
        'REG_SZ',
        '/d',
        destinationPath,
        '/f'
      ]);

      // Call Windows API via safe PowerShell arguments (param block avoids any string injection)
      const psScript = `
        param([string]$fontPath)
        $code = @'
        using System;
        using System.Runtime.InteropServices;
        public class FontManager {
          [DllImport("gdi32.dll", SetLastError = true, CharSet = CharSet.Auto)]
          public static extern int AddFontResource(string lpFileName);
          [DllImport("user32.dll", SetLastError = true)]
          public static extern int SendMessage(IntPtr hWnd, uint Msg, IntPtr wParam, IntPtr lParam);
          public const uint WM_FONTCHANGE = 0x001D;
          public static void Refresh(string path) {
            AddFontResource(path);
            SendMessage((IntPtr)0xffff, WM_FONTCHANGE, IntPtr.Zero, IntPtr.Zero);
          }
        }
'@
        Add-Type -TypeDefinition $code -ErrorAction SilentlyContinue
        [FontManager]::Refresh($fontPath)
      `;

      try {
        await execFileAsync('powershell.exe', [
          '-NoProfile',
          '-ExecutionPolicy',
          'Bypass',
          '-Command',
          psScript,
          '-fontPath',
          destinationPath
        ]);
      } catch (psErr) {
        console.warn('[FontInstaller] PowerShell font broadcast notification warning:', psErr);
      }

      const stats = await fs.promises.stat(destinationPath);
      const newFont: FontMetadata = {
        id: `installed-${family.toLowerCase().replace(/[^a-z0-9]/g, '-')}-${Date.now()}`,
        family,
        fullName: `${family} ${style}`.trim(),
        style,
        weight,
        format: fontFormatLabel as any,
        category: 'Display',
        path: destinationPath,
        isSystem: true,
        fileSize: stats.size
      };

      return { success: true, font: newFont };
    } catch (err: any) {
      console.error('[FontInstaller] Failed to install font:', err);
      return { success: false, error: err?.message || 'Unknown error during font installation.' };
    }
  }

  public async openWindowsFontsDirectory(): Promise<void> {
    try {
      await execFileAsync('explorer.exe', ['shell:fonts']);
    } catch (err) {
      console.error('[FontInstaller] Failed to open Windows Fonts directory:', err);
    }
  }

  public async uninstallFont(fontPath: string, fontName: string): Promise<{ success: boolean; error?: string }> {
    try {
      const cleanFontName = fontName.replace(/["\r\n]/g, '').trim();

      // 1. Release GDI lock via RemoveFontResource before unlinking
      const psRemoveScript = `
        param([string]$path)
        $code = @'
        using System;
        using System.Runtime.InteropServices;
        public class FontUninstaller {
          [DllImport("gdi32.dll", SetLastError = true, CharSet = CharSet.Auto)]
          public static extern int RemoveFontResource(string lpFileName);
          [DllImport("user32.dll", SetLastError = true)]
          public static extern int SendMessage(IntPtr hWnd, uint Msg, IntPtr wParam, IntPtr lParam);
          public const uint WM_FONTCHANGE = 0x001D;
          public static void Remove(string path) {
            RemoveFontResource(path);
            SendMessage((IntPtr)0xffff, WM_FONTCHANGE, IntPtr.Zero, IntPtr.Zero);
          }
        }
'@
        Add-Type -TypeDefinition $code -ErrorAction SilentlyContinue
        [FontUninstaller]::Remove($path)
      `;

      try {
        await execFileAsync('powershell.exe', [
          '-NoProfile',
          '-ExecutionPolicy',
          'Bypass',
          '-Command',
          psRemoveScript,
          '-path',
          fontPath
        ]);
      } catch (e) {
        console.warn('[FontInstaller] RemoveFontResource notice:', e);
      }

      // 2. Safely remove file
      if (fs.existsSync(fontPath)) {
        await fs.promises.unlink(fontPath);
      }

      // 3. Remove registry entries safely (try both formats and names)
      const possibleRegNames = [
        `${cleanFontName} (TrueType)`,
        `${cleanFontName} (OpenType)`,
        `${cleanFontName} Regular (TrueType)`,
        `${cleanFontName} Regular (OpenType)`
      ];

      for (const regVal of possibleRegNames) {
        try {
          await execFileAsync('reg.exe', [
            'delete',
            'HKCU\\Software\\Microsoft\\Windows NT\\CurrentVersion\\Fonts',
            '/v',
            regVal,
            '/f'
          ]);
        } catch {
          // Key may not exist, continue
        }
      }

      return { success: true };
    } catch (err: any) {
      return { success: false, error: err?.message || 'Failed to uninstall font.' };
    }
  }
}
