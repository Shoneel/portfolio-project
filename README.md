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

## Notes
- The contact form uses EmailJS when `VITE_EMAILJS_SERVICE_ID`,
  `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY` are present in
  `.env.local`.
- The existing photos and branding are preserved and reframed in a more senior, enterprise-focused presentation.
- The hero network scene is lazy-loaded to keep the main bundle lighter.
