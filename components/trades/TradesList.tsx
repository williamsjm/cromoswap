'use client';

import { useTrades } from '@/hooks/react-query/useTrades';
import { TradeCard } from './TradeCard';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';

export function TradesList() {
  const { data: trades, isLoading, isError, refetch } = useTrades();

  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="text-neutral-600">Cargando intercambios...</div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-lg border border-destructive/50 bg-destructive/5 p-4">
        <p className="font-semibold text-destructive">Error cargando intercambios</p>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => refetch()}
          className="mt-3"
        >
          Intentar de nuevo
        </Button>
      </div>
    );
  }

  if (!trades || trades.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-neutral-300 bg-neutral-50 p-12 text-center">
        <div className="text-4xl mb-3">📦</div>
        <p className="font-semibold text-neutral-900">Sin intercambios aún</p>
        <p className="text-sm text-neutral-600 mt-1">
          Ve a "Compatibilidades" para encontrar usuarios y proponer intercambios
        </p>
        <Link href="/matches">
          <Button variant="primary" size="md" className="mt-4">
            Buscar compatibilidades
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {trades.map((trade) => (
        <TradeCard key={trade.id} trade={trade} />
      ))}
    </div>
  );
}
