import React, { useEffect } from 'react';
import { Bookmark, Sparkles, Eye } from 'lucide-react';
import { FontMetadata } from '../../types';
import { loadFontFileIntoDocument } from '../utils/fontLoader';

interface FontListItemProps {
  font: FontMetadata;
  sampleText: string;
  isFavorite: boolean;
  onToggleFavorite: (fontId: string) => void;
  onSelectForGenerator: (font: FontMetadata) => void;
  onInspect: (font: FontMetadata) => void;
}

export const FontListItem: React.FC<FontListItemProps> = ({
  font,
  sampleText,
  isFavorite,
  onToggleFavorite,
  onSelectForGenerator,
  onInspect
}) => {
  useEffect(() => {
    if (font.path && !font.isSystem) {
      loadFontFileIntoDocument(font.family, font.path);
    }
  }, [font.family, font.path, font.isSystem]);

  return (
    <div className="glass-card px-4 py-3 rounded-xl border border-white/5 hover:border-cyan-500/30 flex items-center justify-between gap-4 group">
      {/* Left: Font Info */}
      <div className="w-56 shrink-0 min-w-0">
        <h3
          onClick={() => onInspect(font)}
          className="text-xs font-bold text-white group-hover:text-cyan-400 transition-colors truncate cursor-pointer"
        >
          {font.family}
        </h3>
        <div className="flex items-center gap-1.5 mt-0.5 text-[10px] text-slate-500">
          <span className="font-mono">{font.style}</span>
          <span>•</span>
          <span>{font.category}</span>
          <span>•</span>
          <span>{font.format}</span>
        </div>
      </div>

      {/* Center: Wide Text Sample Preview */}
      <div
        onClick={() => onSelectForGenerator(font)}
        className="flex-1 min-w-0 px-4 text-xl text-slate-200 truncate cursor-pointer hover:text-cyan-300 transition-colors"
        style={{
          fontFamily: font.family,
          fontWeight: font.weight
        }}
      >
        {sampleText || 'AstriaxFontzz'}
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-2 shrink-0">
        <button
          onClick={() => onToggleFavorite(font.id)}
          className={`p-1.5 rounded-lg border transition-colors ${
            isFavorite
              ? 'bg-rose-500/10 border-rose-500/30 text-rose-400'
              : 'bg-white/[0.02] border-transparent text-slate-500 hover:text-slate-300 hover:bg-white/10'
          }`}
          title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          <Bookmark className={`w-3.5 h-3.5 ${isFavorite ? 'fill-rose-400' : ''}`} />
        </button>

        <button
          onClick={() => onInspect(font)}
          className="p-1.5 rounded-lg text-slate-500 hover:text-slate-300 hover:bg-white/10 transition-colors"
          title="Inspect Character Map"
        >
          <Eye className="w-3.5 h-3.5" />
        </button>

        <button
          onClick={() => onSelectForGenerator(font)}
          className="px-3 py-1.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 text-xs font-medium flex items-center gap-1.5 border border-cyan-500/30 transition-colors"
        >
          <Sparkles className="w-3 h-3" />
          <span>Use</span>
        </button>
      </div>
    </div>
  );
};
