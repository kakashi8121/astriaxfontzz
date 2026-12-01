import React, { useState, useMemo } from 'react';
import {
  Compass,
  Search,
  Copy,
  Sparkles,
  Check,
  Flame,
  ArrowRight
} from 'lucide-react';
import { SYMBOL_CATEGORIES, SYMBOL_PACK } from '../../core/symbolData';
import { SymbolItem } from '../../types';

interface SymbolsStudioProps {
  onInsertSymbolToGenerator: (symbol: string) => void;
  onOpenGenerator: () => void;
  onNotify: (title: string, message: string, type: 'success' | 'info') => void;
}

export const SymbolsStudio: React.FC<SymbolsStudioProps> = ({
  onInsertSymbolToGenerator,
  onOpenGenerator,
  onNotify
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedChar, setCopiedChar] = useState<string | null>(null);

  const filteredSymbols = useMemo(() => {
    return SYMBOL_PACK.filter((sym) => {
      if (selectedCategory !== 'All' && sym.category !== selectedCategory) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchesName = sym.name.toLowerCase().includes(q);
        const matchesCode = sym.codePoint.toLowerCase().includes(q);
        const matchesChar = sym.char.includes(q);
        const matchesTag = sym.tags.some((t) => t.toLowerCase().includes(q));
        if (!matchesName && !matchesCode && !matchesChar && !matchesTag) {
          return false;
        }
      }
      return true;
    });
  }, [selectedCategory, searchQuery]);

  const handleCopy = (char: string) => {
    navigator.clipboard.writeText(char);
    setCopiedChar(char);
    onNotify('Copied to Clipboard', `Symbol "${char}" copied to clipboard.`, 'success');
    setTimeout(() => setCopiedChar(null), 2000);
  };

  const handleSendToGenerator = (char: string) => {
    onInsertSymbolToGenerator(char);
    onNotify('Added to Generator', `Inserted "${char}" into Typography Studio.`, 'info');
  };

  const cyberSigilPresets = [
    '⌬ ⚡ ⌬',
    '【 刀 • 龍 】',
    '« ✦ ASTRIAX ✦ »',
    '◆ SYSTEM ◈ ONLINE ◆',
    '◤ 2077 • CYBER ◢',
    '⬡ CORE • ENGINE ⬡'
  ];

  return (
    <div className="h-full flex flex-col p-6 space-y-6 overflow-hidden select-text">
      {/* Top Header */}
      <div className="glass-panel p-6 rounded-2xl border border-white/10 shrink-0 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono">
              <Compass className="w-3.5 h-3.5" />
              <span>SPECIAL GLYPH & SYMBOL STUDIO</span>
            </div>
            <h1 className="text-2xl font-black text-white tracking-tight mt-2">
              Symbols, Glyphs & Cyber Runes
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Curated Unicode typography glyphs, tech runes, arrows, geometric shapes, and Asian typography accents.
            </p>
          </div>

          <button
            onClick={onOpenGenerator}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white text-xs font-bold tracking-wide shadow-neon-cyan flex items-center gap-2 self-start sm:self-auto shrink-0 transition-all"
          >
            <Sparkles className="w-4 h-4" />
            <span>Open in Studio</span>
          </button>
        </div>

        {/* Cyber Sigil & Preset Combination Strips */}
        <div className="space-y-1.5 pt-2 border-t border-white/5">
          <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">
            Quick Cyber Combinations:
          </span>
          <div className="flex flex-wrap gap-2">
            {cyberSigilPresets.map((sigil) => (
              <button
                key={sigil}
                onClick={() => {
                  onInsertSymbolToGenerator(sigil);
                  onNotify('Sigil Inserted', `Inserted "${sigil}" into Generator.`, 'info');
                }}
                className="px-3 py-1 rounded-lg bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 hover:border-cyan-500/40 text-xs font-mono text-slate-300 hover:text-cyan-300 transition-colors"
              >
                {sigil}
              </button>
            ))}
          </div>
        </div>

        {/* Search & Category Filter Bar */}
        <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 text-cyan-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search symbols by name, tags (e.g. dragon, star, tech, arrow)..."
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
            />
          </div>

          <div className="text-xs font-mono text-slate-400 shrink-0">
            {filteredSymbols.length} glyphs available
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {SYMBOL_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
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
      </div>

      {/* Main Symbol Grid */}
      <div className="flex-1 overflow-y-auto pr-1">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {filteredSymbols.map((sym, idx) => (
            <div
              key={`${sym.codePoint}-${idx}`}
              className="glass-card p-4 rounded-xl border border-white/5 hover:border-cyan-500/40 flex flex-col items-center justify-between gap-3 group relative transition-all"
            >
              {/* Glyph Display */}
              <div
                onClick={() => handleCopy(sym.char)}
                className="w-16 h-16 rounded-xl bg-black/40 flex items-center justify-center text-3xl text-white group-hover:text-cyan-400 group-hover:scale-110 transition-all cursor-pointer shadow-inner"
                title="Click to copy glyph"
              >
                {sym.char}
              </div>

              {/* Info */}
              <div className="text-center w-full">
                <span className="text-[11px] font-bold text-slate-200 block truncate" title={sym.name}>
                  {sym.name}
                </span>
                <span className="text-[9px] font-mono text-slate-500">{sym.codePoint}</span>
              </div>

              {/* Action Buttons */}
              <div className="w-full flex items-center justify-center gap-1.5 pt-1 border-t border-white/5">
                <button
                  onClick={() => handleCopy(sym.char)}
                  className="flex-1 py-1 rounded-lg bg-white/[0.04] hover:bg-white/[0.1] text-slate-300 hover:text-white text-[10px] flex items-center justify-center gap-1 transition-colors"
                  title="Copy to clipboard"
                >
                  {copiedChar === sym.char ? (
                    <Check className="w-3 h-3 text-emerald-400" />
                  ) : (
                    <Copy className="w-3 h-3" />
                  )}
                  <span>{copiedChar === sym.char ? 'Copied' : 'Copy'}</span>
                </button>

                <button
                  onClick={() => handleSendToGenerator(sym.char)}
                  className="p-1 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 transition-colors"
                  title="Insert into Generator headline"
                >
                  <Sparkles className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
