'use client';

import { useQuery } from '@tanstack/react-query';
import { z } from 'zod';

const stickerSchema = z
  .object({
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
  })
  .array();

export function useAllStickers() {
  return useQuery({
    queryKey: ['all-stickers'],
    queryFn: async () => {
      const res = await fetch('/api/album/all-stickers');
      if (!res.ok) throw new Error('Failed to load stickers');
      const data = await res.json();
      return stickerSchema.parse(data);
    },
  });
}
