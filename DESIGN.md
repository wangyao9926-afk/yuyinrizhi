# DESIGN.md

> A cinematic black canvas where typography, spacing, and motion make a voice-first product feel immediate and calm.

## 1. Visual Theme & Atmosphere

**Style**: Dark Minimal Editorial  
**Keywords**: pure black, quiet confidence, oversized serif, glass navigation, restrained motion, Apple-like precision  
**Interaction level**: L2 globally with one focused L3 scroll-story — smooth scrolling, deliberate entrance motion, hover/focus feedback, scroll-aware navigation, and a single pinned Features narrative.

The experience starts with a completely black viewport and a single centered statement, then rolls into a large soft-white rounded feature stage based on the supplied Novu reference video. Visual hierarchy comes from scale, typography, and negative space rather than gradients or ornamental graphics. The navigation floats above the page as a compact translucent glass capsule and switches to black-on-white when the light stage is active.

## 2. Color Palette & Roles

```css
:root {
  --color-background: #000000;
  --color-background-rgb: 0, 0, 0;
  --color-surface: #0a0a0a;
  --color-surface-rgb: 10, 10, 10;
  --color-text: #ffffff;
  --color-text-rgb: 255, 255, 255;
  --color-text-muted: #a3a3a3;
  --color-text-muted-rgb: 163, 163, 163;
  --color-border: #292929;
  --color-border-rgb: 41, 41, 41;
  --color-button: #ffffff;
  --color-button-rgb: 255, 255, 255;
  --color-button-text: #000000;
  --color-button-text-rgb: 0, 0, 0;
  --color-focus: #d4d4d4;
  --color-focus-rgb: 212, 212, 212;
  --color-light-background: #f8f8f6;
  --color-light-background-rgb: 248, 248, 246;
  --color-light-text: #111111;
  --color-light-text-rgb: 17, 17, 17;
  --color-light-muted: #7a7a78;
  --color-light-muted-rgb: 122, 122, 120;
  --color-accent-lime: #dfff5b;
  --color-accent-lime-rgb: 223, 255, 91;
  --color-accent-violet: #9f8cff;
  --color-accent-violet-rgb: 159, 140, 255;
  --color-accent-cyan: #69e6ff;
  --color-accent-cyan-rgb: 105, 230, 255;
  --color-accent-amber: #ffbf69;
  --color-accent-amber-rgb: 255, 191, 105;
}
```

- `background`: the uninterrupted page canvas.
- `surface`: subtle raised or expanded mobile-navigation surfaces.
- `text`: primary headlines, navigation, and high-emphasis copy.
- `text-muted`: supporting copy and lower-priority labels.
- `border`: translucent glass edges and quiet dividers.
- `button` / `button-text`: the high-contrast primary call to action.
- `focus`: accessible keyboard focus rings.

No semantic state colors are introduced in phase one because the surface contains no success, warning, or destructive actions.

## 3. Typography Rules

```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Lora:ital,wght@0,400;0,500;1,400&display=swap');

:root {
  --font-sans: 'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  --font-display: 'Lora', Georgia, 'Times New Roman', serif;
}
```

| Role | Family | Size | Weight | Line height | Tracking |
|---|---|---:|---:|---:|---:|
| Hero H1 | Lora | `clamp(4rem, 9.2vw, 9rem)` | 400 | 0.94 | -0.055em |
| Body lead | Inter | `clamp(1rem, 1.35vw, 1.25rem)` | 400 | 1.65 | -0.015em |
| Navigation | Inter | 0.875rem | 500 | 1 | -0.01em |
| Brand | Inter | 1.25rem | 700 | 1 | -0.04em |
| Button | Inter | 0.875rem | 600 | 1 | -0.01em |

The H1 remains solid white. Per the decoration decision rules, this minimalist direction deliberately avoids gradient text and text shadows. Body copy receives no decorative effects. Avoid geometric display fonts, monospaced headings, faux bold serif text, and letterspaced all-caps body copy.

## 4. Component Stylings

### Glass Navbar

```css
.navbar-shell {
  background: rgba(var(--color-background-rgb), 0.62);
  border: 1px solid rgba(var(--color-text-rgb), 0.1);
  backdrop-filter: blur(14px);
}
.nav-link:hover { color: var(--color-text); }
.nav-link:active { opacity: 0.72; }
.nav-link:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 6px; }
.nav-link[aria-disabled='true'] { opacity: 0.38; pointer-events: none; }
```

The desktop navigation is a centered fixed capsule. On mobile, secondary links collapse behind a 44×44 menu control and open in a compact glass panel.

### Primary CTA

```css
.button-primary {
  color: var(--color-button-text);
  background: var(--color-button);
  border: 1px solid var(--color-button);
}
.button-primary:hover { transform: translateY(-2px); }
.button-primary:active { transform: translateY(0) scale(0.98); }
.button-primary:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 4px; }
.button-primary:disabled { opacity: 0.42; cursor: not-allowed; transform: none; }
```

### Secondary / Icon Controls

```css
.button-ghost { color: var(--color-text); background: transparent; border: 1px solid transparent; }
.button-ghost:hover { background: rgba(var(--color-text-rgb), 0.08); }
.button-ghost:active { background: rgba(var(--color-text-rgb), 0.12); }
.button-ghost:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 3px; }
.button-ghost:disabled { opacity: 0.38; cursor: not-allowed; }
```

### Links and Future Cards

Text links transition from muted to white and gain an offset underline on hover. Future content cards use `surface`, a one-pixel `border`, 24–32px radii, and no heavy glow. Every interactive card must include default, hover, active, focus-visible, and disabled states before use.

