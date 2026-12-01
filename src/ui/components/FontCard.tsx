import React, { useEffect } from 'react';
import { Bookmark, Sparkles, Eye } from 'lucide-react';
import { FontMetadata, FontCollection } from '../../types';
import { loadFontFileIntoDocument } from '../utils/fontLoader';

interface FontCardProps {
  font: FontMetadata;
  sampleText: string;
  isFavorite: boolean;
  onToggleFavorite: (fontId: string) => void;
  onSelectForGenerator: (font: FontMetadata) => void;
  onInspect: (font: FontMetadata) => void;
  collections: FontCollection[];
  onAddToCollection: (collectionId: string, fontId: string) => void;
}

export const FontCard: React.FC<FontCardProps> = ({
  font,
  sampleText,
  isFavorite,
  onToggleFavorite,
  onSelectForGenerator,
  onInspect,
  collections,
  onAddToCollection
}) => {
  useEffect(() => {
    if (font.path && !font.isSystem) {
      loadFontFileIntoDocument(font.family, font.path);
    }
  }, [font.family, font.path, font.isSystem]);

  return (
    <div className="glass-card p-4 rounded-xl border border-white/5 hover:border-cyan-500/30 flex flex-col justify-between gap-3 group relative transition-all">
      {/* Top Header: Name & Actions */}
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h3
            onClick={() => onInspect(font)}
            className="text-xs font-bold text-white group-hover:text-cyan-400 transition-colors truncate cursor-pointer"
            title={font.fullName}
          >
            {font.family}
          </h3>
          <div className="flex items-center gap-1.5 mt-0.5">
            <span className="text-[10px] text-slate-500 font-mono">{font.style}</span>
            <span className="text-[10px] text-slate-600">•</span>
            <span className="text-[10px] text-slate-500">{font.format}</span>
          </div>
        </div>

        <div className="flex items-center gap-1">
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
            title="Inspect character map"
          >
            <Eye className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Middle: Live Font Typography Preview */}
      <div
        onClick={() => onSelectForGenerator(font)}
        className="py-3 px-2 min-h-[60px] flex items-center text-xl text-slate-100 truncate cursor-pointer hover:text-cyan-300 transition-colors"
        style={{
          fontFamily: font.family,
          fontWeight: font.weight
        }}
        title="Click to open in Typography Studio"
      >
        {sampleText || 'AstriaxFontzz'}
      </div>

      {/* Bottom Footer: Category & Quick Launch */}
      <div className="flex items-center justify-between pt-2 border-t border-white/[0.04]">
        <span className="px-2 py-0.5 rounded-full bg-white/[0.04] text-[9px] font-mono text-slate-400">
          {font.category}
        </span>

        <button
          onClick={() => onSelectForGenerator(font)}
          className="flex items-center gap-1 text-[11px] font-medium text-cyan-400 hover:text-cyan-300 transition-colors"
        >
          <Sparkles className="w-3 h-3" />
          <span>Generator</span>
        </button>
      </div>
    </div>
  );
};
