---
name: Support to Lead
description: Warm architectural linen editorial care website pairing trusted civic cobalt and marigold accents with accessible Easy Read modes.
colors:
  primary: "#0A3679"
  primary-deep: "#061A3A"
  accent-marigold: "#D97706"
  accent-marigold-soft: "#FEF3C7"
  canvas-linen: "#FBF9F5"
  surface-paper: "#FFFFFF"
  surface-tinted: "#F4EFE6"
  ink-slate: "#161E2E"
  ink-muted: "#475266"
  semantic-success: "#047857"
  semantic-destructive: "#B91C1C"
typography:
  display:
    fontFamily: "Outfit, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Outfit, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Outfit, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Plus Jakarta Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  label:
    fontFamily: "Plus Jakarta Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0em"
rounded:
  sm: "0.5rem"
  md: "0.625rem"
  lg: "0.75rem"
  xl: "1rem"
  2xl: "1.625rem"
spacing:
  xs: "0.5rem"
  sm: "0.75rem"
  md: "1rem"
  lg: "1.5rem"
  xl: "2rem"
  2xl: "3rem"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface-paper}"
    rounded: "{rounded.sm}"
    padding: "0.5rem 1rem"
    height: "2.5rem"
  button-primary-hover:
    backgroundColor: "{colors.primary-deep}"
  button-amber:
    backgroundColor: "{colors.accent-marigold-soft}"
    textColor: "{colors.ink-slate}"
    rounded: "{rounded.sm}"
    padding: "0.5rem 1rem"
  button-secondary:
    backgroundColor: "{colors.surface-tinted}"
    textColor: "{colors.ink-slate}"
    rounded: "{rounded.sm}"
    padding: "0.5rem 1rem"
  card-surface:
    backgroundColor: "{colors.surface-paper}"
    textColor: "{colors.ink-slate}"
    rounded: "{rounded.xl}"
    padding: "1.5rem"
  input-field:
    backgroundColor: "{colors.canvas-linen}"
    textColor: "{colors.ink-slate}"
    rounded: "{rounded.sm}"
    padding: "0.5rem 0.875rem"
    height: "2.5rem"
---

# Design System: Support to Lead

## Overview

**Creative North Star: "The Warm Civic Sanctuary"**

Support to Lead's visual language balances approachable domestic warmth with the clinical reliability expected of a CQC Good-rated adult social care provider. Rather than sterile hospital white or generic SaaS gradients, the interface rests on an alternating rhythm of warm architectural linen (`#FBF9F5`) and crisp paper white (`#FFFFFF`), anchored by deep civic cobalt (`#0A3679`) and warm marigold (`#D97706`) highlights for high-intent accessibility controls and calls to action.

Every layout choice prioritises effortless reading for diverse abilities: generous line heights, clear typographic hierarchy, real community photography presented in an unhurried editorial showcase, and instant mode switching between standard view, Easy Read, enlarged typography, and high-contrast tokens.

**Key Characteristics:**
- Warm architectural linen (`#FBF9F5`) and tinted stone (`#F4EFE6`) alternated with clean white paper surfaces.
- Trusted civic cobalt (`#0A3679` / `#061A3A`) reserved for primary navigation focus, CTAs, and footer authority.
- Single-elevation surfaces separated by crisp hairline borders (`rgba(22, 30, 46, 0.12)`) rather than heavy drop shadows.
- Full-bleed community photography paired with clean tabular numerals (`Plus Jakarta Sans`) for phone numbers, metrics, and regulatory IDs.

## Colors

The palette anchors neutral warm paper tones with civic cobalt authority and warm marigold accents strictly at decision points.

### Primary
- **Civic Cobalt** (`#0A3679`): Primary brand action colour used for main CTA buttons, active navigation tabs, links, and active slider indicators.
- **Midnight Cobalt** (`#061A3A`): Top utility bar canvas, dark footer background, hover state for primary buttons, and measured photography contrast scrims.

### Secondary
- **Warm Marigold** (`#D97706`): Warm accent used for active accessibility states (Easy Read / Contrast ON), star ratings, and key focus highlights on dark cobalt surfaces.
- **Marigold Tint** (`#FEF3C7`): Soft fill for interactive selection highlights, Easy Read focus banners, and subtle secondary accents.

