# DESIGN.md — L'ATALANTE

## Aesthetic lane
**Cinematic image-led fashion house.** Reference: a Saint Laurent / Jacquemus campaign crossed with an A24 film title sequence. Black-drenched, photograph-led. NOT the editorial-typographic monochrome-no-imagery lane — imagery carries the design here.

## Color — strategy: Drenched (black) + two signals
Identity colors are committed (logo + brand), so identity-preservation wins over greenfield palette rules.

| Token | Value | Role |
|-------|-------|------|
| `--bg` | `#0A0A0C` | Near-black canvas (the night) |
| `--bg-2` | `#101015` | Raised surface |
| `--ink` | `#ECE7DB` | Warm off-white body text (≥4.5:1 on bg) |
| `--linen` | `#E9E2CF` | Headlines / highlights |
| `--muted` | `#9A958C` | Secondary text |
| `--gold` | `#E8A707` | Primary signal — logo, emphasis, CTA |
| `--gold-deep` | `#9A6F06` | Gold gradient end / pressed |
| `--blue` | `#2D5BFF` | "El Destello" — the electric-blue signal |
| `--line` | `rgba(233,226,207,.12)` | Hairline separators |

Gold and blue are *signals*, used sparingly against the black. They never compete in the same eyeline except in the hero glow.

## Typography
- **Display:** `Bodoni Moda` (didone) — matches the logo's high-contrast letterforms. Identity-preserving, not a reflex pick.
- **Body / UI:** `Archivo` — neo-grotesque with character; pairs on the serif↔sans contrast axis.
- Display letter-spacing floor respected: `-0.02em` (never below -0.04em).
- Fluid `clamp()` scale, ratio ≈1.3. Light-on-dark → generous line-height (1.6–1.7 body).
- Labels: Archivo 500, uppercase, `letter-spacing: .28em` — used deliberately and sparingly, NOT as an eyebrow on every section.

## Layout
- Full-bleed cinematic hero; the photograph is the design.
- Image-led alternating sections (text ↔ image), asymmetric.
- Lookbook: responsive grid `repeat(auto-fit, minmax(240px,1fr))`, varied row spans for rhythm.
- Fluid spacing with `clamp()`. Generous separations between movements, tight groupings within.

## Motion
- Lenis smooth scroll.
- Framer Motion reveals: fade + 24px rise, eased `ease-out` (no bounce), staggered per group, enhancing an already-visible default (no visibility gating).
- Hero: slow image scale/parallax + a breathing electric-blue glow ("el destello").
- Full `prefers-reduced-motion: reduce` fallback (instant, no transform).

## Components
Nav (transparent → solid-on-scroll), Hero, Manifesto, ThePiece (El Destello), Craft (El Oficio), Lookbook, Waitlist (email capture with validation + states), Footer. Routes: `/`, `/historia`, `/lista-de-espera`.

## Bans honored (impeccable)
No side-stripe borders · no gradient text · no default glassmorphism · no hero-metric template · no identical card grids · no eyebrow/numbered marker on every section · card radius ≤16px · no 1px-border + wide-shadow combo · display tracking ≥ -0.04em.
