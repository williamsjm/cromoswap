import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { db } from '@/lib/db';
import { TradeDetail } from '@/components/trades/TradeDetail';

export const metadata = {
  title: 'Detalles del Intercambio | CromoSwap',
};

export default async function TradePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await auth();
  if (!session?.user) {
    redirect('/auth/login');
  }

  const { id } = await params;

  const trade = await db.trade.findUnique({
    where: { id },
    include: {
      initiator: { select: { id: true, name: true, image: true } },
      receiver: { select: { id: true, name: true, image: true } },
      stickers: { include: { sticker: true } },
    },
  });

  if (!trade) {
    redirect('/trades');
  }

  if (
    session.user.id !== trade.initiatorId &&
    session.user.id !== trade.receiverId
  ) {
    redirect('/trades');
  }

  return (
    <div className="space-y-6">
      <TradeDetail trade={trade} currentUserId={session.user.id} />
    </div>
  );
}
