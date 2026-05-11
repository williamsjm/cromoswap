'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';

export function useToggleWishlist() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ stickerId, inWishlist }: { stickerId: string; inWishlist: boolean }) => {
      const method = inWishlist ? 'DELETE' : 'POST';
      const res = await fetch('/api/album/wishlist', {
        method,
        body: JSON.stringify({ stickerId }),
        headers: { 'Content-Type': 'application/json' },
      });
      if (!res.ok) throw new Error('Failed to toggle wishlist');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['wishlist'] });
    },
  });
}
