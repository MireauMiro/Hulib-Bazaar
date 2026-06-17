# SellLocal — Project Outline

> **Leg 1 of a larger social platform.** The goal here is a tight, trust-based local marketplace — think early Craigslist crossed with Facebook Marketplace, but without the algorithmic engagement traps. Leg 2 will layer in a social graph (friends, circles, community feeds).

---

## Vision

A local-first buy/sell/trade platform where transactions happen between people who are actually near each other. No national shipping, no anonymous handles — identity is real (or at minimum verified enough to build trust), and the social graph introduced later will make reputation transferable.

---

## Product Roadmap

### Phase 0 — Foundation (Weeks 1–4)

**Goal:** Working skeleton, dev environment, CI/CD in place.

- Monorepo setup (web app + API)
- Auth: email/password + magic link (no OAuth in v0 — keep it simple)
- User profile: name, avatar, general location (city/neighborhood — never exact address)
- Basic listing CRUD: title, description, price, photos (up to 5), category, condition
- Static category taxonomy (Electronics, Furniture, Clothing, Tools, etc.)
- Deployment pipeline (staging + prod)

---

### Phase 1 — Core Marketplace (Weeks 5–10)

**Goal:** A working end-to-end listing → inquiry → meetup flow.

**Listings**
- Geo-tagged listings (user sets a general pickup area, not their address)
- Search by keyword + filter by category, price range, distance radius
- Listing status: Active, Pending, Sold

**Discovery**
- Browse feed sorted by recency and distance
- Map view (pins for active listings in an area)

**Messaging**
- In-app thread per listing — buyer initiates, seller responds
- No phone numbers / emails exposed in the UI until both parties agree to share
- Simple offer flow: buyer can submit a price offer, seller accepts/counters/declines

**Trust & Safety (MVP)**
- Report listing / report user
- Manual review queue for flagged content
- Basic rate limiting on account creation to prevent spam

---

### Phase 2 — Trust Layer (Weeks 11–16)

**Goal:** Make strangers comfortable transacting with each other.

