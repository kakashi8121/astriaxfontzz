import React, { useState, useMemo } from 'react';
import {
  Copy,
  Check,
  Sparkles,
  Search,
  Wand2,
  Trash2,
  ClipboardPaste,
  Flame,
  ArrowRight
} from 'lucide-react';
import { UNICODE_STYLES, UnicodeStyleItem } from '../../core/unicodeFontGenerator';
import { ClipboardHelper } from '../../core/clipboardHelper';

interface FancyTextStudioProps {
  onSendToGenerator: (text: string) => void;
  onNotify: (title: string, message: string, type: 'success' | 'info') => void;
}

export const FancyTextStudio: React.FC<FancyTextStudioProps> = ({
  onSendToGenerator,
  onNotify
}) => {
  const [inputText, setInputText] = useState('AstriaxFontzz');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const categories = [
    'All',
    'Gothic & Fraktur',
    'Script & Cursive',
    'Fancy & Bold',
    'Modern & Tech',
    'Symbols & Frames',
    'Glitch & Fun'
  ];

  const filteredStyles = useMemo(() => {
    return UNICODE_STYLES.filter((item) => {
      if (selectedCategory !== 'All' && item.category !== selectedCategory) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        return item.name.toLowerCase().includes(q) || item.category.toLowerCase().includes(q);
      }
      return true;
    });
  }, [selectedCategory, searchQuery]);

  const handleCopyStyle = async (styleItem: UnicodeStyleItem) => {
    const textToCopy = styleItem.preview(inputText || 'AstriaxFontzz');
    const success = await ClipboardHelper.copyTextToClipboard(textToCopy);
    if (success) {
      setCopiedId(styleItem.id);
      onNotify('Copied to Clipboard!', `"${styleItem.name}" text copied. Ready to paste anywhere.`, 'success');
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  const handlePasteFromClipboard = async () => {
    try {
      const clipText = await navigator.clipboard.readText();
      if (clipText) {
        setInputText(clipText);
        onNotify('Pasted from Clipboard', 'Loaded text into generator.', 'info');
      }
    } catch {
      onNotify('Notice', 'Could not read clipboard. Please paste manually.', 'info');
    }
  };

  const quickSamples = ['Astria', 'Cyberpunk', 'Demon Slayer', 'Night City', 'Supreme'];

  return (
    <div className="h-full flex flex-col p-6 space-y-6 overflow-hidden select-text">
      {/* Top Header */}
      <div className="glass-panel p-6 rounded-2xl border border-white/10 shrink-0 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono">
              <Wand2 className="w-3.5 h-3.5" />
              <span>COPY & PASTE FONT GENERATOR</span>
            </div>
            <h1 className="text-2xl font-black text-white tracking-tight mt-2">
              Fancy Text & Unicode Fonts
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Convert your text into styled typography you can copy and paste anywhere: Discord, Instagram, Twitter/X, Gaming Bios, and Steam.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePasteFromClipboard}
              className="px-3.5 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs font-medium text-slate-300 hover:text-white flex items-center gap-1.5 transition-colors"
            >
              <ClipboardPaste className="w-3.5 h-3.5 text-cyan-400" />
              <span>Paste</span>
            </button>
            {inputText && (
              <button
                onClick={() => setInputText('')}
                className="px-3 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs text-slate-400 hover:text-rose-400 transition-colors"
                title="Clear text"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Big Input Area */}
        <div className="relative">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Type or paste text to generate copyable font styles..."
            className="w-full px-5 py-3.5 rounded-xl bg-black/50 border border-white/15 text-lg font-medium text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20 transition-all"
          />
        </div>

        {/* Quick Sample Buttons */}
        <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-white/5">
          <span className="text-[10px] text-slate-500 font-mono uppercase tracking-wider">
            Quick Samples:
          </span>
          {quickSamples.map((s) => (
            <button
              key={s}
              onClick={() => setInputText(s)}
              className="px-2.5 py-1 rounded-lg bg-white/[0.03] hover:bg-white/[0.08] text-xs font-mono text-slate-400 hover:text-cyan-300 border border-white/5 transition-colors"
            >
              {s}
            </button>
          ))}
        </div>

        {/* Search & Category Filter Pills */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
          <div className="flex flex-wrap gap-1.5 flex-1">
            {categories.map((cat) => (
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

          <div className="relative w-full sm:w-60">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search font styles..."
              className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-cyan-400"
            />
          </div>
        </div>
      </div>

      {/* Main Styles List */}
      <div className="flex-1 overflow-y-auto pr-1">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {filteredStyles.map((styleItem) => {
            const formatted = styleItem.preview(inputText || 'AstriaxFontzz');
            const isCopied = copiedId === styleItem.id;
            return (
              <div
                key={styleItem.id}
                className="glass-card p-4 rounded-xl border border-white/5 hover:border-cyan-500/30 flex flex-col justify-between gap-3 group transition-all"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-slate-400 tracking-wide">
                    {styleItem.name}
                  </span>
                  <span className="text-[9px] font-mono text-slate-500 bg-white/[0.04] px-2 py-0.5 rounded-full">
                    {styleItem.category}
                  </span>
                </div>

                {/* Live Output String */}
                <div
                  onClick={() => handleCopyStyle(styleItem)}
                  className="py-3 px-3 rounded-lg bg-black/30 border border-white/5 text-lg text-white font-medium break-words select-all cursor-pointer hover:bg-black/50 transition-colors"
                  title="Click to copy"
                >
                  {formatted}
                </div>

                {/* Actions: Copy Button & Open in Canvas */}
                <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/5">
                  <button
                    onClick={() => {
                      onSendToGenerator(formatted);
                      onNotify('Sent to Studio', 'Loaded into Typography Generator canvas.', 'info');
                    }}
                    className="flex items-center gap-1 text-[11px] font-medium text-slate-400 hover:text-cyan-400 transition-colors"
                  >
                    <Sparkles className="w-3 h-3" />
                    <span>Open in Studio</span>
                  </button>

                  <button
                    onClick={() => handleCopyStyle(styleItem)}
                    className={`px-4 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                      isCopied
                        ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/30'
                        : 'bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40'
                    }`}
                  >
                    {isCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{isCopied ? 'COPIED!' : 'COPY'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
