import { ProjectData, TypographySettings } from '../types';

const AUTOSAVE_KEY = 'astriax_autosave_project';

export class ProjectManager {
  public static createNewProject(settings: TypographySettings, title: string = 'Untitled Typography'): ProjectData {
    return {
      id: `axf-${Date.now()}`,
      title,
      version: '1.0.0',
      createdAt: Date.now(),
      updatedAt: Date.now(),
      author: 'Sriharee (Kakashi)',
      settings: { ...settings }
    };
  }

  public static autoSave(settings: TypographySettings, title?: string): void {
    try {
      const project = this.createNewProject(settings, title || 'AutoSaved Project');
      localStorage.setItem(AUTOSAVE_KEY, JSON.stringify(project));
    } catch (e) {
      console.warn('[ProjectManager] AutoSave failed:', e);
    }
  }

  public static getAutoSavedProject(): ProjectData | null {
    try {
      const raw = localStorage.getItem(AUTOSAVE_KEY);
      if (raw) {
        return JSON.parse(raw);
      }
    } catch {
      // Ignore corrupted autosave
    }
    return null;
  }

  public static clearAutoSave(): void {
    try {
      localStorage.removeItem(AUTOSAVE_KEY);
    } catch {}
  }
}
