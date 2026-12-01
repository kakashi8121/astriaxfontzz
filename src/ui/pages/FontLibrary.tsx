import React, { useState, useMemo, useEffect } from 'react';
import {
  Search,
  LayoutGrid,
  List,
  Filter,
  ArrowUpDown,
  RefreshCw,
  HardDriveDownload,
  Bookmark,
  Sparkles
} from 'lucide-react';
import { FontMetadata, FontCategory, FontCollection } from '../../types';
import { FontCard } from '../components/FontCard';
import { FontListItem } from '../components/FontListItem';
import { FontDetailModal } from '../components/FontDetailModal';

interface FontLibraryProps {
  fonts: FontMetadata[];
  favorites: string[];
  collections: FontCollection[];
  onToggleFavorite: (fontId: string) => void;
  onSelectForGenerator: (font: FontMetadata) => void;
  onAddToCollection: (collectionId: string, fontId: string) => void;
  onRefreshFonts: () => void;
  isScanning?: boolean;
}

export const FontLibrary: React.FC<FontLibraryProps> = ({
  fonts,
  favorites,
  collections,
  onToggleFavorite,
  onSelectForGenerator,
  onAddToCollection,
  onRefreshFonts,
  isScanning
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<FontCategory>('All');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState<'name_asc' | 'name_desc' | 'favorites' | 'style' | 'format'>('name_asc');
  const [sampleText, setSampleText] = useState('AstriaxFontzz');
  const [page, setPage] = useState(1);
  const pageSize = 60;

  // Selected font for detail inspector
  const [inspectingFont, setInspectingFont] = useState<FontMetadata | null>(null);

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchQuery.trim().toLowerCase());
      setPage(1);
    }, 150);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const categories: FontCategory[] = [
    'All',
    'Display',
    'Decorative',
    'Handwritten',
    'Sans Serif',
    'Serif',
    'Monospace',
    'Symbols'
  ];

  const filteredFonts = useMemo(() => {
    return fonts.filter((f) => {
      // Category filter
      if (selectedCategory !== 'All' && f.category !== selectedCategory) {
        return false;
      }

      // Search query filter
      if (debouncedQuery) {
        const matchesName = f.family.toLowerCase().includes(debouncedQuery);
        const matchesFullName = f.fullName.toLowerCase().includes(debouncedQuery);
        const matchesStyle = f.style.toLowerCase().includes(debouncedQuery);
        const matchesCategory = f.category.toLowerCase().includes(debouncedQuery);
        const matchesFormat = f.format.toLowerCase().includes(debouncedQuery);

        if (!matchesName && !matchesFullName && !matchesStyle && !matchesCategory && !matchesFormat) {
          return false;
        }
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'name_asc') {
        return a.family.localeCompare(b.family);
      }
      if (sortBy === 'name_desc') {
        return b.family.localeCompare(a.family);
      }
      if (sortBy === 'favorites') {
        const aFav = favorites.includes(a.id) ? 1 : 0;
        const bFav = favorites.includes(b.id) ? 1 : 0;
        return bFav - aFav || a.family.localeCompare(b.family);
      }
      if (sortBy === 'style') {
        return a.style.localeCompare(b.style);
      }
      if (sortBy === 'format') {
        return a.format.localeCompare(b.format);
      }
      return 0;
    });
  }, [fonts, selectedCategory, debouncedQuery, sortBy, favorites]);

  // Paginated slice
  const totalPages = Math.ceil(filteredFonts.length / pageSize) || 1;
  const paginatedFonts = filteredFonts.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div className="h-full flex flex-col p-6 space-y-4 overflow-hidden select-text">
      {/* Top Controls & Search Bar */}
      <div className="glass-panel p-4 rounded-2xl border border-white/10 space-y-3 shrink-0">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          {/* Search Box */}
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 text-cyan-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by font name, family, weight, or metadata..."
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-500/20 transition-all"
            />
          </div>

          {/* Sample Text Preview Customizer */}
          <div className="w-full sm:w-64">
            <input
              type="text"
              value={sampleText}
              onChange={(e) => setSampleText(e.target.value)}
              placeholder="Sample preview text..."
              className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-cyan-400"
            />
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-black/40 border border-white/10 text-xs text-slate-300">
              <ArrowUpDown className="w-3.5 h-3.5 text-cyan-400" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-transparent text-xs text-slate-200 focus:outline-none cursor-pointer"
              >
                <option value="name_asc" className="bg-[#0b0e1a]">Name (A-Z)</option>
                <option value="name_desc" className="bg-[#0b0e1a]">Name (Z-A)</option>
                <option value="favorites" className="bg-[#0b0e1a]">Favorites First</option>
                <option value="style" className="bg-[#0b0e1a]">By Style</option>
                <option value="format" className="bg-[#0b0e1a]">By Format</option>
              </select>
            </div>

            {/* View Mode Toggle */}
            <div className="flex items-center p-0.5 rounded-xl bg-black/40 border border-white/10">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-lg transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-cyan-500/20 text-cyan-400'
                    : 'text-slate-400 hover:text-white'
                }`}
                title="Grid View"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-1.5 rounded-lg transition-colors ${
                  viewMode === 'list'
                    ? 'bg-cyan-500/20 text-cyan-400'
                    : 'text-slate-400 hover:text-white'
                }`}
                title="List View"
              >
                <List className="w-4 h-4" />
              </button>
            </div>

            {/* Refresh fonts button */}
            <button
              onClick={onRefreshFonts}
              disabled={isScanning}
              className="p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-slate-300 hover:text-white transition-colors disabled:opacity-50"
              title="Rescan Windows Fonts"
            >
              <RefreshCw className={`w-4 h-4 text-cyan-400 ${isScanning ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>

        {/* Category Pills & Font Count */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-white/5">
          <div className="flex flex-wrap items-center gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setSelectedCategory(cat);
                  setPage(1);
                }}
                className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                  selectedCategory === cat
                    ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/40 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.04] border border-transparent'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="text-[11px] font-mono text-slate-400">
            Showing <strong className="text-white">{filteredFonts.length}</strong> fonts
          </div>
        </div>
      </div>

      {/* Font Cards / Items View Container */}
      <div className="flex-1 overflow-y-auto pr-1">
        {filteredFonts.length === 0 ? (
          <div className="h-64 flex flex-col items-center justify-center text-center space-y-3 glass-panel rounded-2xl border border-white/5">
            <div className="w-12 h-12 rounded-2xl bg-white/[0.02] border border-white/10 flex items-center justify-center text-slate-500">
              <Search className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">No fonts found</h3>
              <p className="text-xs text-slate-500 mt-1">
                Try searching for a different name, style, or selecting 'All' categories.
              </p>
            </div>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="text-xs text-cyan-400 hover:underline font-medium"
            >
              Clear filters
            </button>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {paginatedFonts.map((font) => (
              <FontCard
                key={font.id}
                font={font}
                sampleText={sampleText}
                isFavorite={favorites.includes(font.id)}
                onToggleFavorite={onToggleFavorite}
                onSelectForGenerator={onSelectForGenerator}
                onInspect={setInspectingFont}
                collections={collections}
                onAddToCollection={onAddToCollection}
              />
            ))}
          </div>
        ) : (
          <div className="space-y-2">
            {paginatedFonts.map((font) => (
              <FontListItem
                key={font.id}
                font={font}
                sampleText={sampleText}
                isFavorite={favorites.includes(font.id)}
                onToggleFavorite={onToggleFavorite}
                onSelectForGenerator={onSelectForGenerator}
                onInspect={setInspectingFont}
              />
            ))}
          </div>
        )}
      </div>

      {/* Pagination Bar */}
      {totalPages > 1 && (
        <div className="glass-panel p-3 rounded-xl border border-white/10 flex items-center justify-between text-xs shrink-0">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="px-3 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] disabled:opacity-40 disabled:hover:bg-white/[0.04] text-slate-300 transition-colors"
          >
            Previous
          </button>

          <span className="text-slate-400 font-mono text-[11px]">
            Page <strong className="text-white">{page}</strong> of <strong className="text-white">{totalPages}</strong>
          </span>

          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="px-3 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] disabled:opacity-40 disabled:hover:bg-white/[0.04] text-slate-300 transition-colors"
          >
            Next
          </button>
        </div>
      )}

      {/* Detailed Character Map Inspector Modal */}
      <FontDetailModal
        font={inspectingFont}
        isOpen={inspectingFont !== null}
        onClose={() => setInspectingFont(null)}
        isFavorite={inspectingFont ? favorites.includes(inspectingFont.id) : false}
        onToggleFavorite={onToggleFavorite}
        onSelectForGenerator={onSelectForGenerator}
        collections={collections}
        onAddToCollection={onAddToCollection}
        onOpenLocation={(path) => {
          // Open parent directory or explorer
          window.astriaxApi?.openFontsFolder();
        }}
      />
    </div>
  );
};
