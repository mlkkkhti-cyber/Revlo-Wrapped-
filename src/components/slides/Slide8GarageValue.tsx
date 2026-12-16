import React, { useEffect, useState } from 'react';
import { DollarSign, Zap, Trophy, Gauge, Sparkles } from 'lucide-react';
import { RevloWrappedData } from '../../types/revlo';
import { Odometer } from '../Odometer';
import { soundEngine } from '../../utils/audio';

interface SlideProps {
  data: RevloWrappedData;
}

export const Slide8GarageValue: React.FC<SlideProps> = ({ data }) => {
  const [speedNeedleAngle, setSpeedNeedleAngle] = useState(-90);

  useEffect(() => {
    // Sweep needle to target angle (from -90deg up to ~75deg for 340 km/h out of 400 km/h max)
    const maxSpeed = 400;
    const fraction = Math.min(1, data.fastest_catch_kmh / maxSpeed);
    // Gauge spans 180 degrees from -90 to +90
    const targetAngle = -90 + fraction * 180;

    const timer = setTimeout(() => {
      soundEngine.playSpeedometerSweep();
      setSpeedNeedleAngle(targetAngle);
    }, 400);

    return () => clearTimeout(timer);
  }, [data.fastest_catch_kmh]);

  return (
    <div className="w-full h-full flex flex-col justify-between p-6 pt-16 pb-8 select-none">
      {/* Header */}
      <div>
        <span className="font-mono-num text-xs uppercase tracking-widest text-amber-400">
          CHAPTER 06 // SPEC DOSSIER
        </span>
        <h2 className="font-heading font-black text-3xl xs:text-4xl uppercase tracking-wider text-white mt-1">
          GARAGE VALUE & SPECS
        </h2>
        <p className="text-xs text-[#8E95A5] mt-0.5">
          Combined horsepower and high-roller portfolio appraisal
        </p>
      </div>

      {/* Main Stats Area */}
      <div className="space-y-3.5 my-auto">
        {/* Total Garage Value Card */}
        <div className="p-5 rounded-2xl bg-gradient-to-br from-[#0F1117] via-[#0F1117] to-amber-950/20 border border-amber-500/30 relative overflow-hidden shadow-2xl">
          <div className="flex items-center justify-between pb-2 border-b border-white/10">
            <div className="flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-emerald-400" />
              <span className="font-heading font-bold uppercase tracking-wider text-xs text-[#8E95A5]">
                TOTAL APPRAISED GARAGE VALUE
              </span>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-[10px] font-mono-num">
              MONACO VALET GRADE
            </span>
          </div>

          <div className="mt-3 flex items-baseline">
            <Odometer
              value={data.total_garage_value_usd}
              prefix="$"
              className="text-4xl xs:text-5xl text-white tracking-tight"
            />
          </div>
          <span className="text-[11px] font-mono-num text-[#8E95A5] mt-1 block">
            Across {data.cards_developed} minted collector cards in your vault
          </span>
        </div>

        {/* Combined Horsepower & Weekly Show Wins Grid */}
        <div className="grid grid-cols-2 gap-3">
          <div className="p-4 rounded-2xl bg-[#0F1117] border border-white/10">
            <div className="flex items-center gap-1.5 text-xs text-amber-400 mb-1">
              <Zap className="w-4 h-4" />
              <span className="font-heading font-bold uppercase tracking-wider">COMBINED POWER</span>
            </div>
            <Odometer
              value={data.combined_horsepower}
              suffix=" HP"
              className="text-2xl text-white mt-1"
            />
            <span className="text-[10px] font-mono-num text-[#8E95A5] mt-1 block">
              Pure combustion & hybrid thrust
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-[#0F1117] border border-white/10">
            <div className="flex items-center gap-1.5 text-xs text-amber-400 mb-1">
              <Trophy className="w-4 h-4" />
              <span className="font-heading font-bold uppercase tracking-wider">CAR SHOW WINS</span>
            </div>
            <Odometer
              value={data.weekly_show_wins}
              suffix=" WINS"
              className="text-2xl text-amber-300 mt-1"
            />
            <span className="text-[10px] font-mono-num text-[#8E95A5] mt-1 block">
              Head-to-head Sunday podiums
            </span>
          </div>
        </div>

        {/* Animated Speedometer Card */}
        <div className="p-4 rounded-2xl bg-[#0F1117] border border-white/10 flex items-center justify-between">
          <div className="flex flex-col justify-center">
            <div className="flex items-center gap-1.5 text-xs text-rose-400 mb-1">
              <Gauge className="w-4 h-4" />
              <span className="font-heading font-bold uppercase tracking-wider">FASTEST CATCH</span>
            </div>
            <div className="flex items-baseline gap-1">
              <Odometer
                value={data.fastest_catch_kmh}
                className="text-3xl text-white"
              />
              <span className="font-heading font-bold text-sm text-[#8E95A5]">
                KM/H
              </span>
            </div>
            <span className="text-[10px] font-mono-num text-white/50">
              ({(data.fastest_catch_kmh * 0.621371).toFixed(0)} MPH top terminal velocity)
            </span>
          </div>

          {/* Semi-circular Speedometer SVG */}
          <div className="relative w-28 h-20 flex items-end justify-center">
            <svg className="w-full h-full" viewBox="0 0 100 60">
              {/* Speedometer Arc */}
              <path
                d="M 10 50 A 40 40 0 0 1 90 50"
                fill="none"
                stroke="rgba(255, 255, 255, 0.15)"
                strokeWidth="6"
                strokeLinecap="round"
              />
              <path
                d="M 10 50 A 40 40 0 0 1 90 50"
                fill="none"
                stroke="url(#speedGrad)"
                strokeWidth="6"
                strokeDasharray="125"
                strokeDashoffset={125 - 125 * (data.fastest_catch_kmh / 400)}
                strokeLinecap="round"
                className="transition-all duration-1000 ease-out"
              />
              <defs>
                <linearGradient id="speedGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#3B82F6" />
                  <stop offset="50%" stopColor="#F59E0B" />
                  <stop offset="100%" stopColor="#F43F5E" />
                </linearGradient>
              </defs>

              {/* Needle */}
              <line
                x1="50"
                y1="50"
                x2="50"
                y2="18"
                stroke="#F43F5E"
                strokeWidth="2.5"
                strokeLinecap="round"
                style={{
                  transformOrigin: '50px 50px',
                  transform: `rotate(${speedNeedleAngle}deg)`,
                  transition: 'transform 1.2s cubic-bezier(0.34, 1.56, 0.64, 1)',
                }}
              />
              <circle cx="50" cy="50" r="4" fill="#FFFFFF" />
            </svg>
          </div>
        </div>
      </div>

      <div className="text-center">
        <span className="text-xs font-mono-num text-[#8E95A5]">
          Your garage horsepower rivals an entire endurance grid.
        </span>
      </div>
    </div>
  );
};
