import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { TradesList } from '@/components/trades/TradesList';

export const metadata = {
  title: 'Mis Intercambios | CromoSwap',
  description: 'Gestiona tus intercambios de stickers',
};

export default async function TradesPage() {
  const session = await auth();
  if (!session?.user) {
    redirect('/auth/login');
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Mis Intercambios</h1>
        <p className="text-neutral-600 mt-1">
          Gestiona tus negociaciones y propuestas de intercambio
        </p>
      </div>

      {/* Trades list */}
      <TradesList />
    </div>
  );
}
