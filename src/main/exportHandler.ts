import { dialog, BrowserWindow } from 'electron';
import fs from 'fs';
import path from 'path';
import { ProjectData } from '../types';

export class ExportHandler {
  public async exportFile(
    window: BrowserWindow,
    dataBuffer: Buffer | Uint8Array | string,
    defaultFilename: string,
    format: 'png' | 'jpg' | 'svg' | 'pdf',
    lastDir?: string
  ): Promise<{ success: boolean; filePath?: string; error?: string }> {
    try {
      const filters = [
        { name: `${format.toUpperCase()} Files`, extensions: [format] },
        { name: 'All Files', extensions: ['*'] }
      ];

      const defaultPath = path.join(lastDir || '', defaultFilename);

      const result = await dialog.showSaveDialog(window, {
        title: 'Export Typography Design - AstriaxFontzz',
        defaultPath,
        filters
      });

      if (result.canceled || !result.filePath) {
        return { success: false, error: 'Export canceled by user.' };
      }

      const filePath = result.filePath;
      if (typeof dataBuffer === 'string' && dataBuffer.startsWith('data:')) {
        // Base64 data URL
        const base64Data = dataBuffer.split(';base64,').pop() || '';
        await fs.promises.writeFile(filePath, Buffer.from(base64Data, 'base64'));
      } else if (Buffer.isBuffer(dataBuffer)) {
        await fs.promises.writeFile(filePath, dataBuffer);
      } else if (dataBuffer instanceof Uint8Array || ArrayBuffer.isView(dataBuffer)) {
        const view = dataBuffer as Uint8Array;
        await fs.promises.writeFile(
          filePath,
          Buffer.from(view.buffer, view.byteOffset, view.byteLength)
        );
      } else {
        await fs.promises.writeFile(filePath, dataBuffer, 'utf-8');
      }

      return { success: true, filePath };
    } catch (err: any) {
      console.error('[ExportHandler] Export failed:', err);
      return { success: false, error: err?.message || 'Export failed.' };
    }
  }

  public async saveProjectDialog(
    window: BrowserWindow,
    project: ProjectData,
    lastDir?: string
  ): Promise<{ success: boolean; filePath?: string; error?: string }> {
    try {
      const sanitizedTitle = (project.title || 'Untitled_Project').replace(/[^a-zA-Z0-9_-]/g, '_');
      const defaultFilename = `${sanitizedTitle}.axfproj`;
      const defaultPath = path.join(lastDir || '', defaultFilename);

      const result = await dialog.showSaveDialog(window, {
        title: 'Save AstriaxFontzz Project',
        defaultPath,
        filters: [
          { name: 'AstriaxFontzz Project (*.axfproj)', extensions: ['axfproj'] },
          { name: 'All Files', extensions: ['*'] }
        ]
      });

      if (result.canceled || !result.filePath) {
        return { success: false, error: 'Save canceled.' };
      }

      const jsonStr = JSON.stringify(project, null, 2);
      await fs.promises.writeFile(result.filePath, jsonStr, 'utf-8');

      return { success: true, filePath: result.filePath };
    } catch (err: any) {
      return { success: false, error: err?.message || 'Failed to save project.' };
    }
  }

  public async openProjectDialog(
    window: BrowserWindow
  ): Promise<{ success: boolean; project?: ProjectData; filePath?: string; error?: string }> {
    try {
      const result = await dialog.showOpenDialog(window, {
        title: 'Open AstriaxFontzz Project',
        properties: ['openFile'],
        filters: [
          { name: 'AstriaxFontzz Project (*.axfproj)', extensions: ['axfproj'] },
          { name: 'JSON Files (*.json)', extensions: ['json'] },
          { name: 'All Files', extensions: ['*'] }
        ]
      });

      if (result.canceled || !result.filePaths || result.filePaths.length === 0) {
        return { success: false, error: 'Open canceled.' };
      }

      const filePath = result.filePaths[0];
      const raw = await fs.promises.readFile(filePath, 'utf-8');
      const project: ProjectData = JSON.parse(raw);

      if (!project.settings || !project.settings.fontFamily) {
        return { success: false, error: 'Invalid or corrupted .axfproj file.' };
      }

      return { success: true, project, filePath };
    } catch (err: any) {
      return { success: false, error: err?.message || 'Failed to open project file.' };
    }
  }

  public async pickFontFileDialog(
    window: BrowserWindow
  ): Promise<{ success: boolean; filePath?: string }> {
    try {
      const result = await dialog.showOpenDialog(window, {
        title: 'Select Font File to Install - AstriaxFontzz',
        properties: ['openFile'],
        filters: [
          { name: 'Font Files (*.ttf, *.otf, *.ttc)', extensions: ['ttf', 'otf', 'ttc'] },
          { name: 'All Files', extensions: ['*'] }
        ]
      });

      if (result.canceled || !result.filePaths || result.filePaths.length === 0) {
        return { success: false };
      }

      return { success: true, filePath: result.filePaths[0] };
    } catch {
      return { success: false };
    }
  }
}
