# MARUT website prototype

A fresh React + TypeScript + Vite starting point for the MARUT premium produce website.

## Run locally
1. Install Node.js 20+.
2. Extract this folder.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL printed by Vite.

## Included
- Editorial botanical visual direction
- Responsive desktop and mobile layouts
- GSAP + ScrollTrigger hero reveal, parallax, pinned horizontal collection showcase and process image scale
- Lenis smooth scrolling
- Reduced-motion support
- Five product families: microgreens, edible flowers, leafy greens, English vegetables and sprouts

## Before production
- Replace placeholder Unsplash photography with approved MARUT product and farm photographs.
- Replace the text logo with the official MARUT logo asset.
- Add verified business contact details and the correct WhatsApp number.
- Connect enquiry forms and catalogue data to Supabase.
- Confirm product varieties, descriptions, pack sizes and availability.
- Test the pinned desktop showcase across target browsers and tune for actual devices.

Photography currently loads from Unsplash URLs and therefore requires an internet connection.

## Official logo intro
The supplied gold embossed MARUT SVG is used for a full-screen black opening:
logo fades in, holds briefly, then the black screen fades away to reveal the homepage.
The same official SVG is used in the header and footer. Replace `public/marut-logo.svg`
only with a new approved official logo asset if the brand identity changes.


## Scroll-led microgreens lifecycle
The homepage includes a pinned desktop scroll narrative covering sowing, germination, cultivation, harvest, sorting/packing and delivery. The scene photography, copy and progress markers advance with scroll and rewind when scrolling upward. On smaller screens the same six stages become a readable vertical sequence rather than forcing a pinned interaction. Replace the temporary Unsplash lifecycle images with MARUT's own farm, harvest, packing and delivery photography before launch.

## Project structure

The homepage is organised into focused React components. `App.tsx` is now only the page composition layer.

```text
src/
├── App.tsx
├── main.tsx
├── styles.css
├── components/
│   ├── layout/
│   │   ├── BrandSplash.tsx
│   │   ├── SiteHeader.tsx
│   │   └── SiteFooter.tsx
│   └── sections/
│       ├── HeroSection.tsx
│       ├── StorySection.tsx
│       ├── CollectionsSection.tsx
│       ├── LifecycleSection.tsx
│       ├── AudienceSection.tsx
│       └── ClosingSection.tsx
├── data/
│   └── siteContent.ts
└── hooks/
    └── useHomeAnimations.ts
```

### Where to make changes
- Page order and composition: `src/App.tsx`
- Individual homepage sections: `src/components/sections/`
- Header, footer and brand splash: `src/components/layout/`
- Product collection content, image URLs and lifecycle stage content: `src/data/siteContent.ts`
- GSAP, ScrollTrigger and Lenis behavior: `src/hooks/useHomeAnimations.ts`
- Global design tokens and current visual styling: `src/styles.css`

The existing CSS has deliberately been kept intact during this refactor to avoid unintended visual changes. It can be split into section-specific stylesheets in a separate styling pass.


## Mobile lifecycle behavior (v1.4)
On screens below 760px, the lifecycle no longer attempts to pin the viewport. It becomes a compact vertical sequence, and each stage activates its matching background illustration as it enters the reading area. The progress indicator and active step update while scrolling in either direction. Desktop keeps the pinned scrubbed timeline.


## Lifecycle scroll regression fix (v1.5)
Desktop lifecycle pinning and scrub animation are restored from the v1.3 implementation and only enabled at 900px and wider, matching the CSS breakpoint. Mobile uses a native IntersectionObserver to activate each stage and crossfade its background image while preserving normal document scrolling. This avoids ScrollTrigger pinning and Lenis interactions on small touch screens.


## Mobile lifecycle text synchronization (v1.6)
The mobile IntersectionObserver now toggles an `is-active` class on the current lifecycle stage as well as changing the background image. Mobile CSS hides inactive stage copy and fades the active stage copy into view. Each stage reserves enough vertical scroll space for the active text to remain readable. Desktop pinned GSAP timeline is unchanged.


## Mobile lifecycle refinement (v1.7)
Mobile active-stage selection now uses viewport-centre distance on scroll/resize, scheduled through requestAnimationFrame. This avoids gaps from IntersectionObserver threshold bands. Stage copy stays synchronised with the nearest stage; image visibility is increased and mobile stage spacing is reduced. Desktop pinned GSAP lifecycle remains unchanged.


## Mobile lifecycle rebuild (v1.8)
Mobile now has a dedicated sticky storytelling panel: the introduction appears first, then a full-height sticky visual/text panel remains in place while six invisible scroll markers advance the active image, stage copy, step indicator and progress bar together. The previous mobile vertical-card implementation is removed from the mobile presentation. Desktop markup and pinned GSAP timeline remain separate and unchanged.
