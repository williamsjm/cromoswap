'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';

export function useToggleStickerForTrade() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (stickerId: string) => {
      const res = await fetch(`/api/album/stickers/${stickerId}/toggle`, {
        method: 'POST',
      });
      if (!res.ok) throw new Error('Failed to toggle sticker');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user-stickers'] });
    },
  });
}
