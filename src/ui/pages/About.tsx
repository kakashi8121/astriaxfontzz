import React from 'react';
import { Sparkles, Info, Shield, Cpu, RefreshCw, ExternalLink } from 'lucide-react';
import { Modal } from '../components/Modal';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AboutModal: React.FC<AboutModalProps> = ({ isOpen, onClose }) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="About AstriaxFontzz"
      subtitle="PC Font Generator & Creative Typography Studio"
      maxWidth="max-w-lg"
    >
      <div className="space-y-6 text-center select-text">
        {/* Brand Icon Header */}
        <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-cyan-400/50 mx-auto shadow-neon-cyan">
          <img src="./icon.png" alt="Astria" className="w-full h-full object-cover" />
        </div>

        <div>
          <h2 className="text-2xl font-black text-white tracking-wider">
            ASTRIAXFONTZZ
          </h2>
          <p className="text-xs font-mono text-cyan-400 mt-0.5 uppercase tracking-widest">
            PC Font Generator • Version 1.0.0
          </p>
          <p className="text-xs text-slate-400 mt-2">
            Designed & Developed by <strong className="text-white font-semibold">Sriharee (Kakashi)</strong>
          </p>
        </div>

        {/* System & Architecture Info */}
        <div className="glass-panel p-4 rounded-xl border border-white/5 text-left space-y-2">
          <span className="text-[10px] text-slate-500 uppercase tracking-wider font-mono block">
            Environment & System
          </span>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="flex justify-between p-2 rounded-lg bg-black/40 border border-white/5 font-mono text-[11px]">
              <span className="text-slate-500">Framework:</span>
              <span className="text-slate-200">Electron 35</span>
            </div>
            <div className="flex justify-between p-2 rounded-lg bg-black/40 border border-white/5 font-mono text-[11px]">
              <span className="text-slate-500">Platform:</span>
              <span className="text-slate-200">Windows (x64)</span>
            </div>
            <div className="flex justify-between p-2 rounded-lg bg-black/40 border border-white/5 font-mono text-[11px]">
              <span className="text-slate-500">Engine:</span>
              <span className="text-slate-200">V8 / Node 24</span>
            </div>
            <div className="flex justify-between p-2 rounded-lg bg-black/40 border border-white/5 font-mono text-[11px]">
              <span className="text-slate-500">UI Stack:</span>
              <span className="text-slate-200">React 19 & Tailwind</span>
            </div>
          </div>
        </div>

        {/* Copyright & License */}
        <div className="text-[11px] text-slate-500 space-y-1">
          <p>© 2026 Sriharee (Kakashi). All rights reserved.</p>
          <p>Released under the MIT License. Built for creators and developers.</p>
        </div>

        {/* Action Button */}
        <div className="flex justify-center pt-2">
          <button
            onClick={() => {
              alert('AstriaxFontzz is running the latest production build (v1.0.0).');
            }}
            className="px-4 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs text-slate-300 hover:text-white flex items-center gap-2 transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5 text-cyan-400" />
            <span>Check for Updates</span>
          </button>
        </div>
      </div>
    </Modal>
  );
};
