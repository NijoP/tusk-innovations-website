# Tusk Innovations — website

The public site of TUSK INNOVATIONS GLOBAL PRIVATE LIMITED: hardware design and embedded engineering, AI agents for
sales and operations, and Electronics Agent Kit (EAK).

## Stack

- **React 19** on **Next.js 16** (App Router), rendered on **Node.js** (≥ 20.9)
- TypeScript in strict mode
- Plain CSS — one design-system stylesheet (`src/app/globals.css`), no CSS framework
- **Three runtime dependencies**: `next`, `react`, `react-dom`

Every page is statically generated. The only server code is the enquiry endpoint.

## Layout

```
src/
  app/
    page.tsx                    Home
    hardware/                   Hardware design & embedded engineering
    ai-agents/                  AI automation for sales & operations
    electronics-agent-kit/      EAK: concept, status matrix, architecture
    about/ contact/ privacy/
    api/enquiry/route.ts        Node endpoint: validates and delivers enquiries
    globals.css                 Design system
  components/                   Header, Footer, HeroBoard, AgentFloor, EnquiryForm, Blocks
  lib/
    site.ts                     All company facts and page content
    enquiry.ts                  Validation shared by the form and the API
```

Company facts (registrations, programme selections, the EAK capability matrix) live only in `src/lib/site.ts`.
Do not add metrics, clients or case studies there unless they are real and can be evidenced.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm run build && npm start
```

## Environment

Copy `.env.example` to `.env.local`.

| Variable               | Purpose                                                              |
| ---------------------- | -------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin, used for metadata, sitemap and the origin check.   |
| `RESEND_API_KEY`       | Server-only. Enables delivery of enquiries by email.                 |
| `ENQUIRY_TO`           | Optional. Defaults to `nijop@tuskinnovations.in`.                    |
| `ENQUIRY_FROM`         | Optional. Defaults to `enquiries@tuskinnovations.in` (verify the domain in Resend). |

Only `RESEND_API_KEY` is required. Without it the enquiry form still works: it hands the message to the visitor's own mail app.

## Security

- Strict response headers on every route (`next.config.ts`): CSP limited to same-origin, HSTS with preload,
  `frame-ancestors 'none'`, `nosniff`, a restrictive Permissions-Policy.
- No third-party scripts, analytics, trackers or remote fonts.
- `/api/enquiry`: same-origin check, JSON only, 16 KB body cap, server-side validation, header-injection-safe
  field handling, honeypot and minimum fill time, per-client rate limiting, no secrets exposed to the browser.
  The rate limiter is in-memory and therefore per-instance; add a platform firewall rule for a hard ceiling.
- The CSP keeps `'unsafe-inline'` for scripts because statically rendered pages cannot carry per-request nonces.

## Redirects

Old URLs (`/services/*`, `/technology`, `/open-source`) redirect permanently to their new homes. The apex domain
redirects to `www` in `vercel.json`.

## Hero visual

The hero shows a real asset only. Add one of these and deploy:

- `public/models/hardware.glb` — a 3D model exported from KiCad, EasyEDA or Blender. It is shown in a WebGL viewer
  with studio HDRI lighting and a soft shadow, directly on the page. Meshopt compression is supported; Draco is not.
  Keep the file under about 5 MB.
- `public/hero/hardware.webp` (or `.avif`, `.png`, `.jpg`) — a rendered image, ideally with a transparent or white
  background.

The model is used if both exist. With neither, the hero is typographic.
