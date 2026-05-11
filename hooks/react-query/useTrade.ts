'use client';

import { useQuery } from '@tanstack/react-query';
import type { Trade, User, TradeSticker, Sticker } from '@prisma/client';

type TradeWithDetails = Trade & {
  initiator: Pick<User, 'id' | 'name' | 'image'>;
  receiver: Pick<User, 'id' | 'name' | 'image'>;
  stickers: (TradeSticker & { sticker: Sticker })[];
};

export function useTrade(tradeId: string) {
  return useQuery({
    queryKey: ['trade', tradeId],
    queryFn: async () => {
      const res = await fetch(`/api/trades/${tradeId}`);
      if (!res.ok) throw new Error('Failed to fetch trade');
      return res.json() as Promise<TradeWithDetails>;
    },
  });
}
