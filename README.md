# Shoneel Portfolio

Modern senior software engineering portfolio built with React 19, Vite, TypeScript, Tailwind CSS, GSAP, Lenis, and React Three Fiber.

## Tech Stack
- React 19
- Vite
- TypeScript
- Tailwind CSS
- GSAP + ScrollTrigger
- Lenis
- Three.js + React Three Fiber + Drei
- EmailJS
- Vitest + React Testing Library
- ESLint + Prettier

## Project Structure
- `src/App.tsx` - page composition and section orchestration
- `src/components/` - header, 3D hero scene, and contact form
- `src/content.ts` - portfolio content and reusable data
- `src/assets/` - photographs, project images, and resume PDF
- `src/index.css` - Tailwind import plus global design tokens

## Development
```bash
npm install
npm run dev
```

## Quality Checks
```bash
npm run lint
npm run test:run
npm run build
```

## Deployment (Vercel)

This app is **not** at the repository root — the repo root holds `graphify-out/`
and `build.md`, and the npm project lives in `portfolio-project/`.

In the Vercel project settings, under **Build and Deployment**:

| Setting | Value |
| --- | --- |
| Root Directory | `portfolio-project` |
| Framework Preset | Vite (auto-detected) |
| Build Command | `npm run build` |
| Output Directory | `dist` |

`vercel.json` lives inside `portfolio-project/` rather than at the repo root:
Vercel resolves it relative to the Root Directory and cannot read files above
it, so a root-level config would be ignored.

Set these three [environment variables](https://vercel.com/docs/environment-variables)
for Production (and Preview, if you want the form live there):

```
VITE_EMAILJS_SERVICE_ID
VITE_EMAILJS_TEMPLATE_ID
VITE_EMAILJS_PUBLIC_KEY
```

They are inlined at build time by Vite, so changing them requires a redeploy.
Without them the contact form degrades rather than sending. Note that any
`VITE_`-prefixed variable is embedded in the client bundle and is therefore
public — the EmailJS public key is designed for this, but never put a secret
behind a `VITE_` prefix.

Node.js: `engines.node` is `>=20.0.0`, which Vercel resolves to its latest
available major (currently 24.x).

## Notes
- The contact form uses EmailJS when `VITE_EMAILJS_SERVICE_ID`,
  `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY` are present in
  `.env.local`.
- The existing photos and branding are preserved and reframed in a more senior, enterprise-focused presentation.
- The hero network scene is lazy-loaded to keep the main bundle lighter.
