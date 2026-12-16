import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, MapPin, Calendar, Gauge, Zap, DollarSign, Award, Eye } from 'lucide-react';
import { RarestCatch } from '../types/revlo';
import { soundEngine } from '../utils/audio';

interface MythicCard3DProps {
  cardData: RarestCatch;
  username: string;
  onParticleBurst?: (x?: number, y?: number) => void;
  autoReveal?: boolean;
}

export const MythicCard3D: React.FC<MythicCard3DProps> = ({
  cardData,
  username,
  onParticleBurst,
  autoReveal = true,
}) => {
  // Card phase: 'developing' -> 'ready' -> 'revealed'
  const [phase, setPhase] = useState<'developing' | 'ready' | 'revealed'>('developing');
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [flashActive, setFlashActive] = useState<boolean>(false);
  const [tilt, setTilt] = useState<{ x: number; y: number; sheenX: number; sheenY: number }>({
    x: 0,
    y: 0,
    sheenX: 50,
    sheenY: 50,
  });

  const cardContainerRef = useRef<HTMLDivElement>(null);
  const autoFlipTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Phase sequence on mount
  useEffect(() => {
    // 1. Developing film lasts 1.4s
    const devTimer = setTimeout(() => {
      setPhase('ready');
      if (autoReveal) {
        // Auto trigger flip after a brief tease
        autoFlipTimerRef.current = setTimeout(() => {
          handleRevealCard();
        }, 1400);
      }
    }, 1200);

    return () => {
      clearTimeout(devTimer);
      if (autoFlipTimerRef.current) clearTimeout(autoFlipTimerRef.current);
    };
  }, [autoReveal]);

  const handleRevealCard = (e?: React.MouseEvent | React.TouchEvent) => {
    e?.stopPropagation();
    if (isFlipped) return;
    if (autoFlipTimerRef.current) clearTimeout(autoFlipTimerRef.current);

    // Camera flash trigger
    setFlashActive(true);
    setTimeout(() => setFlashActive(false), 450);

    // Audio trigger: Sub-bass drop + shimmer chime + camera shutter
    soundEngine.playMythicReveal();

    // Canvas particle burst
    if (onParticleBurst && cardContainerRef.current) {
      const rect = cardContainerRef.current.getBoundingClientRect();
      const clickX = e && 'clientX' in e ? e.clientX : rect.left + rect.width / 2;
      const clickY = e && 'clientY' in e ? e.clientY : rect.top + rect.height / 2;
      onParticleBurst(clickX, clickY);
    }

    setIsFlipped(true);
    setPhase('revealed');
  };

  // Interactive 3D tilt tracking for mouse and touch
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!cardContainerRef.current) return;
    const rect = cardContainerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const normX = (x / rect.width) * 2 - 1; // -1 to 1
    const normY = (y / rect.height) * 2 - 1; // -1 to 1

    const tiltX = -normY * 16; // deg
    const tiltY = normX * 16;  // deg

    const sheenX = Math.max(0, Math.min(100, (x / rect.width) * 100));
    const sheenY = Math.max(0, Math.min(100, (y / rect.height) * 100));

    setTilt({ x: tiltX, y: tiltY, sheenX, sheenY });
  };

  const handlePointerLeave = () => {
    setTilt({ x: 0, y: 0, sheenX: 50, sheenY: 50 });
  };

  return (
    <div className="relative w-full flex flex-col items-center justify-center select-none">
      {/* Full-screen Camera Shutter Flash */}
      {flashActive && (
        <div className="fixed inset-0 z-50 pointer-events-none bg-white shutter-flash-active" />
      )}

      {/* Darkroom Film Develop Badge */}
      {phase === 'developing' && (
        <div className="mb-3 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono-num flex items-center gap-1.5 animate-pulse">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
          DEVELOPING 1-OF-1 FILM ROLL...
        </div>
      )}

      {phase === 'ready' && !isFlipped && (
        <button
          onClick={handleRevealCard}
          className="mb-3 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-500/20 via-pink-500/20 to-cyan-500/20 border border-white/20 text-white text-xs font-heading font-bold uppercase tracking-wider flex items-center gap-2 shadow-lg shadow-pink-500/20 active:scale-95 transition-transform cursor-pointer animate-bounce"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          Tap to Reveal Mythic Grail
        </button>
      )}

      {isFlipped && (
        <div className="mb-2 text-[#8E95A5] text-[11px] font-mono-num flex items-center gap-1">
          <Eye className="w-3 h-3 text-cyan-400" />
          Tilt or drag card for holographic prism refraction
        </div>
      )}

      {/* 3D Card Stage */}
      <div
        ref={cardContainerRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onClick={handleRevealCard}
        className="w-full max-w-[340px] xs:max-w-[360px] h-[490px] xs:h-[510px] perspective-1000 cursor-pointer touch-none"
      >
        <div
          className="relative w-full h-full duration-700 preserve-3d transition-transform ease-out"
          style={{
            transform: `rotateX(${tilt.x}deg) rotateY(${isFlipped ? 180 + tilt.y : tilt.y}deg)`,
            transformStyle: 'preserve-3d',
          }}
        >
          {/* ================= BACK OF CARD (Face-down before flip) ================= */}
          <div
            className="absolute inset-0 w-full h-full rounded-2xl p-[2px] holographic-border shadow-2xl backface-hidden"
            style={{
              boxShadow: '0 20px 50px rgba(0,0,0,0.8), 0 0 30px rgba(245, 158, 11, 0.25)',
            }}
          >
            <div className="w-full h-full bg-[#0A0C10] rounded-[14px] p-5 flex flex-col items-center justify-between relative overflow-hidden border border-white/10">
              {/* Carbon Texture Overlay */}
              <div
                className="absolute inset-0 opacity-15 pointer-events-none"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(45deg, #222 0, #222 2px, #000 2px, #000 4px)',
                }}
              />

              {/* Shimmer light across back */}
              <div
                className="absolute inset-0 pointer-events-none opacity-40"
                style={{
                  background: `radial-gradient(circle at ${tilt.sheenX}% ${tilt.sheenY}%, rgba(255,255,255,0.25) 0%, transparent 60%)`,
                }}
              />

              {/* Top Foil Header */}
              <div className="w-full flex items-center justify-between border-b border-white/10 pb-3 z-10">
                <span className="font-heading font-black text-xs text-amber-400 tracking-widest uppercase">
                  REVLO COLLECTOR DECK
                </span>
                <span className="font-mono-num text-[10px] text-white/50">
                  SERIES 2026 // GRAIL
                </span>
              </div>

              {/* Center Holographic Emblem */}
              <div className="my-auto flex flex-col items-center justify-center z-10">
                <div className="relative w-28 h-28 rounded-2xl p-[2px] holographic-border shadow-xl">
                  <div className="w-full h-full bg-[#050608] rounded-[14px] flex items-center justify-center">
                    <span className="font-heading font-black text-6xl text-transparent bg-clip-text bg-gradient-to-br from-amber-300 via-pink-400 to-cyan-300">
                      R
                    </span>
                  </div>
                </div>

                <div className="mt-4 text-center">
                  <h4 className="font-heading font-black text-xl text-white tracking-wider uppercase">
                    1 OF 1 // UNREVEALED
                  </h4>
                  <p className="text-[11px] font-mono-num text-[#8E95A5] mt-1">
                    TAP CARD TO BREAK DARKROOM SEAL
                  </p>
                </div>
              </div>

              {/* Bottom Authentication Foil */}
              <div className="w-full pt-3 border-t border-white/10 flex items-center justify-between text-[10px] font-mono-num text-white/40 z-10">
                <span>SECURITY SEAL: 098-XX</span>
                <span>AUTHENTIC REVLO DECK</span>
              </div>
            </div>
          </div>

          {/* ================= FRONT OF CARD (Revealed 1-of-1 Collector Card) ================= */}
          <div
            className="absolute inset-0 w-full h-full rounded-2xl p-[2px] holographic-border shadow-2xl backface-hidden rotate-y-180"
            style={{
              boxShadow: '0 25px 60px rgba(0,0,0,0.9), 0 0 35px rgba(236, 72, 153, 0.35)',
            }}
          >
            <div className="w-full h-full bg-[#0A0C10] rounded-[14px] p-4 flex flex-col justify-between relative overflow-hidden border border-white/15">
              {/* Dynamic Prismatic Light Sheen Overlay */}
              <div
                className="absolute inset-0 pointer-events-none z-30 transition-opacity"
                style={{
                  background: `linear-gradient(${105 + (tilt.sheenX - 50) * 1.5}deg, transparent 20%, rgba(255, 255, 255, 0.22) 45%, rgba(236, 72, 153, 0.25) 50%, rgba(6, 182, 212, 0.25) 55%, transparent 75%)`,
                  opacity: 0.85,
                }}
              />

              {/* Card Header */}
              <div className="flex items-center justify-between z-20 pb-2 border-b border-white/10">
                <div className="flex items-center gap-1.5">
                  <div className="w-5 h-5 rounded bg-black/60 border border-white/20 flex items-center justify-center font-heading font-black text-xs text-amber-400">
                    R
                  </div>
                  <span className="font-heading font-bold text-xs uppercase tracking-wider text-white">
                    REVLO 1 OF 1
                  </span>
                </div>

                <div className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-amber-500/20 via-pink-500/20 to-cyan-500/20 border border-pink-500/40">
                  <Sparkles className="w-3 h-3 text-amber-300" />
                  <span className="font-heading font-black text-xs uppercase tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-pink-400 to-cyan-300">
                    MYTHIC
                  </span>
                </div>
              </div>

              {/* Car Image Stage */}
              <div className="relative w-full h-[180px] xs:h-[195px] my-1 rounded-xl overflow-hidden bg-[#050608] border border-white/10 group z-10">
                {cardData.image_url ? (
                  <img
                    src={cardData.image_url}
                    alt={cardData.model}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center filter contrast-105"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-b from-[#11141D] to-[#07080B] p-4 text-center">
                    <Zap className="w-10 h-10 text-amber-400 mb-2" />
                    <span className="font-heading font-bold text-white text-base">
                      {cardData.model}
                    </span>
                  </div>
                )}

                {/* Subtle vignette scrim */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0C10] via-transparent to-transparent opacity-80" />

                {/* Production Count Tag */}
                <div className="absolute bottom-2 left-2 z-10 px-2 py-0.5 rounded bg-black/70 backdrop-blur-md border border-white/15 text-[10px] font-mono-num text-amber-300 flex items-center gap-1">
                  <Award className="w-2.5 h-2.5 text-amber-400" />
                  {cardData.production_count}
                </div>

                {/* City Location Tag */}
                <div className="absolute bottom-2 right-2 z-10 px-2 py-0.5 rounded bg-black/70 backdrop-blur-md border border-white/15 text-[10px] font-mono-num text-cyan-300 flex items-center gap-1">
                  <MapPin className="w-2.5 h-2.5 text-cyan-400" />
                  {cardData.city}
                </div>
              </div>

              {/* Model & Metadata */}
              <div className="z-20 my-1">
                <div className="flex items-baseline justify-between">
                  <h3 className="font-heading font-black text-xl xs:text-2xl text-white tracking-wide uppercase leading-tight truncate">
                    {cardData.model}
                  </h3>
                </div>
                <div className="flex items-center gap-2 text-[11px] text-[#8E95A5] font-mono-num mt-0.5">
                  <span className="flex items-center gap-1 text-white/80">
                    <Calendar className="w-3 h-3 text-amber-400" />
                    {cardData.date_time}
                  </span>
                  <span>·</span>
                  <span className="text-pink-400 font-semibold">1 OF 1 DEVELOPED</span>
                </div>
              </div>

              {/* Spec Dossier Stats Grid */}
              <div className="grid grid-cols-2 gap-1.5 z-20 my-1">
                <div className="p-2 rounded-lg bg-[#0F1117] border border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs text-[#8E95A5]">
                    <Zap className="w-3.5 h-3.5 text-amber-400" />
                    <span>HORSEPOWER</span>
                  </div>
                  <span className="font-mono-num font-bold text-sm text-white">
                    {cardData.hp} HP
                  </span>
                </div>

                <div className="p-2 rounded-lg bg-[#0F1117] border border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs text-[#8E95A5]">
                    <DollarSign className="w-3.5 h-3.5 text-emerald-400" />
                    <span>GARAGE VAL</span>
                  </div>
                  <span className="font-mono-num font-bold text-sm text-white">
                    ${(cardData.garage_value_usd / 1000).toFixed(0)}K
                  </span>
                </div>
              </div>

              {/* Card Footer Authenticity Bar */}
              <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[10px] font-mono-num text-[#8E95A5] z-20">
                <div className="flex items-center gap-1">
                  <span className="text-white/40">SPOTTER:</span>
                  <span className="text-white font-semibold">@{username}</span>
                </div>
                <div className="tracking-widest text-white/50">
                  REVLO//MYTHIC-001
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
