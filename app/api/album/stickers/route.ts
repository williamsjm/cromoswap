import { auth } from '@/lib/auth';
import { db } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: 'UNAUTHORIZED' }, { status: 401 });
    }

    const userStickers = await db.userSticker.findMany({
      where: { userId: session.user.id },
      include: { sticker: true },
      orderBy: { sticker: { number: 'asc' } },
    });

    return NextResponse.json(userStickers);
  } catch (error) {
    console.error('Error fetching stickers:', error);
    return NextResponse.json(
      { error: 'Failed to fetch stickers' },
      { status: 500 }
    );
  }
}
