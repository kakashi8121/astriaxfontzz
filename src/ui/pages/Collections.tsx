import React, { useState } from 'react';
import {
  FolderHeart,
  Plus,
  Trash2,
  Folder,
  Layers,
  Sparkles,
  ArrowRight,
  Edit2
} from 'lucide-react';
import { FontCollection, FontMetadata } from '../../types';
import { Modal } from '../components/Modal';

interface CollectionsProps {
  collections: FontCollection[];
  fonts: FontMetadata[];
  onCreateCollection: (name: string, description?: string, color?: string) => void;
  onDeleteCollection: (id: string) => void;
  onRemoveFontFromCollection: (collectionId: string, fontId: string) => void;
  onSelectForGenerator: (font: FontMetadata) => void;
  onNavigateToLibrary: () => void;
}

export const Collections: React.FC<CollectionsProps> = ({
  collections,
  fonts,
  onCreateCollection,
  onDeleteCollection,
  onRemoveFontFromCollection,
  onSelectForGenerator,
  onNavigateToLibrary
}) => {
  const [selectedCollectionId, setSelectedCollectionId] = useState<string>(
    collections[0]?.id || ''
  );
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [color, setColor] = useState('#00f2fe');

  const activeCollection = collections.find((c) => c.id === selectedCollectionId) || collections[0];

  const collectionFonts = activeCollection
    ? activeCollection.fontIds
        .map((id) => fonts.find((f) => f.id === id))
        .filter((f): f is FontMetadata => f !== undefined)
    : [];

  const handleCreateSubmit = () => {
    if (!name.trim()) return;
    onCreateCollection(name.trim(), description.trim(), color);
    setName('');
    setDescription('');
    setIsCreateModalOpen(false);
  };

  const colorOptions = ['#00f2fe', '#9d4edd', '#f72585', '#ffaa00', '#10b981', '#3a86ff'];

  return (
    <div className="h-full flex flex-col p-6 space-y-6 overflow-hidden select-text">
      {/* Top Header */}
      <div className="glass-panel p-6 rounded-2xl border border-white/10 shrink-0 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs font-mono">
              <FolderHeart className="w-3.5 h-3.5" />
              <span>ORGANIZED WORKSPACE</span>
            </div>
            <h1 className="text-2xl font-black text-white tracking-tight mt-2">
              Font Collections
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Curate project-specific font bundles for gaming logos, anime posters, corporate UI, and branding.
            </p>
          </div>

          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white text-xs font-bold tracking-wide shadow-neon-cyan flex items-center gap-2 shrink-0 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Create New Collection</span>
          </button>
        </div>

        {/* Collection Pill Tabs */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-white/5">
          {collections.map((col) => {
            const isSelected = activeCollection?.id === col.id;
            return (
              <button
                key={col.id}
                onClick={() => setSelectedCollectionId(col.id)}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  isSelected
                    ? 'bg-purple-500/20 text-purple-300 border border-purple-400/50 shadow-[0_0_15px_rgba(157,78,221,0.2)]'
                    : 'bg-white/[0.03] hover:bg-white/[0.08] text-slate-400 hover:text-white border border-white/5'
                }`}
              >
                <Folder className="w-3.5 h-3.5" style={{ color: col.color || '#9d4edd' }} />
                <span>{col.name}</span>
                <span className="px-1.5 py-0.2 rounded-full bg-black/40 text-[10px] font-mono text-slate-400">
                  {col.fontIds.length}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto pr-1">
        {activeCollection ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-sm font-bold text-white flex items-center gap-2">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: activeCollection.color || '#9d4edd' }}
                  />
                  <span>{activeCollection.name}</span>
                </h2>
                {activeCollection.description && (
                  <p className="text-xs text-slate-400 mt-0.5">{activeCollection.description}</p>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => onDeleteCollection(activeCollection.id)}
                  className="px-3 py-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 text-xs font-medium flex items-center gap-1.5 border border-rose-500/30 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete Collection</span>
                </button>
              </div>
            </div>

            {collectionFonts.length === 0 ? (
              <div className="h-64 flex flex-col items-center justify-center text-center space-y-3 glass-panel rounded-2xl border border-white/5">
                <Folder className="w-10 h-10 text-slate-500" />
                <h3 className="text-sm font-bold text-white">This collection is empty</h3>
                <p className="text-xs text-slate-400 max-w-sm">
                  Add fonts from the Font Library or font cards to group them here.
                </p>
                <button
                  onClick={onNavigateToLibrary}
                  className="text-xs text-cyan-400 hover:underline font-medium"
                >
                  Explore fonts in Library
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {collectionFonts.map((font) => (
                  <div
                    key={font.id}
                    className="glass-card p-4 rounded-xl border border-white/5 hover:border-purple-500/30 flex flex-col justify-between gap-3 group"
                  >
                    <div className="flex items-center justify-between">
                      <div className="min-w-0">
                        <h4 className="text-xs font-bold text-white truncate">{font.family}</h4>
                        <span className="text-[10px] text-slate-500 font-mono">{font.style}</span>
                      </div>
                      <button
                        onClick={() => onRemoveFontFromCollection(activeCollection.id, font.id)}
                        className="text-slate-500 hover:text-rose-400 p-1"
                        title="Remove from this collection"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div
                      className="text-xl text-slate-200 truncate py-1 cursor-pointer hover:text-cyan-300"
                      style={{ fontFamily: font.family }}
                      onClick={() => onSelectForGenerator(font)}
                    >
                      AstriaxFontzz
                    </div>

                    <button
                      onClick={() => onSelectForGenerator(font)}
                      className="text-xs text-cyan-400 hover:underline flex items-center gap-1 font-medium pt-1 border-t border-white/5"
                    >
                      <Sparkles className="w-3 h-3" />
                      <span>Use in Studio</span>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="h-64 flex flex-col items-center justify-center text-center glass-panel rounded-2xl">
            <p className="text-xs text-slate-400">No collections created yet.</p>
          </div>
        )}
      </div>

      {/* Create Collection Modal */}
      <Modal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        title="Create New Font Collection"
        subtitle="Organize related typography styles into a unified group"
      >
        <div className="space-y-4">
          <div>
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-1">
              Collection Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Cyberpunk Titles or Luxury Logo Pack"
              className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-cyan-400"
              autoFocus
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-1">
              Description (Optional)
            </label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g. High energy fonts for games and streams"
              className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-cyan-400"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-1">
              Badge Color
            </label>
            <div className="flex gap-2">
              {colorOptions.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setColor(c)}
                  className={`w-7 h-7 rounded-full border transition-all ${
                    color === c ? 'border-white scale-110 shadow-lg' : 'border-transparent opacity-70'
                  }`}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <button
              onClick={() => setIsCreateModalOpen(false)}
              className="px-4 py-2 rounded-xl text-xs text-slate-400 hover:text-white"
            >
              Cancel
            </button>
            <button
              onClick={handleCreateSubmit}
              disabled={!name.trim()}
              className="px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 disabled:opacity-40 text-black text-xs font-bold tracking-wide shadow-neon-cyan"
            >
              Create Collection
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
