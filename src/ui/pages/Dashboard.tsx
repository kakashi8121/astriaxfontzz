import React, { useState } from 'react';
import {
  Sparkles,
  Layers,
  Bookmark,
  FolderHeart,
  HardDriveDownload,
  ArrowRight,
  PlusCircle,
  Compass,
  Palette,
  Eye
} from 'lucide-react';
import { FontMetadata } from '../../types';
import { StatCard } from '../components/StatCard';
import { NavTab } from '../components/Sidebar';

interface DashboardProps {
  fonts: FontMetadata[];
  favoritesCount: number;
  collectionsCount: number;
  recentFonts: FontMetadata[];
  onNavigate: (tab: NavTab) => void;
  onSelectFontForGenerator: (font: FontMetadata) => void;
  onOpenInstallModal: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  fonts,
  favoritesCount,
  collectionsCount,
  recentFonts,
  onNavigate,
  onSelectFontForGenerator,
  onOpenInstallModal
}) => {
  const [previewText, setPreviewText] = useState('AstriaxFontzz');

  const featuredFamilies = [
    { name: 'Orbitron', style: 'Bold', category: 'Cyber / Sci-Fi' },
    { name: 'Cinzel', style: 'Roman Luxury', category: 'Serif / Royal' },
    { name: 'Syne', style: 'Heavy Display', category: 'Modern Poster' },
    { name: 'Inter', style: 'Clean Grotesk', category: 'Modern UI' },
    { name: 'Permanent Marker', style: 'Brush Anime', category: 'Handwritten' }
  ];

  return (
    <div className="h-full overflow-y-auto p-8 space-y-8 select-text">
      {/* Hero Welcome Banner */}
      <div className="relative rounded-2xl p-8 overflow-hidden bg-gradient-to-r from-cyan-950/40 via-purple-950/30 to-[#0c0f1d] border border-cyan-500/20 shadow-[0_10px_35px_rgba(0,0,0,0.5)]">
        {/* Glow ambient background lights */}
        <div className="absolute top-0 right-1/4 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-10 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>CREATIVE TYPOGRAPHY STUDIO</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            Create something <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-300 to-purple-400">
              extraordinary.
            </span>
          </h1>

          <p className="text-sm text-slate-300 leading-relaxed max-w-xl">
            Explore, preview and generate beautiful typography with <strong className="text-white">AstriaxFontzz</strong>.
            Real-time high-DPI rendering, cyber glowing presets, Unicode symbols, and native Windows font management.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => onNavigate('generator')}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white text-xs font-bold tracking-wide shadow-neon-cyan flex items-center gap-2 transition-all"
            >
              <Sparkles className="w-4 h-4" />
              <span>Open Typography Studio</span>
            </button>

            <button
              onClick={() => onNavigate('library')}
              className="px-4 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-slate-200 text-xs font-medium flex items-center gap-2 transition-colors"
            >
              <Layers className="w-4 h-4 text-slate-400" />
              <span>Browse All Fonts</span>
            </button>

            <button
              onClick={onOpenInstallModal}
              className="px-4 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-slate-200 text-xs font-medium flex items-center gap-2 transition-colors"
            >
              <PlusCircle className="w-4 h-4 text-emerald-400" />
              <span>Install Windows Font</span>
            </button>
          </div>
        </div>
      </div>

      {/* Global Interactive Quick Preview Input */}
      <div className="glass-panel p-6 rounded-2xl border border-white/10 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Palette className="w-4 h-4 text-cyan-400" />
            <h2 className="text-sm font-bold text-white tracking-wide">Interactive Typography Sandbox</h2>
          </div>
          <span className="text-xs text-slate-400">Type anything to see instant previews below</span>
        </div>

        <div className="relative">
          <input
            type="text"
            value={previewText}
            onChange={(e) => setPreviewText(e.target.value)}
            placeholder="Type something to preview..."
            className="w-full px-5 py-3.5 rounded-xl bg-black/40 border border-white/15 text-lg font-medium text-white focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20 transition-all placeholder:text-slate-600"
          />
        </div>

        {/* Live Font Sample Strips */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
          {featuredFamilies.map((item) => {
            const fontObj = fonts.find((f) => f.family.toLowerCase() === item.name.toLowerCase());
            return (
              <div
                key={item.name}
                onClick={() => {
                  if (fontObj) onSelectFontForGenerator(fontObj);
                  else onNavigate('generator');
                }}
                className="glass-card p-4 rounded-xl border border-white/5 hover:border-cyan-500/30 cursor-pointer group flex flex-col justify-between gap-3"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xs font-bold text-white tracking-wide group-hover:text-cyan-400 transition-colors">
                      {item.name}
                    </h3>
                    <span className="text-[10px] text-slate-500 font-mono">{item.category}</span>
                  </div>
                  <span className="text-[11px] text-slate-500 group-hover:text-cyan-400 flex items-center gap-1">
                    <span>Use</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>

                <div
                  className="text-2xl text-slate-100 truncate py-1 tracking-wide"
                  style={{ fontFamily: item.name }}
                >
                  {previewText || 'AstriaxFontzz'}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Metrics & Stat Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        <StatCard
          label="Total Fonts"
          value={fonts.length}
          icon={<Layers className="w-4 h-4" />}
          subtitle="System & Web fonts"
          color="#00f2fe"
          onClick={() => onNavigate('library')}
        />
        <StatCard
          label="Favorites"
          value={favoritesCount}
          icon={<Bookmark className="w-4 h-4" />}
          subtitle="Starred typography"
          color="#f72585"
          onClick={() => onNavigate('favorites')}
        />
        <StatCard
          label="Collections"
          value={collectionsCount}
          icon={<FolderHeart className="w-4 h-4" />}
          subtitle="Curated groups"
          color="#9d4edd"
          onClick={() => onNavigate('collections')}
        />
        <StatCard
          label="Recently Used"
          value={recentFonts.length}
          icon={<Sparkles className="w-4 h-4" />}
          subtitle="Workspace history"
          color="#ffaa00"
        />
        <StatCard
          label="Installed Fonts"
          value={fonts.filter((f) => f.isSystem).length}
          icon={<HardDriveDownload className="w-4 h-4" />}
          subtitle="Windows registry"
          color="#10b981"
          onClick={() => onNavigate('installed')}
        />
      </div>

      {/* Recently Used Fonts section */}
      {recentFonts.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-white tracking-wide">Recently Used in Workspace</h2>
            <button
              onClick={() => onNavigate('library')}
              className="text-xs text-cyan-400 hover:underline flex items-center gap-1"
            >
              <span>View all in Library</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {recentFonts.slice(0, 8).map((font) => (
              <div
                key={font.id}
                onClick={() => onSelectFontForGenerator(font)}
                className="glass-card p-4 rounded-xl border border-white/5 hover:border-cyan-500/40 cursor-pointer group"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white group-hover:text-cyan-400 transition-colors truncate">
                    {font.family}
                  </span>
                  <span className="text-[10px] text-slate-500 font-mono">{font.style}</span>
                </div>
                <div
                  className="mt-3 text-xl text-slate-200 truncate py-1"
                  style={{ fontFamily: font.family }}
                >
                  {previewText || 'AstriaxFontzz'}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
