import React, { useState } from 'react';
import { Sparkles, Bookmark, FolderPlus, Folder, HardDrive, ExternalLink } from 'lucide-react';
import { FontMetadata, FontCollection } from '../../types';
import { Modal } from './Modal';

interface FontDetailModalProps {
  font: FontMetadata | null;
  isOpen: boolean;
  onClose: () => void;
  isFavorite: boolean;
  onToggleFavorite: (fontId: string) => void;
  onSelectForGenerator: (font: FontMetadata) => void;
  collections: FontCollection[];
  onAddToCollection: (collectionId: string, fontId: string) => void;
  onOpenLocation?: (path: string) => void;
}

export const FontDetailModal: React.FC<FontDetailModalProps> = ({
  font,
  isOpen,
  onClose,
  isFavorite,
  onToggleFavorite,
  onSelectForGenerator,
  collections,
  onAddToCollection,
  onOpenLocation
}) => {
  const [customText, setCustomText] = useState('The quick brown fox jumps over the lazy dog 1234567890');
  const [fontSize, setFontSize] = useState(36);

  if (!font) return null;

  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ\nabcdefghijklmnopqrstuvwxyz\n0123456789!@#$%^&*()_+-=[]{}|;:,.<>?';

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={font.family}
      subtitle={`${font.style} • ${font.format} • ${font.category}`}
      maxWidth="max-w-4xl"
    >
      <div className="space-y-6">
        {/* Custom Text Sample Preview */}
        <div className="glass-panel p-6 rounded-xl border border-white/10 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Live Preview
            </span>
            <div className="flex items-center gap-3">
              <span className="text-xs text-slate-500 font-mono">{fontSize}px</span>
              <input
                type="range"
                min="18"
                max="72"
                value={fontSize}
                onChange={(e) => setFontSize(Number(e.target.value))}
                className="w-28 accent-cyan-400 cursor-pointer"
              />
            </div>
          </div>

          <input
            type="text"
            value={customText}
            onChange={(e) => setCustomText(e.target.value)}
            className="w-full px-3 py-1.5 rounded-lg bg-black/40 border border-white/10 text-xs text-slate-200 focus:outline-none focus:border-cyan-400"
            placeholder="Type custom preview text..."
          />

          <div
            className="py-6 px-2 min-h-[100px] text-white break-words overflow-x-auto leading-relaxed"
            style={{
              fontFamily: font.family,
              fontSize: `${fontSize}px`,
              fontWeight: font.weight
            }}
          >
            {customText || 'AstriaxFontzz'}
          </div>
        </div>

        {/* Full Character Map & Glyphs */}
        <div className="glass-panel p-5 rounded-xl border border-white/10 space-y-3">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
            Character Map & Glyphs
          </span>
          <pre
            className="p-4 rounded-lg bg-black/50 border border-white/5 text-lg text-slate-200 tracking-widest whitespace-pre-wrap break-all leading-relaxed select-all"
            style={{ fontFamily: font.family }}
          >
            {characters}
          </pre>
        </div>

        {/* Font Metadata & File Path */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5">
            <span className="text-[10px] text-slate-500 uppercase tracking-wider">Format</span>
            <p className="text-xs font-bold text-white mt-1">{font.format}</p>
          </div>
          <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5">
            <span className="text-[10px] text-slate-500 uppercase tracking-wider">Weight</span>
            <p className="text-xs font-bold text-white mt-1 font-mono">{font.weight}</p>
          </div>
          <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5">
            <span className="text-[10px] text-slate-500 uppercase tracking-wider">Category</span>
            <p className="text-xs font-bold text-white mt-1">{font.category}</p>
          </div>
          <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5">
            <span className="text-[10px] text-slate-500 uppercase tracking-wider">System Font</span>
            <p className="text-xs font-bold text-white mt-1">{font.isSystem ? 'Yes' : 'No'}</p>
          </div>
        </div>

        {font.path && (
          <div className="flex items-center justify-between p-3 rounded-xl bg-black/40 border border-white/10 text-xs">
            <div className="flex items-center gap-2 truncate pr-4">
              <HardDrive className="w-4 h-4 text-cyan-400 shrink-0" />
              <span className="text-slate-400 font-mono truncate">{font.path}</span>
            </div>
            {onOpenLocation && (
              <button
                onClick={() => onOpenLocation(font.path!)}
                className="text-cyan-400 hover:text-cyan-300 flex items-center gap-1 font-medium shrink-0"
              >
                <span>Show in Explorer</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <div className="flex items-center gap-2">
            <button
              onClick={() => onToggleFavorite(font.id)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 border transition-colors ${
                isFavorite
                  ? 'bg-rose-500/10 border-rose-500/40 text-rose-400'
                  : 'bg-white/[0.04] border-white/10 text-slate-300 hover:text-white'
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${isFavorite ? 'fill-rose-400' : ''}`} />
              <span>{isFavorite ? 'Favorited' : 'Add to Favorites'}</span>
            </button>

            {collections.length > 0 && (
              <div className="relative group">
                <button className="px-3.5 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs text-slate-300 flex items-center gap-2">
                  <FolderPlus className="w-3.5 h-3.5 text-purple-400" />
                  <span>Add to Collection</span>
                </button>

                <div className="absolute bottom-full left-0 mb-1 hidden group-hover:flex flex-col bg-[#0b0e1a] border border-white/15 rounded-xl shadow-2xl p-1.5 min-w-[180px] z-50">
                  {collections.map((col) => (
                    <button
                      key={col.id}
                      onClick={() => onAddToCollection(col.id, font.id)}
                      className="flex items-center gap-2 px-3 py-1.5 text-left text-xs text-slate-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                    >
                      <Folder className="w-3.5 h-3.5" style={{ color: col.color || '#9d4edd' }} />
                      <span>{col.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <button
            onClick={() => {
              onSelectForGenerator(font);
              onClose();
            }}
            className="px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white text-xs font-bold tracking-wide shadow-neon-cyan flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            <span>Open in Typography Studio</span>
          </button>
        </div>
      </div>
    </Modal>
  );
};
