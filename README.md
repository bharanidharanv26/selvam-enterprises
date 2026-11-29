# Selvam Enterprises

A concise, responsive website for an air conditioning service company in Chennai. Built with React 19, TypeScript, Vite, Tailwind CSS 4, shadcn-style button primitives, Three.js, React Three Fiber, Drei, GSAP scroll reveals and Lucide.

## Run locally

Requires Node.js 22.12+ (Node 24 is supported).

```sh
npm install
npm run dev
```

Open **http://localhost:5173**. The development server binds to the network so you can also test from a phone on the same network.

```sh
npm run build   # TypeScript checks + optimized production build
npm run preview # Serve dist locally
```

Deploy the generated `dist/` directory to a static host. Section URLs use real anchors; no routing rewrites are required. No environment variables are needed.

## Configure the business

Edit **`src/config/company.ts`**. It is the source of truth for the company name, contact details, Carrier association, service names, logo, website URL, map and WhatsApp settings. The current contact details are phone and WhatsApp `+91 90948 50367`, email `selvamenterprises85@gmail.com`, address `No 13, M.R.K Nagar, Kolapakkam, Chennai - 600128`, contact person `Selvakumar`.

| Setting | Behaviour |
| --- | --- |
| `phone`, `email`, `address` | Displayed as functional links throughout the page. Update them here if the profile changes. |
| `website` | Your deployed, absolute HTTPS URL; enables the canonical link and business schema URL. Update absolute Open Graph URLs in `index.html` when this is known. |
| `logoUrl` | Web export of the supplied SE logo at `/logo/selvam-logo.webp`, displayed beside the SELVAM ENTERPRISES wordmark. Regenerate it with `scripts/prepare-brand-assets.py` if the source artwork changes. |
| `whatsappNumber` | Complete international number, digits only. Enquiries open a WhatsApp chat for this number with the form details prefilled. |
| `mapEmbedUrl` | A verified Google Maps embed URL. The map is shown only when the full `address` is also set. |

Only verified business information is used. There are no fabricated testimonials, statistics, accreditations or service promises. The AC model and technical illustrations are original, generic visualisations, not a specific Carrier product.

## Supplied brand assets

The three originals live in the project root. `scripts/prepare-brand-assets.py` (PyMuPDF and Pillow) exports web-sized WebP files into `public/logo/` without redrawing the artwork:

| Original | Export | Use |
| --- | --- | --- |
| `SE_logo_redesigned_high_quality.pdf` | `selvam-logo.webp` | Header, footer and favicon |
| `Logo_of_the_Carrier_Corporation.svg.webp` | `carrier-logo.webp` | Carrier authorised service centre strip |
| `lg logo.png` | `lg-logo.webp` | LG AC enquiry link only |

Carrier is presented with the verified authorised-service-centre association. LG appears only beside an enquiry link; the page does not claim LG authorisation or partnership.

## WhatsApp enquiries

The form has no backend. Name, phone and service are required; email and message are optional. A supplied email must be valid, and messages can contain up to 3,000 characters. Valid input opens a WhatsApp chat for `company.whatsappNumber` with the enquiry details already filled in; empty optional fields are omitted. The visitor reviews and sends the message in WhatsApp. The form keeps the entered values and also shows an **Open WhatsApp** link in case the browser blocks the new tab. Nothing is claimed as delivered until the visitor sends it in WhatsApp.

The message is built in `src/lib/enquiry.ts`. Service values come from `serviceNames` in the company configuration.

## 3D architecture

```text
src/components/
  Hero.tsx        Pinned first screen and scroll-driven product
  3d/
    ACVisual.tsx   Lazy loading, WebGL capability detection, error boundary, fallback
    ACScene.tsx    One demand-rendered canvas, studio lighting and adaptive framing
    ACModel.tsx    Nine modelled assemblies and reversible scroll transforms
    ac-parts.ts    Stable part IDs, positions and scroll separation curve
src/hooks/
  useProductScroll.ts  Scroll signal, sticky-stage measurement and phase selection
```

