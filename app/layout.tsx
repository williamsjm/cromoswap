import type { Metadata } from 'next';
import { Providers } from '@/providers';
import './globals.css';

export const metadata: Metadata = {
  title: 'CromoSwap | Intercambia barajitas del Mundial 2026',
  description:
    'La plataforma de referencia en Latinoamérica para intercambiar barajitas del Álbum Panini FIFA World Cup 2026',
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-background text-heading">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
