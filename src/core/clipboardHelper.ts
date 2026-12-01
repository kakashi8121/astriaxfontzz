import { TypographySettings } from '../types';
import { renderTypographyToCanvas } from './canvasRenderer';
import { ExportEngine } from './exportEngine';

export class ClipboardHelper {
  /**
   * Copies rendered typography image directly into the Windows clipboard as PNG.
   * Can be immediately pasted into Discord, Slack, Photoshop, Word, Telegram, etc. with Ctrl+V.
   */
  public static async copyCanvasImageToClipboard(
    settings: TypographySettings,
    scale: 1 | 2 = 1
  ): Promise<boolean> {
    try {
      const canvas = document.createElement('canvas');
      renderTypographyToCanvas(canvas, settings, scale);

      const blob = await new Promise<Blob | null>((resolve) => {
        canvas.toBlob((b) => resolve(b), 'image/png');
      });

      if (!blob) return false;

      const item = new ClipboardItem({ 'image/png': blob });
      await navigator.clipboard.write([item]);
      return true;
    } catch (err) {
      console.error('[ClipboardHelper] Failed to copy image to clipboard:', err);
      return false;
    }
  }

  /**
   * Copies raw SVG vector markup to the clipboard for vector design tools.
   */
  public static async copySvgToClipboard(settings: TypographySettings): Promise<boolean> {
    try {
      const svg = ExportEngine.exportSVG(settings);
      await navigator.clipboard.writeText(svg);
      return true;
    } catch (err) {
      console.error('[ClipboardHelper] Failed to copy SVG to clipboard:', err);
      return false;
    }
  }

  /**
   * Copies any formatted Unicode string to the clipboard.
   */
  public static async copyTextToClipboard(text: string): Promise<boolean> {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (err) {
      console.error('[ClipboardHelper] Failed to copy text:', err);
      return false;
    }
  }
}
