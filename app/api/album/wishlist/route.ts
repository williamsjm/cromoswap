import { auth } from '@/lib/auth';
import { db } from '@/lib/db';
import { z } from 'zod';

export async function GET() {
  const session = await auth();
  if (!session?.user) return Response.json({ error: 'UNAUTHORIZED' }, { status: 401 });

  const wishlist = await db.wishlist.findMany({
    where: { userId: session.user.id },
    include: { sticker: true },
    orderBy: { sticker: { number: 'asc' } },
  });

  return Response.json(wishlist);
}

const bodySchema = z.object({ stickerId: z.string() });

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user) return Response.json({ error: 'UNAUTHORIZED' }, { status: 401 });

  const body = await req.json();
  const { stickerId } = bodySchema.parse(body);

  const wishlist = await db.wishlist.upsert({
    where: { userId_stickerId: { userId: session.user.id, stickerId } },
    create: { userId: session.user.id, stickerId },
    update: {},
    include: { sticker: true },
  });

  return Response.json(wishlist);
}

export async function DELETE(req: Request) {
  const session = await auth();
  if (!session?.user) return Response.json({ error: 'UNAUTHORIZED' }, { status: 401 });

  const body = await req.json();
  const { stickerId } = bodySchema.parse(body);

  await db.wishlist.delete({
    where: { userId_stickerId: { userId: session.user.id, stickerId } },
  });

  return Response.json({ ok: true });
}
