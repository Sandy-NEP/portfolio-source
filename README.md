# Sandesh Ghimire — Portfolio

A Next.js App Router & TypeScript portfolio featuring interactive WebGL2 visual effects (`ParticleRays`, `GlowCursor`, `LiquidDrag`) and a live theme system.

## Features

- **Next.js App Router + TypeScript** with clean separation of routes, UI components, WebGL effects, theme context, and data.
- **Default Pure White Landing Rays**: Starts in dark mode with white light (`#ffffff`) and white particles (`#ffffff`) on the landing page.
- **Theme Switcher**: Toggle Dark/Light mode and switch between ray & accent color themes (`Pure White`, `Cosmic Violet`, `Arctic Cyan`, `Solar Ember`, `Emerald Mist`) with `localStorage` persistence.
- **Interactive WebGL2 Effects**:
  - `ParticleRays`: Volumetric light beams and interactive dust particles.
  - `GlowCursor`: Fluid dynamics cursor glow trail with bloom on the About page.
  - `LiquidDrag`: Scroll-synchronized and draggable liquid-distortion project carousel on the Work page.

## Structure

```text
src/
├── app/                # Next.js App Router pages (/, /about, /work, /contact)
├── components/
│   ├── effects/        # WebGL2 components (ParticleRays, GlowCursor, LiquidDrag)
│   ├── layout/         # Floating glass Navbar & theme controls
│   └── sections/       # Page section components
├── context/            # ThemeContext (mode & color preset state)
├── data/               # Portfolio content & theme presets
└── types/              # Shared TypeScript interfaces
```

## Scripts

```bash
pnpm dev        # Start development server
pnpm build      # Build for production
pnpm start      # Start production server
pnpm typecheck  # Run TypeScript check
```
