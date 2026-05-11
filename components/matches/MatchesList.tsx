'use client';

import { useMatches } from '@/hooks/react-query/useMatches';
import { MatchCard } from './MatchCard';
import { Button } from '@/components/ui/Button';

export function MatchesList() {
  const { data: matches, isLoading, isError, refetch } = useMatches();

  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="text-neutral-600">Buscando compatibilidades...</div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-lg border border-destructive/50 bg-destructive/5 p-4">
        <p className="font-semibold text-destructive">Error cargando compatibilidades</p>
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

  if (!matches || matches.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-neutral-300 bg-neutral-50 p-12 text-center">
        <div className="text-4xl mb-3">🔍</div>
        <p className="font-semibold text-neutral-900">Sin compatibilidades aún</p>
        <p className="text-sm text-neutral-600 mt-1">
          Marca más stickers como "para intercambiar" para encontrar usuarios compatibles
        </p>
        <Button
          variant="primary"
          size="md"
          onClick={() => refetch()}
          className="mt-4"
        >
          Buscar compatibilidades
        </Button>
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {matches.map((match) => (
        <MatchCard key={match.id} match={match} />
      ))}
    </div>
  );
}
