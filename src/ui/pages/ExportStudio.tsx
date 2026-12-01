import React, { useState, useRef, useEffect } from 'react';
import {
  Share2,
  Download,
  FileImage,
  Layers,
  Sparkles,
  CheckCircle2,
  HardDrive,
  Copy,
  Check
} from 'lucide-react';
import { TypographySettings } from '../../types';
import { ExportEngine } from '../../core/exportEngine';
import { renderTypographyToCanvas } from '../../core/canvasRenderer';
import { ClipboardHelper } from '../../core/clipboardHelper';

interface ExportStudioProps {
  settings: TypographySettings;
  onUpdateSettings: (settings: TypographySettings) => void;
  onNotify: (title: string, message: string, type: 'success' | 'error') => void;
}

export const ExportStudio: React.FC<ExportStudioProps> = ({
  settings,
  onUpdateSettings,
  onNotify
}) => {
  const [format, setFormat] = useState<'png' | 'jpg' | 'svg' | 'pdf'>('png');
  const [resolution, setResolution] = useState<1 | 2 | 4>(2);
  const [filename, setFilename] = useState('AstriaxFontzz_Design_001');
  const [isExporting, setIsExporting] = useState(false);
  const [copiedImage, setCopiedImage] = useState(false);
  const [copiedSvg, setCopiedSvg] = useState(false);

  const previewCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const handleCopyImageToClipboard = async () => {
    const success = await ClipboardHelper.copyCanvasImageToClipboard(settings, resolution);
    if (success) {
      setCopiedImage(true);
      onNotify('Copied Image to Clipboard!', 'PNG bitmap copied. Paste with Ctrl+V into Discord, Word, Photoshop, etc.', 'success');
      setTimeout(() => setCopiedImage(false), 2000);
    } else {
      onNotify('Clipboard Error', 'Could not copy image to clipboard.', 'error');
    }
  };

  const handleCopySvgToClipboard = async () => {
    const success = await ClipboardHelper.copySvgToClipboard(settings);
    if (success) {
      setCopiedSvg(true);
      onNotify('Copied SVG Vector!', 'SVG markup copied to clipboard. Ready to paste.', 'success');
      setTimeout(() => setCopiedSvg(false), 2000);
    } else {
      onNotify('Clipboard Error', 'Could not copy SVG to clipboard.', 'error');
    }
  };

  useEffect(() => {
    if (previewCanvasRef.current) {
      renderTypographyToCanvas(previewCanvasRef.current, settings, 0.4);
    }
  }, [settings]);

  const handleExport = async () => {
    setIsExporting(true);
    try {
      let dataToSave: string | Buffer;
      const fullFilename = `${filename}.${format}`;

      if (format === 'png' || format === 'jpg') {
        dataToSave = await ExportEngine.exportRaster(settings, format, resolution);
      } else if (format === 'svg') {
        dataToSave = ExportEngine.exportSVG(settings);
      } else {
        const pdfArray = await ExportEngine.exportPDF(settings);
        dataToSave = new Uint8Array(pdfArray);
      }

      if (window.astriaxApi) {
        const res = await window.astriaxApi.exportFile(dataToSave, fullFilename, format);
        if (res.success && res.filePath) {
          onNotify(
            'Export Complete',
            `Saved design to ${res.filePath}`,
            'success'
          );
        } else if (res.error && res.error !== 'Export canceled by user.') {
          onNotify('Export Failed', res.error, 'error');
        }
      }
    } catch (err: any) {
      onNotify('Export Error', err?.message || 'Failed to export design.', 'error');
    } finally {
      setIsExporting(false);
    }
  };

  const formats = [
    { id: 'png', label: 'PNG Image', desc: 'Lossless raster with transparency support' },
    { id: 'jpg', label: 'JPEG Image', desc: 'High quality photography standard' },
    { id: 'svg', label: 'SVG Vector', desc: 'Infinitely scalable pure vector paths' },
    { id: 'pdf', label: 'PDF Document', desc: 'Print-ready vector document' }
  ];

  const resolutions: { val: 1 | 2 | 4; label: string; desc: string }[] = [
    { val: 1, label: '1x Standard', desc: `${settings.canvasWidth} × ${settings.canvasHeight} px (Web)` },
    { val: 2, label: '2x High-DPI', desc: `${settings.canvasWidth * 2} × ${settings.canvasHeight * 2} px (Retina/4K)` },
    { val: 4, label: '4x Ultra-Print', desc: `${settings.canvasWidth * 4} × ${settings.canvasHeight * 4} px (8K Master)` }
  ];

  return (
    <div className="h-full flex flex-col p-6 space-y-6 overflow-hidden select-text">
      {/* Top Header */}
      <div className="glass-panel p-6 rounded-2xl border border-white/10 shrink-0 space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono">
          <Share2 className="w-3.5 h-3.5" />
          <span>PRODUCTION EXPORT STUDIO</span>
        </div>
        <h1 className="text-2xl font-black text-white tracking-tight">
          Export Typography Design
        </h1>
        <p className="text-xs text-slate-400">
          Render and export your custom typography as ultra high-resolution master graphics or vectors.
        </p>
      </div>

      {/* Main 2-Column Export Layout */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 overflow-y-auto pr-1">
        {/* Left Column: Configuration Controls (7 cols) */}
        <div className="lg:col-span-7 space-y-5">
          {/* 1. Format Selection */}
          <div className="glass-panel p-5 rounded-2xl border border-white/10 space-y-3">
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
              Output Format
            </label>
            <div className="grid grid-cols-2 gap-2.5">
              {formats.map((fmt) => (
                <button
                  key={fmt.id}
                  onClick={() => setFormat(fmt.id as any)}
                  className={`p-3.5 rounded-xl border text-left transition-all ${
                    format === fmt.id
                      ? 'border-cyan-400 bg-cyan-500/10 shadow-[0_0_15px_rgba(0,242,254,0.15)]'
                      : 'border-white/10 hover:border-white/20 bg-white/[0.02]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white uppercase">{fmt.id}</span>
                    {format === fmt.id && <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />}
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">{fmt.desc}</p>
                </button>
              ))}
            </div>
          </div>

          {/* 2. Resolution Scaling (for raster) */}
          {(format === 'png' || format === 'jpg') && (
            <div className="glass-panel p-5 rounded-2xl border border-white/10 space-y-3">
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                Export Resolution
              </label>
              <div className="grid grid-cols-3 gap-2.5">
                {resolutions.map((res) => (
                  <button
                    key={res.val}
                    onClick={() => setResolution(res.val)}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      resolution === res.val
                        ? 'border-cyan-400 bg-cyan-500/10 shadow-[0_0_15px_rgba(0,242,254,0.15)]'
                        : 'border-white/10 hover:border-white/20 bg-white/[0.02]'
                    }`}
                  >
                    <span className="text-xs font-bold text-white block">{res.label}</span>
                    <span className="text-[10px] text-slate-400 font-mono mt-0.5 block truncate">
                      {res.desc}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* 3. Filename & Options */}
          <div className="glass-panel p-5 rounded-2xl border border-white/10 space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-1">
                Suggested Filename
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={filename}
                  onChange={(e) => setFilename(e.target.value)}
                  className="flex-1 px-4 py-2 rounded-xl bg-black/40 border border-white/10 text-xs font-mono text-white focus:outline-none focus:border-cyan-400"
                />
                <span className="text-xs text-slate-400 font-mono">.{format}</span>
              </div>
            </div>

            <label className="flex items-center gap-2 cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={settings.isTransparentBg}
                onChange={(e) =>
                  onUpdateSettings({ ...settings, isTransparentBg: e.target.checked })
                }
                disabled={format === 'jpg'}
                className="accent-cyan-400 rounded cursor-pointer disabled:opacity-40"
              />
              <span className="text-xs text-slate-300">
                Transparent Background (Alpha Channel)
              </span>
            </label>
          </div>

          {/* Export Action Button */}
          <button
            onClick={handleExport}
            disabled={isExporting}
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white text-sm font-bold tracking-wider shadow-neon-cyan flex items-center justify-center gap-2 transition-all disabled:opacity-50"
          >
            <Download className="w-4 h-4" />
            <span>{isExporting ? 'Rendering & Exporting...' : `Export as ${format.toUpperCase()}`}</span>
          </button>

          {/* Quick Clipboard Copy Section */}
          <div className="pt-2 border-t border-white/5 space-y-2">
            <div className="text-[10px] uppercase font-bold tracking-wider text-slate-500 px-1">
              Direct Clipboard Paste (No File Needed)
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={handleCopyImageToClipboard}
                className="py-2.5 px-3 rounded-xl bg-white/[0.04] hover:bg-cyan-500/10 border border-white/10 hover:border-cyan-500/30 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-all shadow-sm group"
              >
                {copiedImage ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400 font-bold">Image Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-cyan-400 group-hover:scale-110 transition-transform" />
                    <span>Copy PNG (Ctrl+V)</span>
                  </>
                )}
              </button>

              <button
                onClick={handleCopySvgToClipboard}
                className="py-2.5 px-3 rounded-xl bg-white/[0.04] hover:bg-purple-500/10 border border-white/10 hover:border-purple-500/30 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-all shadow-sm group"
              >
                {copiedSvg ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400 font-bold">SVG Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-purple-400 group-hover:scale-110 transition-transform" />
                    <span>Copy SVG Vector</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Live Output Preview (5 cols) */}
        <div className="lg:col-span-5 flex flex-col space-y-3">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
            Live Preview
          </label>
          <div
            className={`glass-panel p-4 rounded-2xl border border-white/10 flex-1 flex items-center justify-center min-h-[300px] overflow-hidden ${
              settings.isTransparentBg ? 'checkerboard-bg' : 'bg-[#090b14]'
            }`}
          >
            <canvas
              ref={previewCanvasRef}
              className="max-w-full max-h-full object-contain rounded shadow-2xl border border-white/5"
            />
          </div>

          <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 text-[11px] font-mono text-slate-400 flex justify-between">
            <span>Dimensions: {settings.canvasWidth} × {settings.canvasHeight} px</span>
            <span>Target: {filename}.{format}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
