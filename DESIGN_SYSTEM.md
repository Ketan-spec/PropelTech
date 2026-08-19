# Design System Specification — PropelTech

## 1. Aesthetic Archetype: Light + Minimal + Premium Industrial Technology
The PropelTech design system reflects the precision, high tolerance, and functional purity of modern robotics and advanced industrial machinery.

---

## 2. Color Palette & Tokens

### Canvas & Backgrounds
- `bg-primary`: `#FFFFFF` (Pure white for focal containers & hero cards)
- `bg-secondary`: `#FAFAFB` (Subtle off-white body canvas)
- `bg-tertiary`: `#F1F3F5` (Technical metadata bars & structural dividers)
- `bg-dark`: `#0F141C` (High-contrast technical dark mode accents for CAD panels)

### Typography & Neutrals
- `text-primary`: `#0F141C` (Near-black, high legibility, WCAG AAA compliant)
- `text-secondary`: `#475569` (Slate gray for technical descriptions)
- `text-muted`: `#94A3B8` (Light slate for captions, units, and timestamps)

### Industrial Accents
- `accent-cobalt`: `#0284C7` (Engineering precision blue)
- `accent-cobalt-hover`: `#0369A1` (Active hover state)
- `accent-amber`: `#EA580C` (Industrial safety amber for indicators and active status)
- `accent-emerald`: `#10B981` (Operational readiness / system online status)

### Borders & Dividers
- `border-subtle`: `#E2E8F0` (Hairline 1px border for cards and grids)
- `border-medium`: `#CBD5E1` (Active outline and control borders)
- `border-dark`: `#1E2430` (CAD viewport framing)

---

## 3. Typography Hierarchy

| Level | Font Family | Size / Leading | Weight | Tracking | Usage |
|---|---|---|---|---|---|
| **Display / H1** | Plus Jakarta Sans | `text-4xl` to `text-6xl` (`2.5rem` - `3.75rem`) | 700 / 800 | `-0.025em` | Page & Hero Headlines |
| **H2** | Plus Jakarta Sans | `text-2xl` to `text-3xl` (`1.5rem` - `1.875rem`) | 600 / 700 | `-0.02em` | Section Titles |
| **H3** | Plus Jakarta Sans | `text-xl` (`1.25rem`) | 600 | `-0.01em` | Card & Capability Titles |
| **Body Large** | Plus Jakarta Sans | `text-lg` (`1.125rem`, `1.6`) | 400 | Normal | Hero & Intro Subtext |
| **Body Regular**| Plus Jakarta Sans | `text-base` (`1rem`, `1.6`) | 400 / 500 | Normal | Content paragraphs |
| **Mono Meta** | JetBrains Mono | `text-xs` to `text-sm` (`0.75rem` - `0.875rem`)| 500 / 600 | `+0.05em` | Badges, coordinates, statuses |

---

## 4. Spacing & Rhythm
- Base Unit: `4px` / `8px`
- Section Padding: `py-16 sm:py-24 lg:py-32`
- Container Max Width: `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`
- Button Padding: `px-6 py-3` (Standard), `px-4 py-2` (Compact)

---

## 5. UI Components

### Buttons
- **Primary**: Solid near-black background (`bg-[#0F141C] text-white hover:bg-[#1E2430]`) with sharp 4px or 6px radius.
- **Secondary / Outline**: Clean 1px border (`border border-[#CBD5E1] hover:border-[#0F141C] bg-white text-[#0F141C]`).
- **Accent**: Precision Cobalt (`bg-[#0284C7] text-white hover:bg-[#0369A1]`).

### Status Badges
Monospace pills with uppercase labels and pulse indicators:
- `CONCEPT`: Gray badge (`bg-slate-100 text-slate-700 border-slate-300`)
- `R&D`: Blue badge (`bg-sky-50 text-sky-700 border-sky-300`)
- `DEVELOPMENT`: Amber badge (`bg-amber-50 text-amber-800 border-amber-300`)
- `PROTOTYPE`: Emerald badge (`bg-emerald-50 text-emerald-800 border-emerald-300`)
- `COMING SOON`: Purple/Indigo badge (`bg-indigo-50 text-indigo-800 border-indigo-300`)

---

## 6. Grid & CAD Schematic Patterns
- Subtle 32px blueprint grid pattern (`bg-tech-grid`)
- Crosshair corner indicators (`+`) at container intersections
- Precision technical measurement markers (`// SPEC.01`, `AXIS-Z [3000mm]`)
