import { RevloWrappedData } from '../types/revlo';

export const FERRARI_IMAGE = '/src/assets/images/ferrari_sf90_mythic_1797436398584.jpg';
export const PORSCHE_IMAGE = '/src/assets/images/porsche_gt3rs_legendary_1797436397566.jpg';
export const REVLO_EMBLEM = '/src/assets/images/revlo_studio_emblem_1797436400589.jpg';

export const DEFAULT_REVLO_WRAPPED_DATA: RevloWrappedData = {
  username: "SpotterPro",
  is_pro: true,
  crew_name: "Apex Hunters",
  crew_rank: "#3 Regional",
  season: "2026 Wrapped",
  global_percentile: "Top 2%",
  total_playtime_hours: 54.5,
  longest_hunt_minutes: 145,
  longest_streak_days: 19,
  total_catches: 412,
  cards_developed: 168,
  film_rolls_used: 14,
  revdex_unlocked: 189,
  revdex_total: 1500,
  most_wanted_caught: 7,
  weekly_show_wins: 11,
  total_xp: 128450,
  most_active_day: "Saturday",
  most_active_window: "4:00 PM – 7:00 PM",
  night_catches: 64,
  day_catches: 348,
  top_cities: [
    { city: "Djerba", catches: 185, leaderboard_rank: "#1" },
    { city: "Tunis", catches: 124, leaderboard_rank: "#4" },
    { city: "Sousse", catches: 63, leaderboard_rank: "#9" }
  ],
  farthest_pin_km: 410,
  rarest_catch: {
    model: "Ferrari SF90 XX Stradale",
    rarity: "Mythic",
    production_count: "799 units worldwide",
    hp: 1016,
    garage_value_usd: 890000,
    city: "Tunis",
    date_time: "Aug 30, 2026 • 18:42",
    image_url: FERRARI_IMAGE,
  },
  top_5_cards: [
    { model: "Ferrari SF90 XX Stradale", rarity: "Mythic", hp: 1016, catches: 1 },
    { model: "Porsche 911 GT3 RS (992)", rarity: "Legendary", hp: 518, catches: 3 },
    { model: "Lamborghini Huracán STO", rarity: "Legendary", hp: 631, catches: 2 },
    { model: "BMW M4 CSL", rarity: "Exotic", hp: 543, catches: 4 },
    { model: "Nissan GT-R Nismo", rarity: "Elite", hp: 600, catches: 2 }
  ],
  rarity_distribution: {
    Mythic: 1,
    Legendary: 5,
    Exotic: 18,
    Elite: 42,
    Rare: 89,
    Uncommon: 134,
    Common: 123
  },
  top_brands: [
    { brand: "Porsche", catches: 48 },
    { brand: "BMW", catches: 41 },
    { brand: "Ferrari", catches: 19 }
  ],
  origin_breakdown: {
    Germany: 44,
    Italy: 31,
    Japan: 16,
    UK: 9
  },
  color_breakdown: [
    { color: "Obsidian Black", hex: "#1A1D24", pct: 34 },
    { color: "Guards Red", hex: "#E11D48", pct: 24 },
    { color: "Chalk White", hex: "#F1F5F9", pct: 21 }
  ],
  total_garage_value_usd: 38450000,
  combined_horsepower: 114820,
  fastest_catch_kmh: 340,
  first_catch_of_year: "BMW M3 Competition (Jan 4)",
  ai_persona: {
    title: "The Apex Exotic Hunter",
    badge: "Most Wanted & Track-Spec Specialist",
    roast_compliment: "You burned 14 rolls of film skipping daily traffic just to develop 1,000-HP hypercars at golden hour. Your garage value clears a Monaco valet lot."
  }
};

export const PRESET_PROFILES: { id: string; name: string; subtitle: string; data: RevloWrappedData }[] = [
  {
    id: 'spotterpro',
    name: 'SpotterPro (Official 2026)',
    subtitle: 'Apex Exotic Hunter · Top 2% · 412 Catches',
    data: DEFAULT_REVLO_WRAPPED_DATA,
  },
  {
    id: 'tokyo_drift',
    name: 'Kenji_R34 (Tokyo JDM Scout)',
    subtitle: 'Night Shift Legend · 588 Catches · Midnight Club',
    data: {
      ...DEFAULT_REVLO_WRAPPED_DATA,
      username: "Kenji_R34",
      is_pro: true,
      crew_name: "Midnight C1 Syndicate",
      crew_rank: "#1 Regional",
      global_percentile: "Top 0.5%",
      total_playtime_hours: 86.2,
      longest_hunt_minutes: 210,
      longest_streak_days: 42,
      total_catches: 588,
      cards_developed: 245,
      film_rolls_used: 28,
      revdex_unlocked: 312,
      most_wanted_caught: 14,
      weekly_show_wins: 23,
      total_xp: 245800,
      most_active_day: "Friday",
      most_active_window: "11:00 PM – 3:00 AM",
      night_catches: 412,
      day_catches: 176,
      top_cities: [
        { city: "Tokyo", catches: 340, leaderboard_rank: "#1" },
        { city: "Yokohama", catches: 168, leaderboard_rank: "#2" },
        { city: "Chiba", catches: 80, leaderboard_rank: "#5" }
      ],
      farthest_pin_km: 720,
      rarest_catch: {
        model: "Nissan Skyline GT-R R34 Z-Tune",
        rarity: "Mythic",
        production_count: "19 units worldwide",
        hp: 500,
        garage_value_usd: 1200000,
        city: "Daikoku PA",
        date_time: "Nov 14, 2026 • 01:18",
        image_url: FERRARI_IMAGE,
      },
      top_5_cards: [
        { model: "Nissan Skyline GT-R R34 Z-Tune", rarity: "Mythic", hp: 500, catches: 1 },
        { model: "Lexus LFA Nürburgring Edition", rarity: "Mythic", hp: 563, catches: 1 },
        { model: "Honda NSX-R (NA2)", rarity: "Legendary", hp: 290, catches: 4 },
        { model: "Mazda RX-7 Spirit R", rarity: "Exotic", hp: 276, catches: 6 },
        { model: "Toyota GR Supra GT4", rarity: "Elite", hp: 430, catches: 5 }
      ],
      top_brands: [
        { brand: "Nissan", catches: 142 },
        { brand: "Toyota", catches: 98 },
        { brand: "Porsche", catches: 64 }
      ],
      origin_breakdown: {
        Japan: 68,
        Germany: 22,
        Italy: 7,
        UK: 3
      },
      color_breakdown: [
        { color: "Bayside Blue", hex: "#1E3A8A", pct: 45 },
        { color: "Midnight Purple III", hex: "#581C87", pct: 32 },
        { color: "Championship White", hex: "#F8FAFC", pct: 23 }
      ],
      total_garage_value_usd: 46200000,
      combined_horsepower: 198400,
      fastest_catch_kmh: 362,
      first_catch_of_year: "Subaru Impreza 22B STi (Jan 1)",
      ai_persona: {
        title: "The Midnight Shuto Phantom",
        badge: "Wangan Twin-Turbo Purist",
        roast_compliment: "You stalk Daikoku PA at 2 AM like an undercover detective. You have caught more RB26 engines than all of Kanto prefecture combined."
      }
    }
  }
];
