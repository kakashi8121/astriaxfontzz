import React, { useState } from 'react';
import { Sparkles, Palette, HardDriveDownload, ArrowRight, Check } from 'lucide-react';
import { UserSettings } from '../../types';

interface FirstRunWizardProps {
  isOpen: boolean;
  onComplete: (settings: Partial<UserSettings>) => void;
  onScanFonts: () => void;
}

export const FirstRunWizard: React.FC<FirstRunWizardProps> = ({
  isOpen,
  onComplete,
  onScanFonts
}) => {
  const [step, setStep] = useState(1);
  const [theme, setTheme] = useState<'dark' | 'light' | 'system'>('dark');
  const [accent, setAccent] = useState('#00f2fe');

  if (!isOpen) return null;

  const accentOptions = [
    { label: 'Neon Cyan', color: '#00f2fe' },
    { label: 'Electric Purple', color: '#9d4edd' },
    { label: 'Cyber Pink', color: '#f72585' },
    { label: 'Amber Gold', color: '#ffaa00' },
    { label: 'Emerald Neon', color: '#10b981' },
    { label: 'Hyper Blue', color: '#3a86ff' }
  ];

  const handleFinish = () => {
    onComplete({
      theme,
      accentColor: accent,
      hasCompletedWizard: true
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl animate-in fade-in">
      <div className="w-full max-w-xl bg-[#0b0e1a] border border-cyan-500/30 rounded-2xl p-8 shadow-[0_0_50px_rgba(0,242,254,0.15)] flex flex-col">
        {/* Progress Dots */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2">
            {[1, 2, 3, 4].map((s) => (
              <div
                key={s}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  s === step
                    ? 'w-8 bg-cyan-400'
                    : s < step
                    ? 'w-4 bg-cyan-500/40'
                    : 'w-4 bg-white/10'
                }`}
              />
            ))}
          </div>
          <button
            onClick={handleFinish}
            className="text-xs text-slate-400 hover:text-white transition-colors"
          >
            Skip Setup
          </button>
        </div>

        {/* Step 1: Welcome */}
        {step === 1 && (
          <div className="space-y-6 text-center py-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-400 via-indigo-500 to-purple-600 p-[1.5px] mx-auto shadow-neon-cyan">
              <div className="w-full h-full bg-[#0b0e1a] rounded-[15px] flex items-center justify-center">
                <Sparkles className="w-8 h-8 text-cyan-400" />
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-white to-purple-400 tracking-wider">
                Welcome to AstriaxFontzz
              </h2>
              <p className="text-sm text-slate-400 mt-2 max-w-md mx-auto leading-relaxed">
                Your premier PC typography studio and font generator for Windows. Crafted by Sriharee (Kakashi).
              </p>
            </div>

            <button
              onClick={() => setStep(2)}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white text-xs font-bold tracking-wide shadow-neon-cyan flex items-center gap-2 mx-auto transition-all"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Step 2: Appearance */}
        {step === 2 && (
          <div className="space-y-6 py-4">
            <div className="text-center">
              <h3 className="text-xl font-bold text-white">Choose Your Appearance</h3>
              <p className="text-xs text-slate-400 mt-1">Select your preferred interface theme</p>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {(['dark', 'light', 'system'] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setTheme(t)}
                  className={`p-4 rounded-xl border flex flex-col items-center gap-2 transition-all ${
                    theme === t
                      ? 'border-cyan-400 bg-cyan-500/10 shadow-[0_0_15px_rgba(0,242,254,0.2)]'
                      : 'border-white/10 hover:border-white/20 bg-white/[0.02]'
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      t === 'dark'
                        ? 'bg-zinc-900 border border-white/20 text-white'
                        : t === 'light'
                        ? 'bg-slate-200 text-zinc-900'
                        : 'bg-gradient-to-br from-zinc-800 to-slate-200 text-cyan-400'
                    }`}
                  >
                    <Palette className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-semibold capitalize text-slate-200">{t}</span>
                </button>
              ))}
            </div>

            <div className="flex justify-between items-center pt-4">
              <button
                onClick={() => setStep(1)}
                className="text-xs text-slate-400 hover:text-white"
              >
                Back
              </button>
              <button
                onClick={() => setStep(3)}
                className="px-6 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black text-xs font-bold tracking-wide shadow-neon-cyan flex items-center gap-2"
              >
                <span>Continue</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Accent Color */}
        {step === 3 && (
          <div className="space-y-6 py-4">
            <div className="text-center">
              <h3 className="text-xl font-bold text-white">Choose Accent Glow</h3>
              <p className="text-xs text-slate-400 mt-1">Personalize the studio neon accent</p>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {accentOptions.map((opt) => (
                <button
                  key={opt.color}
                  onClick={() => setAccent(opt.color)}
                  className={`p-3 rounded-xl border flex items-center gap-3 transition-all ${
                    accent === opt.color
                      ? 'border-white/40 bg-white/[0.08] shadow-lg'
                      : 'border-white/10 hover:border-white/20 bg-white/[0.02]'
                  }`}
                >
                  <div
                    className="w-5 h-5 rounded-full shadow-sm flex items-center justify-center shrink-0"
                    style={{ backgroundColor: opt.color }}
                  >
                    {accent === opt.color && <Check className="w-3 h-3 text-black stroke-[3]" />}
                  </div>
                  <span className="text-xs font-medium text-slate-200">{opt.label}</span>
                </button>
              ))}
            </div>

            <div className="flex justify-between items-center pt-4">
              <button
                onClick={() => setStep(2)}
                className="text-xs text-slate-400 hover:text-white"
              >
                Back
              </button>
              <button
                onClick={() => setStep(4)}
                className="px-6 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black text-xs font-bold tracking-wide shadow-neon-cyan flex items-center gap-2"
              >
                <span>Continue</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 4: Scan Fonts */}
        {step === 4 && (
          <div className="space-y-6 text-center py-4">
            <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center mx-auto text-cyan-400">
              <HardDriveDownload className="w-7 h-7" />
            </div>

            <div>
              <h3 className="text-xl font-bold text-white">Index Windows Fonts</h3>
              <p className="text-xs text-slate-400 mt-2 max-w-sm mx-auto leading-relaxed">
                Scan and index all fonts installed on your Windows system so you can instantly preview them in AstriaxFontzz.
              </p>
            </div>

            <div className="pt-2 flex flex-col gap-2 max-w-xs mx-auto">
              <button
                onClick={() => {
                  onScanFonts();
                  handleFinish();
                }}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 text-white text-xs font-bold tracking-wide shadow-neon-cyan"
              >
                Scan Windows Fonts & Launch
              </button>
              <button
                onClick={handleFinish}
                className="w-full py-2 text-xs text-slate-400 hover:text-white"
              >
                Scan Later
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
