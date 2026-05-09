'use client';

import { useState, useTransition } from 'react';
import { signIn } from 'next-auth/react';
import { z } from 'zod';
import { cn } from '@/lib/utils';
import Link from 'next/link';

const emailSchema = z.object({
  email: z.email({ message: 'Ingresa un correo electrónico válido' }),
});

export function LoginCard() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [isPendingGoogle, startGoogleTransition] = useTransition();
  const [isPendingEmail, startEmailTransition] = useTransition();

  function handleGoogleSignIn() {
    startGoogleTransition(async () => {
      await signIn('google', { callbackUrl: '/album' });
    });
  }

  function handleEmailSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const result = emailSchema.safeParse({ email });
    if (!result.success) {
      setError(result.error.issues[0]?.message ?? 'Correo inválido');
      return;
    }

    startEmailTransition(async () => {
      const response = await signIn('resend', {
        email: result.data.email,
        redirect: false,
        callbackUrl: '/album',
      });

      if (response?.error) {
        setError('Ocurrió un error. Inténtalo de nuevo.');
      } else {
        setSuccess(true);
      }
    });
  }

  return (
    <div className="w-full max-w-sm">
      <div className="bg-white rounded-xl border border-neutral-200 shadow-sm px-8 py-10">
        {/* Logo */}
        <div className="text-2xl font-bold text-primary text-center mb-8">
          CromoSwap
        </div>

        {/* Heading */}
        <h1 className="text-xl font-semibold text-center mb-6">
          Inicia sesión
        </h1>

        {/* Google button */}
        <button
          type="button"
          onClick={handleGoogleSignIn}
          disabled={isPendingGoogle || isPendingEmail}
          className={cn(
            'btn-press w-full flex items-center justify-center gap-3',
            'border border-neutral-200 rounded-lg px-4 py-2.5',
            'text-sm font-medium text-neutral-700',
            'hover:bg-neutral-50 transition-colors duration-150',
            'disabled:opacity-50 disabled:cursor-not-allowed'
          )}
        >
          {isPendingGoogle ? (
            <span className="w-4 h-4 border-2 border-neutral-300 border-t-neutral-700 rounded-full animate-spin" />
          ) : (
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path
                d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.874 2.684-6.615z"
                fill="#4285F4"
              />
              <path
                d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.909-2.258c-.806.54-1.837.86-3.047.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332C2.438 15.983 5.482 18 9 18z"
                fill="#34A853"
              />
              <path
                d="M3.964 10.707A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.707V4.961H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.039l3.007-2.332z"
                fill="#FBBC05"
              />
              <path
                d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0 5.482 0 2.438 2.017.957 4.961L3.964 6.293C4.672 4.169 6.656 3.58 9 3.58z"
                fill="#EA4335"
              />
            </svg>
          )}
          Continuar con Google
        </button>

        {/* Divider */}
        <div className="flex items-center gap-3 my-6">
          <div className="flex-1 h-px bg-neutral-200" />
          <span className="text-sm text-neutral-400">o</span>
          <div className="flex-1 h-px bg-neutral-200" />
        </div>

        {/* Success state */}
        {success ? (
          <div className="text-center py-4">
            <p className="text-sm font-medium text-neutral-800 mb-1">
              ¡Te enviamos un enlace!
            </p>
            <p className="text-sm text-neutral-500">
              Revisa tu correo y haz clic en el enlace para entrar.
            </p>
          </div>
        ) : (
          /* Email form */
          <form onSubmit={handleEmailSubmit} noValidate>
            <div className="mb-3">
              <label
                htmlFor="email"
                className="block text-sm font-medium text-neutral-700 mb-1.5"
              >
                Correo electrónico
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="tucorreo@ejemplo.com"
                className={cn(
                  'w-full px-3 py-2.5 rounded-lg border text-sm',
                  'outline-none transition-all duration-150',
                  'ring-2 ring-transparent focus:ring-primary/30 focus:border-primary',
                  error
                    ? 'border-destructive ring-2 ring-destructive/20'
                    : 'border-neutral-200'
                )}
              />
            </div>

            {/* Error message */}
            <div
              className={cn(
                'transition-opacity duration-200 ease-out mb-3',
                error ? 'opacity-100' : 'opacity-0 pointer-events-none'
              )}
              aria-live="polite"
              role="alert"
            >
              <p className="text-xs text-destructive">{error ?? ' '}</p>
            </div>

            <button
              type="submit"
              disabled={isPendingEmail || isPendingGoogle}
              className={cn(
                'btn-press w-full py-2.5 px-4 rounded-lg',
                'bg-primary text-white text-sm font-medium',
                'flex items-center justify-center gap-2',
                'transition-colors duration-150',
                'disabled:opacity-50 disabled:cursor-not-allowed'
              )}
            >
              {isPendingEmail ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                  Enviando…
                </>
              ) : (
                'Enviar enlace mágico'
              )}
            </button>
          </form>
        )}

        {/* Back link */}
        <div className="mt-6 text-center">
          <Link
            href="/"
            className="text-sm text-neutral-500 hover:text-neutral-700 transition-colors duration-150"
          >
            ← Volver al inicio
          </Link>
        </div>
      </div>
    </div>
  );
}
