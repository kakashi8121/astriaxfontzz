import React, { useState } from 'react';
import {
  AlignLeft,
  AlignCenter,
  AlignRight,
  Type,
  Palette,
  Search,
  EyeOff,
  Maximize2,
  Copy,
  ClipboardPaste,
  Check
} from 'lucide-react';
import { TypographySettings, FontMetadata, FontCategory } from '../../types';
import { loadFontFileIntoDocument } from '../utils/fontLoader';

interface TypographyControlsProps {
  settings: TypographySettings;
  onChange: (settings: TypographySettings) => void;
  fonts: FontMetadata[];
}

export const TypographyControls: React.FC<TypographyControlsProps> = ({
  settings,
  onChange,
  fonts
}) => {
  const [fontSearch, setFontSearch] = useState('');
  const [fontCategoryFilter, setFontCategoryFilter] = useState<FontCategory>('All');
  const [isFontDropdownOpen, setIsFontDropdownOpen] = useState(false);
  const [copiedText, setCopiedText] = useState(false);

  const handleCopyText = async () => {
    if (!settings.text) return;
    try {
      await navigator.clipboard.writeText(settings.text);
      setCopiedText(true);
      setTimeout(() => setCopiedText(false), 2000);
    } catch {
      // fallback
    }
  };

  const handlePasteText = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        updateSetting('text', text);
      }
    } catch {
      // fallback
    }
  };

  const filteredFonts = fonts.filter((f) => {
    if (fontCategoryFilter !== 'All' && f.category !== fontCategoryFilter) {
      return false;
    }
    if (fontSearch.trim()) {
      const q = fontSearch.toLowerCase().trim();
      return (
        f.family.toLowerCase().includes(q) ||
        f.category.toLowerCase().includes(q) ||
        f.style.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const fontCategories: FontCategory[] = [
    'All',
    'Display',
    'Decorative',
    'Handwritten',
    'Serif',
    'Sans Serif',
    'Monospace',
    'Symbols'
  ];

  const updateSetting = <K extends keyof TypographySettings>(key: K, value: TypographySettings[K]) => {
    onChange({ ...settings, [key]: value });
  };

  const weights = [
    { label: 'Thin', val: 100 },
    { label: 'Extra Light', val: 200 },
    { label: 'Light', val: 300 },
    { label: 'Regular', val: 400 },
    { label: 'Medium', val: 500 },
    { label: 'Semi Bold', val: 600 },
    { label: 'Bold', val: 700 },
    { label: 'Extra Bold', val: 800 },
    { label: 'Black', val: 900 }
  ];

  return (
    <div className="space-y-5 p-4 text-xs select-none">
      {/* 1. Text Input */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
            <Type className="w-3.5 h-3.5 text-cyan-400" />
            <span>Headline Typography</span>
          </label>
          <div className="flex items-center gap-1">
            <button
              onClick={handleCopyText}
              title="Copy text to clipboard"
              className="p-1 rounded hover:bg-white/10 text-slate-400 hover:text-white transition-colors flex items-center gap-1 text-[10px]"
            >
              {copiedText ? (
                <>
                  <Check className="w-3 h-3 text-emerald-400" />
                  <span className="text-emerald-400 font-mono">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3" />
                  <span>Copy</span>
                </>
              )}
            </button>
            <button
              onClick={handlePasteText}
              title="Paste from clipboard"
              className="p-1 rounded hover:bg-white/10 text-slate-400 hover:text-cyan-400 transition-colors flex items-center gap-1 text-[10px]"
            >
              <ClipboardPaste className="w-3 h-3" />
              <span>Paste</span>
            </button>
          </div>
        </div>
        <textarea
          rows={2}
          value={settings.text}
          onChange={(e) => updateSetting('text', e.target.value)}
          placeholder="Enter custom typography..."
          className="w-full p-2.5 rounded-xl bg-black/40 border border-white/10 text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-400 resize-none font-medium leading-relaxed"
        />
      </div>

      {/* 2. Font Family Picker */}
      <div className="space-y-1.5 relative">
        <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider flex items-center justify-between">
          <span>Font Family ({fonts.length})</span>
          <span className="text-[10px] text-cyan-400 font-mono truncate max-w-[130px]">{settings.fontFamily}</span>
        </label>

        <button
          onClick={() => setIsFontDropdownOpen(!isFontDropdownOpen)}
          className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-left text-white hover:border-cyan-500/40 transition-colors"
        >
          <span className="font-semibold truncate" style={{ fontFamily: settings.fontFamily }}>
            {settings.fontFamily}
          </span>
          <span className="text-slate-400 text-[10px]">▼</span>
        </button>

        {isFontDropdownOpen && (
          <div className="absolute top-full left-0 right-0 mt-1 bg-[#0b0e1a] border border-cyan-500/30 rounded-xl shadow-2xl p-2 z-50 space-y-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={fontSearch}
                onChange={(e) => setFontSearch(e.target.value)}
                placeholder={`Search ${fonts.length} fonts...`}
                className="w-full pl-8 pr-2 py-1 rounded-lg bg-black/50 border border-white/10 text-xs text-white focus:outline-none focus:border-cyan-400"
                autoFocus
              />
            </div>

            <div className="flex flex-wrap gap-1">
              {fontCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFontCategoryFilter(cat)}
                  className={`px-1.5 py-0.5 rounded text-[9px] font-medium transition-colors ${
                    fontCategoryFilter === cat
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                      : 'bg-white/[0.03] text-slate-400 hover:text-white border border-transparent'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="text-[9px] font-mono text-slate-500 px-1 flex justify-between">
              <span>Showing {filteredFonts.length} fonts</span>
              {fontCategoryFilter !== 'All' && (
                <button
                  onClick={() => setFontCategoryFilter('All')}
                  className="text-cyan-400 hover:underline"
                >
                  Reset
                </button>
              )}
            </div>

            <div className="max-h-72 overflow-y-auto space-y-0.5 pr-0.5">
              {filteredFonts.map((font) => (
                <button
                  key={font.id}
                  onMouseEnter={() => {
                    if (font.path) {
                      loadFontFileIntoDocument(font.family, font.path);
                    }
                  }}
                  onClick={async () => {
                    if (font.path) {
                      await loadFontFileIntoDocument(font.family, font.path);
                    }
                    updateSetting('fontFamily', font.family);
                    setIsFontDropdownOpen(false);
                    setFontSearch('');
                  }}
                  className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-left text-xs transition-colors ${
                    settings.fontFamily === font.family
                      ? 'bg-cyan-500/20 text-cyan-400 font-bold'
                      : 'text-slate-300 hover:bg-white/[0.06] hover:text-white'
                  }`}
                >
                  <span className="truncate pr-2" style={{ fontFamily: font.family }}>
                    {font.family}
                  </span>
                  <span className="text-[9px] text-slate-500 font-mono shrink-0">{font.category}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 3. Font Size Slider & Number */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider">
            Font Size
          </label>
          <div className="flex items-center gap-1">
            <input
              type="number"
              min="12"
              max="280"
              value={settings.fontSize}
              onChange={(e) => updateSetting('fontSize', Number(e.target.value))}
              className="w-14 px-1.5 py-0.5 rounded bg-black/40 border border-white/10 text-right text-xs font-mono text-cyan-400 focus:outline-none focus:border-cyan-400"
            />
            <span className="text-[10px] text-slate-500">px</span>
          </div>
        </div>
        <input
          type="range"
          min="16"
          max="240"
          value={settings.fontSize}
          onChange={(e) => updateSetting('fontSize', Number(e.target.value))}
          className="w-full accent-cyan-400 cursor-pointer"
        />
      </div>

      {/* 4. Font Weight */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider">
            Weight
          </label>
          <span className="text-[10px] text-slate-400 font-mono">{settings.fontWeight}</span>
        </div>
        <select
          value={settings.fontWeight}
          onChange={(e) => updateSetting('fontWeight', Number(e.target.value))}
          className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-cyan-400 cursor-pointer"
        >
          {weights.map((w) => (
            <option key={w.val} value={w.val} className="bg-[#0b0e1a]">
              {w.label} ({w.val})
            </option>
          ))}
        </select>
      </div>

      {/* 5. Letter Spacing */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider">
            Letter Spacing
          </label>
          <span className="text-[10px] text-cyan-400 font-mono">{settings.letterSpacing}px</span>
        </div>
        <input
          type="range"
          min="-5"
          max="40"
          value={settings.letterSpacing}
          onChange={(e) => updateSetting('letterSpacing', Number(e.target.value))}
          className="w-full accent-cyan-400 cursor-pointer"
        />
      </div>

      {/* 6. Line Height */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider">
            Line Height
          </label>
          <span className="text-[10px] text-cyan-400 font-mono">{settings.lineHeight.toFixed(2)}</span>
        </div>
        <input
          type="range"
          min="0.8"
          max="2.5"
          step="0.05"
          value={settings.lineHeight}
          onChange={(e) => updateSetting('lineHeight', Number(e.target.value))}
          className="w-full accent-cyan-400 cursor-pointer"
        />
      </div>

      {/* 7. Text Alignment */}
      <div className="space-y-1.5">
        <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider">
          Alignment
        </label>
        <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-black/40 border border-white/10">
          {(['left', 'center', 'right'] as const).map((align) => (
            <button
              key={align}
              onClick={() => updateSetting('textAlign', align)}
              className={`py-1.5 rounded-lg flex items-center justify-center transition-colors ${
                settings.textAlign === align
                  ? 'bg-cyan-500/20 text-cyan-400 font-bold border border-cyan-500/40'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {align === 'left' && <AlignLeft className="w-3.5 h-3.5" />}
              {align === 'center' && <AlignCenter className="w-3.5 h-3.5" />}
              {align === 'right' && <AlignRight className="w-3.5 h-3.5" />}
            </button>
          ))}
        </div>
      </div>

      {/* 8. Colors & Background */}
      <div className="space-y-3 pt-2 border-t border-white/5">
        <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
          <Palette className="w-3.5 h-3.5 text-cyan-400" />
          <span>Colors & Canvas</span>
        </label>

        {/* Text Color */}
        <div className="flex items-center justify-between">
          <span className="text-slate-400 text-xs">Text Color</span>
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={settings.textColor}
              onChange={(e) => updateSetting('textColor', e.target.value)}
              className="w-7 h-7 rounded-lg cursor-pointer bg-transparent border-0"
            />
            <input
              type="text"
              value={settings.textColor}
              onChange={(e) => updateSetting('textColor', e.target.value)}
              className="w-20 px-2 py-1 rounded bg-black/40 border border-white/10 font-mono text-[11px] text-slate-200"
            />
          </div>
        </div>

        {/* Background Color & Transparent Toggle */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-slate-400 text-xs">Background Color</span>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={settings.backgroundColor}
                onChange={(e) => updateSetting('backgroundColor', e.target.value)}
                disabled={settings.isTransparentBg}
                className="w-7 h-7 rounded-lg cursor-pointer bg-transparent border-0 disabled:opacity-40"
              />
              <input
                type="text"
                value={settings.backgroundColor}
                onChange={(e) => updateSetting('backgroundColor', e.target.value)}
                disabled={settings.isTransparentBg}
                className="w-20 px-2 py-1 rounded bg-black/40 border border-white/10 font-mono text-[11px] text-slate-200 disabled:opacity-40"
              />
            </div>
          </div>

          <label className="flex items-center gap-2 cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={settings.isTransparentBg}
              onChange={(e) => updateSetting('isTransparentBg', e.target.checked)}
              className="accent-cyan-400 rounded cursor-pointer"
            />
            <span className="text-[11px] text-slate-300">Transparent Background (Alpha PNG/SVG)</span>
          </label>
        </div>
      </div>
    </div>
  );
};
