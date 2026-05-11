'use client';

import { useQuery } from '@tanstack/react-query';
import type { Sticker, Wishlist } from '@prisma/client';
import { z } from 'zod';

const wishlistSchema = z
  .object({
    id: z.string(),
    userId: z.string(),
    stickerId: z.string(),
    createdAt: z.coerce.date(),
    sticker: z.object({
      id: z.string(),
      number: z.number(),
      name: z.string(),
      team: z.string(),
      type: z.string(),
      imageUrl: z.string().nullable(),
      teamBadgeUrl: z.string().nullable(),
      flagUrl: z.string().nullable(),
      position: z.string().nullable(),
      rating: z.number().nullable(),
      stats: z.any().nullable(),
      createdAt: z.coerce.date(),
    }),
  })
  .array();

export function useWishlist() {
  return useQuery({
    queryKey: ['wishlist'],
    queryFn: async () => {
      const res = await fetch('/api/album/wishlist');
      if (!res.ok) throw new Error('Failed to load wishlist');
      const data = await res.json();
      return wishlistSchema.parse(data);
    },
  });
}
