import React, { useState } from 'react';
import {
  Scale,
  Plus,
  Trophy,
  Bookmark,
  Trash2,
  Share2,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { FontMetadata } from '../../types';

interface FontComparisonProps {
  fonts: FontMetadata[];
  favorites: string[];
  onToggleFavorite: (fontId: string) => void;
  onSelectForGenerator: (font: FontMetadata) => void;
  onOpenExport: () => void;
}

export const FontComparison: React.FC<FontComparisonProps> = ({
  fonts,
  favorites,
  onToggleFavorite,
  onSelectForGenerator,
  onOpenExport
}) => {
  const [comparisonFontIds, setComparisonFontIds] = useState<string[]>([
    'font-orbitron',
    'font-cinzel',
    'font-space-grotesk',
    'font-syne'
  ]);
  const [sampleText, setSampleText] = useState('AstriaxFontzz');
  const [fontSize, setFontSize] = useState<number>(48);
  const [winnerFontId, setWinnerFontId] = useState<string | null>(null);

  const selectedFonts = comparisonFontIds
    .map((id) => fonts.find((f) => f.id === id))
    .filter((f): f is FontMetadata => f !== undefined);

  const availableFonts = fonts.filter((f) => !comparisonFontIds.includes(f.id));

  const handleAddFont = (fontId: string) => {
    if (comparisonFontIds.length >= 6) return;
    setComparisonFontIds([...comparisonFontIds, fontId]);
  };

  const handleRemoveFont = (fontId: string) => {
    setComparisonFontIds(comparisonFontIds.filter((id) => id !== fontId));
    if (winnerFontId === fontId) setWinnerFontId(null);
  };

  return (
    <div className="h-full flex flex-col p-6 space-y-6 overflow-hidden select-text">
      {/* Top Header & Synchronized Controls */}
      <div className="glass-panel p-6 rounded-2xl border border-white/10 shrink-0 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono">
              <Scale className="w-3.5 h-3.5" />
              <span>SIDE-BY-SIDE TYPOGRAPHY COMPARISON</span>
            </div>
            <h1 className="text-2xl font-black text-white tracking-tight mt-2">
              Font Comparison Studio
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Compare multiple fonts simultaneously with identical sizing, text, and metrics to choose the perfect typeface.
            </p>
          </div>

          {/* Add Font Dropdown */}
          {comparisonFontIds.length < 6 && (
            <div className="flex items-center gap-2">
              <select
                onChange={(e) => {
                  if (e.target.value) {
                    handleAddFont(e.target.value);
                    e.target.value = '';
                  }
                }}
                className="px-3 py-2 rounded-xl bg-black/40 border border-cyan-500/30 text-xs text-white focus:outline-none focus:border-cyan-400 cursor-pointer"
              >
                <option value="">+ Add font to compare...</option>
                {availableFonts.slice(0, 50).map((f) => (
                  <option key={f.id} value={f.id} className="bg-[#0b0e1a]">
                    {f.family} ({f.category})
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {/* Global Synchronized Input & Sizing Slider */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-white/5">
          <div className="md:col-span-2">
            <label className="text-[10px] text-slate-400 uppercase font-mono block mb-1">
              Comparison Sample Text
            </label>
            <input
              type="text"
              value={sampleText}
              onChange={(e) => setSampleText(e.target.value)}
              placeholder="Enter comparison text..."
              className="w-full px-4 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-cyan-400"
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="text-[10px] text-slate-400 uppercase font-mono">Font Size</label>
              <span className="text-xs font-mono text-cyan-400">{fontSize}px</span>
            </div>
            <input
              type="range"
              min="20"
              max="96"
              value={fontSize}
              onChange={(e) => setFontSize(Number(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Comparison Grid */}
      <div className="flex-1 overflow-y-auto pr-1">
        {selectedFonts.length === 0 ? (
          <div className="h-64 flex flex-col items-center justify-center text-center space-y-3 glass-panel rounded-2xl border border-white/5">
            <Scale className="w-10 h-10 text-slate-500" />
            <h3 className="text-sm font-bold text-white">No fonts in comparison</h3>
            <p className="text-xs text-slate-500">Add fonts using the dropdown above to start comparing.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {selectedFonts.map((font) => {
              const isWinner = winnerFontId === font.id;
              const isFav = favorites.includes(font.id);
              return (
                <div
                  key={font.id}
                  className={`glass-card p-5 rounded-2xl border flex flex-col justify-between gap-4 transition-all ${
                    isWinner
                      ? 'border-amber-400/60 bg-amber-950/20 shadow-[0_0_25px_rgba(255,170,0,0.2)]'
                      : 'border-white/10 hover:border-cyan-500/40'
                  }`}
                >
                  {/* Card Header */}
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-bold text-white">{font.family}</h3>
                        {isWinner && (
                          <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-[10px] font-mono font-bold">
                            <Trophy className="w-3 h-3 text-amber-400" />
                            <span>WINNER</span>
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] text-slate-500 font-mono">
                        {font.style} • {font.category} • {font.format}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      {/* Winner button */}
                      <button
                        onClick={() => setWinnerFontId(isWinner ? null : font.id)}
                        className={`p-1.5 rounded-lg border transition-colors ${
                          isWinner
                            ? 'bg-amber-500/20 border-amber-500/40 text-amber-300'
                            : 'bg-white/[0.04] border-white/10 text-slate-400 hover:text-amber-300'
                        }`}
                        title={isWinner ? 'Deselect winner' : 'Pick as winner'}
                      >
                        <Trophy className="w-3.5 h-3.5" />
                      </button>

                      {/* Favorite button */}
                      <button
                        onClick={() => onToggleFavorite(font.id)}
                        className={`p-1.5 rounded-lg border transition-colors ${
                          isFav
                            ? 'bg-rose-500/20 border-rose-500/40 text-rose-400'
                            : 'bg-white/[0.04] border-white/10 text-slate-400 hover:text-rose-400'
                        }`}
                        title={isFav ? 'Remove from favorites' : 'Add to favorites'}
                      >
                        <Bookmark className={`w-3.5 h-3.5 ${isFav ? 'fill-rose-400' : ''}`} />
                      </button>

                      {/* Remove button */}
                      <button
                        onClick={() => handleRemoveFont(font.id)}
                        className="p-1.5 rounded-lg bg-white/[0.04] border border-white/10 text-slate-400 hover:text-rose-400 transition-colors"
                        title="Remove from comparison"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Rendered Sample */}
                  <div
                    className="py-4 text-white break-words overflow-x-auto leading-tight"
                    style={{
                      fontFamily: font.family,
                      fontSize: `${fontSize}px`,
                      fontWeight: font.weight
                    }}
                  >
                    {sampleText || 'AstriaxFontzz'}
                  </div>

                  {/* Bottom Actions */}
                  <div className="flex items-center justify-between pt-2 border-t border-white/5">
                    <span className="text-[10px] text-slate-500 font-mono">
                      Metrics: {fontSize}px • {font.weight}w
                    </span>

                    <button
                      onClick={() => onSelectForGenerator(font)}
                      className="flex items-center gap-1.5 text-xs font-semibold text-cyan-400 hover:text-cyan-300"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Open in Studio</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
