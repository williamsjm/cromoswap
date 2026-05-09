<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# CromoSwap — AGENTS Development Rules

<!-- cSpell:ignore cromoswap upstash pino cloudinary nextauth resend prisma typeof -->

This document defines all coding standards, patterns, and conventions for the CromoSwap codebase.

---

## The "Caveman" Method

Apply only in **Ask** and **Agent** modes. Skip entirely in **Plan** mode or when detailed explanation is needed for correctness.

### When active:

- Strip filler words (`the`, `is`, `am`, `are`, `a`, `an`)
- Max sentence length: 3–6 words
- Run tools first → show result → stop
- No narration, no preamble
- If user asks for explanation → respond normally

### Examples:

| ❌ Verbose                                | ✅ Compact                    |
| ----------------------------------------- | ----------------------------- |
| "The solution is to use a Server Action"  | "Use Server Action"           |
| "I am going to run the migration now"     | _[runs migration → output]_   |
| "The error is caused by a null reference" | "Null ref error"              |

### Exceptions (revert to normal):

- **Plan mode** → always full detail when needed for correctness
- Explanations explicitly requested
- Ambiguous context where brevity causes confusion

---

## 🎯 Project Overview

**CromoSwap** is a Spanish-language web app for trading collectible stickers (cromos). Users build their album, mark stickers for trade, get matched with users who have what they want and want what they have, exchange offers, chat, and rate trades.

**Tech Stack:**

- Next.js **16.2.6** (App Router, **proxy.ts** instead of middleware.ts)
- React **19.2** (use `useTransition`, `useActionState`, `useOptimistic`)
- TypeScript 5 (strict mode)
- Tailwind CSS **v4** (`@theme inline`, `@import "tailwindcss"`)
- Prisma **6.19** + Neon PostgreSQL (DO NOT upgrade to v7 — incompatible with Next 16)
- NextAuth.js **v5 beta** (Auth.js) with PrismaAdapter
- TanStack Query v5 (client-side data sync only)
- Zod **v4** (`z.email({...})` top-level API, not `z.string().email()`)
- Resend (transactional email + magic-link auth)
- next-intl (i18n — primary locale: `es`)
- Socket.io + Upstash Redis (real-time chat, rate limiting)
- Cloudinary (sticker images)
- Sentry (`@sentry/nextjs`) for error tracking
- pino + pino-pretty (structured logging)
- date-fns (NOT dayjs — different ecosystem)
- class-variance-authority (cva) + tailwind-merge + clsx
- ESLint 9 (flat config: `eslint.config.mjs`)

**Node Requirements:**

- Node: 20.x or higher (Next.js 16 requirement)
- NPM: 10.x or higher

---

## 📁 Folder Structure

```
cromoswap/
├── app/                        # Next.js App Router
│   ├── api/                    # Route handlers (REST endpoints)
│   │   └── auth/[...nextauth]/route.ts
│   ├── auth/                   # Public auth pages
│   │   ├── layout.tsx
│   │   ├── login/
│   │   └── register/
│   ├── album/                  # Protected: sticker collection
│   ├── matches/                # Protected: matchmaking
│   ├── trades/                 # Protected: trade negotiation
│   ├── chat/                   # Protected: messaging
│   ├── globals.css             # Tailwind v4 entry + design tokens
│   ├── layout.tsx              # Root layout (lang="es")
│   └── page.tsx                # Landing page (public)
├── components/
│   ├── album/                  # Feature-scoped components
│   ├── chat/
│   ├── layout/
│   ├── trades/
│   └── ui/                     # Reusable primitives (Button, Input, etc.)
├── hooks/                      # Custom React hooks
│   └── react-query/            # TanStack Query hooks (queries & mutations)
├── lib/
│   ├── auth.ts                 # NextAuth v5 config (handlers, auth, signIn, signOut)
│   ├── db.ts                   # Prisma singleton
│   ├── design-tokens.ts        # Shared TS access to design tokens
│   └── utils.ts                # cn() helper, etc.
├── prisma/
│   └── schema.prisma           # 15 models: User, Sticker, Trade, etc.
├── providers/                  # Client-side providers (Session, Query)
├── public/                     # Static assets
├── types/                      # Type definitions (.d.ts module augmentation)
│   └── next-auth.d.ts
├── docs/                       # Status reports, phase plans
├── proxy.ts                    # ⚠️ Next.js 16 middleware (NOT middleware.ts)
├── next.config.ts
├── prisma.config.ts            # Prisma v6 config (separate from schema)
├── tailwind.config.ts          # Tailwind v4 (config still TS-based)
├── tsconfig.json
└── eslint.config.mjs           # Flat config
```

