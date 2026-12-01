import { app } from 'electron';
import fs from 'fs';
import path from 'path';
import { FontCollection, StylePreset, UserSettings, ProjectData } from '../types';
import { DEFAULT_USER_SETTINGS } from '../core/defaultSettings';

export interface AppStoreData {
  favorites: string[];
  collections: FontCollection[];
  userPresets: StylePreset[];
  settings: UserSettings;
  recentFonts: string[];
  autoSavedProject: ProjectData | null;
  lastExportDir: string;
}

const DEFAULT_STORE: AppStoreData = {
  favorites: [],
  collections: [
    {
      id: 'gaming-fonts',
      name: 'Gaming Fonts',
      description: 'Futuristic and bold display fonts for game titles and streams',
      createdAt: Date.now(),
      fontIds: [],
      color: '#10b981'
    },
    {
      id: 'logo-fonts',
      name: 'Logo Fonts',
      description: 'Distinctive memorable fonts for branding and marks',
      createdAt: Date.now(),
      fontIds: [],
      color: '#00f2fe'
    },
    {
      id: 'anime-fonts',
      name: 'Anime & Manga',
      description: 'Dramatic stylized fonts with intense energy',
      createdAt: Date.now(),
      fontIds: [],
      color: '#f72585'
    },
    {
      id: 'luxury-fonts',
      name: 'Luxury & Editorial',
      description: 'High-end serif and high-contrast typography',
      createdAt: Date.now(),
      fontIds: [],
      color: '#ffaa00'
    }
  ],
  userPresets: [],
  settings: DEFAULT_USER_SETTINGS,
  recentFonts: [],
  autoSavedProject: null,
  lastExportDir: ''
};

export class Database {
  private dataDir: string;
  private filePath: string;
  private data: AppStoreData;

  constructor() {
    this.dataDir = path.join(app.getPath('userData'), 'AstriaxFontzz');
    this.filePath = path.join(this.dataDir, 'app_database.json');
    this.data = this.load();
  }

  private load(): AppStoreData {
    try {
      if (!fs.existsSync(this.dataDir)) {
        fs.mkdirSync(this.dataDir, { recursive: true });
      }

      if (fs.existsSync(this.filePath)) {
        const raw = fs.readFileSync(this.filePath, 'utf-8');
        const parsed = JSON.parse(raw);
        return {
          ...DEFAULT_STORE,
          ...parsed,
          settings: { ...DEFAULT_USER_SETTINGS, ...(parsed.settings || {}) }
        };
      }
    } catch (err) {
      console.error('[Database] Failed to load database, using defaults:', err);
    }
    return { ...DEFAULT_STORE };
  }

  public save(): void {
    try {
      if (!fs.existsSync(this.dataDir)) {
        fs.mkdirSync(this.dataDir, { recursive: true });
      }
      fs.writeFileSync(this.filePath, JSON.stringify(this.data, null, 2), 'utf-8');
    } catch (err) {
      console.error('[Database] Failed to save database:', err);
    }
  }

  public getData(): AppStoreData {
    return this.data;
  }

  public updateData(partial: Partial<AppStoreData>): AppStoreData {
    this.data = { ...this.data, ...partial };
    this.save();
    return this.data;
  }

  public toggleFavorite(fontId: string): string[] {
    const set = new Set(this.data.favorites);
    if (set.has(fontId)) {
      set.delete(fontId);
    } else {
      set.add(fontId);
    }
    this.data.favorites = Array.from(set);
    this.save();
    return this.data.favorites;
  }

  public addRecentFont(fontId: string): string[] {
    const filtered = this.data.recentFonts.filter(id => id !== fontId);
    this.data.recentFonts = [fontId, ...filtered].slice(0, 25);
    this.save();
    return this.data.recentFonts;
  }

  public setAutoSaveProject(project: ProjectData | null): void {
    this.data.autoSavedProject = project;
    this.save();
  }
}
