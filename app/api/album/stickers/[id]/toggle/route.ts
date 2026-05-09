import { auth } from '@/lib/auth';
import { db } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: 'UNAUTHORIZED' }, { status: 401 });
    }

    const { id } = await params;

    const userSticker = await db.userSticker.findUnique({
      where: {
        userId_stickerId: { userId: session.user.id, stickerId: id },
      },
    });

    if (!userSticker) {
      return NextResponse.json({ error: 'NOT_FOUND' }, { status: 404 });
    }

    const updated = await db.userSticker.update({
      where: { id: userSticker.id },
      data: { isForTrade: !userSticker.isForTrade },
      include: { sticker: true },
    });

    return NextResponse.json(updated);
  } catch (error) {
    console.error('Error toggling sticker:', error);
    return NextResponse.json(
      { error: 'Failed to toggle sticker' },
      { status: 500 }
    );
  }
}
