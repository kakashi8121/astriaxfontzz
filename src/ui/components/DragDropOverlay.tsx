import React from 'react';
import { UploadCloud, FileType } from 'lucide-react';

interface DragDropOverlayProps {
  isDragging: boolean;
}

export const DragDropOverlay: React.FC<DragDropOverlayProps> = ({ isDragging }) => {
  if (!isDragging) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-8 bg-[#07090e]/85 backdrop-blur-2xl pointer-events-none animate-in fade-in duration-150">
      <div className="w-full max-w-lg p-10 rounded-3xl border-2 border-dashed border-cyan-400 bg-cyan-950/20 shadow-[0_0_60px_rgba(0,242,254,0.3)] flex flex-col items-center justify-center text-center space-y-4">
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-cyan-400 to-purple-600 p-[2px] shadow-neon-cyan animate-bounce">
          <div className="w-full h-full bg-[#0b0e1a] rounded-[14px] flex items-center justify-center">
            <UploadCloud className="w-10 h-10 text-cyan-400" />
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-black text-white tracking-wide">
            Drop Font Files Here
          </h2>
          <p className="text-xs text-slate-300 mt-2 max-w-sm leading-relaxed">
            Release your <span className="text-cyan-400 font-mono">.ttf</span>,{' '}
            <span className="text-cyan-400 font-mono">.otf</span>, or{' '}
            <span className="text-cyan-400 font-mono">.ttc</span> files to inspect and install them directly into Windows.
          </p>
        </div>

        <div className="flex items-center gap-2 pt-2">
          <span className="px-2.5 py-1 rounded-md bg-white/10 text-[10px] font-mono text-slate-300">
            TrueType
          </span>
          <span className="px-2.5 py-1 rounded-md bg-white/10 text-[10px] font-mono text-slate-300">
            OpenType
          </span>
          <span className="px-2.5 py-1 rounded-md bg-white/10 text-[10px] font-mono text-slate-300">
            Collections
          </span>
        </div>
      </div>
    </div>
  );
};
