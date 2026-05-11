import { auth } from '@/lib/auth';
import { db } from '@/lib/db';

export async function GET() {
  const session = await auth();
  if (!session?.user) return Response.json({ error: 'UNAUTHORIZED' }, { status: 401 });

  const stickers = await db.sticker.findMany({
    orderBy: { number: 'asc' },
  });

  return Response.json(stickers);
}
