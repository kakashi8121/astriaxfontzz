import React, { useState } from 'react';
import { Share2, BookmarkPlus, Sparkles, Sliders, HardDrive, Copy, Check, Code } from 'lucide-react';
import { TypographySettings } from '../../types';
import { ClipboardHelper } from '../../core/clipboardHelper';

interface PropertiesInspectorProps {
  settings: TypographySettings;
  onOpenExport: () => void;
  onSavePreset: () => void;
  onSaveProject: () => void;
  onNotify?: (title: string, message: string, type: 'success' | 'info') => void;
}

export const PropertiesInspector: React.FC<PropertiesInspectorProps> = ({
  settings,
  onOpenExport,
  onSavePreset,
  onSaveProject,
  onNotify
}) => {
  const [copiedImage, setCopiedImage] = useState(false);
  const [copiedSvg, setCopiedSvg] = useState(false);

  const handleCopyImage = async () => {
    const success = await ClipboardHelper.copyCanvasImageToClipboard(settings, 1);
    if (success) {
      setCopiedImage(true);
      onNotify?.('Image Copied!', 'PNG copied to clipboard. Press Ctrl+V in Discord, Photoshop, or Docs.', 'success');
      setTimeout(() => setCopiedImage(false), 2000);
    }
  };

  const handleCopySvg = async () => {
    const success = await ClipboardHelper.copySvgToClipboard(settings);
    if (success) {
      setCopiedSvg(true);
      onNotify?.('SVG Copied!', 'Raw SVG vector markup copied to clipboard.', 'success');
      setTimeout(() => setCopiedSvg(false), 2000);
    }
  };
  return (
    <div className="w-64 h-full bg-[#0a0d17]/80 border-l border-white/5 flex flex-col justify-between p-4 text-xs select-none backdrop-blur-xl">
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-center gap-2 pb-2 border-b border-white/5">
          <Sliders className="w-4 h-4 text-cyan-400" />
          <h3 className="text-xs font-bold text-white tracking-wider uppercase">Properties</h3>
        </div>

        {/* Readout List */}
        <div className="space-y-2.5">
          <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
            <span className="text-[10px] text-slate-500 uppercase tracking-wider block">Font Family</span>
            <span className="text-xs font-bold text-white truncate block mt-0.5">
              {settings.fontFamily}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
              <span className="text-[10px] text-slate-500 uppercase tracking-wider block">Size</span>
              <span className="text-xs font-bold text-cyan-400 font-mono mt-0.5 block">
                {settings.fontSize}px
              </span>
            </div>

            <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
              <span className="text-[10px] text-slate-500 uppercase tracking-wider block">Weight</span>
              <span className="text-xs font-bold text-slate-200 font-mono mt-0.5 block">
                {settings.fontWeight}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
              <span className="text-[10px] text-slate-500 uppercase tracking-wider block">Spacing</span>
              <span className="text-xs font-bold text-slate-200 font-mono mt-0.5 block">
                {settings.letterSpacing}px
              </span>
            </div>

            <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
              <span className="text-[10px] text-slate-500 uppercase tracking-wider block">Alignment</span>
              <span className="text-xs font-bold text-slate-200 capitalize mt-0.5 block">
                {settings.textAlign}
              </span>
            </div>
          </div>

          <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
            <span className="text-[10px] text-slate-500 uppercase tracking-wider block">Canvas Resolution</span>
            <span className="text-xs font-bold text-slate-200 font-mono mt-0.5 block">
              {settings.canvasWidth} × {settings.canvasHeight}
            </span>
          </div>
        </div>

        {/* Active Effects Summary */}
        <div className="space-y-1.5 pt-2">
          <span className="text-[10px] text-slate-500 uppercase tracking-wider block">Active Effects</span>
          <div className="flex flex-wrap gap-1">
            {settings.effects.glowEnabled && (
              <span className="px-2 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-[10px] font-mono text-cyan-300">
                Glow ({settings.effects.glowRadius}px)
              </span>
            )}
            {settings.effects.shadowEnabled && (
              <span className="px-2 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-[10px] font-mono text-amber-300">
                Shadow
              </span>
            )}
            {settings.effects.outlineEnabled && (
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-[10px] font-mono text-emerald-300">
                Stroke ({settings.effects.outlineThickness}px)
              </span>
            )}
            {settings.effects.gradientEnabled && (
              <span className="px-2 py-0.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-[10px] font-mono text-purple-300">
                Gradient
              </span>
            )}
            {!settings.effects.glowEnabled &&
              !settings.effects.shadowEnabled &&
              !settings.effects.outlineEnabled &&
              !settings.effects.gradientEnabled && (
                <span className="text-[11px] text-slate-600 italic">None enabled</span>
              )}
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-2 pt-4 border-t border-white/5">
        <button
          onClick={handleCopyImage}
          className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-600 hover:from-emerald-400 hover:to-cyan-500 text-black text-xs font-bold tracking-wide shadow-lg flex items-center justify-center gap-2 transition-all"
        >
          {copiedImage ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          <span>{copiedImage ? 'IMAGE COPIED!' : 'COPY IMAGE (CTRL+V)'}</span>
        </button>

        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={handleCopySvg}
            className="py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-slate-300 text-xs font-medium flex items-center justify-center gap-1.5 transition-colors"
            title="Copy SVG XML markup"
          >
            <Code className="w-3.5 h-3.5 text-purple-400" />
            <span>{copiedSvg ? 'Copied!' : 'Copy SVG'}</span>
          </button>

          <button
            onClick={onOpenExport}
            className="py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-slate-200 text-xs font-medium flex items-center justify-center gap-1.5 transition-colors"
          >
            <Share2 className="w-3.5 h-3.5 text-cyan-400" />
            <span>Export File</span>
          </button>
        </div>

        <button
          onClick={onSaveProject}
          className="w-full py-2 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/5 text-slate-400 hover:text-slate-200 text-xs font-medium flex items-center justify-center gap-2 transition-colors"
        >
          <HardDrive className="w-3.5 h-3.5 text-slate-400" />
          <span>Save Project (.axfproj)</span>
        </button>

        <button
          onClick={onSavePreset}
          className="w-full py-2 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/5 text-slate-400 hover:text-purple-300 text-xs font-medium flex items-center justify-center gap-2 transition-colors"
        >
          <BookmarkPlus className="w-3.5 h-3.5 text-purple-400" />
          <span>Save Preset</span>
        </button>
      </div>
    </div>
  );
};
