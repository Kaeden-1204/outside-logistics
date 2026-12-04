# Outside Logistics: build the full website (UI only)

You are building the complete Outside Logistics (Pty) Ltd website as a Next.js project, exactly as it is designed in the reference files in this folder. Work fully autonomously from start to finish.

## Operating rules (read first)

1. Do not ask me questions, do not ask for confirmation, and do not stop to wait for approval at any point. If something is unclear, pick the most reasonable option, keep going, and list the choice in `DECISIONS.md` at the end.
2. Run every command non-interactively (use `--yes`, `-y`, `--no-install` style flags, and never start an interactive prompt). Install anything you need with npm without asking.
3. Do all the work in one go: scaffold, build every page, run `npm run build`, fix every error and warning until the build is clean, then run the dev server and check every page. Only stop when the whole site is built and the production build passes.
4. Write complete files. No placeholder files, no "TODO", no "left as an exercise".
5. No comments inside any code file (no `//`, no `/* */`, no `{/* */}`). Put no explanatory notes in code.
6. Do not do any git work: no branches, no commits, no backups. Do not add Claude as a co-author or contributor anywhere.
7. UI only. Nothing may call a real service. No Google Maps, no database, no Supabase, no Resend or email, no Turnstile script, no analytics, no fonts loaded from Google at runtime, no API routes. The site must work fully offline once built.

## Where the design lives

Everything you need is in `reference/`:

- `reference/source/` holds the finished design as `.dc.html` files. These are the exact source of truth for markup, copy, colours, spacing, fonts, 3D code and animation code. Copy the text word for word.
  - `FHome.dc.html` is the home page, including the Three.js hero map, the SVG diorama, the floating ore objects and every animation.
  - `FContact.dc.html` is the contact page with the three-step enquiry form.
  - `FHeader.dc.html` and `FFooter.dc.html` are the shared header and footer.
  - `AServices.dc.html`, `AIndustries.dc.html`, `AAbout.dc.html` are the Services, Industries and About pages. They import `AHeader` and `AFooter`, which are the same header and footer as the F versions. Use the F header and footer on every page.
- `reference/visuals/` holds screenshots (`home_tXX.jpg`, `contact_tXXX.jpg`) and `full-walkthrough.mp4`, a recording of the finished home and contact pages with all animations. Look at these images to check your result visually. The video is 1440 by 810 at 30 fps, home page first (0:00 to 1:06), then the contact page.

Read every file in `reference/source/` completely before you write any code.

## How to read the `.dc.html` format

Each file is HTML with a small template language. Convert it like this:

- `<x-dc> ... </x-dc>` wraps the page. `<helmet>` holds the font link and the `<style>` block: move that CSS into the global stylesheet, keeping every rule.
- `{{name}}` and `{{a.b}}` are bindings to values returned by `renderVals()` in the `<script type="text/x-dc">` block at the bottom. Replace each with real JSX values built from that same data.
- `<sc-for list="{{x}}" as="i">` is a loop: use `.map()`.
- `<sc-if value="{{x}}">` is a condition: use `&&` or a ternary.
- `<dc-import name="FHeader" active="home">` is a component import: build `Header` and `Footer` React components, and pass `active` as a prop.
- `ref="{{fn}}"` attaches an element to the class (canvas and form refs): use `useRef`.
- `onClick="{{fn}}"` is a click handler: use the matching React handler.
- `style="..."` strings: keep the same values. Convert them to React style objects, or keep them as CSS classes in the global stylesheet. The rendered result must match.
- `class Component extends DCLogic` is the page logic: port it to a client component with `useState` and `useEffect`. Keep every number, shader string and timing exactly as written.

## Tech stack

- Next.js (latest stable) with the App Router and TypeScript, `src` directory off, import alias `@/*`.
- No Tailwind. Use one global stylesheet (`app/globals.css`) plus inline style objects where the source uses inline styles.
- Three.js pinned to `three@0.149.0` with `@types/three@0.149.0`. Import it normally from `three` (not a CDN, not a global script).
- Fonts through `@fontsource` packages imported in the layout, with no network calls:
  - `@fontsource-variable/archivo` (needs the width axis, so import the variable `wdth` build, `@fontsource-variable/archivo/wdth.css`)
  - `@fontsource/ibm-plex-sans` weights 400, 500, 600
  - `@fontsource/ibm-plex-mono` weights 400, 500
  - `@fontsource/saira-stencil-one` weight 400
  - If a font weight or axis is missing from a package, add the right file and keep going.
- Page title format: `Outside Logistics | <page name>`. Set `lang="en-ZA"`. Set sensible metadata descriptions from the page copy.

