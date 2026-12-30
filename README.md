# ALNTRA Technologies LLC • private redesign proposal

## Run locally

Use Node 24 and npm. Run `npm ci`, copy .env.example to .env.local and run `npm run dev`. Open http://localhost:3000. Defaults block indexing, omit analytics and validate enquiries without sending them.

- Run `npm run lint`, `npm run check` and `npm run build`. Use `npm start` to serve the production build.
- With the demo server running, run `npm test` for mobile navigation, form validation, internal routes and non-WebGL rendering. Run `node webgl.mjs` for pointer selection and reduced motion. Set CHROME to a local Chromium executable and HOST_URL to the demo origin if needed. Test in an isolated environment.
- The App Router optional catch-all renders the page catalog from app/data.ts at build time. Edit that catalog and app/[[...path]]/page.tsx together. Future articles or jobs can use explicit App Router folders when approved content is available.
- app/interactive.tsx manages browser controls and lazy loading. app/scene.tsx renders the procedural objects. A single sticky homepage canvas carries the same six layers into the service modules. GSAP ScrollTrigger drives reversible layer, camera and lighting changes. Phones use a two-column arrangement. The service directory also uses the module renderer. Static WebP captures in public cover loading, reduced motion and missing WebGL. Both modes use the same HTML service controls.

## Interaction checks

The primary CTA points to /#consultation from every page. Both the homepage and /contact use app/form.tsx, app/schema.ts and the existing /api/contact endpoint. Keep SITE_LIVE=false and CRM_URL empty when testing.

Run `node links.mjs` to check internal routes and hash targets. Run `node responsive.mjs` for anchor offsets, partner assets and seven viewport sizes. Run `node journey.mjs` for forward and reverse scrolling, persistent canvas identity and 3D selection at desktop and phone widths. These checks use Chromium and save screenshots to /tmp. Use a GPU-enabled browser with WebGL 2 for the interactive checks.

Run `node solutions.mjs` with a local demo server for the six service pages, keyboard and touch interaction, mobile widths, missing WebGL, company values and legal navigation. Run `TEST_GL=1 node solutions.mjs` for cloud scrolling, selectable security layers, reduced motion and pipeline playback.

Edit service copy and related links in app/content/solutions.ts, diagram definitions in app/content/flows.ts and draft policies in app/content/legal.ts. Shared service summaries and industry examples remain in app/data.ts.

## Content and assets

ALNTRA’s [home](https://alntra.com/) supplied the public technology names, service categories and LinkedIn link. [Contact](https://alntra.com/index.php/get-in-touch-2/) corroborates the phone, email and office. See [the content audit](docs/CONTENT_AUDIT.md) for all original sources, the 30 service areas, legal review and launch decisions. Vendor associations, applications and engagement steps are illustrative recommendations for review. No client work, certifications or partnership levels are implied. Review these details with ALNTRA before launch. The ALNTRA wordmark is provisional. The 18 vendor images in public/brands are original raster files retrieved from ALNTRA’s published [technology ecosystem](https://alntra.com/) at https://alntra.com/wp-content/uploads/2024/09/ followed by each local filename. The SolarWinds badge is cropped in CSS to show only the brand name. These trademarks belong to their owners. Confirm current brand usage rights before publication. The angular symbol is a proposal mark.

[Celebal](https://celebaltech.com/) informed navigation grouping only. The Canva PDF and sample HTML were unavailable. Local illustrative photography is from Unsplash under the [Unsplash license](https://unsplash.com/license), indexed by filename in photos.txt. Images do not depict verified ALNTRA premises or customers. Confirm final rights and brand approvals before release. Manrope and Inter are locally bundled through Fontsource.

## Deployment checklist

1. Use a Node host supporting Next.js route handlers and image optimization. Set SITE_URL to the canonical origin, build with npm ci and npm run build, then run npm start behind TLS. Keep private previews behind authentication. Robots directives alone cannot keep a proposal private.
2. Review the privacy text with counsel, including processors, retention, rights and any analytics consent. Keep ANALYTICS_SRC unset until approved. It accepts a trusted script URL. Verify the WordPress mappings in next.config.mjs against the final site inventory.
3. Only after approval, set SITE_LIVE=true and CRM_URL to an HTTPS provider accepting JSON matching app/schema.ts. CRM_TOKEN sets an optional server-only bearer credential. A 2xx response indicates acceptance. Never commit secrets. Rebuild when changing configuration. Test with an isolated mock provider before enabling delivery. No enquiries are stored by the app.
4. The local limiter allows five requests per ten-minute window per server instance. Without IP_HEADER the counter is shared. Set it only to a client address header overwritten by a trusted proxy. Enforce body limits and a shared rate limit at the edge for multiple instances. Add operational monitoring and spam protection suitable for expected traffic.
5. Recheck keyboard navigation, real mobile GPUs, screen readers, accessibility, form delivery and Core Web Vitals on the target host before launch. No Lighthouse score or production compliance is assumed.
