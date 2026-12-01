import React, { useState } from 'react';
import { Type, Sparkles } from 'lucide-react';
import { TypographySettings, FontMetadata, StylePreset, ProjectData } from '../../types';
import { TypographyControls } from '../components/TypographyControls';
import { EffectsControls } from '../components/EffectsControls';
import { CanvasWorkspace } from '../components/CanvasWorkspace';
import { PropertiesInspector } from '../components/PropertiesInspector';
import { PresetSelector } from '../components/PresetSelector';
import { Modal } from '../components/Modal';

interface GeneratorProps {
  settings: TypographySettings;
  onChangeSettings: (settings: TypographySettings) => void;
  fonts: FontMetadata[];
  presets: StylePreset[];
  onSaveCustomPreset: (preset: StylePreset) => void;
  onDeleteCustomPreset: (id: string) => void;
  onOpenExport: () => void;
  onSaveProject: () => void;
  onNotify?: (title: string, message: string, type: 'success' | 'info') => void;
}

export const Generator: React.FC<GeneratorProps> = ({
  settings,
  onChangeSettings,
  fonts,
  presets,
  onSaveCustomPreset,
  onDeleteCustomPreset,
  onOpenExport,
  onSaveProject,
  onNotify
}) => {
  const [activeControlTab, setActiveControlTab] = useState<'typography' | 'effects'>('typography');
  const [activePresetId, setActivePresetId] = useState<string | undefined>('cyber');
  const [isSavePresetModalOpen, setIsSavePresetModalOpen] = useState(false);
  const [newPresetName, setNewPresetName] = useState('');
  const [newPresetDesc, setNewPresetDesc] = useState('');

  const handleApplyPreset = (preset: StylePreset) => {
    setActivePresetId(preset.id);
    onChangeSettings({
      ...settings,
      ...preset.settings,
      text: settings.text // Preserve current text!
    });
  };

  const handleSavePresetSubmit = () => {
    if (!newPresetName.trim()) return;

    const newPreset: StylePreset = {
      id: `custom-preset-${Date.now()}`,
      name: newPresetName.trim(),
      description: newPresetDesc.trim() || 'Custom user typography style',
      category: 'Custom',
      isCustom: true,
      settings: {
        fontFamily: settings.fontFamily,
        fontSize: settings.fontSize,
        fontWeight: settings.fontWeight,
        letterSpacing: settings.letterSpacing,
        lineHeight: settings.lineHeight,
        textAlign: settings.textAlign,
        textColor: settings.textColor,
        backgroundColor: settings.backgroundColor,
        isTransparentBg: settings.isTransparentBg,
        effects: { ...settings.effects }
      }
    };

    onSaveCustomPreset(newPreset);
    setIsSavePresetModalOpen(false);
    setNewPresetName('');
    setNewPresetDesc('');
  };

  return (
    <div className="h-full flex flex-col overflow-hidden select-text">
      {/* Top Presets Bar */}
      <PresetSelector
        presets={presets}
        activePresetId={activePresetId}
        onSelectPreset={handleApplyPreset}
        onSaveCurrentAsPreset={() => setIsSavePresetModalOpen(true)}
        onDeleteCustomPreset={onDeleteCustomPreset}
      />

      {/* Main 3-Column Studio Layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Column: Controls */}
        <div className="w-80 h-full bg-[#0a0d17]/90 border-r border-white/5 flex flex-col shrink-0">
          {/* Subtabs: Typography vs Effects */}
          <div className="flex border-b border-white/5 shrink-0 bg-black/20">
            <button
              onClick={() => setActiveControlTab('typography')}
              className={`flex-1 py-3 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors border-b-2 ${
                activeControlTab === 'typography'
                  ? 'border-cyan-400 text-cyan-400 bg-cyan-500/[0.04]'
                  : 'border-transparent text-slate-400 hover:text-white'
              }`}
            >
              <Type className="w-3.5 h-3.5" />
              <span>Typography</span>
            </button>

            <button
              onClick={() => setActiveControlTab('effects')}
              className={`flex-1 py-3 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors border-b-2 ${
                activeControlTab === 'effects'
                  ? 'border-cyan-400 text-cyan-400 bg-cyan-500/[0.04]'
                  : 'border-transparent text-slate-400 hover:text-white'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Effects & Glow</span>
            </button>
          </div>

          {/* Control Form Container */}
          <div className="flex-1 overflow-y-auto">
            {activeControlTab === 'typography' ? (
              <TypographyControls
                settings={settings}
                onChange={onChangeSettings}
                fonts={fonts}
              />
            ) : (
              <EffectsControls
                effects={settings.effects}
                onChange={(effects) => onChangeSettings({ ...settings, effects })}
              />
            )}
          </div>
        </div>

        {/* Center Column: Interactive Canvas Stage */}
        <CanvasWorkspace
          settings={settings}
          onUpdateCanvasSize={(canvasWidth, canvasHeight) =>
            onChangeSettings({ ...settings, canvasWidth, canvasHeight })
          }
        />

        {/* Right Column: Properties Inspector */}
        <PropertiesInspector
          settings={settings}
          onOpenExport={onOpenExport}
          onSavePreset={() => setIsSavePresetModalOpen(true)}
          onSaveProject={onSaveProject}
          onNotify={onNotify}
        />
      </div>

      {/* Save Preset Modal */}
      <Modal
        isOpen={isSavePresetModalOpen}
        onClose={() => setIsSavePresetModalOpen(false)}
        title="Save as Custom Style Preset"
        subtitle="Save your current font, glow, gradient, and effects combination for future designs"
      >
        <div className="space-y-4">
          <div>
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-1">
              Preset Name
            </label>
            <input
              type="text"
              value={newPresetName}
              onChange={(e) => setNewPresetName(e.target.value)}
              placeholder="e.g. Electric Cyber 2077"
              className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-cyan-400"
              autoFocus
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-1">
              Description (Optional)
            </label>
            <input
              type="text"
              value={newPresetDesc}
              onChange={(e) => setNewPresetDesc(e.target.value)}
              placeholder="e.g. Violet glowing title with heavy tracking"
              className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-cyan-400"
            />
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <button
              onClick={() => setIsSavePresetModalOpen(false)}
              className="px-4 py-2 rounded-xl text-xs text-slate-400 hover:text-white"
            >
              Cancel
            </button>
            <button
              onClick={handleSavePresetSubmit}
              disabled={!newPresetName.trim()}
              className="px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 disabled:opacity-40 text-black text-xs font-bold tracking-wide shadow-neon-cyan"
            >
              Save Preset
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
