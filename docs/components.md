# Component Specifications & Catalog — PropelTech

## Core Primitives

### 1. `Button`
```typescript
interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'accent' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  onClick?: () => void;
  icon?: ReactNode;
  iconPosition?: 'left' | 'right';
  className?: string;
  disabled?: boolean;
  children: ReactNode;
}
```
High-contrast button with 4px or 6px radius, hover states, and smooth motion feedback.

### 2. `StatusBadge`
```typescript
interface StatusBadgeProps {
  status: 'CONCEPT' | 'R&D' | 'DEVELOPMENT' | 'PROTOTYPE' | 'COMING SOON';
  size?: 'sm' | 'md';
}
```
Monospace pill tag with an animated pulse indicator dot and color-coded status styling.

### 3. `SectionHeading`
```typescript
interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  badge?: string;
}
```
Standardized section header featuring clean typography, optional category tag, and subtle hairline border divider.

### 4. `PageHero`
```typescript
interface PageHeroProps {
  category?: string;
  title: string;
  highlightedTitle?: string;
  description: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  badge?: string;
  coordinates?: string;
}
```
Reusable top-of-page hero container with technical breadcrumb metadata and coordinate tags.

### 5. `ProjectCard`
```typescript
interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}
```
Interactive engineering project showcase card with status badge, technical parameters, and expandable detail trigger.

### 6. `ProjectDetailModal`
```typescript
interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}
```
Comprehensive project viewer detailing Overview, Industrial Challenge, Engineering Approach, System Architecture, Technology Stack, and Development Roadmap.

### 7. `CADVisualizer`
Interactive React + SVG kinematic simulation displaying dynamic lifting gantry, load trajectory calculation, and real-time parameter telemetry.
