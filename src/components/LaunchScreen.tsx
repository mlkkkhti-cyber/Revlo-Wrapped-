import React from 'react';
import { Play, Upload, Volume2, VolumeX, Sparkles, Shield, ChevronRight, Layers, Flame, Trophy, Award } from 'lucide-react';
import { RevloWrappedData } from '../types/revlo';
import { REVLO_EMBLEM, FERRARI_IMAGE } from '../data/demoData';
import { soundEngine } from '../utils/audio';

interface LaunchScreenProps {
  data: RevloWrappedData;
  onStartWrapped: () => void;
  onOpenDataModal: () => void;
  isMuted: boolean;
  onToggleMute: () => void;
}

export const LaunchScreen: React.FC<LaunchScreenProps> = ({
  data,
  onStartWrapped,
  onOpenDataModal,
  isMuted,
  onToggleMute,
}) => {
  return (
    <div className="min-h-screen w-full bg-[#050608] text-white flex flex-col justify-between p-5 pt-8 pb-8 relative overflow-hidden select-none max-w-lg mx-auto">
      {/* Background Studio Light Bars & Subtle Glows */}
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 -right-32 w-72 h-72 bg-pink-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Top Bar with Audio & Settings */}
      <div className="flex items-center justify-between z-10 w-full mb-4">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-[#0F1117] border border-white/10 flex items-center justify-center font-heading font-black text-sm text-amber-400">
            R
          </div>
          <span className="font-heading font-black text-sm tracking-wider uppercase text-white">
            REVLO CAR SPOTTING
          </span>
          <span className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] font-mono-num text-[#8E95A5]">
            v1.3.4
          </span>
        </div>

        <button
          onClick={onToggleMute}
          className="px-2.5 py-1.5 rounded-full bg-[#0F1117] hover:bg-white/10 border border-white/10 flex items-center gap-1.5 text-xs font-mono-num text-[#8E95A5] hover:text-white transition-colors"
          title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
        >
          {isMuted ? (
            <>
              <VolumeX className="w-3.5 h-3.5 text-rose-400" />
              <span>MUTED</span>
            </>
          ) : (
            <>
              <Volume2 className="w-3.5 h-3.5 text-amber-400" />
              <span>AUDIO ON</span>
            </>
          )}
        </button>
      </div>

      {/* Center Brand Hero Section */}
      <div className="flex flex-col items-center text-center my-auto z-10">
        {/* Revlo Emblem */}
        <div className="relative w-24 h-24 mb-5 rounded-3xl p-[2px] holographic-border shadow-2xl overflow-hidden group">
          <img
            src={REVLO_EMBLEM}
            alt="Revlo Logo"
            className="w-full h-full object-cover rounded-[22px]"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono-num text-amber-400 mb-2">
          <Sparkles className="w-3 h-3 text-amber-400" />
          <span>OFFICIAL 2026 SEASON RECAP</span>
        </div>

        <h1 className="font-heading font-black text-4xl xs:text-5xl uppercase tracking-wider text-white leading-tight">
          REVLO WRAPPED
        </h1>
        <p className="text-xs text-[#8E95A5] mt-1 max-w-xs">
          Your full-year car spotting archive, 3D Mythic grail reveal, and spec dossier appraisal.
        </p>

        {/* Current Player Preview Card */}
        <div className="w-full mt-6 p-4 rounded-2xl bg-[#0F1117] border border-white/10 text-left relative overflow-hidden shadow-xl">
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <div className="flex items-center gap-2">
              <span className="font-heading font-black text-lg text-white">
                @{data.username}
              </span>
              {data.is_pro && (
                <span className="px-1.5 py-0.5 rounded bg-amber-500/20 border border-amber-500/40 text-amber-300 font-heading font-black text-[10px]">
                  PRO
                </span>
              )}
            </div>
            <span className="text-xs font-mono-num text-emerald-400 font-bold">
              {data.global_percentile}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 pt-3 text-center">
            <div className="p-2 rounded-lg bg-[#050608] border border-white/5">
              <span className="text-[9px] font-mono-num text-[#8E95A5] uppercase block">
                CATCHES
              </span>
              <span className="font-mono-num font-bold text-base text-white">
                {data.total_catches}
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
                TOP CATCH
              </span>
              <span className="font-heading font-black text-xs text-amber-300 truncate block">
                {data.rarest_catch.rarity}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-3 z-10 w-full mt-6">
        {/* Primary CTA */}
        <button
          onClick={() => {
            soundEngine.playShutterClick();
            onStartWrapped();
          }}
          className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 hover:from-amber-300 hover:to-amber-500 text-black font-heading font-black text-lg uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl shadow-amber-500/25 active:scale-[0.98] transition-all cursor-pointer"
        >
          <Play className="w-5 h-5 fill-black" />
          <span>Open 2026 Season Wrapped (Demo)</span>
        </button>

        {/* Secondary Action */}
        <button
          onClick={onOpenDataModal}
          className="w-full py-3.5 px-5 rounded-2xl bg-[#0F1117] hover:bg-[#151922] border border-white/10 text-white font-heading font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer"
        >
          <Upload className="w-4 h-4 text-amber-400" />
          <span>Paste Player JSON / Upload Revdex Screenshot</span>
        </button>

        {/* Feature Pills Footer */}
        <div className="flex items-center justify-center gap-3 pt-2 text-[10px] font-mono-num text-[#8E95A5]">
          <span>⚡ 3D MYTHIC FLIP</span>
          <span>·</span>
          <span>📸 SHUTTER AUDIO</span>
          <span>·</span>
          <span>📊 7-TIER LADDER</span>
        </div>
      </div>
    </div>
  );
};
