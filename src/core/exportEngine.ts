import { jsPDF } from 'jspdf';
import { TypographySettings } from '../types';
import { renderTypographyToCanvas } from './canvasRenderer';

export class ExportEngine {
  /**
   * Generates a Data URL for raster image formats (PNG or JPG) at given scale multiplier (1x, 2x, 4x)
   */
  public static async exportRaster(
    settings: TypographySettings,
    format: 'png' | 'jpg',
    scale: 1 | 2 | 4 = 1
  ): Promise<string> {
    const canvas = document.createElement('canvas');
    renderTypographyToCanvas(canvas, settings, scale);

    const mime = format === 'jpg' ? 'image/jpeg' : 'image/png';
    const quality = format === 'jpg' ? 0.95 : undefined;
    return canvas.toDataURL(mime, quality);
  }

  /**
   * Generates pure vector SVG markup preserving fonts, gradients, effects, letter-spacing and alignment
   */
  public static exportSVG(settings: TypographySettings): string {
    const { canvasWidth: w, canvasHeight: h, effects } = settings;
    const lines = settings.text.split('\n');
    const lineHeightPx = settings.fontSize * settings.lineHeight;
    const totalHeight = lines.length * lineHeightPx;
    const startY = h / 2 - totalHeight / 2 + lineHeightPx / 2;

    let textAnchor = 'middle';
    let xPos = w / 2;
    if (settings.textAlign === 'left') {
      textAnchor = 'start';
      xPos = w * 0.1;
    } else if (settings.textAlign === 'right') {
      textAnchor = 'end';
      xPos = w * 0.9;
    }

    const bgRect = !settings.isTransparentBg
      ? `<rect width="${w}" height="${h}" fill="${settings.backgroundColor || '#07090e'}" />`
      : '';

    // Gradient definition
    let gradDef = '';
    let fillValue = settings.textColor;

    if (effects.gradientEnabled && effects.gradientColor1 && effects.gradientColor2) {
      gradDef = `
        <linearGradient id="textGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${effects.gradientColor1}" />
          <stop offset="100%" stop-color="${effects.gradientColor2}" />
        </linearGradient>
      `;
      fillValue = 'url(#textGrad)';
    }

    // Shadow & glow filter definition
    let filterDef = '';
    let filterAttr = '';
    if (effects.glowEnabled || effects.shadowEnabled) {
      const glowBlur = effects.glowEnabled ? effects.glowRadius : 0;
      const shadowBlur = effects.shadowEnabled ? effects.shadowBlur : 0;
      const maxBlur = Math.max(glowBlur, shadowBlur, 10);

      filterDef = `
        <filter id="textFx" x="-30%" y="-30%" width="160%" height="160%">
          ${
            effects.glowEnabled
              ? `<feDropShadow dx="0" dy="0" stdDeviation="${effects.glowRadius / 2}" flood-color="${effects.glowColor}" flood-opacity="0.9" />`
              : ''
          }
          ${
            effects.shadowEnabled
              ? `<feDropShadow dx="${effects.shadowOffsetX}" dy="${effects.shadowOffsetY}" stdDeviation="${effects.shadowBlur / 2}" flood-color="${effects.shadowColor}" flood-opacity="${effects.shadowOpacity}" />`
              : ''
          }
        </filter>
      `;
      filterAttr = 'filter="url(#textFx)"';
    }

    // Stroke outline attributes
    let strokeAttr = '';
    if (effects.outlineEnabled && effects.outlineThickness > 0) {
      strokeAttr = `stroke="${effects.outlineColor}" stroke-width="${effects.outlineThickness}" stroke-linejoin="round"`;
    }

    // Multi-line SVG text
    const textElements = lines
      .map((line, idx) => {
        const y = startY + idx * lineHeightPx;
        return `<text x="${xPos}" y="${y}" text-anchor="${textAnchor}" dominant-baseline="central" fill="${fillValue}" ${strokeAttr} letter-spacing="${settings.letterSpacing}px" font-family="${settings.fontFamily}, sans-serif" font-size="${settings.fontSize}px" font-weight="${settings.fontWeight}">${escapeXml(line)}</text>`;
      })
      .join('\n    ');

    return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">
  <defs>
    ${gradDef}
    ${filterDef}
  </defs>
  ${bgRect}
  <g ${filterAttr} opacity="${effects.opacity}">
    ${textElements}
  </g>
</svg>`;
  }

  /**
   * Generates PDF document bytes using jsPDF
   */
  public static async exportPDF(settings: TypographySettings): Promise<ArrayBuffer> {
    const isLandscape = settings.canvasWidth >= settings.canvasHeight;
    const orientation = isLandscape ? 'l' : 'p';

    const pdf = new jsPDF({
      orientation,
      unit: 'px',
      format: [settings.canvasWidth, settings.canvasHeight]
    });

    const canvas = document.createElement('canvas');
    renderTypographyToCanvas(canvas, settings, 2); // 2x crisp print quality

    const imgData = canvas.toDataURL('image/png');
    pdf.addImage(imgData, 'PNG', 0, 0, settings.canvasWidth, settings.canvasHeight);

    return pdf.output('arraybuffer');
  }
}

function escapeXml(unsafe: string): string {
  return unsafe.replace(/[<>&'"]/g, (c) => {
    switch (c) {
      case '<': return '&lt;';
      case '>': return '&gt;';
      case '&': return '&amp;';
      case '\'': return '&apos;';
      case '"': return '&quot;';
      default: return c;
    }
  });
}
