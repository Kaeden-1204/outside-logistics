# Decisions

- The project lives in the `outside-logistics` folder itself (next to `reference/`), not in a separate `outside-logistics-site` folder, because that is where it was requested.
- Next.js 16 with Turbopack, React 19 and TypeScript. `strict` is off in `tsconfig.json` (`noImplicitAny` off too) so the Three.js scene code could be ported verbatim from the source; `@typescript-eslint/no-explicit-any` is disabled for the same reason. `npm run lint` runs `eslint .` because `next lint` no longer exists in Next 16.
- The Archivo variable font registers as `Archivo Variable`, so all heading styles use that family name.
- The hero and ore scenes are classes (`heroScene.ts`, `oreScene.ts`) with the source maths, shaders and timings unchanged. Added: disposal of geometries, materials and renderer, listener removal and frame cancellation on unmount, and a try/catch so a missing WebGL context does not crash the page.
- Hero on screens 880 px wide or less: the section grows with its content, the map is dimmed behind the text and the floating station chips are hidden, because they collided with the headline at phone width.
- Services: the source showed row 05 permanently in its hover state with a demo note. It now shows the hover state (highlight and hover image placeholder) on pointer hover or keyboard focus only, and the demo note is removed.
- The "Download company profile" buttons on Services and About were removed on request, because the company does not share that information publicly. Other `#` links stay as `#`.
- "Protected by Cloudflare Turnstile." is kept as in the source although no Turnstile script is loaded.
- The `.dc.html` header was used on every page; `Approach` and "See how we work" link to `/#channel`.
- Deployment: `next.config.mjs` uses `output: "export"` so the build writes a static site to `out/`, and `render.yaml` deploys it as a Render Static Site (free, never sleeps). When the enquiry form is wired to Resend, an API route needs a server: remove `output: "export"` and `images.unoptimized`, add the route, set `RESEND_API_KEY` in Render, and switch the service to a Node web service (`npm run build`, `npm run start`). A free web service sleeps after 15 minutes idle.
- Playwright is installed as a dev dependency only for visual checks.
