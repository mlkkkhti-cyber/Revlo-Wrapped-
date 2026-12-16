export type RarityTier = 
  | 'Common'
  | 'Uncommon'
  | 'Rare'
  | 'Elite'
  | 'Exotic'
  | 'Legendary'
  | 'Mythic';

export interface RarityConfig {
  name: RarityTier;
  color: string;
  glow: string;
  borderClass: string;
  bgBadge: string;
  textBadge: string;
  description: string;
}

export const RARITY_TIERS: Record<RarityTier, RarityConfig> = {
  Common: {
    name: 'Common',
    color: '#94A3B8',
    glow: 'rgba(148, 163, 184, 0.25)',
    borderClass: 'border-slate-400/40',
    bgBadge: 'bg-slate-400/10',
    textBadge: 'text-slate-300',
    description: 'Everyday street spots',
  },
  Uncommon: {
    name: 'Uncommon',
    color: '#10B981',
    glow: 'rgba(16, 185, 129, 0.35)',
    borderClass: 'border-emerald-500/50',
    bgBadge: 'bg-emerald-500/15',
    textBadge: 'text-emerald-400',
    description: 'Hot hatches & tuned roadsters',
  },
  Rare: {
    name: 'Rare',
    color: '#3B82F6',
    glow: 'rgba(59, 130, 246, 0.4)',
    borderClass: 'border-blue-500/50',
    bgBadge: 'bg-blue-500/15',
    textBadge: 'text-blue-400',
    description: 'M-Power, AMG, RS & sport coupes',
  },
  Elite: {
    name: 'Elite',
    color: '#8B5CF6',
    glow: 'rgba(139, 92, 246, 0.45)',
    borderClass: 'border-violet-500/60',
    bgBadge: 'bg-violet-500/20',
    textBadge: 'text-violet-300',
    description: 'GT cars, track weapons & rare imports',
  },
  Exotic: {
    name: 'Exotic',
    color: '#F43F5E',
    glow: 'rgba(244, 63, 94, 0.5)',
    borderClass: 'border-rose-500/60',
    bgBadge: 'bg-rose-500/20',
    textBadge: 'text-rose-400',
    description: 'Mid-engine supercars & V12 icons',
  },
  Legendary: {
    name: 'Legendary',
    color: '#F59E0B',
    glow: 'rgba(245, 158, 11, 0.6)',
    borderClass: 'border-amber-500/70',
    bgBadge: 'bg-amber-500/20',
    textBadge: 'text-amber-300',
    description: 'Limited production hypercars',
  },
  Mythic: {
    name: 'Mythic',
    color: '#EC4899',
    glow: 'rgba(236, 72, 153, 0.7)',
    borderClass: 'holographic-border',
    bgBadge: 'bg-gradient-to-r from-amber-500/20 via-pink-500/20 to-cyan-500/20',
    textBadge: 'text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-pink-400 to-cyan-300',
    description: '1-of-1 homologated ultra-rare Grails',
  },
};

export interface CityCatches {
  city: string;
  catches: number;
  leaderboard_rank: string;
}

export interface RarestCatch {
  model: string;
  rarity: RarityTier;
  production_count: string;
  hp: number;
  garage_value_usd: number;
  city: string;
  date_time: string;
  image_url?: string;
}

export interface TopCard {
  model: string;
  rarity: RarityTier;
  hp: number;
  catches: number;
}

export interface BrandCatches {
  brand: string;
  catches: number;
}

export interface ColorBreakdownItem {
  color: string;
  hex: string;
  pct: number;
}

export interface AIPersona {
  title: string;
  badge: string;
  roast_compliment: string;
}

export interface RevloWrappedData {
  username: string;
  is_pro: boolean;
  crew_name: string;
  crew_rank: string;
  season: string;
  global_percentile: string;
  total_playtime_hours: number;
  longest_hunt_minutes: number;
  longest_streak_days: number;
  total_catches: number;
  cards_developed: number;
  film_rolls_used: number;
  revdex_unlocked: number;
  revdex_total: number;
  most_wanted_caught: number;
  weekly_show_wins: number;
  total_xp: number;
  most_active_day: string;
  most_active_window: string;
  night_catches: number;
  day_catches: number;
  top_cities: CityCatches[];
  farthest_pin_km: number;
  rarest_catch: RarestCatch;
  top_5_cards: TopCard[];
  rarity_distribution: Record<RarityTier, number>;
  top_brands: BrandCatches[];
  origin_breakdown: Record<string, number>;
  color_breakdown: ColorBreakdownItem[];
  total_garage_value_usd: number;
  combined_horsepower: number;
  fastest_catch_kmh: number;
  first_catch_of_year: string;
  ai_persona: AIPersona;
}
