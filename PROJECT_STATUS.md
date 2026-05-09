# CromoSwap — Project Status

## ✅ Completed (Phase 1 — Scaffold)

### Infrastructure
- [x] Next.js 15 initialized (App Router + TypeScript + Tailwind)
- [x] Prisma 7 configured with full schema (15 models)
- [x] All dependencies installed (Prisma, Auth, Real-time, Query, etc.)
- [x] Environment variables set up (.env.local)

### Design System
- [x] Design tokens library (`lib/design-tokens.ts`)
  - Easing curves (custom cubic-bezier)
  - Animation durations (100ms to 300ms)
  - Color palette (primary, rarity tiers, semantic colors)
  - Typography scale
  - Rarity tier definitions

- [x] Tailwind configuration
  - Custom colors, scale utilities (97, 102)
  - Shimmer animation for skeletons
  - Easing timing functions
  - Accessibility utilities (prefers-reduced-motion, touch hover)

- [x] Global styles (`app/globals.css`)
  - Design token CSS variables
  - Shimmer animation (2s ease-in-out)
  - Button press feedback (scale-97)
  - Hover scale utilities (desktop-only)
  - Accessibility media queries

### Core Libraries
- [x] `lib/db.ts` — Prisma singleton (prevents double-connection in dev)
- [x] `lib/utils.ts` — clsx + tailwind-merge utilities
- [x] `lib/design-tokens.ts` — Design system constants

### Components
- [x] `components/ui/Skeleton.tsx` — Shimmer loader component
- [x] Folder structure organized (album, trades, chat, layout, ui)

### Pages
- [x] Landing page (`app/page.tsx`)
  - Hero section: "Intercambia barajitas del Mundial 2026"
  - Features section (3 cards: Matchmaking, Secure, Rarity Index)
  - Stats placeholder
  - CTA section
  - Navigation + Footer
  - Metadata for SEO (og:locale: es-419)
  - Design system class usage (btn-press, hover-scale)

### Database Schema (Prisma)
All 15 models fully defined with relationships and constraints:
- User, Account, Session, VerificationToken
- Sticker, UserSticker, Wishlist
- Match (materialized bilateral matches)
- Trade, TradeSticker, TradeAddress
- Offer, OfferSticker, Counteroffer
- Chat, Message
- Rating
- StickerRarityScore
- Report

---

## 📋 Next Steps (Phase 2 — Core Features)

### Authentication
- [ ] NextAuth.js config (Google OAuth + Email magic link via Resend)
- [ ] Login page
- [ ] Register page
- [ ] Auth guard middleware

### Album & Collection
- [ ] `components/album/AlbumGrid.tsx` — Grid with Skeleton loaders
- [ ] `components/album/StickerCard.tsx` — Status toggle (owned/duplicate/wishlist)
- [ ] `app/(app)/album/page.tsx` — Collection page with loading/error states
- [ ] `api/stickers` — Sticker catalog endpoint
- [ ] `api/collection` — CRUD for user collection

### Matchmaking
- [ ] Bilateral match detection logic (Prisma query)
- [ ] Match notification toast (Sonner)
- [ ] `app/(app)/matches/page.tsx` — Match results page with stagger animation

### Trades & Offers
- [ ] `components/trades/TradeCard.tsx` + `TradeStatusBadge.tsx`
- [ ] Trade status timeline component
- [ ] `app/(app)/trades/` pages
- [ ] Offer/Counteroffer API routes

### Real-time Chat
- [ ] Railway Socket.io server setup (standalone)
- [ ] `lib/socket-client.ts` — Browser Socket.io singleton
- [ ] `hooks/useSocket.ts` — React hook with typed events
- [ ] `components/chat/ChatWindow.tsx` — Message slide-in animation
- [ ] `app/(app)/chat/` pages

### Rarity Index
- [ ] Daily cron job on Railway (06:00 UTC)
- [ ] IR formula calculation (Demand × 0.6 + Scarcity × 0.4)
- [ ] `app/(app)/rarity/page.tsx` — Public leaderboard (SEO anchor)
- [ ] Tier badge display on sticker cards

### Loading & Error States
- [ ] `app/(app)/*/loading.tsx` per route segment
- [ ] `app/(app)/*/error.tsx` per route segment
- [ ] Skeleton loader patterns for each feature

### Accessibility & Performance
- [ ] Test `prefers-reduced-motion` on all animations
- [ ] Touch device hover states verified
- [ ] Focus indicators on all interactive elements
- [ ] Performance audit (Lighthouse)

---

