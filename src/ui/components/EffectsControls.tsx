import React from 'react';
import { Sparkles, Sun, Flame, BoxSelect, Droplet } from 'lucide-react';
import { TextEffectSettings } from '../../types';

interface EffectsControlsProps {
  effects: TextEffectSettings;
  onChange: (effects: TextEffectSettings) => void;
}

export const EffectsControls: React.FC<EffectsControlsProps> = ({ effects, onChange }) => {
  const updateEffect = <K extends keyof TextEffectSettings>(key: K, value: TextEffectSettings[K]) => {
    onChange({ ...effects, [key]: value });
  };

  return (
    <div className="space-y-4 p-4 text-xs select-none">
      {/* 1. Neon Glow */}
      <div className="glass-panel p-3 rounded-xl border border-white/10 space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5 cursor-pointer">
            <input
              type="checkbox"
              checked={effects.glowEnabled}
              onChange={(e) => updateEffect('glowEnabled', e.target.checked)}
              className="accent-cyan-400 rounded"
            />
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Neon Glow</span>
          </label>
          <input
            type="color"
            value={effects.glowColor}
            onChange={(e) => updateEffect('glowColor', e.target.value)}
            disabled={!effects.glowEnabled}
            className="w-6 h-6 rounded cursor-pointer bg-transparent border-0 disabled:opacity-40"
          />
        </div>

        {effects.glowEnabled && (
          <div className="space-y-2 pt-1 border-t border-white/5">
            <div>
              <div className="flex justify-between text-[10px] text-slate-400">
                <span>Glow Radius</span>
                <span className="font-mono text-cyan-400">{effects.glowRadius}px</span>
              </div>
              <input
                type="range"
                min="2"
                max="50"
                value={effects.glowRadius}
                onChange={(e) => updateEffect('glowRadius', Number(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-[10px] text-slate-400">
                <span>Intensity</span>
                <span className="font-mono text-cyan-400">{effects.glowIntensity}</span>
              </div>
              <input
                type="range"
                min="1"
                max="40"
                value={effects.glowIntensity}
                onChange={(e) => updateEffect('glowIntensity', Number(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </div>
          </div>
        )}
      </div>

      {/* 2. Gradient Fill */}
      <div className="glass-panel p-3 rounded-xl border border-white/10 space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5 cursor-pointer">
            <input
              type="checkbox"
              checked={effects.gradientEnabled}
              onChange={(e) => updateEffect('gradientEnabled', e.target.checked)}
              className="accent-cyan-400 rounded"
            />
            <Flame className="w-3.5 h-3.5 text-purple-400" />
            <span>Gradient Typography</span>
          </label>
        </div>

        {effects.gradientEnabled && (
          <div className="space-y-2.5 pt-1 border-t border-white/5">
            <div className="grid grid-cols-2 gap-2">
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={effects.gradientColor1}
                  onChange={(e) => updateEffect('gradientColor1', e.target.value)}
                  className="w-6 h-6 rounded cursor-pointer bg-transparent border-0"
                />
                <span className="text-[10px] text-slate-400">Start Color</span>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={effects.gradientColor2}
                  onChange={(e) => updateEffect('gradientColor2', e.target.value)}
                  className="w-6 h-6 rounded cursor-pointer bg-transparent border-0"
                />
                <span className="text-[10px] text-slate-400">End Color</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-[10px] text-slate-400">
                <span>Angle</span>
                <span className="font-mono text-cyan-400">{effects.gradientAngle}°</span>
              </div>
              <input
                type="range"
                min="0"
                max="360"
                value={effects.gradientAngle}
                onChange={(e) => updateEffect('gradientAngle', Number(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </div>
          </div>
        )}
      </div>

      {/* 3. Drop Shadow */}
      <div className="glass-panel p-3 rounded-xl border border-white/10 space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5 cursor-pointer">
            <input
              type="checkbox"
              checked={effects.shadowEnabled}
              onChange={(e) => updateEffect('shadowEnabled', e.target.checked)}
              className="accent-cyan-400 rounded"
            />
            <Sun className="w-3.5 h-3.5 text-amber-400" />
            <span>Drop Shadow</span>
          </label>
          <input
            type="color"
            value={effects.shadowColor}
            onChange={(e) => updateEffect('shadowColor', e.target.value)}
            disabled={!effects.shadowEnabled}
            className="w-6 h-6 rounded cursor-pointer bg-transparent border-0 disabled:opacity-40"
          />
        </div>

        {effects.shadowEnabled && (
          <div className="space-y-2 pt-1 border-t border-white/5">
            <div className="grid grid-cols-2 gap-2">
              <div>
                <div className="flex justify-between text-[10px] text-slate-400">
                  <span>Offset X</span>
                  <span className="font-mono text-cyan-400">{effects.shadowOffsetX}</span>
                </div>
                <input
                  type="range"
                  min="-30"
                  max="30"
                  value={effects.shadowOffsetX}
                  onChange={(e) => updateEffect('shadowOffsetX', Number(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer"
                />
              </div>
              <div>
                <div className="flex justify-between text-[10px] text-slate-400">
                  <span>Offset Y</span>
                  <span className="font-mono text-cyan-400">{effects.shadowOffsetY}</span>
                </div>
                <input
                  type="range"
                  min="-30"
                  max="30"
                  value={effects.shadowOffsetY}
                  onChange={(e) => updateEffect('shadowOffsetY', Number(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-[10px] text-slate-400">
                <span>Blur</span>
                <span className="font-mono text-cyan-400">{effects.shadowBlur}px</span>
              </div>
              <input
                type="range"
                min="0"
                max="50"
                value={effects.shadowBlur}
                onChange={(e) => updateEffect('shadowBlur', Number(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </div>
          </div>
        )}
      </div>

      {/* 4. Outline / Stroke */}
      <div className="glass-panel p-3 rounded-xl border border-white/10 space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5 cursor-pointer">
            <input
              type="checkbox"
              checked={effects.outlineEnabled}
              onChange={(e) => updateEffect('outlineEnabled', e.target.checked)}
              className="accent-cyan-400 rounded"
            />
            <BoxSelect className="w-3.5 h-3.5 text-emerald-400" />
            <span>Outline / Stroke</span>
          </label>
          <input
            type="color"
            value={effects.outlineColor}
            onChange={(e) => updateEffect('outlineColor', e.target.value)}
            disabled={!effects.outlineEnabled}
            className="w-6 h-6 rounded cursor-pointer bg-transparent border-0 disabled:opacity-40"
          />
        </div>

        {effects.outlineEnabled && (
          <div className="space-y-2 pt-1 border-t border-white/5">
            <div>
              <div className="flex justify-between text-[10px] text-slate-400">
                <span>Thickness</span>
                <span className="font-mono text-cyan-400">{effects.outlineThickness}px</span>
              </div>
              <input
                type="range"
                min="1"
                max="16"
                step="0.5"
                value={effects.outlineThickness}
                onChange={(e) => updateEffect('outlineThickness', Number(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
