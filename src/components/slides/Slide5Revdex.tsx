import React from 'react';
import { Film, Crosshair, Sparkles, BookOpen, Layers } from 'lucide-react';
import { RevloWrappedData } from '../../types/revlo';
import { Odometer } from '../Odometer';

interface SlideProps {
  data: RevloWrappedData;
}

export const Slide5Revdex: React.FC<SlideProps> = ({ data }) => {
  const percentage = Math.min(100, Math.round((data.revdex_unlocked / data.revdex_total) * 100));
  const strokeDashoffset = 440 - (440 * percentage) / 100;

  return (
    <div className="w-full h-full flex flex-col justify-between p-6 pt-16 pb-8 select-none">
      {/* Header */}
      <div>
        <span className="font-mono-num text-xs uppercase tracking-widest text-amber-400">
          CHAPTER 04 // THE ARCHIVE
        </span>
        <h2 className="font-heading font-black text-3xl xs:text-4xl uppercase tracking-wider text-white mt-1">
          REVDEX & FILM DEVELOPED
        </h2>
        <p className="text-xs text-[#8E95A5] mt-0.5">
          Cataloging world automotive history roll by roll
        </p>
      </div>

      {/* Main Center Stage with Circular Progress Ring */}
      <div className="flex flex-col items-center my-auto">
        <div className="relative w-44 h-44 flex items-center justify-center my-2">
          {/* SVG Circular Ring */}
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 160 160">
            {/* Background Track */}
            <circle
              cx="80"
              cy="80"
              r="70"
              fill="transparent"
              stroke="rgba(255, 255, 255, 0.08)"
              strokeWidth="10"
            />
            {/* Animated Progress Arc */}
            <circle
              cx="80"
              cy="80"
              r="70"
              fill="transparent"
              stroke="#F59E0B"
              strokeWidth="10"
              strokeDasharray="440"
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              className="transition-all duration-1000 ease-out"
            />
          </svg>

          {/* Center Ring Content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="text-[10px] font-mono-num text-[#8E95A5] uppercase">
              REVDEX UNLOCKED
            </span>
            <div className="flex items-baseline">
              <Odometer value={data.revdex_unlocked} className="text-3xl text-white" />
              <span className="text-sm font-mono-num text-white/50 ml-1">
                /{data.revdex_total}
              </span>
            </div>
            <span className="px-2 py-0.5 mt-1 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-mono-num font-bold">
              {percentage}% OF ENCYCLOPEDIA
            </span>
          </div>
        </div>

        {/* 3 Grid Metric Cards */}
        <div className="grid grid-cols-3 gap-2.5 w-full mt-4">
          <div className="p-3 rounded-xl bg-[#0F1117] border border-white/10 text-center">
            <Film className="w-4 h-4 text-amber-400 mx-auto mb-1" />
            <span className="text-[9px] uppercase font-mono-num text-[#8E95A5] block">
              FILM ROLLS
            </span>
            <Odometer value={data.film_rolls_used} className="text-xl text-white mt-1" />
          </div>

          <div className="p-3 rounded-xl bg-[#0F1117] border border-white/10 text-center">
            <Layers className="w-4 h-4 text-pink-400 mx-auto mb-1" />
            <span className="text-[9px] uppercase font-mono-num text-[#8E95A5] block">
              CARDS DEVELOPED
            </span>
            <Odometer value={data.cards_developed} className="text-xl text-white mt-1" />
          </div>

          <div className="p-3 rounded-xl bg-[#0F1117] border border-white/10 text-center">
            <Crosshair className="w-4 h-4 text-rose-500 mx-auto mb-1" />
            <span className="text-[9px] uppercase font-mono-num text-[#8E95A5] block">
              MOST WANTED
            </span>
            <Odometer value={data.most_wanted_caught} className="text-xl text-rose-400 mt-1" />
          </div>
        </div>
      </div>

      <div className="text-center">
        <span className="text-xs font-mono-num text-[#8E95A5]">
          168 developed 1-of-1 collector cards minted to your vault.
        </span>
      </div>
    </div>
  );
};