## Pages and routes

| Route | Source | Notes |
| --- | --- | --- |
| `/` | `FHome.dc.html` | Header active = home |
| `/services` | `AServices.dc.html` | Header active = services |
| `/industries` | `AIndustries.dc.html` | Header active = industries |
| `/about` | `AAbout.dc.html` | Header active = about |
| `/contact` | `FContact.dc.html` | Header active = contact |

- The "Approach" nav link and every "See how we work" link go to `/#channel`.
- All internal links use `next/link`. `.dc.html` links map to the routes above.
- Add a simple `not-found.tsx` in the same style (black background, green accent, link home).
- Footer links to Privacy policy, Terms, Cookie policy, PAIA manual and Accessibility stay as `#` for now.
- Page heights: build in normal flow, do not hard-code the canvas heights from `$preview`.

## Brand and look (do not change)

- Colours only: black, green, white and their greys. Page background `#0A0D0B`, text `#F2F1EC`, brand green `#8CC63F`, hover green `#B5E07A`, greys `#C7CCC8`, `#8C958E`, `#5A6A5E`, `#3A443C`, `#2E3830`, borders `#1C231E`, panels `#0D110E` and `#121714`. Do not add any other colour.
- Typography: Archivo (wide, `font-stretch: 112%`, weights 700 and 800) for headings, IBM Plex Sans for body, IBM Plex Mono for labels and numbers, Saira Stencil One for the large stat numerals.
- Content width 1320 px with 24 px side padding. Layout must also work down to a 375 px wide phone: flex-wrap and auto-fit grids from the source already do most of it, so check each section at 375, 768 and 1440.
- Company details: Outside Logistics (Pty) Ltd, reg. 2025/291309/07, enquiries@outsidelogistics.co.za, +27 83 281 3548, head office 63 Main Road, Claremont, Cape Town, 7708, South Africa. Keep the bracketed placeholders from the source exactly as they are, for example `[TO CONFIRM]`, `[Office hours]` and the partner logo placeholders.
- The business must never read as a one-person company. Use "we", "our team" and "our leadership" like the source does. Do not add a team, directors or founder section, and do not add a track-record section beyond the stats strip already in the source.

## The home page, section by section

Build all of these in this order, matching the source:

1. **Hero, "Pit-to-port route map" (820 px tall).** A full-bleed Three.js scene: a point-grid land mass with contour bands, sonar rings and a cursor bulge, glowing tube routes with moving light, trains and a ship moving along them, six station markers, a damped camera fly-to, and projected HTML chips. A dock at the bottom has six station buttons (01 Siding design, 02 Train loading, 03 Rail channel, 04 Port off-load, 05 Stockpile and vessel, 06 Customs and land-side) plus an overview button. The scene auto-tours the stations, and clicking a button flies the camera there and pauses the auto-tour. Headline copy and the dock info panel come from the source. Use the camera view offset so the map sits to the right of the headline.
2. **Stats strip.** Saira Stencil One numerals. The "226.3 Mt" line keeps its "SOURCE: [TO CONFIRM]" note.
3. **"What makes us different".** The rows list with hover states (number, title, description, icon). Copy from the source.
4. **"The channel" (`id="channel"`).** The large detailed pit-to-port SVG diorama (mine, haul truck, siding, trains, rail line, port, ship) with its SMIL animations, plus the six-station strata grid below it. Keep every SVG element and animation.
5. **"What we move" (`id="tray"`).** A Three.js canvas where real-shaped ore and commodity objects float in an infinite lemniscate (figure-eight) loop, with raycast hover that shows a caption, a gradient overlay, the centred headline, and the commodity family pills with green dots. Keep the object builders, orbit maths, lighting and fog from the source.
6. **Customer-led split section** (24/7 control room photo placeholder). Keep the placeholder box, do not use any real photo.
7. **Experience "core log" cards.** Three-colour core sample cards (`#8CC63F`, `#F2F1EC`, `#5A6A5E`) with the "About Outside Logistics →" link going to `/about`.
8. **Partners placeholder.** "Working with" and the approved logo placeholders.
9. **Closing green call to action** with the contour SVG, "Ready to move your tonnage?" and a button to `/contact`.

Animation and performance rules for all 3D and animated parts (these are in the source, keep them):

- Pause rendering when the canvas is off screen (IntersectionObserver).
- Respect `prefers-reduced-motion`: no auto-tour, no orbiting, slower or static shaders, SVG animations switched off with the source's reduced-motion CSS.
- Handle resize, cap the pixel ratio, dispose of geometries, materials and the renderer, cancel animation frames and remove listeners on unmount. React strict mode runs effects twice in development, so the setup must be safe to run, clean up and run again.
- Three.js must only run on the client. Use `"use client"` components, and `next/dynamic` with `ssr: false` for the canvases if needed. The server-rendered HTML must still contain the headline, copy and links.

