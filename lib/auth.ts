import NextAuth from 'next-auth';
import Google from 'next-auth/providers/google';
import Resend from 'next-auth/providers/resend';
import { PrismaAdapter } from '@auth/prisma-adapter';
import { db } from '@/lib/db';

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(db),
  providers: [
    Google,
    Resend({
      from: 'CromoSwap <onboarding@resend.dev>',
    }),
  ],
  pages: {
    signIn: '/auth/login',
    verifyRequest: '/auth/login',
    error: '/auth/login',
  },
  callbacks: {
    authorized({ auth: session, request }) {
      const { pathname } = request.nextUrl;
      const isLoggedIn = !!session?.user;
      const isAuthRoute = pathname.startsWith('/auth/');
      const isPublic =
        pathname === '/' ||
        pathname.startsWith('/api/auth') ||
        isAuthRoute;

      if (isLoggedIn && isAuthRoute) {
        return Response.redirect(new URL('/album', request.nextUrl));
      }
      if (!isPublic && !isLoggedIn) {
        return Response.redirect(new URL('/auth/login', request.nextUrl));
      }
      return true;
    },
    session({ session, user }) {
      session.user.id = user.id;
      return session;
    },
  },
});
