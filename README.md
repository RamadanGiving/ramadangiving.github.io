# Ramadan Giving · ramadangiving.ca

For the community, by the community. The website of Ramadan Giving, a 100% volunteer-run movement across Ontario and in Cairo: Next.js (App Router, static export) on GitHub Pages, with Supabase and Stripe for card donations.

## The 2027 site at a glance

- **Private preview gate.** The whole site sits behind a password while `SITE_SEALED` is `true` in [`src/config/gate.ts`](src/config/gate.ts); search engines are told not to index it. The page stores only a salted SHA-256 hash, never the password. To open the site to everyone, set `SITE_SEALED = false` and push. To change the password, put the hash of `rg-gate-v1:` + the new password in `GATE_HASH` (`printf 'rg-gate-v1:NEW' | sha256sum`). It's a curtain, not a vault: GitHub Pages serves static files, so for real access control put the domain behind Cloudflare Access or similar.
- **One source of facts.** Programs, every year since 2021 (`YEARS`, `MOMENTS`), upcoming events, impact numbers, partners, giving tiers, links and FAQs all live in [`src/content/site.ts`](src/content/site.ts). Update an event or a number there and the pages and Nur both change.
- **Giving runs on Zeffy.** Gifts made on the site go through a [Zeffy](https://www.zeffy.com) donation form, embedded on `/donate` with Zeffy's own embed script ([`ZeffyGiving.tsx`](src/components/donate/ZeffyGiving.tsx), helpers in [`zeffy.ts`](src/components/donate/zeffy.ts)). The calculators, each program, the zakat calculator, the gala page and Nur's `fill_gift` all lead there with `?amount=` and `?fund=`. Zeffy takes neither from the address, so the page shows them above the form and the donor enters them. The form is also tagged with the cause (`utm_source=website-zakat`, or `website`), which Zeffy keeps with each gift, in its details and exports. The other way to give is Interac e-Transfer (`ETRANSFER`).
  - **Turning it on:** paste the form's link (Zeffy → Campaigns → ⋯ → Share) into `ZEFFY.form` in [`site.ts`](src/content/site.ts) and push. Until then the site offers e-Transfer everywhere and says online giving opens soon. A cause can have a form of its own in `ZEFFY.forms` (zakat, kept apart).
  - **In Zeffy:** turn on monthly giving, and add a question "Where should your gift go?" whose answers are the labels in `GIFT_FUNDS`, word for word (the page tells donors which one to pick).
  - **Good to know:** Zeffy is free for non-profits. Donors see an optional tip for Zeffy that can't be turned off; they can choose Other and enter $0, and the page says so. Embedded forms take cards and Google Pay but not Apple Pay, so the link under the form opens Zeffy's own page. Monthly donors change or stop their gift from Zeffy's email or at zeffy.com/login. Ramadan Giving doesn't issue tax receipts, so Zeffy sends a payment receipt.
- **Impact, year by year.** [`/impact`](src/app/impact/page.tsx) tells the story from 2021 to today: totals, growth charts, the team photo every year, full chapters for the recent years and a compact "Where it began" for 2021–2023. Add a moment to `MOMENTS` (with an optional `image`) and it appears in its year, on the home page's "Lately" rail and in Nur's answers. `/2026` redirects there.
- **Nur.** The floating companion is EESI's Nur ([`src/lib/nur/`](src/lib/nur), ported from eesi.ai's memo pet) with a lantern and a crescent hairpin. She offers a tour on a first visit, comments on the home page as you scroll, and answers in a chat (tap her or "Ask Nur").
  - **She floats.** With the chat closed she drifts along the two sides of the screen (the `float` option of `mountPet` in [`pet.js`](src/lib/nur/pet/pet.js)): as far in as the page's own gutter, resting only where she covers no words and nothing to tap, and moving on once the page has scrolled some under her. To change sides she sinks under the bottom of the screen and comes up in the other corner. On a phone she keeps to the bottom of the screen and only gets out of the way of things that can be tapped. The "Nur" pill in the corner is the way to bring her back after "Hide Nur"; it follows her real state (`pet.onEnabled`), so the two are never on screen together.
  - **She stays small.** The chat opens minimized: an input bar in the corner (`NurDock` in [`NurChat.tsx`](src/components/nur/NurChat.tsx)) with Nur sitting on it. Her replies appear in her speech bubble, with up to three choices under it, so the page stays in view. The expand button opens the whole conversation and the minus button brings it back down; the choice is remembered (`rg.nur.view`). On a call the bar shows the wave, what she heard, mute and end, and her captions go in her bubble. When she moves the page from the whole conversation she steps down to the bar by herself on phones, so the visitor sees where she took them.
  - **On EESI** ([`src/components/nur/eesi.ts`](src/components/nur/eesi.ts)): typed questions and live voice calls go straight from the browser to `wss://api.eesi.ai/v1/realtime` (model `nur-v1`, Nur's voice), grounded in [`/nur/knowledge.md`](src/content/knowledge.ts), which is built from `site.ts`. The key comes from the `NEXT_PUBLIC_EESI_API_KEY` repository secret at build time: `gh secret set NEXT_PUBLIC_EESI_API_KEY --repo RamadanGiving/ramadangiving.github.io`. **It ships in the page's JavaScript**, so use a key from a dedicated EESI organization with a small balance, never a main key, and rotate it if it leaks. EESI's recording notice is shown on every call; turn recording off in that organization's EESI settings if calls shouldn't be kept.
  - Nur greets visitors herself when the chat opens, and every answer and every word of voice comes from EESI. Her voice is pinned by id (`ev_a68b5c50`, "Nur" in EESI's library), and a call starts only once EESI confirms it. If EESI can't be reached she says so and offers to retry; she never falls back to a scripted voice. Only a copy of the site with no key (local development) answers from [`src/components/nur/brain.ts`](src/components/nur/brain.ts), which also supplies the buttons under her answers and runs the scripted tour.
  - **She moves the page herself**, in the chat and on calls, with two EESI function tools ([`src/components/nur/sitemap.ts`](src/components/nur/sitemap.ts)): `go_to` opens a page and scrolls to a section (with a gold ring, and a note in the chat), and `fill_gift` opens the donation form with the amount and cause shown above it (the visitor enters them and pays on Zeffy's form; she never sees card details). Until the Zeffy form is set up, `fill_gift` shows the e-Transfer addresses. Her tour is hers too: page by page along `TOUR_ROUTE`, with "Next stop" and "End the tour" (that one is answered in words only, with `tool_choice: "none"`, so the page stays where it is). She always knows which page and section the visitor is looking at (a live note, `eesi.context.update`). The site map lists every page and section id she can use; add a section there when you add one to a page. On a call, if she says "I'm taking you to the Donate page" before her `go_to` arrives (or without one), the page goes there as she says it. And if she ever writes a call into her reply instead of making it (`go_to(page="events")` as text), the site carries it out and takes it out of her words, so the visitor never reads it.
  - **A call's audio follows EESI's own SDK** ([`src/components/nur/audio.ts`](src/components/nur/audio.ts), after `sdk/typescript/src/browser` in the EESI repo): the microphone opens first, then one `AudioContext` carries both directions, and Nur's voice plays straight to the speakers at 24 kHz. The page tells EESI what the speakers have played (`eesi.output.status`), lowers her voice while EESI decides whether the visitor is interrupting, and stops it at once when they are. Don't go back to separate contexts or a fixed-rate one: Chrome tolerates that, Safari and iPhones can play it at the wrong pitch. EESI's own pages use WebRTC (`/v1/realtime/calls`); from another site that needs EESI's production to answer other origins on that route (merged in EESI as #1423), and then `stun:turn.eesi.ai:3478` is all a page needs.
  - **Finding a call at EESI:** every session from the site carries `source=ramadangiving`, so it shows under that label in the organization's Sessions list (API sessions are not in superadmin's Nur interactions, which lists only Nur's own apps). Each call also records the browser's audio setup and this site's build (`eesi.client.mark`), and the chat footer shows the build (`v` plus the commit).
- **One light theme.** There are no dark sections. Ramadan Giving's teal and gold come from the surfaces in [`globals.css`](src/app/globals.css): `.dawn` (a teal wash from the top corner and a gold one from below, on warm paper) for heroes, feature bands and the footer, `.dawn-card` for feature cards, and `.paper`, `.mist` and `.sand` as flat tints between white sections. Text on all of them is ink; gold lettering uses `.gold-text`, which is deep enough to read on paper. White text only sits on photos and on ink or teal buttons. Every page passes axe's WCAG AA contrast check; run it again after changing a surface.
- **Pages.** Home, `/impact`, `/programs`, `/events` (with add-to-calendar), `/gala`, `/about`, `/get-involved`, `/donate`, `/news`, `/faq`, `/contact`, `/zakat`, plus the donor dashboard and auth pages.
- **Account and utility pages** wear the same design as the rest. Their shared pieces are in [`src/components/site/utility.tsx`](src/components/site/utility.tsx) (`AuthShell`, `Field`, `PageHead`, `AccountNav` with the sign-out, `StatusBadge`) and [`LegalPage.tsx`](src/components/site/LegalPage.tsx) for Privacy and Terms. The older shadcn `Card`, `Button`, `Input` and `Select` in `src/components/ui/` carry the site's shapes by default. `/profile` redirects to `/dashboard/profile`. The sign-in, donor dashboard, `/claim-donation` and `/donation-success` pages were built for the old Stripe checkout on Supabase. They are kept for later (event registration, a donor's history), but that Supabase project no longer answers, so signing in won't work until there's a backend again.
- **Legal text.** Privacy and Terms say what the site does today: no tax receipts (as in the FAQ), Nur's conversations go to EESI and may be recorded, no advertising or analytics trackers, and the contact is `givingramadan@gmail.com`. Have someone qualified read them when the organization's practices change.
- **Photos** live in `public/media/` as WebP in two sizes, named year first (`2025-camp-boy.webp`, `2025-camp-boy-sm.webp`), so a year's photos sort together. Use them with `<Img src="/media/2025-camp-boy" />`. Team photos for each year are `YYYY-team-gta` (and `-cairo`), cut from the slides in `public/assets/years/`.

## Features

- 🚀 **Next.js 15** with App Router
- 📝 **TypeScript** for type safety
- 🎨 **Modern UI/UX** with responsive design
- 📱 **Mobile-first** approach
- 🖼️ **Image Optimization** with Next.js Image
- 📄 **Static Export** for GitHub Pages
- 🔄 **Dynamic Blog** with static generation
- 💰 **Giving through Zeffy**: an embedded Zeffy donation form (once or monthly, the cause chosen in the form), Interac e-Transfer, and a zakat calculator
- 👤 **Donor accounts, kept for later**: sign-in and dashboard pages on Supabase, waiting for a backend

## Pages

### Public Pages
- **Home** (`/`) - Main landing page with hero, about, team, impact timeline, news, gallery, and donation sections
- **Donate** (`/donate`) - The gift calculator, the Zeffy donation form, Interac e-Transfer, giving items and zakat
- **Blog** (`/blog`) - Blog listing with category filtering and search
- **Blog Post** (`/blog/[slug]`) - Individual blog post pages
- **Claim Donation** (`/claim-donation`) - Claim anonymous or guest donations by transaction ID
- **Login** (`/login`) - User authentication
- **Signup** (`/signup`) - User registration
- **Reset Password** (`/reset-password`) - Password reset flow

### Protected Pages (Dashboard)
- **Dashboard** (`/dashboard`) - Overview with stats and quick actions
- **Donation History** (`/dashboard/donations`) - View all donations with filters
- **Payment Methods** (`/dashboard/payment-methods`) - Manage saved payment methods
- **Recurring Donations** (`/dashboard/recurring`) - Manage subscriptions
- **Profile** (`/dashboard/profile`) - Edit profile information

## Getting Started

### Quick Start

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the development server**
   ```bash
   npm run dev
   ```

Visit `http://localhost:3000` to see your site! Giving needs no keys on your machine: it runs on Zeffy's form and Interac e-Transfer.

The donor account pages (sign-in, dashboard) also need a Supabase project: put its URL and anon key in `.env.local`, run `npm run setup:db` and follow its instructions, then `npm run verify:db`. See [QUICK-START.md](./QUICK-START.md).

### Full Setup Guide

For detailed setup instructions, see:
These describe the earlier backend on Supabase, kept for the account pages. Their Stripe checkout and campaign pages are no longer on the site.

- **[QUICK-START.md](./QUICK-START.md)** - Quick setup guide
- **[SETUP.md](./SETUP.md)** - Complete setup with Stripe and Supabase
- **[EXTERNAL-CAMPAIGNS-SETUP.md](./EXTERNAL-CAMPAIGNS-SETUP.md)** - Campaign setup

### Available Scripts

```bash
# Development
npm run dev              # Start dev server
npm run build           # Build for production
npm run start           # Start production server

# Database (Supabase, for the account pages)
npm run setup:db        # Show database setup instructions
npm run reset:db        # Reset database (guided)
npm run insert:campaigns # Insert external campaigns (nothing on the site shows them now)
npm run verify:db       # Verify database setup

# Content
npm run posts           # Generate blog posts
npm run new-post        # Create new blog post
```

### Project Structure

```
src/
├── app/
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout with Navbar & Footer
│   ├── page.tsx             # Home page
│   ├── blog/
│   │   ├── page.tsx         # Blog listing page
│   │   └── [slug]/
│   │       └── page.tsx     # Dynamic blog post pages
│   └── donate/
│       └── page.tsx         # Donation page
├── components/
│   ├── Navbar.tsx           # Navigation component
│   ├── Footer.tsx           # Footer component
│   └── sections/            # Home page sections
│       ├── HeroSection.tsx
│       ├── AboutSection.tsx
│       ├── TeamSection.tsx
│       ├── ImpactSection.tsx
│       ├── NewsSection.tsx
│       ├── GallerySection.tsx
│       ├── GetInvolvedSection.tsx
│       ├── DonateSection.tsx
│       └── LocationsSection.tsx
public/
├── assets/
│   ├── images/              # Static images
│   ├── years/               # Year-specific images
│   └── events/              # Event gallery images
└── posts.json               # Blog posts data
```

## Deployment to GitHub Pages

This project is configured to automatically deploy to GitHub Pages using GitHub Actions.

### Setup

1. Push the code to your GitHub repository
2. Go to repository Settings > Pages
3. Under "Build and deployment", select "GitHub Actions" as the source
4. The workflow will automatically build and deploy on push to `main`

### Manual Deployment

If you need to deploy manually:

```bash
# Build the static site
npm run build

# The output will be in the ./out directory
# Upload this directory to your hosting service
```

## Configuration

### Environment Variables

Create a `.env.local` file for local development. See `.env.example` for all required variables:

```env
# Supabase (the donor account pages)
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

**Important:** For production deployment, set these as GitHub Secrets. See `SETUP.md` for detailed setup instructions.

### Next.js Config

The `next.config.ts` is configured for static export:

```typescript
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
};
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## Donation System Documentation

Giving now runs on Zeffy (see "Giving runs on Zeffy" above). What follows, and [SETUP.md](./SETUP.md), describe the earlier Stripe checkout on Supabase, which the site no longer uses; they're kept for the account pages.

### Key Features (the earlier Stripe checkout)

- **Three Donation Modes:**
  - **Anonymous**: No personal information collected, transaction ID only
  - **Guest**: Name and email for receipt, no account required
  - **Registered**: Full account with donation history and management

- **Payment Processing:**
  - Stripe Checkout integration
  - Support for Credit/Debit cards, Google Pay, Apple Pay, PayPal
  - One-time and recurring donations (weekly, monthly, yearly)
  - Secure webhook handling via Supabase Edge Functions

- **User Features:**
  - Complete donation history with filters
  - Receipt download
  - Payment method management
  - Recurring donation management
  - Claim anonymous/guest donations
  - Profile management

## License

This project is created for Ramadan Giving Organization. All rights reserved.