## The contact page

Port `FContact.dc.html` exactly: heading "Let's build your channel.", a three-step form (About you, Your cargo, Check and send), a progress bar, the aside with enquiries, head office, hours and the "Load map" placeholder box.

- Fields: full name, work email, company, job title, phone; commodity (select: Manganese, Iron ore, Coal, Chrome, Other), origin, destination, monthly tonnage (radio buttons: Under 10 kt, 10–50 kt, 50–200 kt, 200 kt–1 Mt, Over 1 Mt), message (up to 1,500 characters); consent checkbox (required), marketing checkbox, a hidden honeypot field named `website`.
- Keep the step validation using the browser's `checkValidity` and `reportValidity`, and the custom consent message "Please tick the box to agree to the privacy notice."
- Next, Back and the Edit buttons on step three move between steps exactly as in the source.
- Sending is simulated: show "Sending…" for 900 ms, then the success view with the reference `OL-2026-0001` and the text from the source. Do not call `fetch`, do not create an API route, and do not load Turnstile. Leave the Turnstile `div` out and keep the line "Protected by Cloudflare Turnstile." only if the source shows it.
- The "Load map" button does nothing visible for now (no Google Maps). Keep the placeholder box and the "Open address in maps" link as a plain `#` link.
- Keep the form data shape ready for later: build the submit handler so the body object (name, email, company, title, phone, commodity, origin, destination, tonnage, message, consent, marketing, website) is created in one function, so a real endpoint can be dropped in later. Do not send it anywhere.

## Services, Industries and About

Port these three pages from the A source files with the same visual language. Services is a numbered list of eight services. Industries and About come straight from their files. Replace any link that points to an `A*.dc.html` file with the matching route. Keep the F header and footer on them.

## Accessibility and quality bar

- Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), one `h1` per page, visible keyboard focus, `aria-label`s as in the source, `aria-current="page"` on the active nav link.
- Skip link to main content at the top of every page.
- All interactive elements reachable by keyboard. Station buttons and form controls need proper labels.
- Text contrast must stay as in the source.
- No console errors or warnings in the browser, no hydration mismatches, no ESLint errors, no TypeScript errors, no `any` unless unavoidable.

## Project structure

Create this structure (add files if you need them):

```
app/
  layout.tsx
  globals.css
  page.tsx
  not-found.tsx
  services/page.tsx
  industries/page.tsx
  about/page.tsx
  contact/page.tsx
components/
  Header.tsx
  Footer.tsx
  home/
    HeroMap.tsx
    StatsStrip.tsx
    DifferenceRows.tsx
    ChannelDiorama.tsx
    OreOrbit.tsx
    CustomerLed.tsx
    ExperienceCards.tsx
    Partners.tsx
    ClosingCta.tsx
  contact/
    EnquiryForm.tsx
data/
  home.ts
  services.ts
  industries.ts
  about.ts
```

Put all copy and lists (tiles, stations, commodity families, experience cards, services, industries) in the `data/` files, taken word for word from the source.

## Order of work

1. Scaffold the Next.js project in the folder `outside-logistics-site` next to this prompt file, install the dependencies, set up fonts and the global stylesheet.
2. Build `Header`, `Footer`, the layout and the skip link.
3. Build the home page sections 2 to 9 (everything except the hero), then the hero map, then the ore orbit.
4. Build Contact, then Services, Industries and About.
5. Run `npm run build` and `npm run lint`, fix everything.
6. Start the production server, open each route with Playwright (install it yourself, with the Chromium browser, at 1440 by 810, then 768 and 375 wide), take screenshots, and compare them with `reference/visuals/`. For the WebGL canvases launch Chromium with `--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist`. Fix any visual difference you find (colours, spacing, fonts, missing animation, blank canvas), then run the check again.
7. Fill the form in the browser from step one to the success screen and confirm it works.
8. Write `README.md` with how to install, run, build, and what is simulated, and write `DECISIONS.md` with any choice you made.

## Definition of done

- All five routes render and match the reference screenshots.
- Hero map, ore orbit, diorama and every hover and animation work, and the reduced-motion path works.
- The contact form runs through all three steps to the simulated success screen.
- `npm run build` and `npm run lint` pass with zero errors.
- No request leaves the browser to any outside host.

When all of that is true, print a short summary of what was built and how to run it, and stop.
