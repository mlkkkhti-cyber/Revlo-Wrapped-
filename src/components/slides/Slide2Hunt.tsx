import React from 'react';
import { Clock, Timer, Flame, Compass, Sparkles } from 'lucide-react';
import { RevloWrappedData } from '../../types/revlo';
import { Odometer } from '../Odometer';

interface SlideProps {
  data: RevloWrappedData;
}

export const Slide2Hunt: React.FC<SlideProps> = ({ data }) => {
  return (
    <div className="w-full h-full flex flex-col justify-between p-6 pt-16 pb-8 select-none">
      {/* Header */}
      <div>
        <span className="font-mono-num text-xs uppercase tracking-widest text-amber-400">
          CHAPTER 01 // COMMITMENT
        </span>
        <h2 className="font-heading font-black text-3xl xs:text-4xl uppercase tracking-wider text-white mt-1">
          ON THE HUNT
        </h2>
        <p className="text-xs text-[#8E95A5] mt-0.5">
          Dedicated street scouting and relentless streak records
        </p>
      </div>

      {/* Main Metric Cards */}
      <div className="space-y-3.5 my-auto">
        {/* Playtime Card */}
        <div className="p-4 rounded-2xl bg-[#0F1117] border border-white/10 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <Clock className="w-4 h-4" />
              </div>
              <span className="font-heading font-bold uppercase tracking-wider text-sm text-[#8E95A5]">
                TOTAL SCOUTING PLAYTIME
              </span>
            </div>
            <span className="text-[11px] font-mono-num text-amber-300">
              {Math.round(data.total_playtime_hours * 60).toLocaleString()} MINS ACTIVE
            </span>
          </div>

          <div className="mt-3 flex items-baseline gap-2">
            <Odometer
              value={data.total_playtime_hours}
              decimals={1}
              className="text-4xl text-white"
            />
            <span className="font-heading font-bold text-lg text-[#8E95A5]">
              HOURS
            </span>
          </div>
        </div>

        {/* Longest Single Hunt Card */}
        <div className="p-4 rounded-2xl bg-[#0F1117] border border-white/10 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-blue-500/15 border border-blue-500/30 flex items-center justify-center text-blue-400">
                <Timer className="w-4 h-4" />
              </div>
              <span className="font-heading font-bold uppercase tracking-wider text-sm text-[#8E95A5]">
                LONGEST SINGLE HUNT
              </span>
            </div>
            <span className="text-[11px] font-mono-num text-blue-300">
              NON-STOP SESSION
            </span>
          </div>

          <div className="mt-3 flex items-baseline gap-2">
            <Odometer
              value={data.longest_hunt_minutes}
              className="text-4xl text-white"
            />
            <span className="font-heading font-bold text-lg text-[#8E95A5]">
              MINUTES
            </span>
            <span className="text-xs font-mono-num text-[#8E95A5] ml-auto">
              ({(data.longest_hunt_minutes / 60).toFixed(1)} hrs continuous)
            </span>
          </div>
        </div>

        {/* Longest Daily Streak with Streak Repair Flame */}
        <div className="p-4 rounded-2xl bg-gradient-to-br from-[#0F1117] via-[#0F1117] to-rose-950/20 border border-rose-500/30 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-rose-500/20 border border-rose-500/40 flex items-center justify-center text-rose-400 shadow-lg shadow-rose-500/20">
                <Flame className="w-4 h-4 animate-bounce" />
              </div>
              <span className="font-heading font-bold uppercase tracking-wider text-sm text-white">
                CONSECUTIVE DAY STREAK
              </span>
            </div>
            <span className="px-2 py-0.5 rounded bg-rose-500/20 border border-rose-500/40 text-[10px] font-mono-num text-rose-300 uppercase">
              STREAK REPAIR ACTIVE
            </span>
          </div>

          <div className="mt-3 flex items-baseline gap-2">
            <Odometer
              value={data.longest_streak_days}
              className="text-4xl text-rose-400"
            />
            <span className="font-heading font-bold text-lg text-white">
              DAYS IN A ROW
            </span>
          </div>
        </div>

        {/* First Catch of the Year Banner */}
        <div className="p-3.5 rounded-xl bg-[#050608] border border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs">
            <Compass className="w-4 h-4 text-amber-400" />
            <span className="text-[#8E95A5] font-mono-num uppercase">
              FIRST CATCH OF 2026:
            </span>
          </div>
          <span className="font-heading font-bold text-sm text-white">
            {data.first_catch_of_year}
          </span>
        </div>
      </div>

      <div className="text-center">
        <span className="text-xs font-mono-num text-[#8E95A5]">
          A true hunter never takes a day off.
        </span>
      </div>
    </div>
  );
};
