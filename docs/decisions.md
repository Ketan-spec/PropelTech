# Architecture Decision Records (ADRs) — PropelTech

## ADR-001: Client-Side State Router vs External Routing Library
- **Status**: Accepted
- **Context**: The web application requires instant, responsive page switches across 7 primary corporate views and deep project inspection views without breaking AI Studio iframe or preview environments.
- **Decision**: Implemented a lightweight hash/history state router with URL sync, window scroll-reset, and popstate listeners.
- **Consequences**: Zero external heavy router dependencies; 100% reliable previewing in embedded environments.

## ADR-002: Decoupled Structured Data Architecture
- **Status**: Accepted
- **Context**: PropelTech is actively iterating on technical concepts, solutions, and engineering milestones. Data must be maintainable by future developers without rewriting JSX layout code.
- **Decision**: Created strictly typed schema definitions in `src/types.ts` and separate data files in `src/data/` for solutions, industries, projects, and technologies.
- **Consequences**: Adding, removing, or transitioning a project from `CONCEPT` to `PROTOTYPE` requires only a single data object update.

## ADR-003: Zero-Hallucination Visual & Copy Guidelines
- **Status**: Accepted
- **Context**: As an emerging company, inventing customer logos, fabricated testimonials, or unverified test metrics would critically damage commercial credibility.
- **Decision**: Mandated explicit status badges (`CONCEPT`, `R&D`, `DEVELOPMENT`), labeled potential applications vs live deployments, and used transparent placeholder blocks.
- **Consequences**: The website projects authentic engineering capability and future potential while preserving uncompromised integrity.

## ADR-004: Light Minimal Industrial Design System
- **Status**: Accepted
- **Context**: Industrial technology platforms must look serious, precise, and engineered—differentiating clearly from generic consumer SaaS or dark gaming websites.
- **Decision**: Selected a clean off-white palette (`#FAFAFB`) paired with deep charcoal typography (`#0F141C`), precision blue/amber accents, monospace metadata tags, and CAD grid lines.
- **Consequences**: A distinctive visual identity aligned with industry leaders like Boston Dynamics and KUKA.
