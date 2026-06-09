
# Sprinkle Stories by Saanjh — Premium WhatsApp-First Build

The project currently only has the placeholder `src/routes/index.tsx`. We'll build the full editorial one-pager + a gallery route, wired end-to-end to a single WhatsApp number (204-999-3468), with cinematic motion and a glassmorphic tinted footer.

## 1. Design system (src/styles.css)

Define the "Vanilla Cream & Soft Espresso" palette as semantic tokens (light only — no dark mode for this brand):

- `--background`: `#FDFBF7` (vanilla cream)
- `--foreground` / `--espresso`: `#1E1611`
- `--accent` / `--gold`: `#C5A059` (champagne)
- `--muted`, `--border` derived as low-opacity espresso for 0.5px dividers
- Glass tokens: `--glass-espresso: rgba(30,22,17,0.04)`, `--glass-cream: rgba(253,251,247,0.6)`

Typography loaded via `<link>` tags in `__root.tsx` (never `@import` URLs in CSS — Lightning CSS will fail):
- Display serif: **Cormorant Garamond** → `--font-display`
- Body sans: **Inter** → `--font-sans`
- Micro labels: Inter uppercase, `tracking-widest text-xs font-semibold`

Custom utilities in `@utility` blocks:
- `.glass-nav` — cream @ 0.85 + `backdrop-blur-xl` (Tailwind class, never hand-written `-webkit-backdrop-filter`)
- `.glass-footer` — espresso 0.04 layered over cream 0.6, `backdrop-filter: blur(24px) saturate(140%)` standard form only
- `.hairline` — 0.5px espresso/10–15% border
- `.btn-espresso` — solid espresso → gold fill swipe on hover
- `.btn-ghost` — thin espresso border, inverts on hover
- `.hero-zoom` — 5000ms `scale(1.02)` ambient pulse
- Global ease: `--ease-luxe: cubic-bezier(0.16, 1, 0.3, 1)`; default interactive transition `transition-all duration-700 var(--ease-luxe)` applied via a `.luxe-transition` utility used on all links, buttons, and cards
- Marquee keyframes: `@keyframes marquee { from { transform: translate3d(0,0,0) } to { transform: translate3d(-50%,0,0) } }` + `.marquee-track` utility

## 2. Motion framework

Install `framer-motion`. Create `src/components/motion/`:
- `Reveal.tsx` — IntersectionObserver wrapper, staggered children, `cubic-bezier(0.16, 1, 0.3, 1)`, `duration-700`, `delay-100` step
- `HeroReveal.tsx` — clip-path + fade-up on mount, `duration-1000` ease-out
- `InfiniteMarquee.tsx` — duplicates children once, animates track via CSS `animation: marquee 60s linear infinite`. Hover decelerates by setting `animation-duration: 120s` (not paused). GPU-accelerated via `translate3d` + `will-change: transform`. Respects `prefers-reduced-motion` (static row).
- Reduced-motion: skip transforms, keep opacity, freeze marquee.

## 3. Shared WhatsApp helper

`src/lib/whatsapp.ts`:
- `WHATSAPP_NUMBER = "12049993468"`
- `PHONE_DISPLAY = "+1 (204) 999-3468"`
- `waLink(message?: string)` → `https://wa.me/12049993468?text=<encoded>`
- `buildInquiryMessage(form)` → templated multi-line string for intake

## 4. Route architecture

- `src/routes/__root.tsx` — font `<link>`s, shared `<Nav />` + `<Outlet />` + `<Footer />`
- `src/routes/index.tsx` — full one-page narrative
- `src/routes/gallery.tsx` — filterable gallery (deep-linkable via `?filter=birthdays`)

Cross-card click-throughs use `<Link to="/gallery" search={{ filter }}>`. The gallery's "Want something like this? →" navigates to `/` with `hash: "inquiry"` and `search: { ref: cakeId }`; the form reads `ref` and prefills the Design Inspiration field.

## 5. Components (src/components/)

