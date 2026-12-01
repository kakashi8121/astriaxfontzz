import React from 'react';
import { Sparkles, Plus, Trash2 } from 'lucide-react';
import { StylePreset } from '../../types';

interface PresetSelectorProps {
  presets: StylePreset[];
  activePresetId?: string;
  onSelectPreset: (preset: StylePreset) => void;
  onSaveCurrentAsPreset: () => void;
  onDeleteCustomPreset?: (id: string) => void;
}

export const PresetSelector: React.FC<PresetSelectorProps> = ({
  presets,
  activePresetId,
  onSelectPreset,
  onSaveCurrentAsPreset,
  onDeleteCustomPreset
}) => {
  return (
    <div className="h-14 border-b border-white/5 bg-[#080b14]/90 px-4 flex items-center gap-3 overflow-x-auto select-none shrink-0 backdrop-blur-md">
      <div className="flex items-center gap-1.5 text-slate-400 text-xs shrink-0 font-medium">
        <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
        <span>Style Presets:</span>
      </div>

      <div className="flex items-center gap-2 flex-1 overflow-x-auto py-1">
        {presets.map((preset) => {
          const isActive = activePresetId === preset.id;
          return (
            <div key={preset.id} className="relative group shrink-0">
              <button
                onClick={() => onSelectPreset(preset)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-cyan-300 border border-cyan-400/50 shadow-[0_0_12px_rgba(0,242,254,0.2)]'
                    : 'bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 hover:text-white border border-white/10'
                }`}
                title={preset.description}
              >
                {preset.name}
              </button>

              {preset.isCustom && onDeleteCustomPreset && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteCustomPreset(preset.id);
                  }}
                  className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-600 text-white hidden group-hover:flex items-center justify-center text-[10px]"
                  title="Delete preset"
                >
                  <Trash2 className="w-2.5 h-2.5" />
                </button>
              )}
            </div>
          );
        })}

        <button
          onClick={onSaveCurrentAsPreset}
          className="px-2.5 py-1.5 rounded-lg bg-white/[0.03] hover:bg-white/[0.08] text-slate-400 hover:text-cyan-400 border border-dashed border-white/20 text-xs flex items-center gap-1 shrink-0 transition-colors"
          title="Save current typography style as new preset"
        >
          <Plus className="w-3 h-3" />
          <span>Save Preset</span>
        </button>
      </div>
    </div>
  );
};
