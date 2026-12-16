import React, { useState } from 'react';
import { Layers, Shield, Zap, Info, ChevronRight, X } from 'lucide-react';
import { RevloWrappedData, RARITY_TIERS, RarityTier, TopCard } from '../../types/revlo';
import { soundEngine } from '../../utils/audio';

interface SlideProps {
  data: RevloWrappedData;
}

export const Slide7RarityLadder: React.FC<SlideProps> = ({ data }) => {
  const [selectedCard, setSelectedCard] = useState<TopCard | null>(null);

  // Exact 7-tier order from Mythic down to Common
  const orderedTiers: RarityTier[] = [
    'Mythic',
    'Legendary',
    'Exotic',
    'Elite',
    'Rare',
    'Uncommon',
    'Common',
  ];

  const totalCatches = data.total_catches || 1;

  return (
    <div className="w-full h-full flex flex-col justify-between p-6 pt-16 pb-6 select-none relative">
      {/* Header */}
      <div>
        <span className="font-mono-num text-xs uppercase tracking-widest text-amber-400">
          CHAPTER 05 // RARITY LADDER
        </span>
        <h2 className="font-heading font-black text-3xl xs:text-4xl uppercase tracking-wider text-white mt-1">
          7-TIER RARITY BREAKDOWN
        </h2>
        <p className="text-xs text-[#8E95A5] mt-0.5">
          From street spotters to 1-of-1 homologated Grails
        </p>
      </div>

      {/* Main Body */}
      <div className="space-y-4 my-auto overflow-y-auto no-scrollbar max-h-[60vh] pr-0.5">
        {/* Visual 7-Tier Distribution Stacked Bar */}
        <div className="p-4 rounded-2xl bg-[#0F1117] border border-white/10">
          <div className="flex items-center justify-between mb-2.5">
            <span className="font-heading font-bold text-xs uppercase tracking-wider text-[#8E95A5]">
              CATCH RARITY DISTRIBUTION
            </span>
            <span className="text-[11px] font-mono-num text-white/50">
              {data.total_catches} TOTAL
            </span>
          </div>

          {/* Segmented Tier Bar */}
          <div className="h-3.5 w-full bg-[#050608] rounded-full overflow-hidden flex p-0.5 border border-white/10 mb-3">
            {orderedTiers.map((tier) => {
              const count = data.rarity_distribution[tier] || 0;
              const widthPct = (count / totalCatches) * 100;
              if (widthPct === 0) return null;

              const tierConfig = RARITY_TIERS[tier];
              return (
                <div
                  key={tier}
                  className={`h-full ${tier === 'Mythic' ? 'holographic-foil' : ''}`}
                  style={{
                    width: `${Math.max(widthPct, 2)}%`,
                    backgroundColor: tier === 'Mythic' ? undefined : tierConfig.color,
                  }}
                  title={`${tier}: ${count}`}
                />
              );
            })}
          </div>

          {/* Micro Legend Chips */}
          <div className="grid grid-cols-4 gap-1.5 text-[10px] font-mono-num">
            {orderedTiers.map((tier) => {
              const count = data.rarity_distribution[tier] || 0;
              const config = RARITY_TIERS[tier];
              return (
                <div
                  key={tier}
                  className="flex items-center gap-1 p-1 rounded bg-[#050608] border border-white/5"
                >
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: config.color }}
                  />
                  <span className="truncate text-white/70">{tier.slice(0, 4)}:</span>
                  <span className="text-white font-bold ml-auto">{count}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Top 5 Developed Cards (Interactive Tap-to-Inspect) */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="font-heading font-bold text-xs uppercase tracking-wider text-[#8E95A5]">
              TOP 5 DEVELOPED CARDS
            </span>
            <span className="text-[10px] font-mono-num text-amber-400">
              TAP TO INSPECT SPEC
            </span>
          </div>

          <div className="space-y-1.5">
            {data.top_5_cards.map((card, idx) => {
              const config = RARITY_TIERS[card.rarity] || RARITY_TIERS.Common;
              return (
                <button
                  key={card.model}
                  onClick={() => {
                    soundEngine.playOdometerTick();
                    setSelectedCard(card);
                  }}
                  className="w-full p-2.5 rounded-xl bg-[#0F1117] hover:bg-[#141822] border border-white/10 flex items-center justify-between transition-colors text-left group cursor-pointer"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="font-mono-num font-bold text-xs text-[#8E95A5] w-4">
                      #{idx + 1}
                    </span>
                    <div className="min-w-0">
                      <div className="font-heading font-black text-sm text-white truncate group-hover:text-amber-300 transition-colors">
                        {card.model}
                      </div>
                      <div className="flex items-center gap-1.5 text-[10px] font-mono-num text-[#8E95A5]">
                        <span style={{ color: config.color }}>{card.rarity}</span>
                        <span>·</span>
                        <span>{card.hp} HP</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="px-2 py-0.5 rounded bg-[#050608] border border-white/10 text-[10px] font-mono-num text-white/70">
                      {card.catches}× caught
                    </span>
                    <ChevronRight className="w-4 h-4 text-[#8E95A5] group-hover:text-white transition-colors" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Inspect Spec Modal */}
      {selectedCard && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="absolute inset-x-4 bottom-6 z-40 p-4 rounded-2xl bg-[#0F1117] border border-amber-500/40 shadow-2xl backdrop-blur-md animate-fade-in"
        >
          <div className="flex items-center justify-between pb-2 border-b border-white/10">
            <span className="font-heading font-bold text-xs uppercase tracking-wider text-amber-400">
              SPEC DOSSIER INSPECTOR
            </span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setSelectedCard(null);
              }}
              className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="mt-3">
            <h4 className="font-heading font-black text-xl text-white">
              {selectedCard.model}
            </h4>
            <div className="flex items-center gap-2 text-xs font-mono-num mt-1">
              <span
                className="font-bold px-2 py-0.5 rounded bg-[#050608] border border-white/10"
                style={{ color: RARITY_TIERS[selectedCard.rarity]?.color }}
              >
                {selectedCard.rarity}
              </span>
              <span className="text-[#8E95A5]">·</span>
              <span className="text-white font-bold">{selectedCard.hp} HORSEPOWER</span>
              <span className="text-[#8E95A5]">·</span>
              <span className="text-amber-300">{selectedCard.catches} DEVELOPED</span>
            </div>
            <p className="text-[11px] text-[#8E95A5] mt-2">
              {RARITY_TIERS[selectedCard.rarity]?.description}
            </p>
          </div>
        </div>
      )}

      <div className="text-center">
        <span className="text-xs font-mono-num text-[#8E95A5]">
          Only 1 in 400 spotters ever encounter a Mythic tier catch.
        </span>
      </div>
    </div>
  );
};
