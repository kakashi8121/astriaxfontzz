import React from 'react';
import {
  Sliders,
  Palette,
  Monitor,
  Share2,
  HardDriveDownload,
  Keyboard,
  RotateCcw,
  Check
} from 'lucide-react';
import { UserSettings } from '../../types';
import { DEFAULT_USER_SETTINGS } from '../../core/defaultSettings';

interface SettingsProps {
  settings: UserSettings;
  onChange: (settings: UserSettings) => void;
  onClearCache: () => void;
  onNotify: (title: string, message: string, type: 'success' | 'info') => void;
}

export const Settings: React.FC<SettingsProps> = ({
  settings,
  onChange,
  onClearCache,
  onNotify
}) => {
  const updateSetting = <K extends keyof UserSettings>(key: K, value: UserSettings[K]) => {
    onChange({ ...settings, [key]: value });
  };

  const accentOptions = [
    { label: 'Neon Cyan', color: '#00f2fe' },
    { label: 'Electric Purple', color: '#9d4edd' },
    { label: 'Cyber Pink', color: '#f72585' },
    { label: 'Amber Gold', color: '#ffaa00' },
    { label: 'Emerald Neon', color: '#10b981' },
    { label: 'Hyper Blue', color: '#3a86ff' }
  ];

  const shortcuts = [
    { key: 'Ctrl + N', desc: 'Create New Project' },
    { key: 'Ctrl + O', desc: 'Open Project (.axfproj)' },
    { key: 'Ctrl + S', desc: 'Save Project' },
    { key: 'Ctrl + Shift + S', desc: 'Save Project As' },
    { key: 'Ctrl + F', desc: 'Instant Font Search' },
    { key: 'Ctrl + E', desc: 'Quick Export Studio' },
    { key: 'Ctrl + ,', desc: 'Open Settings' },
    { key: 'Esc', desc: 'Close Modal or Overlay' }
  ];

  return (
    <div className="h-full flex flex-col p-6 space-y-6 overflow-y-auto select-text">
      {/* Top Header */}
      <div className="glass-panel p-6 rounded-2xl border border-white/10 shrink-0 space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono">
          <Sliders className="w-3.5 h-3.5" />
          <span>PREFERENCES & CONFIGURATION</span>
        </div>
        <h1 className="text-2xl font-black text-white tracking-tight">
          Application Settings
        </h1>
        <p className="text-xs text-slate-400">
          Configure interface appearance, studio behavior, scan directories, and default export preferences.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* 1. Appearance & Theme */}
        <div className="glass-panel p-5 rounded-2xl border border-white/10 space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-white/5">
            <Palette className="w-4 h-4 text-cyan-400" />
            <h2 className="text-xs font-bold text-white uppercase tracking-wider">Appearance & Colors</h2>
          </div>

          <div className="space-y-3">
            <div>
              <label className="text-xs text-slate-300 block mb-1.5">Theme Mode</label>
              <div className="grid grid-cols-3 gap-2">
                {(['dark', 'light', 'system'] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => updateSetting('theme', t)}
                    className={`py-2 px-3 rounded-xl border text-xs font-semibold capitalize transition-all ${
                      settings.theme === t
                        ? 'border-cyan-400 bg-cyan-500/10 text-cyan-400 shadow-sm'
                        : 'border-white/10 bg-white/[0.02] text-slate-400 hover:text-white'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs text-slate-300 block mb-1.5">Accent Glow Color</label>
              <div className="grid grid-cols-3 gap-2">
                {accentOptions.map((opt) => (
                  <button
                    key={opt.color}
                    onClick={() => updateSetting('accentColor', opt.color)}
                    className={`p-2 rounded-xl border flex items-center gap-2 transition-all ${
                      settings.accentColor === opt.color
                        ? 'border-white/40 bg-white/[0.08]'
                        : 'border-white/10 bg-white/[0.02]'
                    }`}
                  >
                    <div
                      className="w-4 h-4 rounded-full flex items-center justify-center shrink-0"
                      style={{ backgroundColor: opt.color }}
                    >
                      {settings.accentColor === opt.color && (
                        <Check className="w-2.5 h-2.5 text-black stroke-[3]" />
                      )}
                    </div>
                    <span className="text-[11px] text-slate-300 truncate">{opt.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs text-slate-300 block mb-1.5">Animation Intensity</label>
              <select
                value={settings.animationIntensity}
                onChange={(e) => updateSetting('animationIntensity', e.target.value as any)}
                className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-cyan-400"
              >
                <option value="full" className="bg-[#0b0e1a]">Full 60fps Smooth Transitions</option>
                <option value="subtle" className="bg-[#0b0e1a]">Subtle / Reduced Motion</option>
                <option value="none" className="bg-[#0b0e1a]">Disabled</option>
              </select>
            </div>
          </div>
        </div>

        {/* 2. Export & Performance */}
        <div className="glass-panel p-5 rounded-2xl border border-white/10 space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-white/5">
            <Monitor className="w-4 h-4 text-purple-400" />
            <h2 className="text-xs font-bold text-white uppercase tracking-wider">Export & Performance</h2>
          </div>

          <div className="space-y-3">
            <div>
              <label className="text-xs text-slate-300 block mb-1.5">Default Export Format</label>
              <select
                value={settings.defaultExportFormat}
                onChange={(e) => updateSetting('defaultExportFormat', e.target.value as any)}
                className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-cyan-400 font-mono uppercase"
              >
                <option value="png" className="bg-[#0b0e1a]">PNG (Lossless Raster with Alpha)</option>
                <option value="jpg" className="bg-[#0b0e1a]">JPG (High Quality Compressed)</option>
                <option value="svg" className="bg-[#0b0e1a]">SVG (Scalable Vector XML)</option>
                <option value="pdf" className="bg-[#0b0e1a]">PDF (Vector Document)</option>
              </select>
            </div>

            <div>
              <label className="text-xs text-slate-300 block mb-1.5">Default Export Resolution</label>
              <select
                value={settings.defaultExportResolution}
                onChange={(e) => updateSetting('defaultExportResolution', Number(e.target.value) as any)}
                className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-cyan-400 font-mono"
              >
                <option value={1} className="bg-[#0b0e1a]">1x Standard 1080p</option>
                <option value={2} className="bg-[#0b0e1a]">2x Retina / 4K Ultra-HD</option>
                <option value={4} className="bg-[#0b0e1a]">4x Master Print 8K</option>
              </select>
            </div>

            <div className="pt-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.hardwareAcceleration}
                  onChange={(e) => updateSetting('hardwareAcceleration', e.target.checked)}
                  className="accent-cyan-400 rounded"
                />
                <span className="text-xs text-slate-300">GPU Hardware Acceleration</span>
              </label>
            </div>

            <div className="pt-2 border-t border-white/5 flex items-center justify-between">
              <span className="text-xs text-slate-400">Font Index Cache</span>
              <button
                onClick={onClearCache}
                className="px-3 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 text-xs flex items-center gap-1.5 border border-white/10"
              >
                <RotateCcw className="w-3.5 h-3.5 text-cyan-400" />
                <span>Re-index Fonts</span>
              </button>
            </div>
          </div>
        </div>

        {/* 3. Keyboard Shortcuts Cheatsheet (Full Width) */}
        <div className="md:col-span-2 glass-panel p-5 rounded-2xl border border-white/10 space-y-3">
          <div className="flex items-center gap-2 pb-2 border-b border-white/5">
            <Keyboard className="w-4 h-4 text-emerald-400" />
            <h2 className="text-xs font-bold text-white uppercase tracking-wider">Keyboard Shortcuts</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
            {shortcuts.map((sc) => (
              <div key={sc.key} className="p-2.5 rounded-xl bg-black/30 border border-white/5 flex flex-col justify-between">
                <span className="text-[11px] text-slate-400">{sc.desc}</span>
                <kbd className="mt-2 px-2 py-1 rounded bg-white/[0.06] text-cyan-400 text-[11px] font-mono border border-white/10 self-start">
                  {sc.key}
                </kbd>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
