import { app, BrowserWindow, ipcMain, protocol, net } from 'electron';
import path from 'path';
import url from 'url';
import fs from 'fs';
import { Database } from './database';
import { FontScanner } from './fontScanner';
import { FontInstaller } from './fontInstaller';
import { ExportHandler } from './exportHandler';
import { ProjectData } from '../types';

let mainWindow: BrowserWindow | null = null;
let database: Database;
let fontScanner: FontScanner;
let fontInstaller: FontInstaller;
let exportHandler: ExportHandler;

// Register custom protocol for loading local font files safely
protocol.registerSchemesAsPrivileged([
  {
    scheme: 'font-file',
    privileges: {
      standard: true,
      secure: true,
      supportFetchAPI: true,
      bypassCSP: true,
      corsEnabled: true
    }
  }
]);

const gotTheLock = app.requestSingleInstanceLock();
if (!gotTheLock) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.focus();
    }
  });

  app.whenReady().then(async () => {
    // Custom font-file protocol handler
    protocol.handle('font-file', (request) => {
      try {
        const parsed = new URL(request.url);
        let filePath = decodeURIComponent(parsed.pathname);
        // Handle both font-file://local/C:/... and legacy font-file://C:/...
        if (parsed.hostname && parsed.hostname.toLowerCase() !== 'local' && /^[a-zA-Z]$/.test(parsed.hostname)) {
          filePath = `${parsed.hostname.toUpperCase()}:${filePath}`;
        } else if (process.platform === 'win32' && /^\/[a-zA-Z]:/.test(filePath)) {
          filePath = filePath.substring(1);
        }

        const ext = path.extname(filePath).toLowerCase();
        const allowedExtensions = ['.ttf', '.otf', '.woff', '.woff2', '.ttc'];
        if (!allowedExtensions.includes(ext)) {
          return new Response('Access denied: not an allowed font format', { status: 403 });
        }

        const normalized = path.normalize(filePath);
        if (fs.existsSync(normalized)) {
          return net.fetch(url.pathToFileURL(normalized).toString());
        }
      } catch (err) {
        console.error('[FontProtocol] Error handling font-file:', err);
      }
      return new Response('Font not found', { status: 404 });
    });

    database = new Database();
    const bundledFontsDir = app.isPackaged
      ? path.join(process.resourcesPath, 'fonts')
      : path.join(app.getAppPath(), 'assets', 'fonts');
    fontScanner = new FontScanner(path.join(app.getPath('userData'), 'AstriaxFontzz'), bundledFontsDir);
    fontInstaller = new FontInstaller();
    exportHandler = new ExportHandler();

    createMainWindow();

    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) {
        createMainWindow();
      }
    });
  });
}

function createMainWindow(): void {
  mainWindow = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 1100,
    minHeight: 700,
    frame: false,
    titleBarStyle: 'hidden',
    backgroundColor: '#07090e',
    show: false,
    icon: path.join(app.getAppPath(), 'assets', 'branding', 'icon.png'),
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: false,
      webSecurity: true
    }
  });

  mainWindow.once('ready-to-show', () => {
    if (mainWindow) {
      mainWindow.show();
      mainWindow.focus();
    }
  });

  mainWindow.on('maximize', () => {
    mainWindow?.webContents.send('window:maximize-change', true);
  });

  mainWindow.on('unmaximize', () => {
    mainWindow?.webContents.send('window:maximize-change', false);
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });

  // Determine whether to load dev server or built bundle
  const isDev = process.env.NODE_ENV === 'development' || !app.isPackaged;
  if (isDev && process.env.VITE_DEV_SERVER_URL) {
    mainWindow.loadURL(process.env.VITE_DEV_SERVER_URL);
  } else {
    const indexPath = path.join(__dirname, '../renderer/index.html');
    mainWindow.loadFile(indexPath);
  }
}

// Window control IPC
ipcMain.on('window:minimize', () => {
  mainWindow?.minimize();
});

ipcMain.on('window:maximize', () => {
  if (mainWindow?.isMaximized()) {
    mainWindow.unmaximize();
  } else {
    mainWindow?.maximize();
  }
});

ipcMain.on('window:close', () => {
  mainWindow?.close();
});

ipcMain.handle('window:isMaximized', () => {
  return mainWindow?.isMaximized() ?? false;
});

// Font scanning IPC
ipcMain.handle('fonts:scan', async () => {
  return await fontScanner.scanFonts((count) => {
    mainWindow?.webContents.send('fonts:scan-progress', count);
  });
});

ipcMain.handle('fonts:getCached', () => {
  return fontScanner.getCachedFonts();
});

ipcMain.handle('fonts:install', async (_, filePath: string) => {
  const result = await fontInstaller.installFont(filePath);
  if (result.success && result.font) {
    // Re-scan or inject into cache
    fontScanner.scanFonts();
  }
  return result;
});

ipcMain.handle('fonts:uninstall', async (_, filePath: string, fontName: string) => {
  const result = await fontInstaller.uninstallFont(filePath, fontName);
  if (result.success) {
    fontScanner.scanFonts();
  }
  return result;
});

ipcMain.handle('fonts:openFolder', async () => {
  return await fontInstaller.openWindowsFontsDirectory();
});

ipcMain.handle('fonts:pickFile', async () => {
  if (!mainWindow) return { success: false };
  return await exportHandler.pickFontFileDialog(mainWindow);
});

ipcMain.handle('fonts:readDetails', async (_, filePath: string) => {
  return await fontScanner.readFontFileQuick(filePath);
});

// Store & Database IPC
ipcMain.handle('store:get', () => {
  return database.getData();
});

ipcMain.handle('store:update', (_, partial) => {
  return database.updateData(partial);
});

ipcMain.handle('store:toggleFavorite', (_, fontId: string) => {
  return database.toggleFavorite(fontId);
});

ipcMain.handle('store:addRecentFont', (_, fontId: string) => {
  return database.addRecentFont(fontId);
});

ipcMain.handle('store:setAutoSave', (_, project: ProjectData | null) => {
  database.setAutoSaveProject(project);
});

// Export & Project IPC
ipcMain.handle('export:file', async (_, data, defaultFilename, format) => {
  if (!mainWindow) return { success: false, error: 'Window not available' };
  const store = database.getData();
  const result = await exportHandler.exportFile(
    mainWindow,
    data,
    defaultFilename,
    format,
    store.lastExportDir
  );
  if (result.success && result.filePath) {
    database.updateData({ lastExportDir: path.dirname(result.filePath) });
  }
  return result;
});

ipcMain.handle('project:save', async (_, project: ProjectData) => {
  if (!mainWindow) return { success: false, error: 'Window not available' };
  const store = database.getData();
  const result = await exportHandler.saveProjectDialog(mainWindow, project, store.lastExportDir);
  if (result.success && result.filePath) {
    database.updateData({ lastExportDir: path.dirname(result.filePath) });
  }
  return result;
});

ipcMain.handle('project:open', async () => {
  if (!mainWindow) return { success: false, error: 'Window not available' };
  return await exportHandler.openProjectDialog(mainWindow);
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
