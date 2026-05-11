'use client';

import { useQuery } from '@tanstack/react-query';
import type { User, Match } from '@prisma/client';

type MatchWithUser = Match & {
  userA: Pick<User, 'id' | 'name' | 'image'>;
  userB: Pick<User, 'id' | 'name' | 'image'>;
};

export function useMatches() {
  return useQuery({
    queryKey: ['matches'],
    queryFn: async () => {
      const res = await fetch('/api/matches');
      if (!res.ok) throw new Error('Failed to fetch matches');
      return res.json() as Promise<MatchWithUser[]>;
    },
  });
}
