import React, { useState, useEffect, useCallback } from 'react';
import { TitleBar } from './components/TitleBar';
import { Sidebar, NavTab } from './components/Sidebar';
import { ToastContainer } from './components/Toast';
import { DragDropOverlay } from './components/DragDropOverlay';
import { InstallFontModal } from './components/InstallFontModal';
import { AboutModal } from './pages/About';
import { FirstRunWizard } from './components/FirstRunWizard';
import { Modal } from './components/Modal';

import { Dashboard } from './pages/Dashboard';
import { FontLibrary } from './pages/FontLibrary';
import { Generator } from './pages/Generator';
import { FancyTextStudio } from './pages/FancyTextStudio';
import { SymbolsStudio } from './pages/SymbolsStudio';
import { FontComparison } from './pages/FontComparison';
import { Favorites } from './pages/Favorites';
import { Collections } from './pages/Collections';
import { InstalledFonts } from './pages/InstalledFonts';
import { ExportStudio } from './pages/ExportStudio';
import { Settings } from './pages/Settings';

import {
  FontMetadata,
  TypographySettings,
  StylePreset,
  FontCollection,
  UserSettings,
  ToastMessage,
  ProjectData
} from '../types';
import { DEFAULT_TYPOGRAPHY_SETTINGS } from '../core/defaultTypography';
import { DEFAULT_STYLE_PRESETS } from '../core/defaultPresets';
import { DEFAULT_USER_SETTINGS } from '../core/defaultSettings';
import { ProjectManager } from '../core/projectManager';
import { loadFontFileIntoDocument } from './utils/fontLoader';

