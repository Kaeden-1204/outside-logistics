# Outside Logistics website (UI only)

Next.js (App Router, TypeScript) build of the Outside Logistics (Pty) Ltd site, ported from the design files in `reference/source`.

## Install

```
npm install
```

## Run

```
npm run dev
```

Open http://localhost:3000.

## Build and check

```
npm run build
npm run lint
npm run start
```

## Routes

`/`, `/services`, `/industries`, `/about`, `/contact`.

## What is simulated

- The enquiry form validates each step in the browser, shows "Sending…" for 900 ms and then the success screen with the reference `OL-2026-0001`. Nothing is sent anywhere; the payload is built in `buildBody` in `components/contact/EnquiryForm.tsx` so a real endpoint can be added later.
- The "Load map" button does nothing. There is no Google Maps, Turnstile, analytics, database or email.
- Fonts are bundled with `@fontsource` packages, so the site works fully offline once built.
- Photo, logo and PDF slots are placeholders, and bracketed text such as `[TO CONFIRM]` is kept as in the design.
