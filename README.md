# Ayaan Khan — Premium Portfolio

A dark, luxury developer portfolio built as a single-page web experience. Designed with Apple / Linear minimalism, modern brutalism accents, glassmorphism, and smooth scroll-driven animations.

## Tech Stack

- **Framework:** React 19 + TanStack Start (file-based routing)
- **Build Tool:** Vite 8
- **Styling:** Tailwind CSS v4
- **Animation:** Framer Motion, GSAP/ScrollTrigger, Lenis smooth scroll
- **UI Components:** shadcn/ui + Radix primitives
- **Icons:** Lucide React + React Icons
- **Language:** TypeScript 5

## Sections Included

- Premium page loader
- Hero with muted autoplay video reel + sound toggle
- Trust bar marquee
- About timeline
- Numbers / metrics
- Services
- Tech arsenal
- Process
- Case studies (Suds On Stone, Houston Solar & Security Film, Tawazon CPA)
- Gallery
- Testimonials
- Success metrics
- Work experience
- FAQ
- Contact CTA
- Luxury footer

## Prerequisites

- [Bun](https://bun.sh/) (recommended) or Node.js 20+
- Git

## Getting Started

1. **Install dependencies**

   ```bash
   bun install
   ```

   Or with npm:

   ```bash
   npm install
   ```

2. **Run the development server**

   ```bash
   bun dev
   ```

   Or:

   ```bash
   npm run dev
   ```

   The app will be available at `http://localhost:8080`.

3. **Build for production**

   ```bash
   bun run build
   ```

   Or:

   ```bash
   npm run build
   ```

4. **Preview the production build**

   ```bash
   bun run preview
   ```

   Or:

   ```bash
   npm run preview
   ```

## Available Scripts

| Script | Description |
| --- | --- |
| `dev` | Start the Vite dev server |
| `build` | Build the production bundle |
| `build:dev` | Build in development mode |
| `preview` | Preview the production build locally |
| `lint` | Run ESLint |
| `format` | Format code with Prettier |

## Project Structure

```text
src/
  components/portfolio/   # All portfolio sections and effects
  routes/                 # TanStack Start file-based routes
  styles.css              # Global design tokens and Tailwind imports
  router.tsx              # Router bootstrap
  start.ts                # Start middleware
public/                   # Static assets
vite.config.ts            # Vite configuration
```

## Customization Notes

- Brand colors and typography are defined in `src/styles.css`.
- Personal copy, timeline, and contact details live in `src/components/portfolio/Sections.tsx`.
- Hero video and case-study images are referenced from `src/assets/`.
- Metadata (title, description, OG tags) is set in `src/routes/__root.tsx` and `src/routes/index.tsx`.

## Browser Autoplay Note

Browsers block unmuted autoplay until the user interacts with the page. The hero video starts muted and a sound toggle is provided in the bottom-right of the video area.

## License

Private — for Ayaan Khan's personal use.