### Neutral
- **Architectural Linen** (`#FBF9F5`): Dominant page canvas background across showcase and editorial sections.
- **Paper White** (`#FFFFFF`): Elevated primary card surfaces, navigation header, modals, and partner showcase backdrops.
- **Warm Tinted Surface** (`#F4EFE6`): Secondary surface containers, table headers, left mission showcase panels, and nested callout blocks.
- **Deep Ink Slate** (`#161E2E`): Primary heading and body foreground text (`>14:1` contrast against linen and white).
- **Muted Slate** (`#475266`): Secondary descriptions, captions, and form helper text (`>7:1` contrast on white/linen).

### Named Rules
**The 10% Cobalt Accent Rule.** Civic cobalt and marigold never tint large content areas unnecessarily; the 60% neutral linen/white canvas lets human photography and clean typography breathe while keeping CTAs unmistakable.

**The Single-Theme Contrast Rule.** Every interactive foreground/background pair maintains WCAG AA (`>= 4.5:1`) at default settings and escalates via pure token overrides (`high-contrast`) without distorting photography filters.

## Typography

**Display Font:** `Outfit` (fallback: `ui-sans-serif, system-ui, sans-serif`)
**Body Font:** `Plus Jakarta Sans` (fallback: `ui-sans-serif, system-ui, sans-serif`)
**Label/Numeric Font:** `Plus Jakarta Sans` with `tabular-nums` (fallback: `ui-sans-serif, system-ui, sans-serif`)

**Character:** `Outfit` delivers calm, open geometric warmth for headings without harsh corners, while `Plus Jakarta Sans` provides clear letterforms for multi-paragraph care plans, Easy Read sentences, phone numbers, CQC Location IDs, pay rates, and quality assurance percentages.

### Hierarchy
- **Display** (`600`, `2rem`–`3rem` / `32px`–`48px`, `1.15`): Page titles (`h1`) with tight tracking (`-0.02em`) and `text-wrap: balance`.
- **Headline** (`600`, `1.5rem`–`2.25rem` / `24px`–`36px`, `1.2`): Section titles (`h2`) leading directly with natural title case.
- **Title** (`600`, `1.125rem`–`1.25rem`, `1.35`): Card titles and modal titles (`h3` / `CardTitle`).
- **Body** (`400`–`500`, `0.875rem`–`1rem` / `14px`–`16px`, `1.6`): Care descriptions, narratives, and Easy Read bullet lists capped around `65ch`–`75ch`.
- **Label / Numeric** (`600`, `0.75rem`–`0.875rem`, tabular): Phone numbers, CQC ID `1-9038273112`, hourly pay, and survey metrics (`100%`).

### Named Rules
**The Heading Stands Alone Rule.** Major section and page headings (`h1`, `h2`) never sit under decorative uppercase kicker/eyebrow labels; the heading and supporting paragraph establish context directly.

## Layout

Content aligns inside centered `max-w-6xl` (`1152px`) or `max-w-7xl` (`1280px` for hero split) containers with horizontal padding scaling cleanly across breakpoints (`16px` mobile, `24px` tablet, `32px` desktop). Sections alternate between `.bg-paper-ruled` (`#FFFFFF` to `#FBF9F5`) and `.bg-editorial-linen` (`#FBF9F5` to `#F4EFE6`) separated by crisp `1px` bottom borders (`rgba(22, 30, 46, 0.12)`).

- **Hero Values Showcase**: Two-column asymmetric split (`44%` tinted text pane / `56%` crisp framed photo pane) locked to viewport height via GSAP ScrollTrigger.
- **Service & Value Grids**: Responsive `1` -> `2` -> `3` column grids with `24px` (`gap-6`) gutters and `24px` (`p-6`) internal card padding.

## Elevation & Depth

Cards across the interface use a **soft frosted claymorphic surface** (`backdrop-filter: blur(7px)` over `rgba(255, 255, 255, 0.5)`) paired with neutral warm-stone inner and outer depth shadows (`rgba(28, 25, 23, 0.08)`), an active Cobalt border press state, and a solid `#FFFFFF` fallback in High Contrast mode.

