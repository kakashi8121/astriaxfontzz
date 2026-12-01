import { contextBridge, ipcRenderer } from 'electron';
import { FontMetadata, ProjectData, UserSettings } from '../types';
import { AppStoreData } from './database';

export interface AstriaxApi {
  // Window controls
  minimizeWindow: () => void;
  maximizeWindow: () => void;
  closeWindow: () => void;
  isWindowMaximized: () => Promise<boolean>;

  // Font operations
  scanFonts: () => Promise<FontMetadata[]>;
  getCachedFonts: () => Promise<FontMetadata[]>;
  installFont: (filePath: string) => Promise<{ success: boolean; font?: FontMetadata; error?: string }>;
  uninstallFont: (filePath: string, fontName: string) => Promise<{ success: boolean; error?: string }>;
  openFontsFolder: () => Promise<void>;
  pickFontFile: () => Promise<{ success: boolean; filePath?: string }>;
  readFontDetails: (filePath: string) => Promise<FontMetadata | null>;

  // Storage
  getStore: () => Promise<AppStoreData>;
  updateStore: (partial: Partial<AppStoreData>) => Promise<AppStoreData>;
  toggleFavorite: (fontId: string) => Promise<string[]>;
  addRecentFont: (fontId: string) => Promise<string[]>;
  setAutoSave: (project: ProjectData | null) => Promise<void>;

  // Export & Project
  exportFile: (
    data: string | Buffer | Uint8Array,
    defaultFilename: string,
    format: 'png' | 'jpg' | 'svg' | 'pdf'
  ) => Promise<{ success: boolean; filePath?: string; error?: string }>;
  saveProject: (project: ProjectData) => Promise<{ success: boolean; filePath?: string; error?: string }>;
  openProject: () => Promise<{ success: boolean; project?: ProjectData; filePath?: string; error?: string }>;

  // Listeners
  onFontScanProgress: (callback: (count: number) => void) => () => void;
  onWindowMaximizeChange: (callback: (isMaximized: boolean) => void) => () => void;
}

const api: AstriaxApi = {
  minimizeWindow: () => ipcRenderer.send('window:minimize'),
  maximizeWindow: () => ipcRenderer.send('window:maximize'),
  closeWindow: () => ipcRenderer.send('window:close'),
  isWindowMaximized: () => ipcRenderer.invoke('window:isMaximized'),

  scanFonts: () => ipcRenderer.invoke('fonts:scan'),
  getCachedFonts: () => ipcRenderer.invoke('fonts:getCached'),
  installFont: (filePath: string) => ipcRenderer.invoke('fonts:install', filePath),
  uninstallFont: (filePath: string, fontName: string) => ipcRenderer.invoke('fonts:uninstall', filePath, fontName),
  openFontsFolder: () => ipcRenderer.invoke('fonts:openFolder'),
  pickFontFile: () => ipcRenderer.invoke('fonts:pickFile'),
  readFontDetails: (filePath: string) => ipcRenderer.invoke('fonts:readDetails', filePath),

  getStore: () => ipcRenderer.invoke('store:get'),
  updateStore: (partial: Partial<AppStoreData>) => ipcRenderer.invoke('store:update', partial),
  toggleFavorite: (fontId: string) => ipcRenderer.invoke('store:toggleFavorite', fontId),
  addRecentFont: (fontId: string) => ipcRenderer.invoke('store:addRecentFont', fontId),
  setAutoSave: (project: ProjectData | null) => ipcRenderer.invoke('store:setAutoSave', project),

  exportFile: (data, defaultFilename, format) =>
    ipcRenderer.invoke('export:file', data, defaultFilename, format),
  saveProject: (project: ProjectData) => ipcRenderer.invoke('project:save', project),
  openProject: () => ipcRenderer.invoke('project:open'),

  onFontScanProgress: (callback) => {
    const subscription = (_: any, count: number) => callback(count);
    ipcRenderer.on('fonts:scan-progress', subscription);
    return () => ipcRenderer.removeListener('fonts:scan-progress', subscription);
  },
  onWindowMaximizeChange: (callback) => {
    const subscription = (_: any, isMaximized: boolean) => callback(isMaximized);
    ipcRenderer.on('window:maximize-change', subscription);
    return () => ipcRenderer.removeListener('window:maximize-change', subscription);
  }
};

contextBridge.exposeInMainWorld('astriaxApi', api);
