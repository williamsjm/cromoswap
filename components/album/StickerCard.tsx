'use client';

import { useState } from 'react';
import type { UserSticker, Sticker } from '@prisma/client';
import { Button } from '@/components/ui/Button';
import { useToggleStickerForTrade } from '@/hooks/react-query/useToggleStickerForTrade';
import { cn } from '@/lib/utils';

interface StickerCardProps {
  userSticker: UserSticker & { sticker: Sticker };
}

export function StickerCard({ userSticker }: StickerCardProps) {
  const { mutate: toggle, isPending } = useToggleStickerForTrade();
  const { sticker, count, isForTrade } = userSticker;

  return (
    <article
      className={cn(
        'rounded-xl border border-neutral-200 bg-white p-4 transition-all hover:shadow-md',
        isForTrade && 'ring-2 ring-primary ring-offset-1'
      )}
    >
      {/* Sticker number */}
      <div className="mb-3 flex items-center justify-between">
        <span className="text-lg font-bold text-neutral-700">#{sticker.number}</span>
        <span className="rounded-full bg-neutral-100 px-2.5 py-0.5 text-sm font-medium text-neutral-600">
          {count}x
        </span>
      </div>

      {/* Placeholder image */}
      <div className="mb-3 aspect-square rounded-lg bg-gradient-to-br from-neutral-100 to-neutral-200 flex items-center justify-center">
        {sticker.imageUrl ? (
          <img
            src={sticker.imageUrl}
            alt={sticker.name}
            className="h-full w-full object-cover rounded-lg"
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
        <p className="font-semibold text-sm text-foreground truncate">
          {sticker.name}
        </p>
        <p className="text-xs text-neutral-600">{sticker.team}</p>
      </div>

      {/* Toggle button */}
      <Button
        variant={isForTrade ? 'primary' : 'secondary'}
        size="sm"
        className="w-full text-xs"
        onClick={() => toggle(sticker.id)}
        disabled={isPending}
      >
        {isPending ? '...' : isForTrade ? '✓ Para intercambiar' : 'Marcar'}
      </Button>
    </article>
  );
}