The first screen opens on an assembled AC. Its heading, service actions and product stay in view while natural page scroll dismantles and reassembles the same model. There is no separate product scene below the hero. The outer cover opens first, filters and internal assemblies follow, then the internal parts seat before the cover closes. Scrolling upward reverses the sequence from its current position.

The camera widens to keep the exploded parts inside the product area. A short, interruptible interpolation smooths wheel input; page scrolling remains native. The header navigation provides direct access to the other sections. A resize observer keeps progress aligned with the actual sticky stage, including mobile viewport changes.

The model includes a clear-coated front cover, two mesh filters, 119 evaporator fins and copper return bends, tangential blower wheel, motor, drain tray, electronic control board, louver assembly, fasteners and structural frame. Repeated elements use instanced geometry. Studio reflections, live contact shadows and a local display decal give the parts distinct materials. There are no remote HDRs, textures or font requests.

The canvas renders on demand while scrolling and settling, then stops until the next update; it unmounts outside the viewport. Mobile has a capped pixel ratio and a shorter scroll track. Reduced-motion and unsupported WebGL devices receive the static product illustration and a normal-height hero, skipping the sticky track. The canvas is decorative and every section remains readable without it. All listeners and observers are cleaned up on unmount.

### Replace with a detailed GLB

Place the model in `public/models/`. Keep the IDs in `ac-parts.ts`: `cover`, `filters`, `coil`, `blower`, `tray`, `frame`, `board`, `motor`, `louvers`. Replace the contents in `ACModel.tsx` with the matching GLTF objects while preserving the outer group refs. Normalize each object's pivot and units to the existing roughly 6.5 × 2 × 1.3 unit assembled dimensions. Adjust the `base` and `exploded` vectors as needed; the scroll animation, camera and fallback remain reusable.

## Verification

```sh
npx playwright install chromium
npm test
npm run test:production # After npm run build; checks the actual production output
```

Playwright runs desktop and mobile browser projects. The suite checks all sections, navigation, focus restoration, layout overflow, service preselection, validation, the generated WhatsApp URL, hero WebGL rendering, visible changes in the rendered geometry during dismantling and reassembly, reverse scrolling, canvas continuity, reduced motion and unavailable WebGL. Axe checks WCAG A/AA rules in both viewport projects. The WhatsApp URL is captured in tests; no external WhatsApp request is made.

Tests reuse a normal dev server on port 5173. Screenshots and traces are written to ignored `test-results/`. Mobile browser emulation validates responsive layout, but safe areas, real GPU performance, Safari browser chrome and software-keyboard behaviour should also be checked on a physical phone before deployment.

The production smoke check temporarily serves `dist/` on port 4173 and confirms that reduced-motion visitors do not download any Three.js bundles, then verifies the hero 3D scene, the scroll dismantle/reassemble phases, share image, supplied logo files and a 320px contact layout. It closes its preview server when finished. To regenerate the 1200 × 630 social image after design changes, run `npm run build` and then `npm run generate:share-image`; the script starts and closes its own preview server.

## Structure

```text
src/
  components/       Individual sections, navigation, footer, SEO and UI primitives
    3d/             Scroll-driven AC hero product scene
    ui/             Reusable shadcn-style button
  config/           Verified business information and service values
  hooks/            Media queries, lazy visibility and one-time scroll reveals
  lib/              Enquiry validation, WhatsApp message and class utilities
  styles/           Responsive design tokens and component styling
public/
  images/           Product fallback illustration and share image
  logo/             Supplied SE, Carrier and LG artwork exports
  models/           Model replacement instructions
tests/              Browser-level functional verification
```

Fonts are self-hosted Manrope and Inter (SIL Open Font License via Fontsource). There are no stock image licensing dependencies or external asset requests. `components.json` and the `@/` alias are configured for adding shadcn UI components as needed.
