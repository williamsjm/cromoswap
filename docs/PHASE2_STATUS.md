# Phase 2: Authentication — Status Report
**Date**: 2026-05-09  
**Status**: ✅ COMPLETE AND TESTED

---

## What's Done ✅

### Infrastructure Setup
- [x] Neon PostgreSQL database created and connected
- [x] Google OAuth credentials configured (CLIENT_ID + SECRET)
- [x] Resend API key set up with test domain (`onboarding@resend.dev`)
- [x] AUTH_SECRET generated
- [x] DATABASE_URL in `.env.local`
- [x] Prisma migration completed (`npx prisma migrate dev --name init`)

### Core Authentication
- [x] NextAuth.js v5 configuration (`lib/auth.ts`)
  - Google provider working ✅ (tested end-to-end)
  - Resend magic-link provider working ✅ (tested with test domain)
  - PrismaAdapter for database sessions
  - Session callback adds `user.id` to session
  - Authorized callback protects routes

- [x] Route protection via `proxy.ts` (Next.js 16 middleware)
  - Public routes: `/`, `/auth/**`, `/api/auth/**`
  - Protected routes: `/album`, `/matches`, `/trades`, `/chat`, etc. → redirect to `/auth/login`
  - Authenticated users on `/auth/login` → redirect to `/album`

- [x] Type augmentation (`types/next-auth.d.ts`)
  - `session.user.id` is typed and available app-wide

### UI Components
- [x] `app/auth/layout.tsx` — centered card layout
- [x] `app/auth/login/LoginCard.tsx` — full login UI
  - Google OAuth button (full-width, border, 4-color SVG)
  - Email magic-link form (Zod validation)
  - Error messages (opacity fade, `aria-live="polite"`)
  - Success state ("¡Te enviamos un enlace!")
  - Loading states via `useTransition`
  - Emil Kowalski design system: `.btn-press`, no scale-from-zero animations

- [x] `app/auth/register/page.tsx` — redirects to `/auth/login`
  - NextAuth creates users automatically on first sign-in

### Providers & Layout
- [x] `providers/index.tsx` — SessionProvider + QueryClientProvider
- [x] `app/layout.tsx` — wrapped with Providers, `lang="es"`

### Testing Verified
- [x] Google OAuth: User successfully logs in → data persists to Neon
- [x] Email magic-link: Emails sent and received (test domain working)
- [x] Route protection: Unauthenticated users redirected to `/auth/login`
- [x] Session persistence: `session.user.id` available in components

---

## Environment Variables (in `.env.local`)
```
DATABASE_URL=postgresql://... (from Neon)
AUTH_SECRET=... (openssl rand -base64 32)
AUTH_GOOGLE_ID=... (from Google Cloud Console)
AUTH_GOOGLE_SECRET=... (from Google Cloud Console)
AUTH_RESEND_KEY=... (from Resend dashboard)
```

---

## Important Notes

### Prisma Version
- **Using Prisma v6.19.3** (downgraded from v7)
- Reason: Prisma v7.8.0 had engine-detection issues with Next.js 16
- v6 is stable and fully compatible
- If upgrading: ensure schema.prisma has `url = env("DATABASE_URL")` in datasource block

### Resend Domain Migration
- Currently using test domain: `onboarding@resend.dev`
- When you have a real domain:
  1. Add domain to Resend dashboard
  2. Verify DNS records
  3. Update `lib/auth.ts`: `from: 'CromoSwap <noreply@yourdomain.com>'`
  4. Update `AUTH_RESEND_KEY` if switching from test to production key

### Next.js 16 Middleware
- File is `proxy.ts` (NOT `middleware.ts`)
- Named export: `export { auth as proxy }`
- Config matcher excludes static assets and Next.js internals

---

## Next Phase: Phase 2.2 — Album Grid

When ready, build the sticker collection display:
- Query `User.stickers` (UserSticker model)
- Display grid of owned stickers with counts
- Show rarity tier indicators
- "Mark for trade" toggle
- Search/filter by team, number, rarity

---

## Git Status
All Phase 2 auth files are in the repository. No uncommitted changes expected.

---

## Troubleshooting Checklist

| Issue | Solution |
|---|---|
| "PrismaClientConstructorValidationError" | Ensure Prisma v6 is installed: `npm ls prisma` |
| "Could not verify connection string" | Check `DATABASE_URL` in `.env.local` (copy from Neon) |
| Google OAuth redirects to error page | Verify `http://localhost:3000/api/auth/callback/google` is in Google Cloud Console authorized redirect URIs |
| Resend emails not arriving | Check spam folder; test domain (`onboarding@resend.dev`) is working |
| "Route segment config not allowed in Proxy" | Don't add `export const runtime` to `proxy.ts` |
| TypeScript error on `session.user.id` | Check `types/next-auth.d.ts` exists and declares the Session interface |

---

## Quick Commands
```bash
# Start dev server
npm run dev

# Run Prisma Studio (inspect database)
npx prisma studio

# Generate Prisma client after schema changes
npx prisma generate

# Create new migration after schema changes
npx prisma migrate dev --name <migration_name>
```

---

## Files Created/Modified in Phase 2

**New files:**
- `lib/auth.ts`
- `types/next-auth.d.ts`
- `providers/index.tsx`
- `app/auth/layout.tsx`
- `app/auth/login/page.tsx`
- `app/auth/login/LoginCard.tsx`
- `app/auth/register/page.tsx`
- `proxy.ts`

**Modified files:**
- `lib/db.ts` (Prisma singleton)
- `app/layout.tsx` (added Providers, lang="es")
- `prisma/schema.prisma` (v6 compatibility)
- `.env.local` (added AUTH_* vars)

**Unchanged (but important):**
- `prisma/schema.prisma` — all 15 models
- `tailwind.config.ts` — design tokens
- `app/globals.css` — design system
