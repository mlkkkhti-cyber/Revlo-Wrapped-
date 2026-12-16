import React from 'react';
import { Sun, Moon, Clock, Calendar } from 'lucide-react';
import { RevloWrappedData } from '../../types/revlo';
import { Odometer } from '../Odometer';

interface SlideProps {
  data: RevloWrappedData;
}

export const Slide3TimeSplit: React.FC<SlideProps> = ({ data }) => {
  const total = data.day_catches + data.night_catches;
  const dayPct = Math.round((data.day_catches / total) * 100);
  const nightPct = Math.round((data.night_catches / total) * 100);

  return (
    <div className="w-full h-full flex flex-col justify-between p-6 pt-16 pb-8 select-none">
      {/* Header */}
      <div>
        <span className="font-mono-num text-xs uppercase tracking-widest text-amber-400">
          CHAPTER 02 // TIME OF DAY
        </span>
        <h2 className="font-heading font-black text-3xl xs:text-4xl uppercase tracking-wider text-white mt-1">
          GOLDEN HOUR VS NIGHT SHIFT
        </h2>
        <p className="text-xs text-[#8E95A5] mt-0.5">
          Your daily spotting rhythm and twilight habits
        </p>
      </div>

      {/* Main Content Area */}
      <div className="space-y-4 my-auto">
        {/* Most Active Window Hero Card */}
        <div className="p-5 rounded-2xl bg-[#0F1117] border border-white/10 shadow-xl relative overflow-hidden">
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <span className="font-heading font-bold text-xs uppercase tracking-wider text-[#8E95A5]">
              PEAK HUNTING WINDOW
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-400 text-xs font-mono-num">
              GOLDEN HOUR
            </span>
          </div>

          <div className="mt-4 flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500/20 to-orange-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shadow-lg shadow-amber-500/10 shrink-0">
              <Clock className="w-7 h-7" />
            </div>

            <div>
              <div className="flex items-center gap-1.5 text-xs font-mono-num text-[#8E95A5]">
                <Calendar className="w-3.5 h-3.5 text-white/50" />
                <span>MOST ACTIVE DAY:</span>
                <span className="text-white font-bold">{data.most_active_day}s</span>
              </div>
              <div className="font-heading font-black text-2xl xs:text-3xl text-white tracking-wide mt-1">
                {data.most_active_window}
              </div>
            </div>
          </div>
        </div>

        {/* Day vs Night Split Card */}
        <div className="p-5 rounded-2xl bg-[#0F1117] border border-white/10">
          <div className="flex items-center justify-between mb-3">
            <span className="font-heading font-bold text-xs uppercase tracking-wider text-[#8E95A5]">
              LIGHT CONDITIONS
            </span>
            <span className="text-[11px] font-mono-num text-white/60">
              {data.total_catches} TOTAL SPOTS
            </span>
          </div>

          {/* Dual Bar Graphic */}
          <div className="h-4 w-full bg-[#050608] rounded-full overflow-hidden flex p-0.5 border border-white/10">
            <div
              className="h-full bg-gradient-to-r from-amber-500 to-amber-300 rounded-l-full transition-all duration-1000 ease-out"
              style={{ width: `${dayPct}%` }}
            />
            <div
              className="h-full bg-gradient-to-r from-indigo-500 to-cyan-400 rounded-r-full transition-all duration-1000 ease-out"
              style={{ width: `${nightPct}%` }}
            />
          </div>

          {/* Legend and Counters */}
          <div className="grid grid-cols-2 gap-3 mt-4">
            <div className="p-3 rounded-xl bg-[#050608] border border-amber-500/20 flex flex-col">
              <div className="flex items-center gap-1.5 text-xs text-amber-400 mb-1">
                <Sun className="w-4 h-4" />
                <span className="font-heading font-bold uppercase tracking-wider">DAYTIME</span>
              </div>
              <div className="flex items-baseline justify-between mt-auto">
                <Odometer value={data.day_catches} className="text-2xl text-white" />
                <span className="font-mono-num text-xs text-amber-300 font-bold">{dayPct}%</span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-[#050608] border border-indigo-500/20 flex flex-col">
              <div className="flex items-center gap-1.5 text-xs text-indigo-400 mb-1">
                <Moon className="w-4 h-4" />
                <span className="font-heading font-bold uppercase tracking-wider">NIGHT SHIFT</span>
              </div>
              <div className="flex items-baseline justify-between mt-auto">
                <Odometer value={data.night_catches} className="text-2xl text-white" />
                <span className="font-mono-num text-xs text-indigo-300 font-bold">{nightPct}%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="text-center">
        <span className="text-xs font-mono-num text-[#8E95A5]">
          Supercars look fastest in sunset reflections.
        </span>
      </div>
    </div>
  );
};
