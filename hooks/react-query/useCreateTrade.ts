'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';

export function useCreateTrade() {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: async ({
      receiverId,
      matchId,
    }: {
      receiverId: string;
      matchId?: string;
    }) => {
      const res = await fetch('/api/trades', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ receiverId, matchId }),
      });
      if (!res.ok) throw new Error('Failed to create trade');
      return res.json();
    },
    onSuccess: (trade) => {
      queryClient.invalidateQueries({ queryKey: ['trades'] });
      router.push(`/trades/${trade.id}`);
    },
  });
}
