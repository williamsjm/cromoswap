import { auth } from '@/lib/auth';
import { db } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: 'UNAUTHORIZED' }, { status: 401 });
    }

    const trades = await db.trade.findMany({
      where: {
        OR: [
          { initiatorId: session.user.id },
          { receiverId: session.user.id },
        ],
      },
      include: {
        initiator: { select: { id: true, name: true, image: true } },
        receiver: { select: { id: true, name: true, image: true } },
        stickers: { include: { sticker: true } },
      },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json(trades);
  } catch (error) {
    console.error('Error fetching trades:', error);
    return NextResponse.json(
      { error: 'Failed to fetch trades' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: 'UNAUTHORIZED' }, { status: 401 });
    }

    const body = await request.json();
    const { receiverId, matchId } = body;

    if (!receiverId) {
      return NextResponse.json(
        { error: 'receiverId required' },
        { status: 400 }
      );
    }

    if (receiverId === session.user.id) {
      return NextResponse.json(
        { error: 'Cannot trade with yourself' },
        { status: 400 }
      );
    }

    // Verify match exists (optional but good for consistency)
    if (matchId) {
      const match = await db.match.findUnique({
        where: { id: matchId },
      });
      if (!match) {
        return NextResponse.json({ error: 'Match not found' }, { status: 404 });
      }
    }

    // Create trade with 7-day expiration
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

    const trade = await db.trade.create({
      data: {
        initiatorId: session.user.id,
        receiverId,
        expiresAt,
      },
      include: {
        initiator: { select: { id: true, name: true, image: true } },
        receiver: { select: { id: true, name: true, image: true } },
        stickers: { include: { sticker: true } },
      },
    });

    return NextResponse.json(trade, { status: 201 });
  } catch (error) {
    console.error('Error creating trade:', error);
    return NextResponse.json(
      { error: 'Failed to create trade' },
      { status: 500 }
    );
  }
}
