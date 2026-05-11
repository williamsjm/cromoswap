'use client';

import { useSession } from 'next-auth/react';
import type { Trade, User, TradeSticker, Sticker } from '@prisma/client';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

type TradeWithDetails = Trade & {
  initiator: Pick<User, 'id' | 'name' | 'image'>;
  receiver: Pick<User, 'id' | 'name' | 'image'>;
  stickers: (TradeSticker & { sticker: Sticker })[];
};

interface TradeCardProps {
  trade: TradeWithDetails;
}

export function TradeCard({ trade }: TradeCardProps) {
  const { data: session } = useSession();
  const currentUserId = session?.user?.id;

  const isInitiator = currentUserId === trade.initiatorId;
  const otherUser = isInitiator ? trade.receiver : trade.initiator;
  const displayName = otherUser.name || `Usuario ${otherUser.id.slice(0, 8)}`;

  const initiatorStickers = trade.stickers.filter(
    (s) => s.fromUserId === trade.initiatorId
  );
  const receiverStickers = trade.stickers.filter(
    (s) => s.fromUserId === trade.receiverId
  );

  const statusColors = {
    PENDING: 'bg-yellow-100 text-yellow-800',
    ACCEPTED: 'bg-green-100 text-green-800',
    COMPLETED: 'bg-blue-100 text-blue-800',
    CANCELLED: 'bg-red-100 text-red-800',
  };

  return (
    <Link href={`/trades/${trade.id}`}>
      <div className="rounded-xl border border-neutral-200 bg-white p-4 hover:shadow-md transition-shadow cursor-pointer">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            {otherUser.image ? (
              <img
                src={otherUser.image}
                alt={displayName}
                className="h-10 w-10 rounded-full object-cover"
              />
            ) : (
              <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold text-sm">
                {displayName[0]}
              </div>
            )}
            <div>
              <p className="font-semibold text-foreground text-sm">{displayName}</p>
              <p className="text-xs text-neutral-600">
                {isInitiator ? 'Iniciaste' : 'Te propuso'} intercambio
              </p>
            </div>
          </div>
          <span
            className={cn(
              'px-2.5 py-1 rounded-full text-xs font-medium',
              statusColors[trade.status as keyof typeof statusColors] ||
                'bg-neutral-100 text-neutral-800'
            )}
          >
            {trade.status === 'PENDING' && 'Pendiente'}
            {trade.status === 'ACCEPTED' && 'Aceptado'}
            {trade.status === 'COMPLETED' && 'Completado'}
            {trade.status === 'CANCELLED' && 'Cancelado'}
          </span>
        </div>

        {/* Sticker counts */}
        <div className="grid grid-cols-2 gap-3 text-sm mb-4">
          <div>
            <p className="text-xs text-neutral-600 mb-1">Ofreces</p>
            <p className="text-lg font-bold text-primary">{initiatorStickers.length}</p>
          </div>
          <div>
            <p className="text-xs text-neutral-600 mb-1">Recibes</p>
            <p className="text-lg font-bold text-success">{receiverStickers.length}</p>
          </div>
        </div>

        {/* Footer */}
        <Button
          variant="ghost"
          size="sm"
          className="w-full text-xs"
          asChild
        >
          <span>Ver detalles →</span>
        </Button>
      </div>
    </Link>
  );
}