## Shapes

Cards and showcase frames use sculpted `26px` (`1.625rem`) outer corners paired with `12px` (`rounded-xl`) inner media containers. Interactive controls (`Button`, `Input`, `SelectTrigger`, `TabsTrigger`) use `8px` (`rounded-lg`) corners so rectangular controls stay visually distinct.

## Components

### Buttons
- **Shape:** Gently rounded rectangle (`8px` radius).
- **Primary:** Solid Civic Cobalt (`#0A3679`) with white text (`h-10`, `px-4 py-2`), transitioning smoothly to Midnight Cobalt (`#061A3A`) on hover and showing a `2px` focus ring on `:focus-visible`.
- **Secondary / Outline:** Warm Tinted (`#F4EFE6`) or Paper White (`#FFFFFF`) with `1px` hairline border and Deep Ink Slate text.
- **Amber (Accessibility Active):** Amber fill (`#FBBF24`) with dark slate ink (`#0C0A09`) for high-visibility Easy Read and Contrast active states.

### Cards / Containers
- **Corner Style:** `26px` sculpted outer radius on primary cards; `12px` (`rounded-xl`) on nested summary blocks.
- **Background & Blur:** Frosted translucent white (`rgba(255, 255, 255, 0.5)` with `backdrop-filter: blur(7px)`).
- **Shadow & Tactile States:** Soft neutral warm-stone outer drop shadow (`24px 24px 56px rgba(28, 25, 23, 0.08)` intensifying to `0.14` on hover), bright top inner highlight + subtle neutral bottom-right inner rim, and active scale (`0.985`) with `#0A3679` border highlight.
- **Internal Padding:** `24px` (`p-6`), expanding to `32px` (`p-8`) on editorial case study plaques.

### Inputs / Fields
- **Style:** `40px` (`h-10`) height, `8px` (`rounded-lg`) corners, `1px` input border (`rgba(22, 30, 46, 0.18)`), Linen background (`#FBF9F5`) shifting to Paper White (`#FFFFFF`) on focus.
- **Focus & Validation:** `2px` Cobalt ring glow (`ring-ring/25`) on `:focus-visible`, paired with explicit `role="alert"` inline validation recovery messages.

### Navigation
- **Top Utility Bar:** Single-row Deep Midnight Cobalt bar (`#061A3A`) featuring `Domiciliary Care & Supported Living` on the left and direct phone, text-size controls (`A`, `A+`, `A++`), Easy Read toggle, and Contrast toggle on the right.
- **Primary Navbar:** Sticky Paper White bar (`h-16`) with Support to Lead SVG mark, horizontal single-line page navigation, primary `Make a Referral` CTA, and accessible mobile menu drawer.

### Interactive Photo Fan (`CardStack`)
- Keyboard-focusable (`ArrowLeft` / `ArrowRight`) and touch-draggable (`touch-pan-y`) 3D photo deck with auto-advance paused on hover, high-contrast bottom gradient scrim (`#061A3A/85`), and accessible `24px` hit-target slide indicators.

## Do's and Don'ts

### Do:
- **Do** alternate `.bg-paper-ruled` and `.bg-editorial-linen` backgrounds between adjacent homepage sections.
- **Do** use `tabular-nums` with `Plus Jakarta Sans` / `Outfit` for telephone numbers, CQC IDs, hourly pay rates, and QA percentages.
- **Do** pair every form with clear client-side validation and explicit recovery messaging (`role="alert"`).
- **Do** theme browser surfaces (`::selection`, `caret-color`, `:focus-visible`, `text-underline-offset`) from the cobalt and marigold palette.

### Don't:
- **Don't** place uppercase eyebrow/kicker labels above headings (`h1`, `h2`, `h3`).
- **Don't** place two-axis grid-line CSS gradients behind sections, footers, or banners.
- **Don't** combine `1px` borders with wide soft shadows on static cards.
- **Don't** shrink interactive dots, text-size toggles, or buttons below comfortable hit targets (`>= 24px` WCAG AA minimum).
