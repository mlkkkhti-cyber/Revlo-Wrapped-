import React, { useRef, useState } from 'react';
import { Download, Sparkles, RefreshCw, Share2, Check, Award, Flame, Zap, DollarSign } from 'lucide-react';
import html2canvas from 'html2canvas';
import { RevloWrappedData } from '../../types/revlo';
import { soundEngine } from '../../utils/audio';
import { REVLO_EMBLEM } from '../../data/demoData';

interface SlideProps {
  data: RevloWrappedData;
  onReplay: () => void;
  onExit: () => void;
}

export const Slide10SummaryCard: React.FC<SlideProps> = ({ data, onReplay, onExit }) => {
  const shareCardRef = useRef<HTMLDivElement>(null);
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [exportSuccess, setExportSuccess] = useState<boolean>(false);
  const [tilt, setTilt] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!shareCardRef.current) return;
    const rect = shareCardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const normX = (x / rect.width) * 2 - 1;
    const normY = (y / rect.height) * 2 - 1;
    setTilt({ x: -normY * 8, y: normX * 8 });
  };

  const handlePointerLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const handleDownloadPNG = async () => {
    if (!shareCardRef.current || isExporting) return;
    setIsExporting(true);
    soundEngine.playShutterClick();

    try {
      const canvas = await html2canvas(shareCardRef.current, {
        backgroundColor: '#050608',
        scale: 2, // 2x retina crispness
        useCORS: true,
        logging: false,
      });

      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `Revlo_2026_Wrapped_${data.username}.png`;
      link.href = dataUrl;
      link.click();

      setExportSuccess(true);
      setTimeout(() => setExportSuccess(false), 3000);
    } catch (err) {
      console.error('Failed to export image:', err);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="w-full h-full flex flex-col justify-between p-4 pt-14 pb-5 select-none overflow-y-auto no-scrollbar">
      {/* Header */}
      <div className="text-center mb-2">
        <span className="font-mono-num text-[11px] uppercase tracking-widest text-amber-400">
          SEASON FINALE // ARCHIVED
        </span>
        <h2 className="font-heading font-black text-2xl xs:text-3xl uppercase tracking-wider text-white">
          YOUR SPOTTER DOSSIER
        </h2>
      </div>

      {/* Tiltable Official Share Card Stage */}
      <div
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="w-full max-w-[360px] mx-auto perspective-1000 my-auto"
      >
        <div
          ref={shareCardRef}
          style={{
            transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
            transition: 'transform 0.15s ease-out',
          }}
          className="w-full rounded-2xl p-[2px] holographic-border shadow-2xl bg-[#0F1117] relative overflow-hidden"
        >
          <div className="w-full bg-[#090B0F] rounded-[14px] p-4 flex flex-col justify-between relative border border-white/10">
            {/* Card Header Bar */}
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg overflow-hidden border border-white/20 p-[1px] bg-black">
                  <img src={REVLO_EMBLEM} alt="Revlo" className="w-full h-full object-cover" />
                </div>
                <div>
                  <span className="font-heading font-black text-sm uppercase tracking-wider text-white block leading-tight">
                    REVLO WRAPPED 2026
                  </span>
                  <span className="text-[10px] font-mono-num text-[#8E95A5]">
                    SEASON SPOTTER REPORT
                  </span>
                </div>
              </div>

              <div className="text-right">
                <span className="px-2 py-0.5 rounded bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 font-heading font-black text-xs">
                  {data.global_percentile}
                </span>
              </div>
            </div>

            {/* User Profile Strip */}
            <div className="flex items-center justify-between py-2.5">
              <div className="flex items-center gap-2">
                <span className="font-heading font-black text-xl text-white">
                  @{data.username}
                </span>
                {data.is_pro && (
                  <span className="px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 font-heading font-black text-[10px]">
                    PRO
                  </span>
                )}
              </div>
              <span className="text-[11px] font-mono-num text-amber-400">
                {data.crew_name} ({data.crew_rank})
              </span>
            </div>

            {/* AI Persona Callout */}
            <div className="p-3 rounded-xl bg-[#050608] border border-amber-500/30 my-1 relative">
              <div className="flex items-center justify-between mb-1">
                <span className="font-heading font-black text-sm uppercase tracking-wider text-amber-300">
                  {data.ai_persona.title}
                </span>
                <span className="text-[9px] font-mono-num text-[#8E95A5] uppercase">
                  AI ARCHETYPE
                </span>
              </div>
              <p className="text-[10px] text-white/90 italic leading-relaxed">
                "{data.ai_persona.roast_compliment}"
              </p>
            </div>

            {/* Rarest Catch Spotlight */}
            <div className="p-2.5 rounded-xl bg-[#050608] border border-white/10 my-1 flex items-center justify-between">
              <div className="min-w-0">
                <span className="text-[9px] font-mono-num text-[#8E95A5] uppercase block">
                  TOP CATCH // 1-OF-1
                </span>
                <span className="font-heading font-black text-sm text-white truncate block">
                  {data.rarest_catch.model}
                </span>
              </div>
              <span className="px-2 py-0.5 rounded-full bg-gradient-to-r from-amber-500/20 to-pink-500/20 border border-pink-500/40 text-[10px] font-heading font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-pink-300">
                MYTHIC
              </span>
            </div>

            {/* Grid 4 Key Metrics */}
            <div className="grid grid-cols-2 gap-2 my-2 text-xs">
              <div className="p-2 rounded-lg bg-[#050608] border border-white/5">
                <span className="text-[9px] font-mono-num text-[#8E95A5] uppercase block">
                  TOTAL CATCHES
                </span>
                <span className="font-mono-num font-bold text-base text-white">
                  {data.total_catches.toLocaleString()}
                </span>
              </div>

              <div className="p-2 rounded-lg bg-[#050608] border border-white/5">
                <span className="text-[9px] font-mono-num text-[#8E95A5] uppercase block">
                  GARAGE VALUE
                </span>
                <span className="font-mono-num font-bold text-base text-emerald-400">
                  ${(data.total_garage_value_usd / 1000000).toFixed(1)}M
                </span>
              </div>

              <div className="p-2 rounded-lg bg-[#050608] border border-white/5">
                <span className="text-[9px] font-mono-num text-[#8E95A5] uppercase block">
                  COMBINED POWER
                </span>
                <span className="font-mono-num font-bold text-base text-amber-300">
                  {data.combined_horsepower.toLocaleString()} HP
                </span>
              </div>

              <div className="p-2 rounded-lg bg-[#050608] border border-white/5">
                <span className="text-[9px] font-mono-num text-[#8E95A5] uppercase block">
                  TOP SPEED
                </span>
                <span className="font-mono-num font-bold text-base text-rose-400">
                  {data.fastest_catch_kmh} KM/H
                </span>
              </div>
            </div>

            {/* Authenticity Watermark */}
            <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[9px] font-mono-num text-[#8E95A5]">
              <span>AUTHENTICATED BY REVLO</span>
              <span className="text-white/40">PLAYREVLO.COM</span>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-2 mt-3 max-w-[360px] mx-auto w-full">
        <button
          onClick={handleDownloadPNG}
          disabled={isExporting}
          className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500 via-pink-500 to-cyan-500 text-white font-heading font-black text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-pink-500/20 active:scale-[0.98] transition-transform cursor-pointer"
        >
          {isExporting ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin" />
              <span>RENDERING PNG STORY...</span>
            </>
          ) : exportSuccess ? (
            <>
              <Check className="w-4 h-4 text-white" />
              <span>SAVED TO CAMERA ROLL!</span>
            </>
          ) : (
            <>
              <Download className="w-4 h-4" />
              <span>SAVE STORY IMAGE (PNG)</span>
            </>
          )}
        </button>

        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={onReplay}
            className="py-2.5 px-3 rounded-xl bg-[#0F1117] hover:bg-[#151922] border border-white/10 text-white font-heading font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5 text-amber-400" />
            <span>REPLAY REEL</span>
          </button>

          <button
            onClick={onExit}
            className="py-2.5 px-3 rounded-xl bg-[#0F1117] hover:bg-[#151922] border border-white/10 text-[#8E95A5] hover:text-white font-heading font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <span>HOME SCREEN</span>
          </button>
        </div>
      </div>
    </div>
  );
};
