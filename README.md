# Selvam Enterprises

A complete, responsive corporate website for an air conditioning service company in Chennai. Built with React 19, TypeScript, Vite, Tailwind CSS 4, shadcn-style button primitives, Three.js, React Three Fiber, Drei, GSAP ScrollTrigger and Lucide.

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

Deploy the generated `dist/` directory to a static host. Section URLs use real anchors; no routing rewrites are required. Set any environment variables **before building**, because Vite resolves them at build time.

## Configure the business

Edit **`src/config/company.ts`**. It is the source of truth for the company name, location, Carrier association, contact details, logo, website URL, map and WhatsApp settings.

| Setting | Behaviour |
| --- | --- |
| `phone`, `email`, `address` | Empty by default. The requested `[ADD …]` placeholders are displayed until real values are supplied. Phone/email become functional links when set. |
| `website` | Your deployed, absolute HTTPS URL; enables the canonical link and business schema URL. Update absolute Open Graph URLs in `index.html` when this is known. |
| `logoUrl` | Web export of the supplied SE logo at `/logo/selvam-logo.webp`, displayed beside the SELVAM ENTERPRISES wordmark. Regenerate it with `scripts/prepare-brand-assets.py` if the source artwork changes. |
| `whatsappNumber` | Complete international number, digits only. The button is shown only when both this and `phone` are configured. |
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

## Connect real enquiries

Copy `.env.example` to `.env.local` and configure:

```dotenv
VITE_ENQUIRY_ENDPOINT=https://your-real-endpoint.example/enquiries
```

The form is deliberately **not connected to a fake backend**. With no endpoint, valid input produces an explicit “not sent” state. All entries are preserved after a failure. A success message appears only when a real configured endpoint returns a successful HTTP status **and** the JSON acknowledgement below.

### Request contract

`POST`, `Content-Type: application/json`, `Accept: application/json`:

```json
{
  "name": "Customer name",
  "phone": "+91…",
  "email": "customer@example.com",
  "service": "AC Repair",
  "message": "The customer's requirement…",
  "website": "",
  "source": "selvam-enterprises-website"
}
```

`website` is a hidden honeypot field; the backend should reject submissions when it is populated. Service values are defined by `serviceNames` in the company configuration. Internship links preselect `Internship enquiry`.

After the backend has actually accepted the enquiry, return:

```json
{ "success": true }
```

An HTML response, a non-2xx status, or missing/false `success` is treated as an error. Requests time out after 15 seconds. The backend should validate the payload independently, enforce rate limits, handle delivery/storage, and allow the website's origin when cross-origin. A third-party email provider may need a small server-side adapter to match this contract. Keep API keys and email-service credentials on the server; all `VITE_` values are public.

## 3D architecture

```text
src/components/3d/
  ACExperience.tsx   Sticky storytelling, ScrollTrigger, five accessible stage controls
  ACVisual.tsx       Lazy loading, WebGL capability detection, error boundary, fallback
  ACScene.tsx        Demand-rendered canvas, lighting, camera fit, label projection
  ACModel.tsx        Nine individually modelled assemblies with instanced details
  ACLabels.tsx       DOM labels and projected SVG connectors
  ac-parts.ts        Stable IDs, positions, component descriptions and timeline stages
```

ScrollTrigger scrubs a numeric progress reference; it does not trigger per-frame React renders. The scene updates Three.js object positions directly and invalidates its **on-demand** render loop. React state only changes at the five narrative boundaries. Scroll progress is reversible and returns the model to its exact assembled positions.

The model includes a front cover, two filters, finned evaporator coil and copper tubing, tangential blower wheel, motor, drain tray, electronic control board, louver assembly and structural frame. Repeated elements use instanced geometry. Environment lighting is generated locally; there are no remote HDRs, textures or font requests.

Mobile has a shorter scroll track, capped pixel ratio, and a separate readable component guide instead of overlapping labels. Reduced-motion, short landscape viewports and unsupported WebGL devices receive an unpinned product view and the same component information. A skip link and five buttons make the experience optional and keyboard-accessible. Both canvases stop rendering when nothing changes. All ScrollTriggers, listeners and observers are cleaned up on unmount.

### Replace with a detailed GLB

Place the model in `public/models/`. Keep the IDs in `ac-parts.ts`: `cover`, `filters`, `coil`, `blower`, `tray`, `frame`, `board`, `motor`, `louvers`. Replace the contents in `ACModel.tsx` with the matching GLTF objects while preserving the outer group refs. Normalize each object's pivot and units to the existing roughly 6.5 × 2 × 1.3 unit assembled dimensions. Adjust the `base` and `exploded` vectors as needed; the existing timeline, labels, camera, fallback and stage controls remain reusable.

## Verification

```sh
npx playwright install chromium
npm test
npm run test:production # After npm run build; checks the actual production output
```

Playwright runs desktop and mobile browser projects. The suite checks all sections, navigation, focus restoration, layout overflow, service/internship preselection, validation, unsent enquiries, explicit backend acknowledgements, WebGL rendering, exploded/reassembled frames, reduced motion and unavailable WebGL. Axe checks WCAG A/AA rules in both viewport projects. Backend responses in tests are intercepted **only by Playwright**, never by application code.

Tests start a normal dev server on port 5173 and a test-only configured instance on port 5174. Screenshots and traces are written to ignored `test-results/`. Mobile browser emulation validates responsive layout, but safe areas, real GPU performance, Safari browser chrome and software-keyboard behaviour should also be checked on a physical phone before deployment.

The production smoke check temporarily serves `dist/` on port 4173 and confirms that reduced-motion visitors do not download any Three.js bundles, then verifies the live 3D scene, stage navigation, share image, supplied logo files and a 320px contact layout. It closes its preview server when finished. To regenerate the 1200 × 630 social image after design changes, run `npm run build` and then `npm run generate:share-image`; the script starts and closes its own preview server.

## Structure

```text
src/
  components/       Individual sections, navigation, footer, SEO and UI primitives
    3d/             Independent, replaceable 3D experience
    ui/             Reusable shadcn-style button
  config/           Verified business information and service values
  hooks/            Media queries, lazy visibility and one-time scroll reveals
  lib/              Enquiry validation/transport and class utilities
  styles/           Responsive design tokens and component styling
public/
  images/           Product fallback illustration and share image
  logo/             Supplied SE, Carrier and LG artwork exports
  models/           Model replacement instructions
tests/              Browser-level functional verification
```

Fonts are self-hosted Manrope and Inter (SIL Open Font License via Fontsource). There are no stock image licensing dependencies or external asset requests. `components.json` and the `@/` alias are configured for adding shadcn UI components as needed.