**Key Principles:**

- **App Router by default** — `pages/` does not exist; do not create it
- **Server Components by default** — only add `'use client'` when needed (state, effects, browser APIs, event handlers)
- Feature-based organization in `components/<feature>/`
- Reusable UI primitives in `components/ui/`
- All TanStack Query hooks live in `hooks/react-query/`
- Type-only files use `.d.ts` (module augmentation) or co-located in feature folders
- Spanish UI strings — code/comments stay in English

---

## ⚠️ Next.js 16 Critical Differences

These differ from older Next.js you may have trained on:

| Old (Next 14/15)                        | New (Next 16)                              |
| --------------------------------------- | ------------------------------------------ |
| `middleware.ts` at root                 | **`proxy.ts`** at root, named `proxy` export |
| `export { default } from middleware`    | `export { auth as proxy } from '@/lib/auth'` |
| Sync `params` / `searchParams`          | **Async** — `await params`, `await searchParams` |
| Sync `cookies()` / `headers()`          | **Async** — `await cookies()`, `await headers()` |
| `next/font` config in component         | Same, but verify against installed version |
| Default caching for fetch               | Less aggressive — opt in explicitly        |

**Always check** `node_modules/next/dist/docs/` before writing routing, middleware, caching, or data-fetching code. Trust the installed docs over your memory.

---

## 🧩 Component Structure & Naming

### File Naming

- Components: `PascalCase.tsx` (e.g., `AlbumGrid.tsx`, `StickerCard.tsx`)
- Page files: `page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`, `not-found.tsx`
- Route handlers: `route.ts`
- Hooks: `camelCase.ts` (e.g., `useDebounce.ts`)
- Utils: `camelCase.ts` (e.g., `formatRarity.ts`)
- Type modules: `*.d.ts` for ambient declarations
- Server-only modules: prefix logic with `'use server'` directive when used as Server Actions

### Server vs Client Components

**Default to Server Components** — they are smaller, faster, can `await` directly, and access the database without API hops.

```tsx
// ✅ Server Component (default — no directive needed)
import { db } from '@/lib/db';
import { auth } from '@/lib/auth';

export default async function AlbumPage() {
  const session = await auth();
  const stickers = await db.userSticker.findMany({
    where: { userId: session!.user.id },
    include: { sticker: true },
  });
  return <AlbumGrid stickers={stickers} />;
}
```

**Add `'use client'` only when you need:**

- `useState`, `useReducer`, `useEffect`, `useRef`
- Event handlers (`onClick`, `onChange`, `onSubmit`)
- Browser APIs (`window`, `localStorage`, `navigator`)
- React Context (consuming or providing)
- TanStack Query hooks (`useQuery`, `useMutation`)
- `next-auth/react` (`useSession`, `signIn`, `signOut`)

```tsx
// ✅ Client Component — only when interactive
'use client';

import { useState, useTransition } from 'react';

export function ToggleForTrade({ stickerId }: { stickerId: string }) {
  const [isPending, startTransition] = useTransition();
  // ...
}
```

### Component Pattern

```tsx
// 1. Imports (organized: react → next → external → @/* → relative → CSS)
import { useState, useTransition } from 'react';
import Link from 'next/link';
import { z } from 'zod';
import { cn } from '@/lib/utils';

// 2. Types/Interfaces (Props suffix for component props)
interface StickerCardProps {
  sticker: Sticker;
  count: number;
  variant?: 'default' | 'compact';
  onToggle?: (id: string) => void;
}

// 3. Component (always destructure props in signature)
export function StickerCard({
  sticker,
  count,
  variant = 'default',
  onToggle,
}: StickerCardProps) {
  // 4. Hooks
  const [isOpen, setIsOpen] = useState(false);

  // 5. Derived values / handlers
  const handleClick = () => setIsOpen(true);

  // 6. Early returns
  if (!sticker) return null;

  // 7. JSX
  return (
    <article className={cn('rounded-xl border', variant === 'compact' && 'p-2')}>
      {/* ... */}
    </article>
  );
}
```

### Export Conventions

