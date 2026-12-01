import React, { useRef, useEffect, useState } from 'react';
import { ZoomIn, ZoomOut, Maximize, Grid, Eye } from 'lucide-react';
import { TypographySettings } from '../../types';
import { renderTypographyToCanvas } from '../../core/canvasRenderer';

interface CanvasWorkspaceProps {
  settings: TypographySettings;
  onUpdateCanvasSize: (width: number, height: number) => void;
}

export const CanvasWorkspace: React.FC<CanvasWorkspaceProps> = ({
  settings,
  onUpdateCanvasSize
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [zoom, setZoom] = useState<number>(0.65);
  const [showGrid, setShowGrid] = useState<boolean>(false);

  // Render to canvas whenever settings change or a font finishes loading
  useEffect(() => {
    const draw = () => {
      if (canvasRef.current) {
        renderTypographyToCanvas(canvasRef.current, settings, 1);
      }
    };
    draw();
    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) draw();
    });
    const onFontsLoaded = () => {
      if (!cancelled) draw();
    };
    document.fonts?.addEventListener?.('loadingdone', onFontsLoaded);
    return () => {
      cancelled = true;
      document.fonts?.removeEventListener?.('loadingdone', onFontsLoaded);
    };
  }, [settings]);

  const canvasPresets = [
    { label: '1920 × 1080 (FHD)', w: 1920, h: 1080 },
    { label: '1080 × 1080 (Square)', w: 1080, h: 1080 },
    { label: '1080 × 1920 (Vertical)', w: 1080, h: 1920 },
    { label: '1200 × 630 (Banner)', w: 1200, h: 630 },
    { label: '2560 × 1440 (QHD)', w: 2560, h: 1440 }
  ];

  const handleFit = () => {
    if (!containerRef.current) return;
    const { clientWidth, clientHeight } = containerRef.current;
    const scaleX = (clientWidth - 60) / settings.canvasWidth;
    const scaleY = (clientHeight - 60) / settings.canvasHeight;
    setZoom(Math.min(scaleX, scaleY, 1));
  };

  return (
    <div className="flex-1 h-full flex flex-col bg-[#07090e] overflow-hidden relative">
      {/* Top Toolbar */}
      <div className="h-12 border-b border-white/5 bg-[#0a0d17]/90 px-4 flex items-center justify-between z-10 backdrop-blur-md">
        {/* Canvas Dimension Selector */}
        <div className="flex items-center gap-2">
          <span className="text-[11px] text-slate-400 font-medium">Canvas:</span>
          <select
            value={`${settings.canvasWidth}x${settings.canvasHeight}`}
            onChange={(e) => {
              const [w, h] = e.target.value.split('x').map(Number);
              onUpdateCanvasSize(w, h);
            }}
            className="px-2.5 py-1 rounded-lg bg-black/40 border border-white/10 text-xs text-white focus:outline-none focus:border-cyan-400 cursor-pointer font-mono"
          >
            {canvasPresets.map((p) => (
              <option key={`${p.w}x${p.h}`} value={`${p.w}x${p.h}`} className="bg-[#0b0e1a]">
                {p.label}
              </option>
            ))}
          </select>
        </div>

        {/* Zoom & View Controls */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setShowGrid(!showGrid)}
            className={`p-1.5 rounded-lg border transition-colors ${
              showGrid
                ? 'bg-cyan-500/20 border-cyan-500/40 text-cyan-400'
                : 'bg-black/40 border-white/10 text-slate-400 hover:text-white'
            }`}
            title="Toggle Grid Overlay"
          >
            <Grid className="w-3.5 h-3.5" />
          </button>

          <div className="h-4 w-[1px] bg-white/10 mx-1" />

          <button
            onClick={() => setZoom((z) => Math.max(0.2, z - 0.1))}
            className="p-1.5 rounded-lg bg-black/40 border border-white/10 text-slate-400 hover:text-white"
            title="Zoom Out"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>

          <span className="text-[11px] font-mono text-slate-300 w-12 text-center">
            {Math.round(zoom * 100)}%
          </span>

          <button
            onClick={() => setZoom((z) => Math.min(2, z + 0.1))}
            className="p-1.5 rounded-lg bg-black/40 border border-white/10 text-slate-400 hover:text-white"
            title="Zoom In"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={handleFit}
            className="p-1.5 rounded-lg bg-black/40 border border-white/10 text-slate-400 hover:text-white"
            title="Fit to Screen"
          >
            <Maximize className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main Interactive Stage */}
      <div
        ref={containerRef}
        className={`flex-1 overflow-auto flex items-center justify-center p-8 relative ${
          settings.isTransparentBg ? 'checkerboard-bg' : 'bg-[#06080e]'
        }`}
      >
        {/* Optional Grid Overlay */}
        {showGrid && (
          <div
            className="absolute inset-0 pointer-events-none opacity-20"
            style={{
              backgroundImage: 'linear-gradient(to right, #00f2fe 1px, transparent 1px), linear-gradient(to bottom, #00f2fe 1px, transparent 1px)',
              backgroundSize: '40px 40px'
            }}
          />
        )}

        {/* Live Typography Canvas */}
        <div
          className="relative transition-transform duration-75 shadow-[0_20px_50px_rgba(0,0,0,0.8)] border border-white/10 rounded-sm"
          style={{
            transform: `scale(${zoom})`,
            transformOrigin: 'center center',
            width: `${settings.canvasWidth}px`,
            height: `${settings.canvasHeight}px`
          }}
        >
          <canvas
            ref={canvasRef}
            width={settings.canvasWidth}
            height={settings.canvasHeight}
            className="w-full h-full block"
          />
        </div>
      </div>
    </div>
  );
};
