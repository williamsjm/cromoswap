import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'CromoSwap | Intercambia barajitas del Mundial 2026',
  description: 'La plataforma de referencia en Latinoamérica para intercambiar barajitas del Álbum Panini FIFA World Cup 2026',
  openGraph: {
    locale: 'es-419',
    type: 'website',
  },
};

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="px-4 sm:px-6 lg:px-8 py-4 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="text-2xl font-bold text-primary">CromoSwap</div>
          <div className="flex gap-4">
            <a href="/auth/login" className="text-neutral-600 hover:text-primary transition-colors">
              Inicia sesión
            </a>
            <a href="/auth/register" className="btn-press px-4 py-2 bg-primary text-white rounded-lg font-medium">
              Regístrate
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl sm:text-6xl font-bold tracking-tight mb-6">
            Intercambia barajitas del <span className="text-primary">Mundial 2026</span>
          </h1>
          <p className="text-xl text-neutral-600 mb-8 max-w-2xl mx-auto">
            La plataforma más segura y rápida para encontrar coleccionistas, hacer matches automáticos y coordinar intercambios en Latinoamérica.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/auth/register"
              className="btn-press px-8 py-3 bg-primary text-white rounded-lg font-medium text-lg hover-scale"
            >
              Regístrate gratis →
            </a>
            <a
              href="#features"
              className="btn-press px-8 py-3 border-2 border-primary text-primary rounded-lg font-medium text-lg hover:bg-primary hover:text-white transition-colors"
            >
              Conocer más
            </a>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="px-4 sm:px-6 lg:px-8 py-24 bg-neutral-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">¿Por qué CromoSwap?</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1: Matchmaking */}
            <div className="p-8 bg-white rounded-lg border border-neutral-200 hover-scale">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">⚡</span>
              </div>
              <h3 className="text-2xl font-bold mb-3">Matchmaking automático</h3>
              <p className="text-neutral-600">
                Nuestro sistema encuentra automáticamente coleccionistas con quienes puedes hacer intercambios justos. Sin búsquedas manuales.
              </p>
            </div>

            {/* Feature 2: Secure Trades */}
            <div className="p-8 bg-white rounded-lg border border-neutral-200 hover-scale">
              <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">🔒</span>
              </div>
              <h3 className="text-2xl font-bold mb-3">Intercambios seguros</h3>
              <p className="text-neutral-600">
                Sistema de reputación, direcciones encriptadas y coordinación de envío integrada. Tu confianza es nuestra prioridad.
              </p>
            </div>

            {/* Feature 3: Rarity Index */}
            <div className="p-8 bg-white rounded-lg border border-neutral-200 hover-scale">
              <div className="w-12 h-12 bg-rarity-ultra/10 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">💎</span>
              </div>
              <h3 className="text-2xl font-bold mb-3">Índice de rareza en tiempo real</h3>
              <p className="text-neutral-600">
                Descubre cuán raras son tus barajitas faltantes. Ve el Top 10 de las más buscadas en la plataforma.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section (Placeholder) */}
      <section className="px-4 sm:px-6 lg:px-8 py-24">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold text-primary mb-2">980</div>
              <p className="text-neutral-600">Barajitas del álbum</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-primary mb-2">∞</div>
              <p className="text-neutral-600">Coleccionistas conectados</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-primary mb-2">🌎</div>
              <p className="text-neutral-600">Latinoamérica entera</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-24 bg-primary text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Empieza ahora</h2>
          <p className="text-xl mb-8 text-blue-100">
            Registra tu colección y encuentra tu primer match en minutos.
          </p>
          <a
            href="/auth/register"
            className="btn-press inline-block px-8 py-3 bg-white text-primary rounded-lg font-medium text-lg hover-scale"
          >
            Regístrate gratis
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-4 sm:px-6 lg:px-8 py-12 border-t border-neutral-200">
        <div className="max-w-7xl mx-auto text-center text-neutral-600">
          <p>© 2026 CromoSwap. Made with ⚽ for collectors.</p>
        </div>
      </footer>
    </div>
  );
}