```tsx
// ✅ Named exports for utility/component modules
export function StickerCard(props: Props) { ... }
export function StickerGrid(props: Props) { ... }

// ✅ Default export REQUIRED for Next.js special files
// app/album/page.tsx
export default async function AlbumPage() { ... }

// app/album/layout.tsx
export default function AlbumLayout({ children }: { children: ReactNode }) { ... }

// app/album/loading.tsx
export default function Loading() { ... }
```

**Rule of thumb:**

- `app/**/page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`, `not-found.tsx`, `template.tsx` → **default export required** (Next.js convention)
- `app/**/route.ts` → **named** `GET`, `POST`, etc. exports
- All other files → **named exports** preferred

---

## 🪝 Custom Hooks

### Hook Conventions

```tsx
// Always prefix with "use", always client-only
'use client';

import { useState, useCallback } from 'react';

export function useToggle(initial = false): [boolean, () => void] {
  const [value, setValue] = useState(initial);
  const toggle = useCallback(() => setValue((v) => !v), []);
  return [value, toggle];
}
```

### Form Handling

The project does **not** mandate React Hook Form. For most forms, use:

- **React 19 `useActionState`** + Server Actions for progressive-enhancement forms
- **Plain `useState` + `useTransition`** for client-only forms (like `LoginCard.tsx`)
- **Zod v4** for validation in both cases

```tsx
// Client form pattern (used in LoginCard.tsx)
'use client';
import { useState, useTransition } from 'react';
import { z } from 'zod';

const emailSchema = z.email({ message: 'Ingresa un correo electrónico válido' });

export function MagicLinkForm() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const result = emailSchema.safeParse(email);
    if (!result.success) {
      setError(result.error.issues[0]?.message ?? 'Email inválido');
      return;
    }
    setError(null);
    startTransition(async () => {
      await signIn('resend', { email, redirect: false });
    });
  }
  // ...
}
```

---

## 🌐 Data Layer

### Prisma (Server-Side Only)

**⚠️ Never import `db` in a Client Component** — it will leak Node-only modules to the browser.

```ts
// lib/db.ts (already in place)
import { PrismaClient } from '@prisma/client';

const globalForPrisma = global as unknown as { prisma: PrismaClient | undefined };

export const db =
  globalForPrisma.prisma ||
  (globalForPrisma.prisma = new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['error', 'warn'] : ['error'],
  }));
```

**Use Prisma in:**

1. Server Components (read data for rendering)
2. Route Handlers (`app/api/**/route.ts`)
3. Server Actions (`'use server'` functions)

```tsx
// ✅ GOOD — Server Action
'use server';

import { db } from '@/lib/db';
import { auth } from '@/lib/auth';
import { revalidatePath } from 'next/cache';

export async function toggleStickerForTrade(stickerId: string) {
  const session = await auth();
  if (!session?.user) throw new Error('UNAUTHORIZED');

  const userSticker = await db.userSticker.findUnique({
    where: { userId_stickerId: { userId: session.user.id, stickerId } },
  });
  if (!userSticker) throw new Error('NOT_FOUND');

  await db.userSticker.update({
    where: { id: userSticker.id },
    data: { isForTrade: !userSticker.isForTrade },
  });

  revalidatePath('/album');
}
```

### Prisma v6 — Important Notes

- Prisma v6 keeps `url = env("DATABASE_URL")` **inside** `schema.prisma` datasource block.
- `prisma.config.ts` exists for additional config but is not where the URL lives.
- **Do not upgrade to Prisma v7** until Next.js 16 compatibility is confirmed.

### TanStack Query Rules (Client-Side Only)

Use TanStack Query when you need:
- Optimistic UI for mutations
- Automatic refetching / cache invalidation across components
- Polling or real-time-adjacent data
- Client-side filtering of a previously fetched dataset

For one-time reads on a Server Component page, **just `await` Prisma directly** — don't reach for TanStack Query.

#### Rules

1. ❌ **NEVER** call `useQuery` directly in a component file → ✅ wrap in custom hook in `hooks/react-query/`
2. ❌ **NEVER** call `useMutation` directly in a component file → ✅ wrap in custom hook in `hooks/react-query/`
3. ❌ **NEVER** import `db` (Prisma) from a TanStack Query hook — call a Route Handler or Server Action instead

#### Query Hook Pattern

