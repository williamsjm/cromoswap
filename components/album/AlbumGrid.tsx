'use client';

import { useUserStickers } from '@/hooks/react-query/useUserStickers';
import { StickerCard } from './StickerCard';

export function AlbumGrid() {
  const { data: stickers, isLoading, isError } = useUserStickers();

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

  if (!stickers || stickers.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-neutral-300 bg-neutral-50 p-12 text-center">
        <div className="text-4xl mb-3">🎴</div>
        <p className="font-semibold text-neutral-900">Tu álbum está vacío</p>
        <p className="text-sm text-neutral-600 mt-1">
          Comienza a intercambiar stickers para llenar tu colección
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
      {stickers.map((userSticker) => (
        <StickerCard key={userSticker.id} userSticker={userSticker} />
      ))}
    </div>
  );
}
