import { TypographySettings } from '../types';

export function renderTypographyToCanvas(
  canvas: HTMLCanvasElement,
  settings: TypographySettings,
  scale: number = 1
): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const width = Math.round(settings.canvasWidth * scale);
  const height = Math.round(settings.canvasHeight * scale);

  canvas.width = width;
  canvas.height = height;

  // Clear canvas
  ctx.clearRect(0, 0, width, height);

  // Background
  if (!settings.isTransparentBg) {
    ctx.fillStyle = settings.backgroundColor || '#07090e';
    ctx.fillRect(0, 0, width, height);
  }

  const { effects } = settings;
  const scaledFontSize = Math.round(settings.fontSize * scale);

  // Configure text properties
  ctx.save();
  ctx.textAlign = settings.textAlign;
  ctx.textBaseline = 'middle';
  ctx.font = `${settings.fontWeight} ${scaledFontSize}px "${settings.fontFamily}", sans-serif`;

  // Letter spacing support
  const letterSpacingPx = Math.round(settings.letterSpacing * scale);
  if ('letterSpacing' in ctx) {
    (ctx as any).letterSpacing = `${letterSpacingPx}px`;
  }

  // Handle multi-line text
  const lines = settings.text.split('\n');
  const lineSpacingPx = Math.round(scaledFontSize * settings.lineHeight);
  const totalTextHeight = lines.length * lineSpacingPx;

  const startY = height / 2 - totalTextHeight / 2 + lineSpacingPx / 2;

  let xPos = width / 2;
  if (settings.textAlign === 'left') {
    xPos = width * 0.1;
  } else if (settings.textAlign === 'right') {
    xPos = width * 0.9;
  }

  // Multi-pass rendering:
  // 1. Glow effect pass (if enabled)
  if (effects.glowEnabled && effects.glowIntensity > 0) {
    ctx.save();
    ctx.shadowColor = effects.glowColor;
    ctx.shadowBlur = Math.round(effects.glowRadius * scale);
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;
    ctx.fillStyle = effects.glowColor;
    ctx.globalAlpha = Math.min(1, effects.glowIntensity / 20);

    lines.forEach((line, index) => {
      const y = startY + index * lineSpacingPx;
      ctx.fillText(line, xPos, y);
    });
    ctx.restore();
  }

  // 2. Drop Shadow pass (if enabled)
  if (effects.shadowEnabled && effects.shadowOpacity > 0) {
    ctx.save();
    ctx.shadowColor = effects.shadowColor;
    ctx.shadowBlur = Math.round(effects.shadowBlur * scale);
    ctx.shadowOffsetX = Math.round(effects.shadowOffsetX * scale);
    ctx.shadowOffsetY = Math.round(effects.shadowOffsetY * scale);
    ctx.fillStyle = effects.shadowColor;
    ctx.globalAlpha = effects.shadowOpacity;

    lines.forEach((line, index) => {
      const y = startY + index * lineSpacingPx;
      ctx.fillText(line, xPos, y);
    });
    ctx.restore();
  }

  // 3. Outline / Stroke pass (if enabled)
  if (effects.outlineEnabled && effects.outlineThickness > 0) {
    ctx.save();
    ctx.strokeStyle = effects.outlineColor;
    ctx.lineWidth = Math.max(1, Math.round(effects.outlineThickness * scale));
    ctx.lineJoin = 'round';
    ctx.miterLimit = 2;
    ctx.globalAlpha = effects.outlineOpacity;

    lines.forEach((line, index) => {
      const y = startY + index * lineSpacingPx;
      ctx.strokeText(line, xPos, y);
    });
    ctx.restore();
  }

  // 4. Main Fill (Solid or Gradient)
  ctx.save();
  ctx.globalAlpha = effects.opacity;

  if (effects.gradientEnabled && effects.gradientColor1 && effects.gradientColor2) {
    // Compute gradient angle
    const angleRad = (effects.gradientAngle * Math.PI) / 180;
    const gradLen = Math.max(width, height) / 2;
    const gx1 = width / 2 - Math.cos(angleRad) * gradLen;
    const gy1 = height / 2 - Math.sin(angleRad) * gradLen;
    const gx2 = width / 2 + Math.cos(angleRad) * gradLen;
    const gy2 = height / 2 + Math.sin(angleRad) * gradLen;

    const grad = ctx.createLinearGradient(gx1, gy1, gx2, gy2);
    grad.addColorStop(0, effects.gradientColor1);
    grad.addColorStop(1, effects.gradientColor2);
    ctx.fillStyle = grad;
  } else {
    ctx.fillStyle = settings.textColor;
  }

  lines.forEach((line, index) => {
    const y = startY + index * lineSpacingPx;
    ctx.fillText(line, xPos, y);
  });

  ctx.restore();
  ctx.restore();
}
