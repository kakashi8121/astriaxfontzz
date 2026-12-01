import React, { useState } from 'react';
import { HardDriveDownload, FileText, CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react';
import { FontMetadata } from '../../types';
import { Modal } from './Modal';

interface InstallFontModalProps {
  isOpen: boolean;
  onClose: () => void;
  fontFilePath?: string;
  fontMeta?: FontMetadata | null;
  onInstall: (filePath: string) => Promise<{ success: boolean; font?: FontMetadata; error?: string }>;
  onInstalledSuccess: (font: FontMetadata) => void;
}

export const InstallFontModal: React.FC<InstallFontModalProps> = ({
  isOpen,
  onClose,
  fontFilePath,
  fontMeta,
  onInstall,
  onInstalledSuccess
}) => {
  const [isInstalling, setIsInstalling] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleConfirmInstall = async () => {
    if (!fontFilePath) return;
    setIsInstalling(true);
    setError(null);

    const res = await onInstall(fontFilePath);
    setIsInstalling(false);

    if (res.success && res.font) {
      onInstalledSuccess(res.font);
      onClose();
    } else {
      setError(res.error || 'Failed to install font.');
    }
  };

  const fileSizeKb = fontMeta?.fileSize
    ? `${Math.round(fontMeta.fileSize / 1024)} KB`
    : 'Unknown';

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Install this font on Windows?"
      subtitle="AstriaxFontzz will register this font for your Windows user profile"
      maxWidth="max-w-md"
    >
      <div className="space-y-5">
        <div className="p-4 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-start gap-3">
          <HardDriveDownload className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
          <div>
            <h4 className="text-sm font-bold text-white">
              {fontMeta?.family || 'New Font File'}
            </h4>
            <p className="text-xs text-slate-300 mt-0.5">
              {fontMeta?.style || 'Regular'} • {fontMeta?.format || 'TrueType'} • {fileSizeKb}
            </p>
          </div>
        </div>

        {/* Live Font Name Preview */}
        {fontMeta?.family && (
          <div className="glass-panel p-4 rounded-xl border border-white/10 text-center">
            <span className="text-[10px] text-slate-500 uppercase tracking-wider block mb-1">
              Typographic Preview
            </span>
            <div
              className="text-2xl text-white truncate py-2"
              style={{ fontFamily: fontMeta.family }}
            >
              AstriaxFontzz 2077
            </div>
          </div>
        )}

        {fontFilePath && (
          <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 text-[11px] font-mono text-slate-400 truncate">
            Source: {fontFilePath}
          </div>
        )}

        {error && (
          <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0 text-rose-400" />
            <span>{error}</span>
          </div>
        )}

        <div className="flex justify-end gap-2 pt-2 border-t border-white/5">
          <button
            onClick={onClose}
            disabled={isInstalling}
            className="px-4 py-2 rounded-xl text-xs text-slate-400 hover:text-white transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirmInstall}
            disabled={isInstalling || !fontFilePath}
            className="px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 disabled:opacity-40 text-white text-xs font-bold tracking-wide shadow-neon-cyan flex items-center gap-2 transition-all"
          >
            {isInstalling ? (
              <span>Installing...</span>
            ) : (
              <>
                <HardDriveDownload className="w-4 h-4" />
                <span>Install Font</span>
              </>
            )}
          </button>
        </div>
      </div>
    </Modal>
  );
};
