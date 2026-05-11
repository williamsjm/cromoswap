'use client';

import { useQuery } from '@tanstack/react-query';
import type { Trade, User, TradeSticker, Sticker } from '@prisma/client';

type TradeWithDetails = Trade & {
  initiator: Pick<User, 'id' | 'name' | 'image'>;
  receiver: Pick<User, 'id' | 'name' | 'image'>;
  stickers: (TradeSticker & { sticker: Sticker })[];
};

export function useTrades() {
  return useQuery({
    queryKey: ['trades'],
    queryFn: async () => {
      const res = await fetch('/api/trades');
      if (!res.ok) throw new Error('Failed to fetch trades');
      return res.json() as Promise<TradeWithDetails[]>;
    },
  });
}
