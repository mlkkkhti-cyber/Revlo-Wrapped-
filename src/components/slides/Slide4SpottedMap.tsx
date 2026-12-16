import React from 'react';
import { MapPin, Trophy, Navigation, Compass, Globe } from 'lucide-react';
import { RevloWrappedData } from '../../types/revlo';
import { Odometer } from '../Odometer';

interface SlideProps {
  data: RevloWrappedData;
}

export const Slide4SpottedMap: React.FC<SlideProps> = ({ data }) => {
  return (
    <div className="w-full h-full flex flex-col justify-between p-6 pt-16 pb-8 select-none">
      {/* Header */}
      <div>
        <span className="font-mono-num text-xs uppercase tracking-widest text-amber-400">
          CHAPTER 03 // TERRITORY
        </span>
        <h2 className="font-heading font-black text-3xl xs:text-4xl uppercase tracking-wider text-white mt-1">
          YOUR SPOTTED MAP
        </h2>
        <p className="text-xs text-[#8E95A5] mt-0.5">
          Cities conquered and leaderboard podium dominance
        </p>
      </div>

      {/* Main City Podiums */}
      <div className="space-y-3.5 my-auto">
        {/* City Leaderboard Cards */}
        <div className="space-y-2">
          {data.top_cities.map((cityData, idx) => {
            const isRank1 = cityData.leaderboard_rank === '#1';
            const medalColors = [
              'text-amber-400 border-amber-500/40 bg-amber-500/10',
              'text-slate-300 border-slate-400/40 bg-slate-400/10',
              'text-amber-600 border-amber-700/40 bg-amber-700/10',
            ];

            return (
              <div
                key={cityData.city}
                className={`p-3.5 rounded-2xl bg-[#0F1117] border ${
                  isRank1 ? 'border-amber-500/40 shadow-lg shadow-amber-500/10' : 'border-white/10'
                } flex items-center justify-between transition-all`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-9 h-9 rounded-xl border flex items-center justify-center font-heading font-black text-base ${
                      medalColors[idx] || 'text-white border-white/20 bg-white/5'
                    }`}
                  >
                    {idx + 1}
                  </div>

                  <div>
                    <div className="flex items-center gap-1.5">
                      <MapPin className={`w-3.5 h-3.5 ${isRank1 ? 'text-amber-400' : 'text-white/60'}`} />
                      <span className="font-heading font-black text-xl text-white tracking-wide">
                        {cityData.city}
                      </span>
                    </div>
                    <div className="text-[11px] font-mono-num text-[#8E95A5]">
                      <span>{cityData.catches} Verified Catches</span>
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[10px] uppercase font-mono-num text-[#8E95A5] block">
                    LOCAL STANDING
                  </span>
                  <span
                    className={`font-heading font-black text-xl tracking-wider ${
                      isRank1 ? 'text-amber-400' : 'text-white'
                    }`}
                  >
                    {cityData.leaderboard_rank}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Farthest Pin Dropped Card */}
        <div className="p-4 rounded-2xl bg-[#0F1117] border border-white/10 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                <Navigation className="w-4 h-4" />
              </div>
              <span className="font-heading font-bold uppercase tracking-wider text-sm text-[#8E95A5]">
                FARTHEST PIN DROPPED
              </span>
            </div>
            <span className="text-[10px] font-mono-num text-cyan-300 uppercase px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/20">
              CROSS-REGION SCOUT
            </span>
          </div>

          <div className="mt-3 flex items-baseline gap-2">
            <Odometer
              value={data.farthest_pin_km}
              className="text-4xl text-white"
            />
            <span className="font-heading font-bold text-lg text-[#8E95A5]">
              KM FROM HOME BASE
            </span>
          </div>
        </div>
      </div>

      <div className="text-center">
        <span className="text-xs font-mono-num text-[#8E95A5]">
          Dominating the local leaderboard in {data.top_cities[0]?.city}.
        </span>
      </div>
    </div>
  );
};
