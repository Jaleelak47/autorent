# Design Brief

**Theme:** Light mode (dark mode available). Premium automotive e-commerce with subtle metallic accents and professional trust signals.

**Tone & Purpose:** Clean, confident marketplace for browsing and renting vehicles. Availability is the hero signal — unavailable cars get a bold red overlay with "Not Available" text. Admin-only inventory management.

**Differentiation:** The unavailable overlay is the signature — semi-transparent red badge centered on car photos with clear, legible text. This makes rental status immediately obvious without degrading the image.

## Palette

| Token | Light OKLCH | Dark OKLCH | Role |
|-------|------------|-----------|------|
| Primary | 0.5 0.12 258 | 0.75 0.15 258 | Navigation, CTA buttons, trust signal (professional blue) |
| Accent | 0.6 0.15 60 | 0.72 0.18 60 | Premium detail, booking button, hover states (warm bronze) |
| Destructive | 0.55 0.22 25 | 0.65 0.19 22 | "Not Available" overlay, error states (automotive red) |
| Background | 0.97 0 0 | 0.12 0 0 | Page background (off-white light, near-black dark) |
| Foreground | 0.18 0 0 | 0.93 0 0 | Text, primary contrast (charcoal light, near-white dark) |
| Card | 0.99 0 0 | 0.16 0 0 | Product cards, elevated containers |
| Border | 0.88 0.02 258 | 0.25 0.02 258 | Subtle lines, card separators (blue-tinted neutral) |
| Muted | 0.92 0 0 | 0.2 0 0 | Secondary text, disabled states |

## Typography

| Layer | Font | Usage |
|-------|------|-------|
| Display | General Sans (geometric, modern) | Page titles, car names, admin headers |
| Body | DM Sans (refined, readable) | Description, price, rental details, UI text |
| Mono | Geist Mono (technical) | Price values, spec tags, admin data |

## Structural Zones

| Zone | Treatment | Purpose |
|------|-----------|---------|
| Header | Elevated white/dark card with blue bottom border, soft shadow | Branding, navigation, admin login link |
| Product Grid | Responsive 2–4 columns on light background. Card: white with subtle border. | Browse cars, fast scanning |
| Car Card | Image (16:9 ratio), overlay zone, name/model, price/day, availability badge | Product showcase, rental signal |
| Unavailable Overlay | Red semi-transparent badge, centered on image, text: "NOT AVAILABLE" | Immediate visual signal, no ambiguity |
| Admin Panel | Table with rows for each car, action buttons (edit/delete/toggle). Card background. | Inventory management |
| Footer | Muted background, border-top, small text | Legal links, brand statement |

## Component Patterns

- **Card**: rounded-lg border, bg-card, subtle box-shadow. Hover: border color → primary, shadow deepens.
- **Button Primary**: bg-primary text-primary-foreground, rounded-md, no border. Hover: opacity-90.
- **Button Secondary**: border border-primary text-primary, bg-transparent, rounded-md. Hover: bg-primary/10.
- **Unavailable Badge**: position absolute on car image, red destructive background, centered flex, white text, rounded-sm, backdrop blur.
- **Input**: bg-input border-border rounded-md, focus: ring-2 ring-primary. Placeholder: text-muted-foreground.
- **Admin Button**: compact, icon + label, hover: bg-secondary.

## Spacing & Rhythm

- Container: 2rem padding (responsive down to 1rem on mobile)
- Grid gap: 1.5rem between cards
- Card internal padding: 1rem
- Section gaps: 2rem vertical
- Text hierarchy: tight line-height (1.2–1.4) for display, normal (1.5–1.6) for body

## Motion

- Hover transitions: smooth 0.2s cubic-bezier(0.4, 0, 0.2, 1) on border, shadow, opacity
- Page transitions: fade 0.15s (admin login, car detail)
- No bouncy animations; motion is subtle and purposeful

## Anti-Patterns Avoided

- No purple gradients, no generic "tech blue," no rainbow palettes
- No full-page blur or glassmorphism (only subtle backdrop-filter on unavailable badge)
- No scattered animations without choreography
- No uniform rounded corners (vary sm, md, lg intentionally)
- No raw color literals; all tokens via CSS variables or Tailwind semantic classes

## Constraints

- Fonts: General Sans (display), DM Sans (body), Geist Mono (technical data)
- Max content width: 1400px (container-2xl)
- Mobile-first responsive design: sm, md, lg breakpoints
- Accessibility: AA+ contrast on all foreground-on-background pairs
- Dark mode: intentional, not inverted lightness—tuned for readability and hierarchy
