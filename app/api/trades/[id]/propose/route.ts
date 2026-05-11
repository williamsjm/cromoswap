import { auth } from '@/lib/auth';
import { db } from '@/lib/db';
import { NextResponse } from 'next/server';
import { z } from 'zod';

const proposeSchema = z.object({
  stickerIds: z.array(z.string()),
});

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: 'UNAUTHORIZED' }, { status: 401 });
    }

    const { id: tradeId } = await params;
    const body = await request.json();

    const parsed = proposeSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Invalid sticker IDs' },
        { status: 400 }
      );
    }

    // Get trade
    const trade = await db.trade.findUnique({
      where: { id: tradeId },
      include: { stickers: true },
    });

    if (!trade) {
      return NextResponse.json({ error: 'Trade not found' }, { status: 404 });
    }

    // Only initiator and receiver can propose
    if (
      session.user.id !== trade.initiatorId &&
      session.user.id !== trade.receiverId
    ) {
      return NextResponse.json({ error: 'UNAUTHORIZED' }, { status: 401 });
    }

    // Remove old stickers from this user
    await db.tradeSticker.deleteMany({
      where: {
        tradeId,
        fromUserId: session.user.id,
      },
    });

    // Add new stickers
    for (const stickerId of parsed.data.stickerIds) {
      // Verify user owns this sticker
      const userSticker = await db.userSticker.findUnique({
        where: {
          userId_stickerId: {
            userId: session.user.id,
            stickerId,
          },
        },
      });

      if (!userSticker) {
        return NextResponse.json(
          { error: `User does not own sticker ${stickerId}` },
          { status: 400 }
        );
      }

      await db.tradeSticker.create({
        data: {
          tradeId,
          stickerId,
          fromUserId: session.user.id,
        },
      });
    }

    // Update trade status if both sides have proposed
    const updatedTrade = await db.trade.findUnique({
      where: { id: tradeId },
      include: {
        stickers: { include: { sticker: true } },
        initiator: { select: { id: true } },
        receiver: { select: { id: true } },
      },
    });

    const initiatorStickers = updatedTrade!.stickers.filter(
      (s) => s.fromUserId === updatedTrade!.initiatorId
    );
    const receiverStickers = updatedTrade!.stickers.filter(
      (s) => s.fromUserId === updatedTrade!.receiverId
    );

    // Auto-accept if both sides have proposed
    if (initiatorStickers.length > 0 && receiverStickers.length > 0) {
      await db.trade.update({
        where: { id: tradeId },
        data: { status: 'ACCEPTED' },
      });
    }

    return NextResponse.json(updatedTrade);
  } catch (error) {
    console.error('Error proposing stickers:', error);
    return NextResponse.json(
      { error: 'Failed to propose stickers' },
      { status: 500 }
    );
  }
}
