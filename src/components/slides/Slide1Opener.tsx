import React from 'react';
import { Shield, Users, Award, Flame } from 'lucide-react';
import { RevloWrappedData } from '../../types/revlo';
import { Odometer } from '../Odometer';
import { REVLO_EMBLEM } from '../../data/demoData';

interface SlideProps {
  data: RevloWrappedData;
}

export const Slide1Opener: React.FC<SlideProps> = ({ data }) => {
  return (
    <div className="w-full h-full flex flex-col justify-between p-6 pt-16 pb-8 select-none">
      {/* Top Brand & Emblem Header */}
      <div className="flex flex-col items-center text-center animate-fade-in">
        <div className="relative w-20 h-20 mb-4 rounded-2xl overflow-hidden border border-white/20 shadow-2xl p-[2px] holographic-border">
          <img
            src={REVLO_EMBLEM}
            alt="Revlo Emblem"
            className="w-full h-full object-cover rounded-[14px]"
            referrerPolicy="no-referrer"
          />
        </div>

        <span className="font-mono-num text-xs uppercase tracking-widest text-[#8E95A5] mb-1">
          OFFICIAL IN-GAME RECAP
        </span>
        <h1 className="font-heading font-black text-4xl xs:text-5xl uppercase tracking-wider text-white">
          2026 WRAPPED
        </h1>
        <p className="text-xs font-mono-num text-amber-400 mt-1">
          REVLO CAR SPOTTING ARCHIVE
        </p>
      </div>

      {/* Main Spotter Profile Badge */}
      <div className="w-full my-auto flex flex-col items-center">
        <div className="w-full max-w-sm p-5 rounded-2xl bg-[#0F1117] border border-white/10 shadow-2xl relative overflow-hidden">
          {/* Subtle glow edge */}
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-amber-400 to-transparent opacity-80" />

          {/* User Name & PRO Tag */}
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-[#050608] border border-white/10 flex items-center justify-center font-heading font-black text-xl text-white">
                {data.username.slice(0, 2).toUpperCase()}
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h2 className="font-heading font-black text-2xl text-white tracking-wide">
                    {data.username}
                  </h2>
                  {data.is_pro && (
                    <span className="px-2 py-0.5 rounded-md bg-amber-500/20 border border-amber-500/40 text-amber-300 font-heading font-black text-xs tracking-wider">
                      PRO
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-1 text-[11px] text-[#8E95A5] font-mono-num">
                  <Users className="w-3 h-3 text-white/50" />
                  <span>{data.crew_name}</span>
                  <span>·</span>
                  <span className="text-amber-400">{data.crew_rank}</span>
                </div>
              </div>
            </div>

            <div className="text-right">
              <span className="text-[10px] text-[#8E95A5] font-mono-num uppercase block">
                STANDING
              </span>
              <span className="font-heading font-black text-xl text-emerald-400 tracking-tight">
                {data.global_percentile}
              </span>
            </div>
          </div>

          {/* KPI Summary Strip */}
          <div className="grid grid-cols-2 gap-3 pt-4">
            <div className="p-3 rounded-xl bg-[#050608] border border-white/5">
              <div className="flex items-center gap-1 text-[11px] text-[#8E95A5] font-mono-num mb-1">
                <Award className="w-3.5 h-3.5 text-amber-400" />
                <span>TOTAL XP</span>
              </div>
              <Odometer
                value={data.total_xp}
                className="text-2xl text-white"
              />
            </div>

            <div className="p-3 rounded-xl bg-[#050608] border border-white/5">
              <div className="flex items-center gap-1 text-[11px] text-[#8E95A5] font-mono-num mb-1">
                <Flame className="w-3.5 h-3.5 text-rose-500" />
                <span>TOTAL CATCHES</span>
              </div>
              <Odometer
                value={data.total_catches}
                className="text-2xl text-white"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Footer prompt */}
      <div className="text-center">
        <span className="text-xs font-mono-num text-[#8E95A5] animate-pulse">
          TAP RIGHT TO START YOUR SEASON REEL →
        </span>
      </div>
    </div>
  );
};
