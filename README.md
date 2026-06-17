# SellLocal

Local marketplace web app — Phase 0 scaffold.

## Setup

```bash
# From repo root
npm install

# Run the web app
cd apps/web
npm run dev
```

App runs at http://localhost:3000.

## Structure

```
apps/
  web/                  Next.js 15 app (App Router, TypeScript)
    src/
      app/              Pages
        page.tsx        Home / listing feed
        listings/       Browse + listing detail
        sell/           Create listing form
      components/
        ui/             Hulib design system components
        app/            App-specific components (Navbar, ListingCard)
      lib/
        utils.ts        cn() helper (clsx + tailwind-merge)
        mock-data.ts    Mock listings — replace with API calls in Phase 1
```

## Pages

| Route | Description |
|---|---|
| `/` | Home — hero, category pills, recent listings |
| `/listings` | Browse — filter by category or search |
| `/listings/[id]` | Listing detail + message seller CTA |
| `/sell` | Create listing form |

## Design system

Uses the hulib design system (`src/components/ui/`) — Radix UI primitives + Tailwind CSS + Public Sans font. CSS variables and brand colors are defined in `globals.css` and `tailwind.config.ts`.

## Next steps (Phase 1)

- Wire up auth (NextAuth magic link)
- Set up Postgres + Drizzle ORM
- Replace mock data with real API routes
- Implement messaging thread per listing