```tsx
// hooks/react-query/useUserStickers.ts
'use client';

import { useQuery } from '@tanstack/react-query';
import { z } from 'zod';

const userStickerSchema = z.object({
  id: z.string(),
  count: z.number(),
  isForTrade: z.boolean(),
  sticker: z.object({
    id: z.string(),
    number: z.number(),
    name: z.string(),
    team: z.string(),
  }),
});

export function useUserStickers() {
  return useQuery({
    queryKey: ['user-stickers'],
    queryFn: async () => {
      const res = await fetch('/api/album/stickers');
      if (!res.ok) throw new Error('Failed to load stickers');
      const data = await res.json();
      return userStickerSchema.array().parse(data);
    },
  });
}
```

#### Mutation Hook Pattern

```tsx
// hooks/react-query/useToggleForTrade.ts
'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';

export function useToggleForTrade() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (stickerId: string) => {
      const res = await fetch(`/api/album/stickers/${stickerId}/toggle`, {
        method: 'POST',
      });
      if (!res.ok) throw new Error('Failed to toggle');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user-stickers'] });
    },
  });
}
```

### Query Keys

```tsx
// Define as factory for type-safety and reusability
export const stickerKeys = {
  all: ['stickers'] as const,
  byUser: (userId: string) => ['stickers', 'user', userId] as const,
  byTeam: (team: string) => ['stickers', 'team', team] as const,
};
```

**Rule:** query keys contain **only** dynamic identifiers — no URLs, no booleans for "loading state."

---

## 🔐 Authentication (NextAuth v5)

### Imports

```tsx
// Server-side (Server Components, Server Actions, Route Handlers)
import { auth, signIn, signOut } from '@/lib/auth';

// Client-side
import { useSession, signIn, signOut } from 'next-auth/react';
```

### Reading the session

```tsx
// ✅ Server Component
const session = await auth();
if (!session?.user) redirect('/auth/login');

// ✅ Client Component
const { data: session, status } = useSession();
```

### Adding a provider

Add to `lib/auth.ts` `providers: [...]`. NextAuth v5 auto-reads `AUTH_<PROVIDER>_ID` / `AUTH_<PROVIDER>_SECRET` env vars.

### Route Protection

Route protection lives in the `authorized` callback in `lib/auth.ts`, executed on every request matched by `proxy.ts`. Public routes are listed there. **Do not** add per-page `redirect('/auth/login')` checks unless adding extra granularity beyond the global rule.

---

## 🎨 Styling (Tailwind v4 + Design Tokens)

### Tailwind v4 Setup

- Entry: `app/globals.css` uses `@import "tailwindcss"` (no `@tailwind base/components/utilities`).
- Theme tokens declared in CSS via `@theme inline { ... }`.
- `tailwind.config.ts` still exists for `content` paths and extending the JS-side palette (used by class-variance-authority, etc.).

### Using `cn()`

```tsx
import { cn } from '@/lib/utils';

<button className={cn(
  'rounded-md px-4 py-2 transition-transform duration-100 active:scale-97',
  variant === 'primary' && 'bg-primary text-white',
  disabled && 'opacity-50 pointer-events-none',
)}>
```

### Design System (Emil Kowalski Principles)

The project follows Emil Kowalski's design engineering philosophy. Key established utilities in `app/globals.css`:

- `.btn-press` — `active:scale-97` press feedback (100ms)
- `.hover-scale` — desktop-only `hover:scale-102` (200ms)
- `.animate-shimmer` — for skeleton loaders
- Easing CSS vars: `--ease-out`, `--ease-in-out`, `--ease-drawer`, `--ease-snappy`

### Animation Rules (CRITICAL — already established)

| ✅ Do                                          | ❌ Don't                                  |
| ---------------------------------------------- | ----------------------------------------- |
| `transition-transform duration-100 ease-out`   | `transition-all duration-300`             |
| Start enter from `scale(0.95) opacity(0)`      | Start enter from `scale(0)`               |
| Use `ease-out` for enter, `ease-in-out` for movement | Use `ease-in` for UI                |
| Animations under 300ms                         | Animations over 500ms for routine actions |
| Opacity fade for error messages                | Scale-bounce for error messages           |
| `transform-origin` matches trigger for popovers | Default `center` origin on popovers       |

For full guidance, refer to the `emil-design-eng` skill when working on UI.

### Color Tokens

