'use client';

import type { Sticker, UserSticker } from '@prisma/client';
import { Button } from '@/components/ui/Button';
import { useToggleStickerForTrade } from '@/hooks/react-query/useToggleStickerForTrade';
import { useToggleWishlist } from '@/hooks/react-query/useToggleWishlist';
import { cn } from '@/lib/utils';

interface StickerCardProps {
  sticker: Sticker;
  userSticker?: (UserSticker & { sticker: Sticker }) | null;
  inWishlist?: boolean;
}

type State = 'tengo' | 'repetida' | 'falta' | 'empty';

function getState(userSticker?: (UserSticker & { sticker: Sticker }) | null, inWishlist?: boolean): State {
  if (userSticker) {
    if (userSticker.count > 1 || userSticker.isForTrade) return 'repetida';
    return 'tengo';
  }
  if (inWishlist) return 'falta';
  return 'empty';
}

const STATE_CONFIG = {
  tengo: { label: 'Tengo', bg: 'bg-success', text: 'text-white' },
  repetida: { label: 'Repetida', bg: 'bg-warning', text: 'text-white' },
  falta: { label: 'Falta', bg: 'bg-danger', text: 'text-white' },
  empty: { label: null, bg: '', text: '' },
};

export function StickerCard({ sticker, userSticker, inWishlist }: StickerCardProps) {
  const { mutate: toggleForTrade, isPending: isToggling } = useToggleStickerForTrade();
  const { mutate: toggleWishlist, isPending: isWishing } = useToggleWishlist();

  const state = getState(userSticker, inWishlist);
  const config = STATE_CONFIG[state];
  const isPending = isToggling || isWishing;

  const handleOwned = () => {
    if (userSticker) toggleForTrade(sticker.id);
  };

  const handleWishlist = () => {
    toggleWishlist({ stickerId: sticker.id, inWishlist: inWishlist ?? false });
  };

  return (
    <article
      className={cn(
        'rounded-xl border border-neutral-200 bg-white p-4 transition-all hover:shadow-md',
        userSticker?.isForTrade && 'ring-2 ring-primary ring-offset-1'
      )}
    >
      {/* Sticker number + state badge */}
      <div className="mb-3 flex items-center justify-between">
        <span className="text-lg font-bold text-neutral-700">#{sticker.number}</span>
        {config.label && (
          <span className={cn('rounded-full px-2.5 py-0.5 text-xs font-bold', config.bg, config.text)}>
            {config.label}
          </span>
        )}
      </div>

      {/* Placeholder image */}
      <div className="mb-3 aspect-square rounded-lg bg-gradient-to-br from-neutral-100 to-neutral-200 flex items-center justify-center overflow-hidden">
        {sticker.imageUrl ? (
          <img
            src={sticker.imageUrl}
            alt={sticker.name}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="text-center">
            <div className="text-3xl mb-1">🎴</div>
            <div className="text-xs text-neutral-500">No image</div>
          </div>
        )}
      </div>

      {/* Name and team */}
      <div className="mb-3 space-y-1">
        <p className="font-semibold text-sm text-foreground truncate">{sticker.name}</p>
        <p className="text-xs text-muted">{sticker.team}</p>
      </div>

      {/* Action button */}
      {userSticker ? (
        <Button
          variant={userSticker.isForTrade ? 'primary' : 'secondary'}
          size="sm"
          className="w-full text-xs"
          onClick={handleOwned}
          disabled={isPending}
        >
          {isPending ? '...' : userSticker.isForTrade ? '✓ Intercambiar' : 'Guardar'}
        </Button>
      ) : (
        <Button
          variant={inWishlist ? 'destructive' : 'ghost'}
          size="sm"
          className="w-full text-xs"
          onClick={handleWishlist}
          disabled={isPending}
        >
          {isPending ? '...' : inWishlist ? '✕ Falta' : '+ Falta'}
        </Button>
      )}
    </article>
  );
}
