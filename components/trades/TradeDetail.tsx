'use client';

import { useState, useMemo } from 'react';
import { useSession } from 'next-auth/react';
import type { Trade, User, TradeSticker, Sticker } from '@prisma/client';
import { useUserStickers } from '@/hooks/react-query/useUserStickers';
import { useProposeTrade } from '@/hooks/react-query/useProposeTrade';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

type TradeWithDetails = Trade & {
  initiator: Pick<User, 'id' | 'name' | 'image'>;
  receiver: Pick<User, 'id' | 'name' | 'image'>;
  stickers: (TradeSticker & { sticker: Sticker })[];
};

interface TradeDetailProps {
  trade: TradeWithDetails;
  currentUserId: string;
}

export function TradeDetail({ trade, currentUserId }: TradeDetailProps) {
  const { data: userStickers } = useUserStickers();
  const { mutate: proposeTrade, isPending } = useProposeTrade();
  const { data: session } = useSession();

  const [selectedStickerIds, setSelectedStickerIds] = useState<Set<string>>(
    new Set(
      trade.stickers
        .filter((s) => s.fromUserId === currentUserId)
        .map((s) => s.stickerId)
    )
  );

  const isInitiator = currentUserId === trade.initiatorId;
  const otherUser = isInitiator ? trade.receiver : trade.initiator;

  // Get stickers for each side
  const currentUserStickers = trade.stickers.filter(
    (s) => s.fromUserId === currentUserId
  );
  const otherUserStickers = trade.stickers.filter(
    (s) => s.fromUserId !== currentUserId
  );

  // Get available stickers for the current user to propose
  const availableStickers = useMemo(() => {
    if (!userStickers) return [];
    const otherUserStickerIds = new Set(
      otherUserStickers.map((s) => s.stickerId)
    );
    return userStickers.filter((us) => !otherUserStickerIds.has(us.stickerId));
  }, [userStickers, otherUserStickers]);

  const handleToggleSticker = (stickerId: string) => {
    const newSelected = new Set(selectedStickerIds);
    if (newSelected.has(stickerId)) {
      newSelected.delete(stickerId);
    } else {
      newSelected.add(stickerId);
    }
    setSelectedStickerIds(newSelected);
  };

  const handlePropose = () => {
    if (selectedStickerIds.size === 0) return;
    proposeTrade({
      tradeId: trade.id,
      stickerIds: Array.from(selectedStickerIds),
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Intercambio</h1>
          <p className="text-neutral-600 mt-1">
            Con {otherUser.name || `Usuario ${otherUser.id.slice(0, 8)}`}
          </p>
        </div>
        <div className="px-4 py-2 rounded-lg bg-yellow-100 text-yellow-800 font-medium text-sm">
          {trade.status === 'PENDING' && 'Pendiente'}
          {trade.status === 'ACCEPTED' && 'Aceptado'}
          {trade.status === 'COMPLETED' && 'Completado'}
        </div>
      </div>

      {/* Two-column layout */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Your side */}
        <div>
          <h2 className="font-semibold text-foreground mb-4">
            ✓ Tú ofreces ({selectedStickerIds.size})
          </h2>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {availableStickers.length === 0 ? (
              <p className="text-sm text-neutral-600">
                No tienes stickers disponibles para ofertar
              </p>
            ) : (
              availableStickers.map((userSticker) => (
                <button
                  key={userSticker.id}
                  onClick={() => handleToggleSticker(userSticker.stickerId)}
                  className={cn(
                    'w-full text-left p-3 rounded-lg border-2 transition-all',
                    selectedStickerIds.has(userSticker.stickerId)
                      ? 'border-primary bg-primary/5'
                      : 'border-neutral-200 hover:border-primary/50'
                  )}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">
                        #{userSticker.sticker.number} - {userSticker.sticker.name}
                      </p>
                      <p className="text-sm text-neutral-600">
                        {userSticker.sticker.team} ({userSticker.count}x)
                      </p>
                    </div>
                    {selectedStickerIds.has(userSticker.stickerId) && (
                      <span className="text-primary font-bold">✓</span>
                    )}
                  </div>
                </button>
              ))
            )}
          </div>
          <Button
            variant="primary"
            className="w-full mt-4"
            onClick={handlePropose}
            disabled={selectedStickerIds.size === 0 || isPending}
          >
            {isPending ? 'Enviando...' : 'Proponer intercambio'}
          </Button>
        </div>

        {/* Their side */}
        <div>
          <h2 className="font-semibold text-foreground mb-4">
            ✓ {otherUser.name?.split(' ')[0] || 'Otro usuario'} ofrece (
            {otherUserStickers.length})
          </h2>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {otherUserStickers.length === 0 ? (
              <p className="text-sm text-neutral-600 text-center py-8">
                Aún no ha propuesto stickers
              </p>
            ) : (
              otherUserStickers.map((tradeSticker) => (
                <div
                  key={tradeSticker.id}
                  className="p-3 rounded-lg border border-success/50 bg-success/5"
                >
                  <p className="font-medium">
                    #{tradeSticker.sticker.number} - {tradeSticker.sticker.name}
                  </p>
                  <p className="text-sm text-neutral-600">
                    {tradeSticker.sticker.team}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
