import React, { useState, useEffect } from 'react';
import { Minus, Square, Copy, X, Search, Sparkles, RefreshCw } from 'lucide-react';

interface TitleBarProps {
  onOpenSearch?: () => void;
  onOpenSettings?: () => void;
  onRefreshFonts?: () => void;
  isScanning?: boolean;
  scanCount?: number;
}

export const TitleBar: React.FC<TitleBarProps> = ({
  onOpenSearch,
  onOpenSettings,
  onRefreshFonts,
  isScanning,
  scanCount
}) => {
  const [isMaximized, setIsMaximized] = useState(false);

  useEffect(() => {
    if (window.astriaxApi) {
      window.astriaxApi.isWindowMaximized().then(setIsMaximized);
      const unsubscribe = window.astriaxApi.onWindowMaximizeChange((maximized) => {
        setIsMaximized(maximized);
      });
      return unsubscribe;
    }
  }, []);

  const handleMinimize = () => window.astriaxApi?.minimizeWindow();
  const handleMaximize = () => window.astriaxApi?.maximizeWindow();
  const handleClose = () => window.astriaxApi?.closeWindow();

  return (
    <div className="h-10 w-full bg-[#07090e]/90 border-b border-white/5 flex items-center justify-between px-3 select-none window-drag-region z-50 backdrop-blur-md">
      {/* Left: App Identity */}
      <div className="flex items-center gap-3 window-no-drag">
        {/* Astria Profile Icon */}
        <div className="w-6 h-6 rounded-md overflow-hidden border border-white/20 shadow-neon-cyan shrink-0">
          <img src="./icon.png" alt="Astria" className="w-full h-full object-cover" />
        </div>

        <div className="flex items-baseline gap-2">
          <span className="font-extrabold text-sm tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-200 to-purple-400">
            ASTRIAXFONTZZ
          </span>
          <span className="text-[10px] uppercase font-medium tracking-widest text-slate-400">
            PC Font Generator
          </span>
          <span className="hidden md:inline text-[9px] text-slate-500 font-mono tracking-tight pl-1 border-l border-white/10">
            Crafted by Sriharee (Kakashi)
          </span>
        </div>
      </div>

      {/* Center: Search & Status */}
      <div className="flex items-center gap-2 window-no-drag">
        {isScanning && (
          <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs animate-pulse">
            <RefreshCw className="w-3 h-3 animate-spin" />
            <span className="text-[11px] font-mono">
              Scanning fonts... {scanCount ? `${scanCount} found` : ''}
            </span>
          </div>
        )}

        <button
          onClick={onOpenSearch}
          className="flex items-center gap-2 px-3 py-1 rounded-md bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.06] text-slate-400 hover:text-slate-200 text-xs transition-colors"
          title="Search Fonts (Ctrl+F)"
        >
          <Search className="w-3.5 h-3.5 text-cyan-400/80" />
          <span className="hidden sm:inline text-[11px]">Search fonts, styles, glyphs...</span>
          <kbd className="hidden sm:inline px-1.5 py-0.2 rounded bg-black/40 text-[9px] font-mono text-slate-400 border border-white/10">
            Ctrl+F
          </kbd>
        </button>
      </div>

      {/* Right: Window Controls */}
      <div className="flex items-center window-no-drag">
        <button
          onClick={handleMinimize}
          className="w-9 h-8 flex items-center justify-center text-slate-400 hover:text-slate-100 hover:bg-white/[0.08] transition-colors rounded-sm"
          title="Minimize"
        >
          <Minus className="w-3.5 h-3.5" />
        </button>

        <button
          onClick={handleMaximize}
          className="w-9 h-8 flex items-center justify-center text-slate-400 hover:text-slate-100 hover:bg-white/[0.08] transition-colors rounded-sm"
          title={isMaximized ? "Restore" : "Maximize"}
        >
          {isMaximized ? <Copy className="w-3 h-3" /> : <Square className="w-3 h-3" />}
        </button>

        <button
          onClick={handleClose}
          className="w-9 h-8 flex items-center justify-center text-slate-400 hover:text-white hover:bg-rose-600 transition-colors rounded-sm"
          title="Close"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
