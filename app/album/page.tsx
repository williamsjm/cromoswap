import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { AlbumGrid } from '@/components/album/AlbumGrid';

export const metadata = {
  title: 'Mi Álbum | CromoSwap',
  description: 'Gestiona tu colección de stickers',
};

export default async function AlbumPage() {
  const session = await auth();
  if (!session?.user) {
    redirect('/auth/login');
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Mi Álbum</h1>
        <p className="text-neutral-600 mt-1">
          Gestiona los stickers que tienes y marca los que deseas intercambiar
        </p>
      </div>

      {/* Grid */}
      <AlbumGrid />
    </div>
  );
}