- Seller rating (1–5 stars) left after a completed sale, with written review
- Buyer rating (same — both parties rate)
- Verified badge: phone number verification
- "Vouched by" social hook — stub for Leg 2 (a friend vouching for a seller carries weight)
- Transaction history visible on profile (# of completed sales/buys, member since)
- Saved searches with email/push notification on new matching listings

---

### Phase 3 — Polish & Scale Prep (Weeks 17–22)

**Goal:** Ready to onboard a real user base without breaking.

- Image moderation (automated flagging of inappropriate photos)
- Push notifications (mobile web / PWA)
- SEO-optimized public listing pages (for organic discovery)
- Admin dashboard: user management, flagged content queue, listing stats
- Analytics: DAU/WAU, listing creation rate, message conversion rate, time-to-sale
- Performance audit and load testing

---

### Leg 2 Preview — Social Graph

After Leg 1 is stable, the platform gains:

- Friends / circles — an actual social graph, not followers
- Activity feed: friends' recent listings, purchases, vouches
- Circle-restricted listings ("Only visible to people I know")
- Group spaces (neighborhood groups, hobby clubs)
- No algorithmic feed — chronological only, with user-controlled filters

The marketplace reputation built in Leg 1 ports directly into the social layer, so trust travels with the user.

---

## Technical Spec

### Stack Recommendation

| Layer | Choice | Rationale |
|---|---|---|
| **Frontend** | Next.js (App Router) + TypeScript | SSR for SEO on listing pages; React ecosystem; easy to hire for |
| **Styling** | Tailwind CSS + hulib design system | In-scope for this project |
| **Backend** | Node.js + Fastify (or Next.js API routes for early phases) | TypeScript end-to-end; easy to split into microservices later |
| **Database** | PostgreSQL (primary) | Relational fits listings, users, messages well; strong geo query support via PostGIS |
| **Geo queries** | PostGIS extension | Radius search, distance sorting — native SQL, no extra service |
| **File storage** | Cloudflare R2 (or S3) | Image uploads for listings; cheap egress |
| **Image CDN** | Cloudflare Images | Resize/optimize on-the-fly |
| **Auth** | NextAuth.js (or Lucia) | Sessions, magic links, easy to extend |
| **Search** | Postgres full-text search (Phase 0–1) → Typesense (Phase 2+) | Start simple; migrate when needed |
| **Realtime messaging** | Supabase Realtime or Socket.io | WebSocket-based in-app messaging |
| **Email** | Resend | Transactional email (magic links, notifications) |
| **Job queue** | BullMQ + Redis | Image processing, notification dispatch, moderation jobs |
| **Hosting** | Vercel (frontend) + Fly.io or Railway (backend/workers) | Low ops overhead early on |
| **Monorepo** | Turborepo | Shared types between frontend and backend |

---

### Data Models (Core)

```
User
  id, email, phone_verified, display_name, avatar_url
  location_city, location_lat, location_lng (general — not exact)
  bio, member_since, rating_avg, rating_count
  status (active | suspended)

Listing
  id, seller_id → User
  title, description, price, negotiable (bool)
  category_id, condition (new | like_new | good | fair | parts)
  pickup_lat, pickup_lng, pickup_label (e.g. "Fremont, Seattle")
  photos (array of R2 keys)
  status (active | pending | sold | removed)
  created_at, updated_at, sold_at

Message
  id, listing_id → Listing
  sender_id → User, recipient_id → User
  body, read_at, created_at
  offer_amount (nullable — for offer messages)

Review
  id, listing_id → Listing
  reviewer_id → User, reviewee_id → User
  role (buyer | seller), rating (1–5), body, created_at

Report
  id, reporter_id → User
  target_type (listing | user | message), target_id
  reason, status (open | reviewed | resolved), created_at
```

---

### API Surface (REST)

```
Auth
  POST /auth/signup
  POST /auth/login
  POST /auth/magic-link
  DELETE /auth/session

Users
  GET  /users/:id           (public profile)
  PATCH /users/me           (update own profile)

Listings
  GET  /listings            (search: q, category, lat, lng, radius, min_price, max_price)
  POST /listings            (create)
  GET  /listings/:id
  PATCH /listings/:id       (seller only)
  DELETE /listings/:id      (seller only — soft delete)
  POST /listings/:id/photos (upload)

Messages
  GET  /messages            (all threads for current user)
  GET  /messages/:listingId (thread for a specific listing)
  POST /messages/:listingId (send a message or offer)

Reviews
  POST /reviews             (after a sale, both parties can review)
  GET  /users/:id/reviews

Reports
  POST /reports

Admin (authed role: admin)
  GET  /admin/reports
  PATCH /admin/reports/:id
  GET  /admin/users
  PATCH /admin/users/:id    (suspend, etc.)
```

---

### Key Architectural Decisions

**Geo privacy** — Users set a general pickup area (neighborhood or intersection, not their home address). Listings are stored with a fuzzy lat/lng (snapped to the nearest ~500m grid point). Exact location is only shared in the message thread when the seller chooses to share it.

**Identity without social login** — No "Sign in with Google/Facebook" in v0. This avoids importing someone's existing social graph and makes the clean Leg 2 social graph deliberate and opt-in.

**No payments (Leg 1)** — All transactions are cash-on-pickup or Venmo/Zelle arranged in the message thread. This eliminates PCI scope, escrow complexity, and dispute resolution for MVP. Integrated payments are a Leg 2/3 consideration.

**Messaging privacy** — Phone numbers and emails are never auto-exposed. Users can choose to share via message body; the platform doesn't facilitate or require it.

**Monolith first** — Start as a single deployable API. Design the domain boundaries cleanly (users, listings, messaging, moderation) so services can be split later without a rewrite.

---

## UI Build Roadmap

This section tracks the UI-first design sprint — all screens are built as static/mock-data interfaces before backend wiring begins.

### Completed
- Home page (hero, category nav, CTAs)
- Browse / listings page (search, filters sheet, sort, grid/compact view, active filter chips)
- Listing detail page (photo gallery + lightbox, seller info, map modal, related listings)
- Post listing flow — multi-step form (photos → item details → price & pickup)
- Navbar (search bar with recent searches, scroll-shrink, auth-aware states)
- Footer

### In Progress / Up Next

**1. Account Settings** (`/account/settings`)
Sidebar layout with sections: Profile (avatar, display name, bio, location), Contact & Verification (email, phone + verified badge), Notifications (alerts, messages, offers, digest), Privacy (profile visibility, location precision), Security (password, active sessions), Danger Zone.

**2. Messaging / Inbox** (`/messages`, `/messages/[id]`)
Thread list view + individual thread view. Offer flow (buyer submits price, seller accepts/counters/declines). No phone/email exposure. Core to the product loop — must be designed before backend.

**3. Seller Public Profile** (`/sellers/[id]`)
Public-facing: avatar, display name, member since, rating summary, all active listings grid, recent reviews. Separate from account settings (what buyers see vs. what you edit).

**4. Listing Edit UI** (`/listings/[id]/edit`)
Same multi-step form as post flow, pre-populated. Also needs status controls: mark as pending, mark as sold, delete listing.

**5. Listing Alerts / Saved Searches** (`/account/alerts`)
List of saved search queries with notification preferences (email, push, frequency). Create/edit/delete alert UI.

**6. Post Analytics** (`/account/listings/[id]/analytics`)
Per-listing stats: views, saves, messages initiated, time on market. Simple charts, no real-time data needed for UI phase.

**7. My Listings** (`/account/listings`)
Tabbed view: Active / Pending / Sold / Drafts. Inline status controls, quick link to edit, analytics, and relist.

**8. Footer Pages**
Static content pages: About, How it works, Safety tips, Privacy policy, Terms of service, Contact.

**9. Category-Specific Filters**
Deferred until post-launch data informs which filters matter per category. Autos needs year/make/model/mileage; Clothing needs size/gender; Electronics needs brand/condition specifics.

### Sequencing Rationale
Stay UI-first throughout. Backend data models should be finalized *after* the full UI is designed — the screens will reveal what data is actually needed and prevent over-engineering.

---

## Open Questions

1. **Geographic scope** — Hyper-local (one city) to validate, then expand? Or launch nationally and let usage cluster naturally?
2. **Mobile** — PWA first or native apps for Leg 1? (Recommendation: PWA + responsive web to ship fast; revisit native for Leg 2.)
3. **Moderation at scale** — Manual queue works early; at what listing volume do you need automated image/text moderation?
4. **Username vs real name** — Full real names (Facebook model) or display names (Reddit model)? Affects trust dynamics significantly.
5. **Free listings or freemium** — All listings free in v1; premium bumps/highlights as a future revenue model?