export const App: React.FC = () => {
  // Navigation & UI States
  const [activeTab, setActiveTab] = useState<NavTab>('dashboard');
  const [isScanning, setIsScanning] = useState(false);
  const [scanCount, setScanCount] = useState<number>(0);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [isAboutOpen, setIsAboutOpen] = useState(false);

  // Drag & Drop
  const [isDraggingFile, setIsDraggingFile] = useState(false);
  const [pendingInstallFile, setPendingInstallFile] = useState<{
    path: string;
    meta: FontMetadata | null;
  } | null>(null);

  // Core Data States
  const [fonts, setFonts] = useState<FontMetadata[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [collections, setCollections] = useState<FontCollection[]>([]);
  const [userPresets, setUserPresets] = useState<StylePreset[]>([]);
  const [recentFontIds, setRecentFontIds] = useState<string[]>([]);
  const [userSettings, setUserSettings] = useState<UserSettings>(DEFAULT_USER_SETTINGS);

  // Active Typography Settings
  const [typographySettings, setTypographySettings] = useState<TypographySettings>(
    DEFAULT_TYPOGRAPHY_SETTINGS
  );

  // Recovery Prompt
  const [recoveredProject, setRecoveredProject] = useState<ProjectData | null>(null);

  // Dispatch Toast Notification
  const addToast = useCallback(
    (title: string, message: string, type: 'success' | 'info' | 'warning' | 'error' = 'info') => {
      const id = `toast-${Date.now()}-${Math.random()}`;
      setToasts((prev) => [...prev, { id, title, message, type }]);
    },
    []
  );

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Initial Load & IPC setup
  useEffect(() => {
    if (window.astriaxApi) {
      // 1. Load initial cached fonts
      window.astriaxApi.getCachedFonts().then((cached) => {
        if (cached && cached.length > 0) {
          setFonts(cached);
        }
      });

      // 2. Load stored preferences, favorites, collections
      window.astriaxApi.getStore().then((store) => {
        if (store) {
          setFavorites(store.favorites || []);
          setCollections(store.collections || []);
          setUserPresets(store.userPresets || []);
          setRecentFontIds(store.recentFonts || []);
          if (store.settings) {
            setUserSettings(store.settings);
          }
        }
      });

      // 3. Check for auto-save recovery
      const autoSaved = ProjectManager.getAutoSavedProject();
      if (autoSaved && autoSaved.settings) {
        setRecoveredProject(autoSaved);
      }

      // 4. Background scan progress listener
      const unsubProgress = window.astriaxApi.onFontScanProgress((count) => {
        setScanCount(count);
      });

      // 5. Trigger initial background scan
      handleScanFonts();

      return unsubProgress;
    }
  }, []);

  // Preload bundled offline creative fonts smoothly in the background so Canvas & Library render them immediately
  useEffect(() => {
    const bundled = fonts.filter((f) => !f.isSystem && f.path);
    if (bundled.length === 0) return;

    let cancelled = false;
    (async () => {
      for (let i = 0; i < bundled.length; i += 8) {
        if (cancelled) return;
        const batch = bundled.slice(i, i + 8);
        await Promise.allSettled(
          batch.map((f) => loadFontFileIntoDocument(f.family, f.path))
        );
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [fonts]);

  // Update theme & accent CSS variables
  useEffect(() => {
    document.documentElement.style.setProperty('--accent-color', userSettings.accentColor);
    document.documentElement.style.setProperty(
      '--accent-glow',
      `${userSettings.accentColor}55`
    );
    if (userSettings.theme === 'light') {
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
    }
  }, [userSettings]);

  // Debounced Auto-Save
  useEffect(() => {
    const timer = setTimeout(() => {
      ProjectManager.autoSave(typographySettings);
    }, 1500);
    return () => clearTimeout(timer);
  }, [typographySettings]);

  // Scan Windows Fonts
  const handleScanFonts = async () => {
    if (isScanning || !window.astriaxApi) return;
    setIsScanning(true);
    try {
      const results = await window.astriaxApi.scanFonts();
      setFonts(results);
      addToast('Font Index Updated', `${results.length} fonts detected and ready.`, 'info');
    } catch (err: any) {
      addToast('Scan Notice', 'Finished index scan.', 'info');
    } finally {
      setIsScanning(false);
    }
  };

  // Toggle Favorite
  const handleToggleFavorite = async (fontId: string) => {
    if (!window.astriaxApi) return;
    const updated = await window.astriaxApi.toggleFavorite(fontId);
    setFavorites(updated);
    const isNowFav = updated.includes(fontId);
    addToast(
      isNowFav ? 'Added to Favorites' : 'Removed from Favorites',
      isNowFav ? 'Font saved to your favorites.' : 'Font removed from your favorites.',
      'info'
    );
  };

  // Select Font for Generator Workspace
  const handleSelectFontForGenerator = async (font: FontMetadata) => {
    if (font.path) {
      loadFontFileIntoDocument(font.family, font.path);
    }

    setTypographySettings((prev) => ({
      ...prev,
      fontFamily: font.family,
      fontWeight: font.weight || prev.fontWeight
    }));

    if (window.astriaxApi) {
      const updatedRecents = await window.astriaxApi.addRecentFont(font.id);
      setRecentFontIds(updatedRecents);
    }

    setActiveTab('generator');
  };

  // Collections Management
  const handleCreateCollection = (name: string, description?: string, color?: string) => {
    const newCol: FontCollection = {
      id: `col-${Date.now()}`,
      name,
      description,
      createdAt: Date.now(),
      fontIds: [],
      color: color || '#00f2fe'
    };
    const updated = [...collections, newCol];
    setCollections(updated);
    window.astriaxApi?.updateStore({ collections: updated });
    addToast('Collection Created', `Created collection "${name}".`, 'success');
  };

  const handleDeleteCollection = (id: string) => {
    const updated = collections.filter((c) => c.id !== id);
    setCollections(updated);
    window.astriaxApi?.updateStore({ collections: updated });
    addToast('Collection Deleted', 'Collection removed.', 'info');
  };

  const handleAddFontToCollection = (collectionId: string, fontId: string) => {
    const updated = collections.map((col) => {
      if (col.id === collectionId && !col.fontIds.includes(fontId)) {
        return { ...col, fontIds: [...col.fontIds, fontId] };
      }
      return col;
    });
    setCollections(updated);
    window.astriaxApi?.updateStore({ collections: updated });
    const colName = collections.find((c) => c.id === collectionId)?.name || 'Collection';
    addToast('Added to Collection', `Font added to "${colName}".`, 'success');
  };

  const handleRemoveFontFromCollection = (collectionId: string, fontId: string) => {
    const updated = collections.map((col) => {
      if (col.id === collectionId) {
        return { ...col, fontIds: col.fontIds.filter((id) => id !== fontId) };
      }
      return col;
    });
    setCollections(updated);
    window.astriaxApi?.updateStore({ collections: updated });
  };

  // Custom Preset Management
  const handleSaveCustomPreset = (preset: StylePreset) => {
    const updated = [...userPresets, preset];
    setUserPresets(updated);
    window.astriaxApi?.updateStore({ userPresets: updated });
    addToast('Preset Saved', `Custom preset "${preset.name}" saved.`, 'success');
  };

  const handleDeleteCustomPreset = (id: string) => {
    const updated = userPresets.filter((p) => p.id !== id);
    setUserPresets(updated);
    window.astriaxApi?.updateStore({ userPresets: updated });
  };

  // Project Save & Load
  const handleSaveProject = async () => {
    if (!window.astriaxApi) return;
    const project = ProjectManager.createNewProject(
      typographySettings,
      typographySettings.text.slice(0, 20) || 'Typography Project'
    );
    const res = await window.astriaxApi.saveProject(project);
    if (res.success && res.filePath) {
      addToast('Project Saved', `Project saved to ${res.filePath}`, 'success');
    }
  };

  const handleOpenProject = async () => {
    if (!window.astriaxApi) return;
    const res = await window.astriaxApi.openProject();
    if (res.success && res.project) {
      setTypographySettings(res.project.settings);
      setActiveTab('generator');
      addToast('Project Opened', `Loaded "${res.project.title}"`, 'success');
    }
  };

  // Drag & Drop Handler
  useEffect(() => {
    const handleDragOver = (e: DragEvent) => {
      e.preventDefault();
      if (e.dataTransfer?.types.includes('Files')) {
        setIsDraggingFile(true);
      }
    };

    const handleDragLeave = (e: DragEvent) => {
      e.preventDefault();
      if (e.relatedTarget === null) {
        setIsDraggingFile(false);
      }
    };

    const handleDrop = async (e: DragEvent) => {
      e.preventDefault();
      setIsDraggingFile(false);

      const files = e.dataTransfer?.files;
      if (files && files.length > 0) {
        const file = files[0];
        const ext = file.name.slice(file.name.lastIndexOf('.')).toLowerCase();
        if (['.ttf', '.otf', '.ttc'].includes(ext)) {
          // Read metadata and open install modal
          const filePath = (file as any).path || file.name;
          let meta: FontMetadata | null = null;
          if (window.astriaxApi) {
            meta = await window.astriaxApi.readFontDetails(filePath);
          }
          setPendingInstallFile({ path: filePath, meta });
        } else {
          addToast(
            'Unsupported File',
            'Please drop a valid .ttf, .otf, or .ttc font file.',
            'warning'
          );
        }
      }
    };

    window.addEventListener('dragover', handleDragOver);
    window.addEventListener('dragleave', handleDragLeave);
    window.addEventListener('drop', handleDrop);

    return () => {
      window.removeEventListener('dragover', handleDragOver);
      window.removeEventListener('dragleave', handleDragLeave);
      window.removeEventListener('drop', handleDrop);
    };
  }, [addToast]);

  // Global Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && !e.shiftKey && e.key.toLowerCase() === 'n') {
        e.preventDefault();
        setTypographySettings(DEFAULT_TYPOGRAPHY_SETTINGS);
        setActiveTab('generator');
        addToast('New Project', 'Reset workspace to clean project.', 'info');
      } else if (e.ctrlKey && !e.shiftKey && e.key.toLowerCase() === 'o') {
        e.preventDefault();
        handleOpenProject();
      } else if (e.ctrlKey && !e.shiftKey && e.key.toLowerCase() === 's') {
        e.preventDefault();
        handleSaveProject();
      } else if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 's') {
        e.preventDefault();
        handleSaveProject();
      } else if (e.ctrlKey && e.key.toLowerCase() === 'f') {
        e.preventDefault();
        setActiveTab('library');
      } else if (e.ctrlKey && e.key.toLowerCase() === 'e') {
        e.preventDefault();
        setActiveTab('export');
      } else if (e.ctrlKey && e.key === ',') {
        e.preventDefault();
        setActiveTab('settings');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [typographySettings, addToast]);

  // All presets combined
  const allPresets = [...DEFAULT_STYLE_PRESETS, ...userPresets];
  const recentFonts = recentFontIds
    .map((id) => fonts.find((f) => f.id === id))
    .filter((f): f is FontMetadata => f !== undefined);

  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden bg-[#07090e] text-slate-100">
      {/* Custom Title Bar */}
      <TitleBar
        onOpenSearch={() => setActiveTab('library')}
        onOpenSettings={() => setActiveTab('settings')}
        onRefreshFonts={handleScanFonts}
        isScanning={isScanning}
        scanCount={scanCount}
      />

      {/* Main Workspace Frame */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar Navigation */}
        <Sidebar
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          onOpenAbout={() => setIsAboutOpen(true)}
          favoritesCount={favorites.length}
          collectionsCount={collections.length}
        />

        {/* Tab Page Router */}
        <main className="flex-1 h-full overflow-hidden relative">
          {activeTab === 'dashboard' && (
            <Dashboard
              fonts={fonts}
              favoritesCount={favorites.length}
              collectionsCount={collections.length}
              recentFonts={recentFonts}
              onNavigate={setActiveTab}
              onSelectFontForGenerator={handleSelectFontForGenerator}
              onOpenInstallModal={() => {
                window.astriaxApi?.pickFontFile().then((res) => {
                  if (res.success && res.filePath) {
                    window.astriaxApi?.readFontDetails(res.filePath).then((meta) => {
                      setPendingInstallFile({ path: res.filePath!, meta });
                    });
                  }
                });
              }}
            />
          )}

          {activeTab === 'library' && (
            <FontLibrary
              fonts={fonts}
              favorites={favorites}
              collections={collections}
              onToggleFavorite={handleToggleFavorite}
              onSelectForGenerator={handleSelectFontForGenerator}
              onAddToCollection={handleAddFontToCollection}
              onRefreshFonts={handleScanFonts}
              isScanning={isScanning}
            />
          )}

          {activeTab === 'generator' && (
            <Generator
              settings={typographySettings}
              onChangeSettings={setTypographySettings}
              fonts={fonts}
              presets={allPresets}
              onSaveCustomPreset={handleSaveCustomPreset}
              onDeleteCustomPreset={handleDeleteCustomPreset}
              onOpenExport={() => setActiveTab('export')}
              onSaveProject={handleSaveProject}
              onNotify={(title, msg, type) => addToast(title, msg, type)}
            />
          )}

          {activeTab === 'fancyText' && (
            <FancyTextStudio
              onSendToGenerator={(txt) => {
                setTypographySettings((prev) => ({ ...prev, text: txt }));
                setActiveTab('generator');
                addToast('Loaded into Generator', 'Sent styled typography to Generator canvas.', 'success');
              }}
              onNotify={(title, msg, type) => addToast(title, msg, type)}
            />
          )}

          {activeTab === 'symbols' && (
            <SymbolsStudio
              onInsertSymbolToGenerator={(symbol) => {
                setTypographySettings((prev) => ({
                  ...prev,
                  text: prev.text ? `${prev.text} ${symbol}` : symbol
                }));
              }}
              onOpenGenerator={() => setActiveTab('generator')}
              onNotify={(title, msg, type) => addToast(title, msg, type)}
            />
          )}

          {activeTab === 'comparison' && (
            <FontComparison
              fonts={fonts}
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
              onSelectForGenerator={handleSelectFontForGenerator}
              onOpenExport={() => setActiveTab('export')}
            />
          )}

          {activeTab === 'favorites' && (
            <Favorites
              fonts={fonts}
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
              onSelectForGenerator={handleSelectFontForGenerator}
              onNavigateToLibrary={() => setActiveTab('library')}
            />
          )}

          {activeTab === 'collections' && (
            <Collections
              collections={collections}
              fonts={fonts}
              onCreateCollection={handleCreateCollection}
              onDeleteCollection={handleDeleteCollection}
              onRemoveFontFromCollection={handleRemoveFontFromCollection}
              onSelectForGenerator={handleSelectFontForGenerator}
              onNavigateToLibrary={() => setActiveTab('library')}
            />
          )}

          {activeTab === 'installed' && (
            <InstalledFonts
              fonts={fonts}
              onOpenInstallDialog={() => {
                window.astriaxApi?.pickFontFile().then((res) => {
                  if (res.success && res.filePath) {
                    window.astriaxApi?.readFontDetails(res.filePath).then((meta) => {
                      setPendingInstallFile({ path: res.filePath!, meta });
                    });
                  }
                });
              }}
              onOpenFontsFolder={() => window.astriaxApi?.openFontsFolder()}
              onRefreshFonts={handleScanFonts}
              onSelectForGenerator={handleSelectFontForGenerator}
              onUninstallFont={(path, name) => {
                window.astriaxApi?.uninstallFont(path, name).then((res) => {
                  if (res.success) {
                    addToast('Font Uninstalled', `${name} uninstalled.`, 'info');
                    handleScanFonts();
                  }
                });
              }}
              isScanning={isScanning}
            />
          )}

          {activeTab === 'export' && (
            <ExportStudio
              settings={typographySettings}
              onUpdateSettings={setTypographySettings}
              onNotify={(title, msg, type) => addToast(title, msg, type)}
            />
          )}

          {activeTab === 'settings' && (
            <Settings
              settings={userSettings}
              onChange={(updated) => {
                setUserSettings(updated);
                window.astriaxApi?.updateStore({ settings: updated });
              }}
              onClearCache={handleScanFonts}
              onNotify={(title, msg, type) => addToast(title, msg, type)}
            />
          )}
        </main>
      </div>

      {/* Global Toast Notification Stack */}
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />

      {/* Drag & Drop Visual Overlay */}
      <DragDropOverlay isDragging={isDraggingFile} />

      {/* Install Font Modal */}
      <InstallFontModal
        isOpen={pendingInstallFile !== null}
        onClose={() => setPendingInstallFile(null)}
        fontFilePath={pendingInstallFile?.path}
        fontMeta={pendingInstallFile?.meta}
        onInstall={async (path) => {
          if (!window.astriaxApi) return { success: false, error: 'API unavailable' };
          return await window.astriaxApi.installFont(path);
        }}
        onInstalledSuccess={(newFont) => {
          if (newFont.path) {
            loadFontFileIntoDocument(newFont.family, newFont.path);
          }
          addToast('Font Installed', `${newFont.family} has been added successfully.`, 'success');
          handleScanFonts();
          handleSelectFontForGenerator(newFont);
        }}
      />

      {/* About Modal */}
      <AboutModal isOpen={isAboutOpen} onClose={() => setIsAboutOpen(false)} />

      {/* First-Run Welcome Wizard */}
      <FirstRunWizard
        isOpen={!userSettings.hasCompletedWizard}
        onComplete={(partial) => {
          const updated = { ...userSettings, ...partial };
          setUserSettings(updated);
          window.astriaxApi?.updateStore({ settings: updated });
        }}
        onScanFonts={handleScanFonts}
      />

      {/* Auto-Save Project Recovery Prompt */}
      {recoveredProject && (
        <Modal
          isOpen={true}
          onClose={() => setRecoveredProject(null)}
          title="Recovered Project"
          subtitle="AstriaxFontzz detected an unsaved project from a previous session."
          maxWidth="max-w-md"
        >
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-cyan-500/10 border border-cyan-500/30">
              <span className="text-[10px] text-cyan-400 font-mono uppercase block">Project Title</span>
              <h4 className="text-sm font-bold text-white mt-0.5">{recoveredProject.title}</h4>
              <p className="text-xs text-slate-400 mt-1">
                Font: {recoveredProject.settings.fontFamily} • Size: {recoveredProject.settings.fontSize}px
              </p>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-white/5">
              <button
                onClick={() => {
                  ProjectManager.clearAutoSave();
                  setRecoveredProject(null);
                  addToast('Project Discarded', 'Recovered project discarded.', 'info');
                }}
                className="px-4 py-2 rounded-xl text-xs text-slate-400 hover:text-white"
              >
                Discard
              </button>
              <button
                onClick={() => {
                  setTypographySettings(recoveredProject.settings);
                  setActiveTab('generator');
                  setRecoveredProject(null);
                  addToast('Project Restored', 'Restored recovered project into workspace.', 'success');
                }}
                className="px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black text-xs font-bold tracking-wide shadow-neon-cyan"
              >
                Restore Project
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