## 🚀 Build & Development

### Check Build Status
```bash
npm run build
# ✓ Success — 0 errors
```

### Start Development Server
```bash
npm run dev
# Server running on http://localhost:3000
```

### Generate Prisma Client (if needed)
```bash
DATABASE_URL="postgresql://user:pass@localhost:5432/db" npx prisma generate
```

---

## 📁 Project Structure

```
cromoswap/
├── app/
│   ├── (auth)/          # Auth pages (login, register)
│   ├── (app)/           # Protected routes (album, trades, etc.)
│   ├── api/             # REST API endpoints
│   ├── globals.css      # Design tokens + animations
│   ├── layout.tsx       # Root layout + Providers
│   └── page.tsx         # Landing page ✓
├── components/
│   ├── ui/              # Primitives (Skeleton, etc.)
│   ├── album/           # Album-specific components
│   ├── trades/          # Trade-specific components
│   ├── chat/            # Chat components
│   └── layout/          # Header, Footer
├── lib/
│   ├── design-tokens.ts # Design system ✓
│   ├── db.ts            # Prisma singleton ✓
│   ├── utils.ts         # clsx + tailwind-merge ✓
│   ├── auth.ts          # NextAuth config (TODO)
│   ├── socket-client.ts # Socket.io client (TODO)
│   └── encrypt.ts       # AES-256-GCM (TODO)
├── hooks/
│   ├── useSocket.ts     # Socket.io React hook (TODO)
│   └── useOptimisticCollection.ts # Mutations (TODO)
├── prisma/
│   ├── schema.prisma    # DB schema ✓
│   └── seed.ts          # 980 stickers seed (TODO)
├── tailwind.config.ts   # Tailwind configuration ✓
├── next.config.ts       # Next.js configuration
└── .env.local           # Environment variables ✓
```

---

## 🎨 Design System Status

### Tokens ✓
- Easing curves (out, in-out, drawer, snappy)
- Durations (100–300ms)
- Colors (primary, success, warning, destructive, rarity tiers)
- Typography scale (Display to Code)
- Spacing (xs to 3xl)

### Components (Next)
- [ ] Button (press feedback, hover scale)
- [ ] Badge (Rarity tier badges)
- [ ] Card (Sticker card, Trade card)
- [ ] Dialog (Trade confirmation, error dialogs)
- [ ] Toast (via Sonner for notifications)
- [ ] Tooltip (Rarity info on hover)
- [ ] Avatar (User profiles)

### Animations (Mostly CSS)
- ✓ Shimmer loader (Skeleton)
- ✓ Design token easing curves in CSS variables
- [ ] Button press feedback (scale-97) — implemented in globals.css, need component examples
- [ ] Sticker card hover (scale-102) — implemented, need mobile touch handling
- [ ] Chat message slide-in (150ms, from left)
- [ ] Modal/Drawer enter/exit (300ms, ease-in-out)
- [ ] Stagger animations for lists

---

## ✨ Highlights

1. **Design-First Approach**: All design tokens and animations defined before components
2. **Performance-Optimized**: Only `transform` and `opacity` animate; shimmer loader uses pure CSS
3. **Accessibility Built-In**: `prefers-reduced-motion`, `@media (hover: hover)`, focus indicators
4. **Database Integrity**: Full constraints, indexes, and relationships in Prisma schema
5. **Real-time Ready**: Architecture supports Socket.io on Railway (serverless-compatible)

---

## 📝 Environment Setup (Local Development)

Set up a local PostgreSQL database and Redis for development:

```bash
# PostgreSQL
brew install postgresql
createdb cromoswap

# Redis
brew install redis
redis-server

# Update .env.local with your connection strings:
DATABASE_URL="postgresql://user:password@localhost:5432/cromoswap"
REDIS_URL="redis://localhost:6379"
NEXTAUTH_SECRET="generate-a-random-string-min-32-chars"
```

Then run migrations:
```bash
DATABASE_URL="postgresql://..." npx prisma migrate dev --name init
```

---

## 🔄 Git Status

All changes staged and ready to commit:
```bash
git add .
git commit -m "chore: CromoSwap project scaffold with design system

- Initialize Next.js 15 with TypeScript + Tailwind
- Configure Prisma 7 with full database schema (15 models)
- Set up design tokens (easing, colors, typography, spacing)
- Add Tailwind configuration with custom utilities
- Create landing page with design system usage
- Add component folder structure
- Implement Skeleton loader with shimmer animation

Design engineering by Emil Kowalski philosophy: every invisible detail compounds."
```

