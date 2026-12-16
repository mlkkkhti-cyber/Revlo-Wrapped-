import React, { useState } from 'react';
import { Compass, Palette, ShieldCheck, Flag } from 'lucide-react';
import { RevloWrappedData } from '../../types/revlo';
import { soundEngine } from '../../utils/audio';

interface SlideProps {
  data: RevloWrappedData;
}

export const Slide9GarageDNA: React.FC<SlideProps> = ({ data }) => {
  const [selectedColor, setSelectedColor] = useState<string | null>(null);

  // Country flags / emojis mapping
  const flagMap: Record<string, string> = {
    Germany: '🇩🇪',
    Italy: '🇮🇹',
    Japan: '🇯🇵',
    UK: '🇬🇧',
    USA: '🇺🇸',
    France: '🇫🇷',
    Sweden: '🇸🇪',
  };

  return (
    <div className="w-full h-full flex flex-col justify-between p-6 pt-16 pb-8 select-none">
      {/* Header */}
      <div>
        <span className="font-mono-num text-xs uppercase tracking-widest text-amber-400">
          CHAPTER 07 // GENETICS
        </span>
        <h2 className="font-heading font-black text-3xl xs:text-4xl uppercase tracking-wider text-white mt-1">
          GARAGE DNA
        </h2>
        <p className="text-xs text-[#8E95A5] mt-0.5">
          Marque loyalty, engineering origins & bespoke paint codes
        </p>
      </div>

      {/* Main Content Area */}
      <div className="space-y-3.5 my-auto overflow-y-auto no-scrollbar max-h-[60vh] pr-0.5">
        {/* Top 3 Manufacturers */}
        <div className="p-4 rounded-2xl bg-[#0F1117] border border-white/10">
          <div className="flex items-center justify-between mb-3">
            <span className="font-heading font-bold text-xs uppercase tracking-wider text-[#8E95A5]">
              TOP 3 MARQUES
            </span>
            <span className="text-[10px] font-mono-num text-amber-400">
              CATCH VOLUME
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {data.top_brands.map((brandItem, idx) => (
              <div
                key={brandItem.brand}
                className="p-3 rounded-xl bg-[#050608] border border-white/10 flex flex-col items-center text-center relative overflow-hidden"
              >
                <span className="text-[10px] font-mono-num text-amber-400 font-bold mb-1">
                  #{idx + 1}
                </span>
                <span className="font-heading font-black text-lg text-white truncate w-full">
                  {brandItem.brand}
                </span>
                <span className="text-[11px] font-mono-num text-[#8E95A5] mt-1">
                  {brandItem.catches} catches
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Origin Breakdown Bars */}
        <div className="p-4 rounded-2xl bg-[#0F1117] border border-white/10">
          <div className="flex items-center justify-between mb-3">
            <span className="font-heading font-bold text-xs uppercase tracking-wider text-[#8E95A5]">
              ENGINEERING ORIGIN
            </span>
            <span className="text-[10px] font-mono-num text-white/50">
              PERCENTAGE
            </span>
          </div>

          <div className="space-y-2">
            {Object.entries(data.origin_breakdown).map(([country, pct]) => (
              <div key={country} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5 font-medium text-white">
                    <span>{flagMap[country] || '🏁'}</span>
                    <span>{country}</span>
                  </div>
                  <span className="font-mono-num font-bold text-white/90">
                    {pct}%
                  </span>
                </div>
                <div className="h-2 w-full bg-[#050608] rounded-full overflow-hidden border border-white/5">
                  <div
                    className="h-full bg-gradient-to-r from-amber-500 to-amber-300 rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Paint Swatches Breakdown */}
        <div className="p-4 rounded-2xl bg-[#0F1117] border border-white/10">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-1.5 text-xs text-[#8E95A5]">
              <Palette className="w-3.5 h-3.5 text-pink-400" />
              <span className="font-heading font-bold uppercase tracking-wider">
                COLOR PALETTE BREAKDOWN
              </span>
            </div>
            <span className="text-[10px] font-mono-num text-white/50">
              BESPOKE LIVERY
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {data.color_breakdown.map((item) => (
              <button
                key={item.color}
                onClick={(e) => {
                  e.stopPropagation();
                  soundEngine.playOdometerTick();
                  setSelectedColor(item.color);
                }}
                className={`p-2.5 rounded-xl bg-[#050608] border ${
                  selectedColor === item.color
                    ? 'border-white shadow-lg'
                    : 'border-white/10'
                } flex flex-col items-center text-center transition-all cursor-pointer`}
              >
                <div
                  className="w-7 h-7 rounded-full shadow-inner mb-2 border border-white/20"
                  style={{ backgroundColor: item.hex }}
                />
                <span className="font-heading font-bold text-xs text-white truncate w-full">
                  {item.color}
                </span>
                <span className="text-[10px] font-mono-num text-amber-300 mt-0.5">
                  {item.pct}%
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="text-center">
        <span className="text-xs font-mono-num text-[#8E95A5]">
          A high-purity Stuttgart and Maranello pedigree.
        </span>
      </div>
    </div>
  );
};
