import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { MatchesList } from '@/components/matches/MatchesList';

export const metadata = {
  title: 'Compatibilidades | CromoSwap',
  description: 'Encuentra usuarios con los que puedes hacer intercambios',
};

export default async function MatchesPage() {
  const session = await auth();
  if (!session?.user) {
    redirect('/auth/login');
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Compatibilidades</h1>
        <p className="text-neutral-600 mt-1">
          Usuarios con los que puedes hacer intercambios. Ambos tienen stickers que el otro desea.
        </p>
      </div>

      {/* Matches list */}
      <MatchesList />
    </div>
  );
}
