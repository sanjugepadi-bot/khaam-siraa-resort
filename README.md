# Khaam Siraa Resort

Where The River Meets Adventure — a riverside nature and adventure destination website
for Khaam Siraa Resort, Arunachal Pradesh.

## Stack

- Next.js 16 (App Router)
- React 19 + TypeScript
- Tailwind CSS v4
- Framer Motion
- Lucide Icons
- Zod (client-side form validation)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Real Photography

This build ships with **no stock photos**. Every image slot renders an elegant labeled
placeholder until you drop the real file into `public/images/` — see
[MEDIA-GUIDE.md](./MEDIA-GUIDE.md) for the exact filenames and shot guidance expected.

## Environment Variables

Copy `.env.local.example` to `.env.local` and fill in your details:

```bash
cp .env.local.example .env.local
```

| Variable | Description |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical production URL, used for metadata/OG/sitemap |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Business WhatsApp number in international format, digits only (e.g. `91XXXXXXXXXX`) |
| `NEXT_PUBLIC_CONTACT_PHONE` | Public phone number shown across the site |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Public contact email shown across the site |

## Booking Flow

There is no login and no payment gateway. The booking form validates input client-side,
then opens a pre-filled WhatsApp message to the business number configured above. The
guest reviews and sends the message themselves; the Khaam Siraa team follows up manually
to confirm.

## Project Structure

```
src/
  app/                 Routes (App Router): / and /contact
  components/
    layout/            Navbar, Footer, WhatsApp button, back-to-top, scroll progress
    home/              Homepage sections
    contact/           Booking form, FAQ accordion
    ui/                Generic UI primitives (SmartImage placeholder system, etc.)
  data/                Site config, rooms, experiences, testimonials, FAQs, image slots
  lib/                 Small utilities (cn)
```

## Build & Deploy

```bash
npm run build
npm run start
```

Deploys directly to Vercel with zero extra configuration — set the environment
variables above in the Vercel project settings before going live.
