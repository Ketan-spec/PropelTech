# Tech Stack Specification — PropelTech

## Core Architecture Overview

PropelTech's web platform is designed with a lightweight, high-performance client-side application stack prioritizing speed, type safety, modular component boundaries, and strict separation of data and presentation.

```
┌─────────────────────────────────────────────────────────────┐
│                       Client View Layer                     │
│  (React 19, Motion Transitions, Lucide Technical Symbols)   │
├─────────────────────────────────────────────────────────────┤
│                    Application State Layer                  │
│       (Hash/Browser Router, Modals, Filter Controls)        │
├─────────────────────────────────────────────────────────────┤
│                   Decoupled Content Layer                   │
│   (TypeScript Schemas: Solutions, Industries, Projects)     │
├─────────────────────────────────────────────────────────────┤
│                     Build & Tooling                         │
│             (Vite 6, TypeScript 5.8, Tailwind v4)           │
└─────────────────────────────────────────────────────────────┘
```

## 1. Frontend Core
- **Framework**: [React 19](https://react.dev/) — Functional components with hooks and clean declarative rendering.
- **Language**: [TypeScript 5.8](https://www.typescriptlang.org/) — Strict type safety for data models, props, and status enums.
- **Build Engine**: [Vite 6](https://vitejs.dev/) — Instant ES-module bundling and sub-second asset compilation.

## 2. Styling & Design Tokens
- **CSS Engine**: [Tailwind CSS v4](https://tailwindcss.com/) — Modern JIT utility framework utilizing CSS custom properties and standard `@import "tailwindcss";`.
- **Typography**: 
  - Primary UI & Display: `Plus Jakarta Sans` (weights 300, 400, 500, 600, 700, 800)
  - Monospace & Technical Data: `JetBrains Mono` (weights 400, 500, 600)
- **Visual Utilities**: Custom blueprint background grids (`bg-tech-grid`, `bg-tech-dots`), CAD coordinate pins, and crisp hairline border utilities.

## 3. Motion & Micro-Interactions
- **Library**: `motion` (`motion/react`) — Smooth route reveals, interactive hover transitions, layout animations, and technical schematic indicator pulses.

## 4. Icons & Assets
- **Icons**: `lucide-react` — Crisp, consistent industrial and engineering iconography (e.g., `Cpu`, `Layers`, `ShieldCheck`, `Activity`, `Compass`, `Sliders`, `Wrench`, `GitPullRequest`).

## 5. Deployment & Container Compatibility
- Compliant with standard Node container environments, static SPA hosting, and AI Studio Cloud Run previews on port 3000.
