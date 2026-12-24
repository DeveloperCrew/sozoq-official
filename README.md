# Sozoq website

Next.js (App Router) + TypeScript.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build
npm run typecheck
```

## Contact form

Copy `.env.example` to `.env.local`. Visitors confirm their email with Google, so
`NEXT_PUBLIC_GOOGLE_CLIENT_ID` is required. Enquiries go to Google Sheets, Resend email, or both.

## Structure

```
src/
  app/            routes + api/contact
  components/
    layout/       header, navigation, footer
    effects/      sounds, offline guard, service worker, scroll animations (scroll/)
    home/         DesktopHome (>= 768px), MobileHome (<= 767px)
    shared/       blocks used by several pages (project lists, FAQ, photo stack, cat ...)
    case-study/ contact/ legal/ services/ work/ workley/    one folder per page type
    seo/          structured data
  data/           page copy and lists, one file per topic
  hooks/          shared React hooks
  lib/            site constants, validation, server-side contact handling
  styles/         global/ (numbered: import order matters) + per-page styles
  types/          shared TypeScript types
```

The home page renders both `MobileHome` and `DesktopHome`; CSS shows only the one that matches the screen width.
Plain `<img>` tags are used on purpose (images are pre-sized in `public/assets`).