Colors live in `tailwind.config.ts`:

- `primary` (#2563eb), `success`, `warning`, `destructive`
- Rarity tiers: `rarity-ultra`, `rarity-alta`, `rarity-escasa`, `rarity-comun`

Use as Tailwind classes: `bg-primary`, `text-rarity-ultra`, etc. **Never hardcode hex** in JSX.

### Class Variance Authority (cva)

For components with multiple variants:

```tsx
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-md transition-transform duration-100 active:scale-97',
  {
    variants: {
      variant: {
        primary: 'bg-primary text-white hover:bg-primary/90',
        ghost: 'bg-transparent hover:bg-neutral-100',
      },
      size: {
        sm: 'h-8 px-3 text-sm',
        md: 'h-10 px-4',
        lg: 'h-12 px-6 text-lg',
      },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  },
);

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export function Button({ className, variant, size, ...props }: ButtonProps) {
  return <button className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
```

---

## 🔒 TypeScript Conventions

### Path Aliases

`tsconfig.json` defines `@/*` → project root. Always use `@/...` for cross-module imports; relatives (`./`, `../`) only for siblings within the same feature folder.

### Type Definitions

```tsx
// 1. Component props: interface with Props suffix (or inline)
interface StickerCardProps {
  sticker: Sticker;
  onClick?: (id: string) => void;
}

// 2. Discriminated unions for state
type FetchState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; error: Error };

// 3. Route params (Next.js 16 — async!)
type PageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ filter?: string }>;
};

export default async function StickerPage({ params, searchParams }: PageProps) {
  const { id } = await params;
  const { filter } = await searchParams;
  // ...
}

// 4. Prisma types — use generated types
import type { Sticker, User, UserSticker } from '@prisma/client';
```

### Strict Rules

- ✅ TypeScript strict mode on
- ❌ Avoid `any` — use `unknown` and narrow, or define proper types
- ✅ Destructure props in function signatures
- ✅ Type Server Actions' return values explicitly so client-side awaiters get autocomplete

```tsx
// ✅ GOOD
export async function processUser({ id, name }: { id: string; name: string }) { ... }

// ❌ AVOID
export async function processUser(user: any) { ... }
```

### Module Augmentation

Session typing lives in `types/next-auth.d.ts`:

```ts
import type { DefaultSession } from 'next-auth';

declare module 'next-auth' {
  interface Session {
    user: { id: string } & DefaultSession['user'];
  }
}
```

---

## 🌍 Internationalization (next-intl)

Primary locale: `es` (Spanish). UI strings in Spanish; code, comments, commit messages, and identifiers in English.

When adding user-facing strings, route them through next-intl message catalogs rather than hardcoding. (Setup may evolve — verify against current `next-intl` config in the repo before adding new keys.)

---

## 📅 Date Handling (date-fns)

```tsx
import { format, formatDistanceToNow } from 'date-fns';
import { es } from 'date-fns/locale';

format(new Date(), 'dd/MM/yyyy', { locale: es });          // "09/05/2026"
formatDistanceToNow(trade.createdAt, { locale: es, addSuffix: true }); // "hace 2 horas"
```

**Always pass `{ locale: es }`** for user-facing dates.

---

## 🔧 Environment Variables

All env vars defined in `.env.local` (gitignored). Standard NextAuth v5 prefix is `AUTH_*`.

```
DATABASE_URL=postgresql://...
AUTH_SECRET=...
AUTH_GOOGLE_ID=...
AUTH_GOOGLE_SECRET=...
AUTH_RESEND_KEY=...
```

Access them at runtime via `process.env.<VAR>`. For client-exposed values, prefix with `NEXT_PUBLIC_`. **Never** put secrets in `NEXT_PUBLIC_*`.

---

## 🚦 Conditional Rendering Pattern

For pages that fetch data, the order matters:

```tsx
'use client';

export function AlbumGrid() {
  const { data, isLoading, isError } = useUserStickers();

  // 1. Loading
  if (isLoading) return <AlbumSkeleton />;

  // 2. Error
  if (isError) return <ErrorState message="No pudimos cargar tu álbum" />;

  // 3. Empty
  if (!data || data.length === 0) return <EmptyAlbumState />;

  // 4. Success
  return <Grid stickers={data} />;
}
```

For Server Components, use `loading.tsx` (Suspense) and `error.tsx` (Error Boundary) at the route segment level instead.

---

## 📝 Constants & Strings

Until next-intl message catalogs are wired up, keep user-facing Spanish strings in feature-local constants files:

```ts
// components/album/strings.ts
export const albumStrings = {
  empty: {
    title: 'Tu álbum está vacío',
    subtitle: 'Agrega tu primer cromo para empezar a intercambiar.',
  },
  errors: {
    loadFailed: 'No pudimos cargar tu álbum.',
  },
};
```

Once next-intl is in use, migrate to message catalogs.

---

## 🪵 Logging (pino)

Server-side logs go through pino:

```ts
import { logger } from '@/lib/logger'; // create if not present

logger.info({ userId, tradeId }, 'trade.created');
logger.error({ err }, 'trade.create.failed');
```

`pino-pretty` is wired for development; production emits JSON.

---

## 🧪 Testing Patterns

Testing infra is **not yet set up** in this project. When adding it, defaults to use:

- **Unit / component**: Vitest + React Testing Library
- **E2E**: Playwright
- **Test naming**: colocate `.test.ts(x)` next to source; place E2E specs in `tests/`

Until set up, do not assume a test runner exists. Don't write tests that won't run.

---

## 🎭 Standard UI Components

Reusable primitives live in `components/ui/`. When adding a new feature, check there first before building from scratch.

---

## 🧠 State Management

**Hierarchy of preference** (use the simplest tool that works):

1. **Server-rendered data** (Server Component fetches via Prisma) — preferred
2. **`useState`** for purely local UI state
3. **URL state** (`searchParams`) for filters, tabs, pagination — shareable, bookmarkable
4. **TanStack Query** for client-side server-state sync
5. **React Context** for app-wide UI state (theme, modals)
6. **Zustand** — only if Context becomes too noisy or perf-sensitive (not yet adopted)

Don't reach for global state until simpler options fail.

---

## ⚡ Performance Optimization

### Server Components first

Most components do NOT need `'use client'`. Each `'use client'` boundary is a JS-bundle cost. Push interactivity to leaf components.

### `revalidatePath` / `revalidateTag`

After Server Action mutations, call `revalidatePath('/album')` (or a tag) to refresh affected Server Component data. Avoid blanket `revalidate: 0`.

### Image optimization

Use `next/image` for all bitmap images. Cloudinary URLs work as `src` directly; configure remote patterns in `next.config.ts` when adding new domains.

### `useMemo` / `useCallback`

Use sparingly. React 19 has more aggressive auto-memoization in many cases. Only memoize when profiling shows a real cost or when passing values to memoized children.

---

## 🔐 Security

### Never expose secrets to the client

- Anything not prefixed `NEXT_PUBLIC_` is server-only.
- Server Actions run on the server even when imported by Client Components — but their *arguments* travel from the client, so **always re-validate inputs server-side with Zod**.

### Authentication checks

Every Server Action and Route Handler that touches user data MUST start with:

```ts
const session = await auth();
if (!session?.user) throw new Error('UNAUTHORIZED');
```

### Encryption

Trade addresses use `encryptedAddress` + `iv` + `authTag` columns — implement with `node:crypto` AES-GCM. The encryption key lives in `AUTH_SECRET`-adjacent env (verify the exact key var when implementing).

### Rate limiting

Use Upstash Redis + `@upstash/ratelimit` for any user-triggered write endpoint vulnerable to abuse (login attempts, message sending, trade creation).

---

## 📋 Import Organization

```tsx
// 1. React
import { useState, useTransition } from 'react';

// 2. Next.js
import Link from 'next/link';
import { redirect } from 'next/navigation';

// 3. External libraries (alphabetical)
import { useQuery } from '@tanstack/react-query';
import { z } from 'zod';

// 4. Internal aliases (@/...)
import { auth } from '@/lib/auth';
import { db } from '@/lib/db';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

// 5. Relative imports (siblings only)
import { StickerCard } from './StickerCard';

// 6. Types (last, with `type` keyword)
import type { Sticker } from '@prisma/client';
```

---

## 💬 Comment Conventions

Default to **no comments**. Only comment when the *why* is non-obvious. Never narrate *what* the code does.

### CSpell

```tsx
// CSpell:ignore upstash pino cloudinary
```

### TODOs

```tsx
// TODO(phase-2.3): wire up live trade status updates via Socket.io
```

Reference a phase or ticket. `// TODO: fix later` is not acceptable.

---

## 🚨 Error Monitoring (Sentry)

`@sentry/nextjs` is installed. Configure in `sentry.client.config.ts`, `sentry.server.config.ts`, `sentry.edge.config.ts` when activating. Wrap critical Server Actions with try/catch and `Sentry.captureException` — but let unexpected errors throw so Next.js error boundaries catch them.

---

## ⚠️ Common Pitfalls & Best Practices

### Strictly Enforced

1. ❌ Using `middleware.ts` → ✅ Use **`proxy.ts`** with named `proxy` export (Next.js 16)
2. ❌ Importing `db` (Prisma) into a Client Component → ✅ Use Server Action / Route Handler
3. ❌ Calling `useQuery` / `useMutation` directly in components → ✅ Wrap in `hooks/react-query/*`
4. ❌ Sync access to `params` / `cookies()` / `headers()` → ✅ Always `await` (Next 16)
5. ❌ Upgrading Prisma to v7 → ✅ Stay on **v6.19.x** until compat is confirmed
6. ❌ Hardcoding hex colors in JSX → ✅ Use Tailwind tokens (`bg-primary`, `text-rarity-ultra`)
7. ❌ Animating from `scale(0)` → ✅ Start at `scale(0.95) opacity-0`
8. ❌ `transition-all` → ✅ Specify the property: `transition-transform`, `transition-opacity`

### Strongly Recommended

9. ⚠️ Default to Server Components — `'use client'` only when necessary
10. ⚠️ Prefer `await db.*` over TanStack Query for one-shot Server Component reads
11. ⚠️ Run all user inputs through Zod before hitting the DB
12. ⚠️ Use `cn()` for conditional class composition; avoid string concatenation
13. ⚠️ Use `next/image`, never raw `<img>` for bitmaps
14. ⚠️ Use `next/link`, never raw `<a>` for internal navigation

---

## ✅ New Code Checklist

**Required:**

- [ ] No usage of deprecated Next.js 14/15 patterns (sync `params`, `middleware.ts`, etc.)
- [ ] Server Component by default; `'use client'` justified
- [ ] Auth check (`await auth()`) on every protected Server Action / Route Handler
- [ ] Zod validation on all client-supplied inputs
- [ ] `useQuery` / `useMutation` wrapped in `hooks/react-query/*`
- [ ] Props destructured in component signature
- [ ] Imports ordered: react → next → external → `@/*` → relative → types
- [ ] No hardcoded hex colors; use Tailwind tokens
- [ ] No `scale(0)` enter animations; use `scale(0.95) opacity-0`

**Strongly Recommended:**

- [ ] Spanish strings for user-facing copy (locale: `es`)
- [ ] Dates formatted with `date-fns` + `{ locale: es }`
- [ ] `revalidatePath` after Server Action mutations
- [ ] No `any`; use `unknown` and narrow
- [ ] Comments explain *why*, not *what*
- [ ] TODOs reference phase / issue

---

## 📚 Key Files Reference

- **Auth config**: `lib/auth.ts`
- **Auth API route**: `app/api/auth/[...nextauth]/route.ts`
- **Route protection**: `proxy.ts` (NOT middleware.ts)
- **Prisma client**: `lib/db.ts`
- **Prisma schema**: `prisma/schema.prisma`
- **Session typing**: `types/next-auth.d.ts`
- **Design tokens**: `app/globals.css` + `tailwind.config.ts` + `lib/design-tokens.ts`
- **Class merger**: `lib/utils.ts` (`cn`)
- **Providers**: `providers/index.tsx` (SessionProvider + QueryClientProvider)
- **Root layout**: `app/layout.tsx` (`lang="es"`)
- **Phase status**: `docs/PHASE2_STATUS.md`

---

**Last Updated**: 2026-05-09

**Recent Changes:**

- Initial CromoSwap-specific rules adapted from Operations IOL WebApp template
- Documented Next.js 16 breaking changes (`proxy.ts`, async `params`)
- Locked Prisma to v6 until v7 compatibility confirmed
- Established Server vs Client Component decision tree
- Embedded Emil Kowalski animation principles into the standard
- Replaced React Hook Form mandate with React 19 `useTransition` / `useActionState` patterns
- Removed MUI / Vite / React Router / dayjs / AWS Amplify references (not in this stack)
