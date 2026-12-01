import React, { useState } from 'react';
import { Bookmark, Sparkles, Layers, Search, ArrowRight } from 'lucide-react';
import { FontMetadata } from '../../types';
import { FontCard } from '../components/FontCard';

interface FavoritesProps {
  fonts: FontMetadata[];
  favorites: string[];
  onToggleFavorite: (fontId: string) => void;
  onSelectForGenerator: (font: FontMetadata) => void;
  onNavigateToLibrary: () => void;
}

export const Favorites: React.FC<FavoritesProps> = ({
  fonts,
  favorites,
  onToggleFavorite,
  onSelectForGenerator,
  onNavigateToLibrary
}) => {
  const [search, setSearch] = useState('');
  const [sampleText, setSampleText] = useState('AstriaxFontzz');

  const favoriteFonts = fonts.filter((f) => favorites.includes(f.id));
  const filtered = favoriteFonts.filter((f) =>
    f.family.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="h-full flex flex-col p-6 space-y-6 overflow-hidden select-text">
      {/* Top Header */}
      <div className="glass-panel p-6 rounded-2xl border border-white/10 shrink-0 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-mono">
              <Bookmark className="w-3.5 h-3.5 fill-rose-400" />
              <span>SAVED TYPOGRAPHY</span>
            </div>
            <h1 className="text-2xl font-black text-white tracking-tight mt-2">
              Favorite Fonts
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Your hand-picked collection of favorite typography and style choices.
            </p>
          </div>

          <div className="text-xs font-mono text-slate-400">
            <strong className="text-rose-400">{favoriteFonts.length}</strong> fonts saved
          </div>
        </div>

        {favoriteFonts.length > 0 && (
          <div className="flex flex-col sm:flex-row gap-3 pt-2 border-t border-white/5">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search saved favorites..."
                className="w-full pl-10 pr-4 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-rose-400"
              />
            </div>
            <div className="w-full sm:w-64">
              <input
                type="text"
                value={sampleText}
                onChange={(e) => setSampleText(e.target.value)}
                placeholder="Sample text..."
                className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-rose-400"
              />
            </div>
          </div>
        )}
      </div>

      {/* Main Grid */}
      <div className="flex-1 overflow-y-auto pr-1">
        {favoriteFonts.length === 0 ? (
          <div className="h-80 flex flex-col items-center justify-center text-center space-y-4 glass-panel rounded-2xl border border-white/5">
            <div className="w-16 h-16 rounded-2xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400">
              <Bookmark className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">No favorites yet</h3>
              <p className="text-xs text-slate-400 mt-1 max-w-sm">
                Save fonts you love by clicking the bookmark icon anywhere in the library and they'll appear here.
              </p>
            </div>
            <button
              onClick={onNavigateToLibrary}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-rose-500 to-purple-600 hover:from-rose-400 hover:to-purple-500 text-white text-xs font-bold tracking-wide shadow-lg flex items-center gap-2 transition-all"
            >
              <Layers className="w-4 h-4" />
              <span>Browse Font Library</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filtered.map((font) => (
              <FontCard
                key={font.id}
                font={font}
                sampleText={sampleText}
                isFavorite={true}
                onToggleFavorite={onToggleFavorite}
                onSelectForGenerator={onSelectForGenerator}
                onInspect={() => {}}
                collections={[]}
                onAddToCollection={() => {}}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
