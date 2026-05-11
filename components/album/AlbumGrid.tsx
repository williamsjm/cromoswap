'use client';

import { useUserStickers } from '@/hooks/react-query/useUserStickers';
import { useWishlist } from '@/hooks/react-query/useWishlist';
import { useAllStickers } from '@/hooks/react-query/useAllStickers';
import { StickerCard } from './StickerCard';

export function AlbumGrid() {
  const { data: owned } = useUserStickers();
  const { data: wishlist } = useWishlist();
  const { data: allStickers, isLoading, isError } = useAllStickers();

  if (isLoading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <div className="text-neutral-600">Cargando álbum...</div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-lg border border-destructive/50 bg-destructive/5 p-4 text-destructive">
        <p className="font-semibold">Error cargando álbum</p>
        <p className="text-sm mt-1">Intenta recargando la página</p>
      </div>
    );
  }

  // Build ownership map for O(1) lookup
  const ownedMap = new Map(owned?.map((u) => [u.stickerId, u]) ?? []);
  const wishlistSet = new Set(wishlist?.map((w) => w.stickerId) ?? []);

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
      {allStickers?.map((sticker) => (
        <StickerCard
          key={sticker.id}
          sticker={sticker}
          userSticker={ownedMap.get(sticker.id) ?? null}
          inWishlist={wishlistSet.has(sticker.id)}
        />
      ))}
    </div>
  );
}
