'use client';

import { useSession } from 'next-auth/react';
import type { Match, User } from '@prisma/client';
import { Button } from '@/components/ui/Button';
import { useCreateTrade } from '@/hooks/react-query/useCreateTrade';

type MatchWithUsers = Match & {
  userA: Pick<User, 'id' | 'name' | 'image'>;
  userB: Pick<User, 'id' | 'name' | 'image'>;
};

interface MatchCardProps {
  match: MatchWithUsers;
  previewCount?: { given: number; received: number };
}

export function MatchCard({ match, previewCount }: MatchCardProps) {
  const { data: session } = useSession();
  const { mutate: createTrade, isPending } = useCreateTrade();
  const currentUserId = session?.user?.id;

  // Determine who is the "other" user
  const isUserA = currentUserId === match.userAId;
  const otherUser = isUserA ? match.userB : match.userA;
  const displayName = otherUser.name || `Usuario ${otherUser.id.slice(0, 8)}`;

  return (
    <div className="rounded-xl border border-neutral-200 bg-white p-4 hover:shadow-md transition-shadow">
      {/* Header with user info */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          {otherUser.image ? (
            <img
              src={otherUser.image}
              alt={displayName}
              className="h-12 w-12 rounded-full object-cover"
            />
          ) : (
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold">
              {displayName[0]}
            </div>
          )}
          <div>
            <p className="font-semibold text-foreground">{displayName}</p>
            <p className="text-xs text-neutral-600">Compatibles para intercambiar</p>
          </div>
        </div>
      </div>

      {/* Preview stats */}
      {previewCount && (
        <div className="mb-4 grid grid-cols-2 gap-3 text-center text-sm">
          <div className="rounded-lg bg-primary/5 p-2">
            <p className="text-lg font-bold text-primary">{previewCount.given}</p>
            <p className="text-xs text-neutral-600">Tienes para dar</p>
          </div>
          <div className="rounded-lg bg-success/5 p-2">
            <p className="text-lg font-bold text-success">{previewCount.received}</p>
            <p className="text-xs text-neutral-600">Puedes recibir</p>
          </div>
        </div>
      )}

      {/* CTA */}
      <Button
        variant="primary"
        size="md"
        className="w-full"
        onClick={() =>
          createTrade({ receiverId: otherUser.id, matchId: match.id })
        }
        disabled={isPending}
      >
        {isPending ? 'Creando...' : 'Iniciar intercambio'}
      </Button>
    </div>
  );
}
