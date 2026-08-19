# Architecture Specification — PropelTech

## 1. Directory Structure
```
/src
├── components/
│   ├── Button.tsx                 # High-contrast industrial button primitives
│   ├── CADVisualizer.tsx          # Interactive animated technical schematic & CAD canvas
│   ├── CTASection.tsx             # Global "Have an Industrial Challenge?" CTA banner
│   ├── Footer.tsx                 # Corporate footer with disclaimers and navigation
│   ├── Layout.tsx                 # App layout wrapper with persistent header/footer
│   ├── Navbar.tsx                 # Minimal sticky navigation with mobile drawer
│   ├── PageHero.tsx               # Reusable structured page hero with technical breadcrumbs
│   ├── ProjectCard.tsx            # Project showcase card with status badge and metadata
│   ├── ProjectDetailModal.tsx     # Comprehensive project technical detail inspector
│   ├── SectionHeading.tsx         # Standardized section title with category marker
│   └── StatusBadge.tsx            # Monospace status badges (CONCEPT, R&D, etc.)
├── data/
│   ├── industries.ts              # Industry sectors, challenges, potential applications
│   ├── projects.ts                # Development projects with architecture, specs, milestones
│   ├── solutions.ts               # Core lifting, handling, robotics, and automation solutions
│   └── technology.ts              # Mechanical, robotics, automation, control & safety pillars
├── pages/
│   ├── AboutPage.tsx              # Who We Are, Mission, Vision, Principles
│   ├── ContactPage.tsx            # Enterprise B2B inquiry form & communication channels
│   ├── HomePage.tsx               # Dynamic homepage with capabilities, sectors & R&D preview
│   ├── IndustriesPage.tsx         # In-depth sector analysis (Automotive, Manufacturing, etc.)
│   ├── ProjectsPage.tsx           # Full development portfolio with filterable status matrix
│   ├── SolutionsPage.tsx          # Deep dive into industrial lifting & robotics categories
│   └── TechnologyPage.tsx         # Engineering pillars & interactive control loop visualizer
├── types.ts                       # Shared TypeScript interfaces
├── App.tsx                        # Client-side router and state orchestration
├── main.tsx                       # Entry point
└── index.css                      # Global Tailwind v4 styles & blueprint grids
```

## 2. State & Routing Strategy
- **Routing**: Single Page Application (SPA) state driven by hash/path navigation (`#home`, `#solutions`, `#industries`, `#technology`, `#projects`, `#about`, `#contact`, `#project/:id`), supporting deep links, browser back/forward buttons, and instant zero-latency transitions.
- **State Management**:
  - Active page state with automatic scroll-to-top on route change.
  - Active project detail selection for deep engineering inspections.
  - Status filter toggles on project portfolios.
  - Contact form state with field validations, submission confirmations, and preset solution auto-selection.