Layout:
- `Nav.tsx` — glassmorphic sticky; scroll past 10px adds 0.5px espresso/10% bottom border. Right: **"Chat on WhatsApp →"** → `waLink()`. Mobile: hamburger + WhatsApp button both visible.
- `Footer.tsx` — **Tinted glassmorphic overhaul.** Full-width floating block with `.glass-footer` (espresso 0.04 over cream 0.6, `blur(24px) saturate(140%)`). `border-t` hairline at `espresso/15`. Three columns: brand + tagline / vertical index links / contact block (phone as `tel:` + WhatsApp link, email, IG handle). All text crisp full-opacity espresso for contrast. Baseline © line.

Home sections (each wrapped in `<Reveal>`):
1. `HeroSplit.tsx` — desktop 55/45 split (left: serif H1, sans subheadline, espresso WhatsApp CTA + ghost "See Our Work ↓", trust micro-line; right: vertical card with hero-zoom cake). Mobile: image first, then headline + full-width WhatsApp CTA.
2. `TrustBar.tsx` — 4 milestones with hairline dividers.
3. `OccasionsGrid.tsx` — 5 tiles linking `/gallery?filter=…`; glass hover overlay deepens, image scales inward, outer 0.5px border holds.
4. `SignatureWorks.tsx` — **REPLACED by `<InfiniteMarquee>`.** Slow cinematic horizontal scroll of signature cakes. Each item is a vertical aspect-ratio card with 0.5px espresso border; hover: `scale-105` inward + text overlay fades in (cake name · occasion · 1-line story). Hover on track decelerates (not stops). Center button below: `See Full Gallery →`.
5. `WhyPillars.tsx` — 2×2 with icons + microcopy.
6. `FlavourPalette.tsx` — 6 cards leading Rasmalai, Mango, Biscoff, Ferrero, Red Velvet, Butterscotch; gold "Eggless ✓" badge.
7. `HowItWorks.tsx` — 3 numbered steps + "Orders taken 5–7 days in advance." tag.
8. `Testimonials.tsx` — 3 review-style cards.
9. `SocialFeed.tsx` — 6-photo IG grid + follow anchor.
10. `InquiryForm.tsx` (`id="inquiry"`) — bottom-border-only inputs that animate to gold on focus; custom large Eggless checkbox; fields: Name, Occasion, Date, Flavour, Dietary Notes + Eggless, Design Inspiration (prefilled from `?ref=`), Budget, Phone/WhatsApp. Submit **"Submit via WhatsApp →"** builds templated message via `buildInquiryMessage` and opens `waLink(msg)`. Microcopy below.

Gallery route:
- `GalleryFilters.tsx` — tabs (All · Birthdays · Baby Showers · Anniversaries · Bridal · Desi Events); active filter in URL.
- `GalleryGrid.tsx` — 3-col desktop / 2-col mobile, aspect-ratio cards, hover overlay "Want something like this? →" navigating to `/#inquiry` with injected `ref`.

## 6. Imagery

Generate cake images via `imagegen` into `src/assets/cakes/`: 1 hero (premium), ~8 for the signature marquee, 5 occasion tiles, 6 IG grid, ~15 gallery items. Tagged by occasion for filter mapping.

## 7. SEO

Per-route `head()` with unique title + description + og tags. Single H1 per page. Root title "Sprinkle Stories by Saanjh — Custom Cakes in Surrey, BC".

## 8. Global motion cohesion

Every interactive element (nav links, buttons, cards, footer links, tile overlays) gets the shared `.luxe-transition` utility (`transition-all duration-700 cubic-bezier(0.16, 1, 0.3, 1)`) so the entire site shares one timing language.

## 9. Out of scope

No backend, auth, DB, payments, CMS, real IG API — form submits go directly to WhatsApp; gallery items are a typed array in `src/data/cakes.ts`.

---

## Technical notes

- Tailwind v4: tokens in `@theme inline` in `src/styles.css`; no `tailwind.config.js`; no remote `@import`; never hand-write `-webkit-backdrop-filter` (Lightning CSS dedupes it and drops the standard form — Chrome glass breaks).
- Framer Motion via `bun add framer-motion` before importing.
- Marquee uses pure CSS animation on a duplicated track (no JS rAF) for buttery 60fps; hover sets a longer `animation-duration` to decelerate without resetting position.
- Smooth scroll via `scrollIntoView({ behavior: "smooth" })`.
- All WhatsApp `<a>`s: `target="_blank" rel="noopener"`.
- Form is client-only; required-field check before opening `wa.me`.
