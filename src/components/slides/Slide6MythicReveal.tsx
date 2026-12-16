import React from 'react';
import { Sparkles, Trophy } from 'lucide-react';
import { RevloWrappedData } from '../../types/revlo';
import { MythicCard3D } from '../MythicCard3D';

interface SlideProps {
  data: RevloWrappedData;
  onParticleBurst?: (x?: number, y?: number) => void;
}

export const Slide6MythicReveal: React.FC<SlideProps> = ({ data, onParticleBurst }) => {
  return (
    <div className="w-full h-full flex flex-col justify-between p-4 pt-14 pb-6 select-none overflow-hidden">
      {/* Header */}
      <div className="text-center">
        <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-gradient-to-r from-amber-500/20 via-pink-500/20 to-cyan-500/20 border border-pink-500/30 text-xs font-mono-num mb-1">
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          <span className="font-heading font-black tracking-wider uppercase text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-pink-400 to-cyan-300">
            CROWN GRAIL // 1 OF 1 DEVELOPED
          </span>
        </div>
        <h2 className="font-heading font-black text-2xl xs:text-3xl uppercase tracking-wider text-white">
          YOUR RAREST CATCH OF 2026
        </h2>
      </div>

      {/* 3D Holographic Tiltable Card Component */}
      <div className="my-auto w-full flex items-center justify-center">
        <MythicCard3D
          cardData={data.rarest_catch}
          username={data.username}
          onParticleBurst={onParticleBurst}
          autoReveal={true}
        />
      </div>

      {/* Footer hint */}
      <div className="text-center">
        <span className="text-[11px] font-mono-num text-[#8E95A5]">
          A 1-of-1 photographic masterwork captured in {data.rarest_catch.city}.
        </span>
      </div>
    </div>
  );
};