### Light Feature Stage

The second screen is a soft-white `100svh` pinned stage with a rounded 42px top edge. One authentic Novu phone asset remains centered while four compact text scenes occupy the surrounding corners. Only one scene is fully visible at a time. The phone may dim via a separate overlay; the image itself is never animated with a blur filter.

### Horizontal Highlight Gallery

The stage releases into a five-card horizontal gallery on the same light canvas. Three cards are visible per desktop viewport. Cards mix full-bleed photography and light product demonstrations, all using authentic Novu source assets. A paired arrow control moves between the first three and final three cards; disabled arrows remain visible at reduced opacity.

## 5. Layout Principles

- Viewport: full-width black canvas; hero minimum height is 100svh.
- Main container: `min(100% - 48px, 1280px)` desktop; `100% - 32px` mobile.
- Hero reading width: headline ≤ 1180px; supporting copy ≤ 680px.
- Grid: 12 columns desktop, 6 tablet, 4 mobile.
- Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128px.
- Navbar safe area: 24px desktop, 16px mobile, including `env(safe-area-inset-top)`.
- Hero vertical rhythm: navbar clearance → title 32px → description 32px → CTA.
- Text is optically centered; line breaks are intentional and may collapse on narrow screens.

## 6. Depth & Elevation

```css
:root {
  --shadow-navbar: 0 18px 60px rgba(var(--color-background-rgb), 0.45);
  --shadow-button: 0 12px 34px rgba(var(--color-text-rgb), 0.14);
  --shadow-button-hover: 0 16px 42px rgba(var(--color-text-rgb), 0.22);
}
```

Depth is scarce and functional. The navbar shadow separates glass from content; the CTA shadow signals clickability. Hero typography receives no shadow. Moving elements never use `filter: blur()`.

## 7. Animation & Interaction

**Dependencies**: Lenis, GSAP, `@gsap/react`, and GSAP ScrollTrigger.  
**Motion curve**: `cubic-bezier(0.16, 1, 0.3, 1)` / GSAP `power3.out`.

- Global scroll: Lenis `duration: 1.1`, wheel multiplier `0.9`, synchronized with GSAP ticker and ScrollTrigger.
- Navbar entrance: opacity 0 → 1 and y -16 → 0 over 0.8s.
- Hero headline: each authored line enters from y 30px and opacity 0 with a 0.12s stagger; duration 1.15s.
- Supporting copy: y 18px and opacity 0 after the title.
- CTA: y 14px, opacity 0, and scale 0.98 after the supporting copy.
- Hover: CTA rises 2px; links brighten; brand opacity softens slightly.
- Scroll state: after 24px, navbar glass opacity and border contrast increase subtly.
- Anchor navigation: Lenis scrolls to section anchors with navbar offset.
- Features pin-scrub: on desktop, the light stage pins for approximately 2600px. Four text scenes cross-fade and translate vertically at normalized progress ranges 0–0.22, 0.24–0.43, 0.47–0.65, and 0.70–1. The phone stays centered, moves no more than 10px, and alternates between clear and dimmed states with an overlay.
- Navbar theme: entering the light stage switches brand, links, glass capsule, and CTA to the reference video's black-on-white treatment; scrolling back to the hero restores the dark treatment.
- Highlight gallery: cards reveal together after the pinned stage. Arrow navigation uses native smooth horizontal scrolling, moves to exact start/end positions, and respects keyboard focus and disabled states.

```css
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

When reduced motion is requested, Lenis smooth-wheel behavior is disabled and GSAP immediately sets all entrance targets to their final state.

## 8. Do's and Don'ts

### Do

1. Keep the page background exactly pure black.
2. Use solid white for the editorial headline and primary CTA.
3. Preserve generous negative space around the hero statement.
4. Keep glass blur at or below 14px.
5. Animate only opacity and transforms for entrance sequences.
6. Provide keyboard focus, active, hover, and disabled states.
7. Respect safe areas, reduced motion, and touch targets.
8. Keep the first-view animation complete within roughly two seconds.

### Don't

1. Do not add gradients, neon glows, particles, or noisy textures in phase one.
2. Do not use blur filters on moving text or buttons.
3. Do not exceed two font families.
4. Do not make the navbar a full-width opaque rectangle.
5. Do not let decorative motion delay interaction.
6. Do not use hard-coded colors outside the root token block.
7. Do not hide focus outlines without an accessible replacement.
8. Do not enable Lenis for users requesting reduced motion.
9. Do not allow mobile horizontal overflow or targets below 44px.

## 9. Responsive Behavior

| Breakpoint | Behavior |
|---|---|
| ≥ 1200px | Full navigation capsule; H1 up to 9rem; hero content width 1180px. |
| 768–1199px | Reduced H1 scale; desktop links remain; container gutters 32px. |
| < 768px | Hide desktop secondary links, show menu button and expandable glass panel; 16px gutters. |
| < 600px | H1 uses 4rem–4.8rem range; CTA is at least 52px tall; controlled line breaks relax. |
| < 390px | Brand and controls tighten while maintaining 44×44 touch targets. |

Mobile uses `100svh`, `env(safe-area-inset-*)`, and `overflow-x: clip`. The hero CTA may expand to the available width but never exceed 320px. The mobile menu closes after selecting an anchor, on Escape, or when resizing to desktop.

The Features stage uses two columns from 900px upward. Below 900px it becomes a natural single-column document: headline first, then the task interface. Pinning is disabled to preserve predictable touch scrolling.
