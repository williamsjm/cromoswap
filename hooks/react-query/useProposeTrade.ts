'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';

export function useProposeTrade() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      tradeId,
      stickerIds,
    }: {
      tradeId: string;
      stickerIds: string[];
    }) => {
      const res = await fetch(`/api/trades/${tradeId}/propose`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ stickerIds }),
      });
      if (!res.ok) throw new Error('Failed to propose trade');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['trades'] });
    },
  });
}
