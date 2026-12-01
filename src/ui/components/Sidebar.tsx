import React from 'react';
import {
  LayoutDashboard,
  Layers,
  Sparkles,
  Bookmark,
  FolderHeart,
  HardDriveDownload,
  Share2,
  Sliders,
  Info,
  Scale,
  Compass,
  Wand2
} from 'lucide-react';

export type NavTab =
  | 'dashboard'
  | 'library'
  | 'generator'
  | 'fancyText'
  | 'symbols'
  | 'comparison'
  | 'favorites'
  | 'collections'
  | 'installed'
  | 'export'
  | 'settings';

interface SidebarProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  onOpenAbout: () => void;
  favoritesCount?: number;
  collectionsCount?: number;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onSelectTab,
  onOpenAbout,
  favoritesCount = 0,
  collectionsCount = 0
}) => {
  const navItems: { id: NavTab; label: string; icon: React.ReactNode; badge?: number }[] = [
    { id: 'dashboard', label: 'Home', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'library', label: 'Font Library', icon: <Layers className="w-4 h-4" /> },
    { id: 'generator', label: 'Generator', icon: <Sparkles className="w-4 h-4" /> },
    { id: 'fancyText', label: 'Copy & Paste Fonts', icon: <Wand2 className="w-4 h-4 text-pink-400" /> },
    { id: 'symbols', label: 'Symbols & Glyphs', icon: <Compass className="w-4 h-4" /> },
    { id: 'comparison', label: 'Comparison', icon: <Scale className="w-4 h-4" /> },
    {
      id: 'favorites',
      label: 'Favorites',
      icon: <Bookmark className="w-4 h-4" />,
      badge: favoritesCount > 0 ? favoritesCount : undefined
    },
    {
      id: 'collections',
      label: 'Collections',
      icon: <FolderHeart className="w-4 h-4" />,
      badge: collectionsCount > 0 ? collectionsCount : undefined
    },
    { id: 'installed', label: 'Installed Fonts', icon: <HardDriveDownload className="w-4 h-4" /> },
    { id: 'export', label: 'Export Studio', icon: <Share2 className="w-4 h-4" /> },
    { id: 'settings', label: 'Settings', icon: <Sliders className="w-4 h-4" /> }
  ];

  return (
    <aside className="w-64 h-full bg-[#0a0d17]/80 border-r border-white/5 flex flex-col justify-between p-3 select-none backdrop-blur-xl">
      {/* Top Nav List */}
      <div className="space-y-1">
        <div className="px-3 py-2 text-[10px] font-semibold tracking-wider text-slate-500 uppercase">
          Studio Workspace
        </div>

        <nav className="space-y-0.5">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelectTab(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/10 text-cyan-400 border border-cyan-500/30 shadow-[0_0_15px_rgba(0,242,254,0.15)]'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.04] border border-transparent'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={isActive ? 'text-cyan-400' : 'text-slate-500 group-hover:text-slate-400'}>
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </div>

                {item.badge !== undefined && (
                  <span
                    className={`px-1.5 py-0.5 rounded-full text-[10px] font-mono font-bold ${
                      isActive
                        ? 'bg-cyan-400/20 text-cyan-300'
                        : 'bg-white/10 text-slate-400'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Branding & Signature */}
      <div className="pt-4 border-t border-white/5 space-y-2">
        <button
          onClick={onOpenAbout}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs text-slate-400 hover:text-cyan-300 hover:bg-white/[0.04] transition-colors"
        >
          <Info className="w-3.5 h-3.5 text-cyan-400" />
          <span>About AstriaxFontzz</span>
        </button>

        <div className="px-3 py-2.5 rounded-xl bg-white/[0.02] border border-white/5 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg overflow-hidden border border-white/10 shrink-0">
            <img src="./icon.png" alt="Astria" className="w-full h-full object-cover" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center justify-between gap-1">
              <span className="text-xs font-bold text-slate-200 truncate">AstriaxFontzz</span>
              <span className="text-[9px] font-mono text-cyan-400 font-medium">v1.0.0</span>
            </div>
            <p className="text-[10px] text-slate-500 truncate">
              Crafted by <span className="text-slate-300 font-medium">Sriharee (Kakashi)</span>
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
};
