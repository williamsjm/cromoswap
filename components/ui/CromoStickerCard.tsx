'use client';

import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

export type CardTheme = 'indigo' | 'gold' | 'platinum';
export type RarityTier = 'ultra_rara' | 'rara' | 'escasa' | 'comun';
export type Position = 'ATT' | 'MED' | 'DEF' | 'POR';

export interface PlayerStats {
  PAS: number;
  SHO: number;
  PHY: number;
  DEF: number;
  PAC: number;
  DRI: number;
}

export interface CromoStickerCardProps {
  stickerId: string;
  rating: number;
  position: Position;
  playerName: string;
  portraitUrl?: string | null;
  clubBadgeUrl?: string | null;
  flagUrl?: string | null;
  cardTheme?: CardTheme;
  stats?: PlayerStats;
  tier?: RarityTier;
  size?: 'sm' | 'md' | 'lg';
  animate?: boolean;
}

const THEME_GRADIENTS: Record<CardTheme, string> = {
  indigo:   'from-[#7C5CBF] via-[#3D2B8C] to-[#1E1440]',
  gold:     'from-[#F5C842] via-[#C89B12] to-[#7A5C00]',
  platinum: 'from-[#C8C8D8] via-[#8890A8] to-[#3A3F52]',
};

const TIER_CONFIG: Record<RarityTier, { label: string; bg: string; text: string; border: string }> = {
  ultra_rara: { label: 'Ultra Rara', bg: '#FDECEA', text: '#E53E3E', border: 'rgba(220,38,38,0.4)' },
  rara:       { label: 'Rara',       bg: '#EDE9F7', text: '#5B3DB5', border: 'rgba(91,61,181,0.4)'  },
  escasa:     { label: 'Escasa',     bg: '#FEF3DC', text: '#F0A500', border: 'rgba(240,165,0,0.4)'  },
  comun:      { label: 'Común',      bg: '#E6F5EE', text: '#27AE6B', border: 'rgba(39,174,107,0.4)' },
};

const SIZES = {
  sm: { card: 'w-32',  rating: 'text-3xl', name: 'text-xs',  position: 'text-[10px]', stat: 'text-[9px]'  },
  md: { card: 'w-44',  rating: 'text-5xl', name: 'text-sm',  position: 'text-xs',     stat: 'text-[10px]' },
  lg: { card: 'w-60',  rating: 'text-7xl', name: 'text-base',position: 'text-sm',     stat: 'text-xs'     },
};

const DEFAULT_STATS: PlayerStats = { PAS: 70, SHO: 70, PHY: 70, DEF: 70, PAC: 70, DRI: 70 };

export function CromoStickerCard({
  stickerId,
  rating,
  position,
  playerName,
  portraitUrl,
  clubBadgeUrl,
  flagUrl,
  cardTheme = 'indigo',
  stats = DEFAULT_STATS,
  tier = 'comun',
  size = 'md',
  animate = true,
}: CromoStickerCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const tierCfg = TIER_CONFIG[tier];
  const sz = SIZES[size];
  const isGold = cardTheme === 'gold';
  const textColor = isGold ? 'text-[#7A5C00]' : 'text-white';

  // Stat bars animate on mount
  const statBarsRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const bars = statBarsRef.current?.querySelectorAll<HTMLDivElement>('.stat-bar-fill');
    bars?.forEach((bar) => {
      const target = bar.dataset.width ?? '0';
      bar.style.width = '0%';
      requestAnimationFrame(() => {
        bar.style.transition = 'width 0.6s ease';
        bar.style.width = target;
      });
    });
  }, []);

  return (
    <div
      ref={cardRef}
      className={cn(
        sz.card,
        'relative rounded-cs overflow-hidden select-none cursor-pointer',
        'bg-gradient-to-b', THEME_GRADIENTS[cardTheme],
        animate && 'animate-card-float',
        'transition-all duration-300 ease-out',
        'hover:-translate-y-2.5 hover:scale-103',
        'hover:drop-shadow-card',
      )}
      style={{ aspectRatio: '2/3', perspective: '1000px' }}
    >
      {/* Diagonal SVG pattern overlay */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M0 20L20 0H15L0 15M20 20V15L5 20'/%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* Holographic shimmer overlay */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute inset-0 animate-shimmer-diag"
          style={{
            background: 'linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.5) 50%, transparent 60%)',
            width: '60%',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col h-full p-2">
        {/* Top row: rating + position | badges */}
        <div className="flex items-start justify-between mb-1">
          <div className="flex flex-col items-center leading-none">
            <span className={cn('font-condensed font-black leading-none', sz.rating, textColor)}>
              {rating}
            </span>
            <span className={cn('font-condensed font-bold tracking-widest', sz.position, textColor, 'opacity-80')}>
              {position}
            </span>
          </div>

          <div className="flex flex-col items-end gap-1">
            {/* Club badge */}
            {clubBadgeUrl ? (
              <img src={clubBadgeUrl} alt="Club" className="w-6 h-6 object-contain" />
            ) : (
              <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-xs">⚽</div>
            )}
            {/* Country flag */}
            {flagUrl ? (
              <img src={flagUrl} alt="Flag" className="w-6 h-4 object-cover rounded-sm" />
            ) : (
              <div className="w-6 h-4 rounded-sm bg-white/20" />
            )}
          </div>
        </div>

        {/* Portrait */}
        <div className="flex-1 flex items-center justify-center overflow-hidden rounded-sm mx-1">
          {portraitUrl ? (
            <img
              src={portraitUrl}
              alt={playerName}
              className="h-full w-full object-cover object-top"
            />
          ) : (
            <div className="h-full w-full flex items-center justify-center">
              <span className="text-4xl opacity-40">👤</span>
            </div>
          )}
        </div>

        {/* Player name */}
        <div className={cn('font-condensed font-bold uppercase text-center my-1 truncate', sz.name, textColor)}>
          {playerName}
        </div>

        {/* Stats */}
        <div ref={statBarsRef} className="space-y-0.5">
          {Object.entries(stats).map(([key, value]) => (
            <div key={key} className="flex items-center gap-1">
              <span className={cn('font-condensed font-bold w-6 text-right shrink-0', sz.stat, textColor, 'opacity-70')}>
                {key}
              </span>
              <div className="flex-1 h-1 rounded-full bg-white/20 overflow-hidden">
                <div
                  className="stat-bar-fill h-full rounded-full bg-white/80"
                  data-width={`${value}%`}
                  style={{ width: '0%' }}
                />
              </div>
              <span className={cn('font-condensed font-bold w-5 shrink-0', sz.stat, textColor, 'opacity-90')}>
                {value}
              </span>
            </div>
          ))}
        </div>

        {/* Footer: sticker number + tier badge */}
        <div className="flex items-center justify-between mt-1.5">
          <span className={cn('font-condensed font-bold text-[10px] opacity-60', textColor)}>
            #{stickerId}
          </span>
          {tier && (
            <span
              className="rounded-full px-1.5 py-0.5 font-condensed font-bold text-[9px] leading-none"
              style={{
                background: tierCfg.bg,
                color: tierCfg.text,
                border: `1px solid ${tierCfg.border}`,
              }}
            >
              {tierCfg.label}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
