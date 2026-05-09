'use client';

import { useQuery } from '@tanstack/react-query';
import type { UserSticker, Sticker } from '@prisma/client';

type UserStickerWithSticker = UserSticker & { sticker: Sticker };

export function useUserStickers() {
  return useQuery({
    queryKey: ['user-stickers'],
    queryFn: async () => {
      const res = await fetch('/api/album/stickers');
      if (!res.ok) throw new Error('Failed to fetch stickers');
      return res.json() as Promise<UserStickerWithSticker[]>;
    },
  });
}
