export type FontCategory =
  | 'All'
  | 'Sans Serif'
  | 'Serif'
  | 'Monospace'
  | 'Display'
  | 'Handwritten'
  | 'Decorative'
  | 'Symbols';

export type FontFormat = 'TrueType' | 'OpenType' | 'TrueType Collection' | 'WebFont' | 'System';

export interface FontMetadata {
  id: string;
  family: string;
  fullName: string;
  postscriptName?: string;
  style: string;
  weight: number;
  format: FontFormat;
  category: FontCategory;
  path?: string;
  isSystem: boolean;
  isFavorite?: boolean;
  collections?: string[];
  lastUsed?: number;
  fileSize?: number;
}

export interface TextEffectSettings {
  // Shadow
  shadowEnabled: boolean;
  shadowOffsetX: number;
  shadowOffsetY: number;
  shadowBlur: number;
  shadowColor: string;
  shadowOpacity: number;

  // Glow
  glowEnabled: boolean;
  glowIntensity: number;
  glowRadius: number;
  glowColor: string;

  // Outline / Stroke
  outlineEnabled: boolean;
  outlineThickness: number;
  outlineColor: string;
  outlineOpacity: number;

  // Gradient
  gradientEnabled: boolean;
  gradientType: 'linear' | 'radial';
  gradientAngle: number;
  gradientColor1: string;
  gradientColor2: string;
  gradientColor3?: string;

  // General Filter
  blur: number;
  opacity: number;
}

export interface TypographySettings {
  text: string;
  fontFamily: string;
  fontStyle: string;
  fontSize: number;
  fontWeight: number;
  letterSpacing: number;
  lineHeight: number;
  textAlign: 'left' | 'center' | 'right';
  textColor: string;
  backgroundColor: string;
  isTransparentBg: boolean;
  canvasWidth: number;
  canvasHeight: number;
  effects: TextEffectSettings;
}

export interface StylePreset {
  id: string;
  name: string;
  description: string;
  category: 'Modern' | 'Cyber' | 'Artistic' | 'Custom';
  settings: Partial<TypographySettings>;
  isCustom?: boolean;
}

export interface FontCollection {
  id: string;
  name: string;
  description?: string;
  createdAt: number;
  fontIds: string[];
  color?: string;
}

export interface ProjectData {
  id: string;
  title: string;
  version: string;
  createdAt: number;
  updatedAt: number;
  author: string;
  settings: TypographySettings;
}

export interface UserSettings {
  theme: 'dark' | 'light' | 'system';
  accentColor: string;
  animationIntensity: 'full' | 'subtle' | 'none';
  uiScaling: number;
  compactMode: boolean;
  roundedUi: boolean;
  autoRefreshFonts: boolean;
  defaultExportFormat: 'png' | 'jpg' | 'svg' | 'pdf';
  defaultExportResolution: 1 | 2 | 4;
  defaultExportLocation: string;
  hardwareAcceleration: boolean;
  hasCompletedWizard: boolean;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'info' | 'warning' | 'error';
  title: string;
  message: string;
  duration?: number;
}

export interface SymbolItem {
  char: string;
  name: string;
  category: string;
  codePoint: string;
  tags: string[];
}
