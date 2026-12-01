import React, { useState } from 'react';
import {
  HardDriveDownload,
  FolderOpen,
  RefreshCw,
  Plus,
  Search,
  Trash2,
  Sparkles,
  ExternalLink,
  ShieldCheck
} from 'lucide-react';
import { FontMetadata } from '../../types';

interface InstalledFontsProps {
  fonts: FontMetadata[];
  onOpenInstallDialog: () => void;
  onOpenFontsFolder: () => void;
  onRefreshFonts: () => void;
  onSelectForGenerator: (font: FontMetadata) => void;
  onUninstallFont?: (path: string, name: string) => void;
  isScanning?: boolean;
}

export const InstalledFonts: React.FC<InstalledFontsProps> = ({
  fonts,
  onOpenInstallDialog,
  onOpenFontsFolder,
  onRefreshFonts,
  onSelectForGenerator,
  onUninstallFont,
  isScanning
}) => {
  const [search, setSearch] = useState('');

  const installedList = fonts.filter((f) => f.isSystem || f.path);
  const filtered = installedList.filter((f) =>
    f.family.toLowerCase().includes(search.toLowerCase()) ||
    f.fullName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="h-full flex flex-col p-6 space-y-6 overflow-hidden select-text">
      {/* Top Header */}
      <div className="glass-panel p-6 rounded-2xl border border-white/10 shrink-0 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>WINDOWS FONT MANAGEMENT</span>
            </div>
            <h1 className="text-2xl font-black text-white tracking-tight mt-2">
              Installed Windows Fonts
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Fonts currently registered in your Windows Fonts Directory and Registry. Install or manage them anytime.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={onOpenInstallDialog}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-600 hover:from-emerald-400 hover:to-cyan-500 text-black text-xs font-bold tracking-wide shadow-lg flex items-center gap-2 transition-all"
            >
              <Plus className="w-4 h-4 text-black" />
              <span>Install Font File</span>
            </button>

            <button
              onClick={onOpenFontsFolder}
              className="px-3.5 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-slate-300 text-xs font-medium flex items-center gap-2 transition-colors"
            >
              <FolderOpen className="w-4 h-4 text-cyan-400" />
              <span>Open Fonts Directory</span>
            </button>

            <button
              onClick={onRefreshFonts}
              disabled={isScanning}
              className="p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-slate-300 hover:text-white transition-colors disabled:opacity-50"
              title="Rescan Windows Fonts"
            >
              <RefreshCw className={`w-4 h-4 text-emerald-400 ${isScanning ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>

        {/* Search & Metrics */}
        <div className="flex items-center justify-between gap-3 pt-2 border-t border-white/5">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search installed fonts..."
              className="w-full pl-10 pr-4 py-1.5 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-emerald-400"
            />
          </div>

          <div className="text-xs font-mono text-slate-400">
            <strong className="text-emerald-400">{filtered.length}</strong> Windows fonts active
          </div>
        </div>
      </div>

      {/* Font Table / List */}
      <div className="flex-1 overflow-y-auto pr-1">
        <div className="space-y-2">
          {filtered.map((font) => {
            const isUserFont = font.path && font.path.toLowerCase().includes('appdata');
            return (
              <div
                key={font.id}
                className="glass-card px-4 py-3 rounded-xl border border-white/5 hover:border-emerald-500/30 flex items-center justify-between gap-4 group"
              >
                <div className="w-64 shrink-0 min-w-0">
                  <h4 className="text-xs font-bold text-white group-hover:text-emerald-400 transition-colors truncate">
                    {font.family}
                  </h4>
                  <p className="text-[10px] text-slate-500 font-mono truncate mt-0.5">
                    {font.style} • {font.format} • {font.category}
                  </p>
                </div>

                <div
                  className="flex-1 min-w-0 px-4 text-xl text-slate-200 truncate cursor-pointer hover:text-cyan-300"
                  style={{ fontFamily: font.family }}
                  onClick={() => onSelectForGenerator(font)}
                >
                  AstriaxFontzz • 12345
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {font.path && (
                    <span
                      className="hidden lg:inline text-[10px] font-mono text-slate-500 max-w-[150px] truncate"
                      title={font.path}
                    >
                      {font.path}
                    </span>
                  )}

                  <button
                    onClick={() => onSelectForGenerator(font)}
                    className="px-3 py-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 text-xs font-medium flex items-center gap-1.5 border border-emerald-500/30 transition-colors"
                  >
                    <Sparkles className="w-3 h-3" />
                    <span>Use</span>
                  </button>

                  {isUserFont && onUninstallFont && (
                    <button
                      onClick={() => onUninstallFont(font.path!, font.family)}
                      className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 transition-colors"
                      title="Uninstall user font"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
