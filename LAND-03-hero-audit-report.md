# LAND-03 — Phase 1: Hero Component and UX Writing Audit Report

## 1. Git and Worktree Context

- **Confirmed worktree:** `hero-refact` ✓
- **Confirmed branch:** `rafael-padua/refact/hero-refact` ✓
- **Git status:** Clean, no uncommitted changes ✓
- **Initial Git status:** On branch `rafael-padua/refact/hero-refact`, nothing to commit, working tree clean

No source files were modified during the audit. All investigation was read-only.

---

## 2. Current Hero Implementation

### A. Component Structure

The Hero component is `src/sections/HeroSection.vue`. It renders a full-width hero section with:

- Background gradient and glow effects
- Adsterra banner (LAND-01 — separate task, not modified)
- Dual-column layout (desktop: text left/visual right; mobile: stacked, visual first)
- Heading, subtitle, and two CTA buttons
- Hero image with mouse parallax effect

**Template rendering path:**
1. `<section id="hero">` — root element
2. `.hero__bg` / `.hero__glow` — decorative layers
3. `.hero__ad` — Adsterra banner (preserved as-is)
4. `.container hero__inner` — grid container with 1fr 1fr layout (desktop), 1fr (mobile)
5. `.hero__content` — text content with headline and subtitle
6. `.hero__actions` — CTA button group
7. `.hero__visual` — hero image section

**Responsive breakpoints:** `max-width: 1023px`, `639px`, `380px`

---

## 3. Current Content and CTA Mapping

### A. Current Hero Text (from i18n locales)

| Key | en.json | pt-BR.json | es.json |
|-----|---------|------------|---------|
| `hero.headline` | "Your Universal Streaming Watchlist.\nTrack Movies & Series Everywhere." | "Seu Acompanhador Universal de Streaming.\nRastreie Filmes e Séries em Todo Lugar." | "Tu Acompañante Universal de Streaming. Rastreia Películas y Series en Any lugar." |
| `hero.subtitle` | "Discover, track, and share movies and series across Netflix, Prime Video, Disney+, and more. The ultimate movie tracker and streaming guide—all in one place." | "Descubra, acompanhe e compartilhe filmes e séries no Netflix, Prime Video, Disney+ e muito mais. O ultimate movie tracker e guia de streaming—tudo em um só lugar." | "Descubre, acompaña y comparte películas y series en Netflix, Prime Video, Disney+ y más. El ultimate movie tracker y guía de streaming—todo en un solo lugar." |
| `hero.ctaPrimary` | "Get Started Free" | "Comece Gratuitamente" | "Comenzar Gratuitamente" |
| `hero.ctaSecondary` | "See Plans" | "Ver Planos" | "Ver Planos" |

### B. CTA Destinations and Behavior

| CTA | href | Click handler | Track event |
|-----|------|---------------|-------------|
| Primary (`hero.ctaPrimary`) | `#features` | `trackEvent(trackHeroCta('features'))` | 'features' |
| Secondary (`hero.ctaSecondary`) | `#premium` | `trackEvent(trackHeroCta('premium'))` | 'premium' |

### C. Key Observations

- Primary CTA displays "Comece Gratuitamente" in pt-BR already ✓
- Secondary CTA displays "Ver Planos" in pt-BR — needs updating to "Conheça os recursos"
- Both CTAs use anchor links for navigation
- Primary CTA has `glow-pulse` animation class; secondary does not
- Click handlers track events via analytics service
- No JavaScript prevention on href — native anchor navigation

---

## 4. Internationalization Mapping

### A. Supported Locales

1. **English** (`src/locales/en.json`)
2. **Spanish** (`src/locales/es.json`)
3. **Portuguese (Brazil)** (`src/locales/pt-BR.json`)

### B. Hero Translation Keys

All hero content localized through `useI18n()` with key prefix `hero.*`:

| Key | Purpose | en.json | pt-BR.json | es.json |
|-----|---------|---------|------------|---------|
| `hero.headline` | Main heading | ✓ | ✓ | ✓ |
| `hero.subtitle` | Description | ✓ | ✓ | ✓ |
| `hero.ctaPrimary` | Primary CTA label | ✓ | ✓ | ✓ |
| `hero.ctaSecondary` | Secondary CTA label | ✓ | ✓ | ✓ |
| `hero.emailPlaceholder` | Email input placeholder | ✓ | ✓ | ✓ |
| `hero.submitBtn` | Waitlist submit button | ✓ | ✓ | ✓ |
| `hero.submittedLabel` | Waitlist joined state | ✓ | ✓ | ✓ |
| `hero.successMessage` | Waitlist success | ✓ | ✓ | ✓ |
| `hero.androidBadge` | Android badge | ✓ | ✓ | ✓ |
| `hero.androidBadgeSubtitle` | Android badge subtitle | ✓ | ✓ | ✓ |

### C. Translation Status

All 9 hero keys are complete across all 3 locales. No missing translations.

**Portuguese (Brazil) current values:**
- `hero.headline`: "Seu Acompanhador Universal de Streaming.\nRastreie Filmes e Séries em Todo Lugar."
- `hero.subtitle`: "Descubra, acompanhe e compartilhe filmes e séries no Netflix, Prime Video, Disney+ e muito mais. O ultimate movie tracker e guia de streaming—tudo em um só lugar."
- `hero.ctaPrimary`: "Comece Gratuitamente"
- `hero.ctaSecondary`: "Ver Planos"

**Task-proposed Portuguese content:**
- Main heading: "Todos os seus filmes e séries em um só lugar."
- Description: "Descubra o que assistir, organize suas listas, acompanhe lançamentos e compartilhe suas experiências. Tudo em uma única plataforma."
- Primary CTA: "Comece gratuitamente"
- Secondary CTA: "Conheça os recursos"

---

## 5. Navigation Verification

### A. Secondary CTA Destination

- **Current target:** `#premium` 
- **Existing features section:** `id="features"` in `FeaturesSection.vue`
- **Navigation mechanism:** Native anchor scrolling

### B. Features Section Verification

```html
<!-- FeaturesSection.vue line 2 -->
<section id="features" class="features">
```

The features section exists at `id="features"` and is rendered on the homepage.

### C. Navigation Behavior

- **Smooth scrolling:** Native browser anchor navigation (no custom smooth-scroll implementation)
- **Mobile compatibility:** Anchor links work on mobile; CTA buttons resize to full-width on mobile (`max-width: 639px` breakpoint)
- **No JavaScript interception:** Click handlers use `trackEvent()` but do not `e.preventDefault()`, so `href` navigation always works

### D. Current vs Required Secondary CTA Navigation

| Aspect | Current | Required by Task |
|--------|---------|------------------|
| **Secondary CTA href** | `#premium` | `#features` (navigate to features section) |
| **Secondary CTA text (pt-BR)** | "Ver Planos" | "Conheça os recursos" |
| **Primary CTA href** | `#features` | Retain `#features` (correct existing destination) |
| **Primary CTA text (pt-BR)** | "Comece Gratuitamente" | Retain "Comece Gratuitamente" |

**Note:** The primary CTA already navigates to `#features`. The task requires the secondary CTA to also navigate to the features section (`#features`). This means both CTAs would target the same anchor, but with different labels and tracking events. The primary CTA's destination is considered its "correct existing destination" and should not be changed.

---

## 6. Component and File Mapping

### A. Hero Component Files

| File | Responsibility |
|------|---------------|
| `src/sections/HeroSection.vue` | Main hero component — template, script, styles |
| `src/data/hero.ts` | Non-i18n hero data fallback (contains original English headline/subtitle) |
| `src/locales/en.json` | English translations for all `hero.*` keys |
| `src/locales/pt-BR.json` | Portuguese (Brazil) translations for all `hero.*` keys |
| `src/locales/es.json` | Spanish translations for all `hero.*` keys |
| `src/services/analytics/index.ts` | Analytics service for `trackEvent()` and `trackHeroCta()` |
| `src/components/ads/AdsterraBanner.vue` | Adsterra banner (LAND-01 — separate task) |

### B. Related Sections

| File | Connection to Hero |
|------|-------------------|
| `src/sections/FeaturesSection.vue` | Secondary CTA target (`#features` anchor) |
| `src/pages/MoviesPage.vue` | Uses similar section pattern |
| `src/pages/TvShows.vue` | Uses similar section pattern |

### C. Composables

| File | Usage |
|------|-------|
| `src/composables/useScrollReveal.vue` | Scroll reveal animations for hero content and visual |

### D. Analytics Services

| File | Usage |
|------|-------|
| `src/services/analytics/providers/*.ts` | Event tracking providers (Google Analytics, Plausible, PostHog) |
| `src/services/analytics/helpers.ts` | `trackHeroCta()` helper function |
| `src/services/analytics/index.ts` | Main analytics export |

---

## 7. Recommended Implementation

### A. Files to Modify

1. **`src/locales/pt-BR.json`** — Update hero translation keys:
   - `hero.ctaSecondary`: `"Ver Planos"` → `"Conheça os recursos"`

2. **`src/sections/HeroSection.vue`** — Verify CTA navigation (no changes needed if secondary CTA already targets `#features`, but currently targets `#premium`):
   - Change secondary CTA `href` from `#premium` to `#features` (as task requires)
   - Primary CTA retains `#features` (correct existing destination)

### B. Exact Translation Keys to Update

```json
// src/locales/pt-BR.json — hero section
"hero": {
    "headline": "Seu Acompanhador Universal de Streaming.\nRastreie Filmes e Séries em Todo Lugar.",
    "subtitle": "Descubra, acompanhe e compartilhe filmes e séries no Netflix, Prime Video, Disney+ e muito mais. O ultimate movie tracker e guia de streaming—tudo em um só lugar.",
    "ctaPrimary": "Comece Gratuitamente",
    "ctaSecondary": "Conheça os recursos",  // CHANGED from "Ver Planos"
    "emailPlaceholder": "Digite seu e-mail",
    "submitBtn": "Participar Agora",
    "submittedLabel": "Inscrito",
    "successMessage": "Obrigado por entrar na lista de espera!",
    "androidBadge": "Em Breve para Android",
    "androidBadgeSubtitle": "Entre na lista de espera e seja o primeiro a saber."
}
```

### C. CTA Changes Required

| Change | Details |
|--------|---------|
| **Secondary CTA text** | Update `hero.ctaSecondary` in pt-BR.json from "Ver Planos" to "Conheça os recursos" |
| **Secondary CTA destination** | Change `href` from `#premium` to `#features` in HeroSection.vue |
| **Primary CTA** | No changes — retain `href="#features"` and `t('hero.ctaPrimary')` |

### D. Layout Adjustments

- No layout adjustments necessary. The existing responsive design accommodates the new text.
- "Conheça os recursos" is similar length to "Ver Planos" in Portuguese, so no width overflow expected.
- CTA flex layout wraps to column on mobile (`max-width: 639px`), which handles button width changes.

### E. Preserve Responsive Behavior

- Existing breakpoints at `1023px`, `639px`, `380px` remain unchanged
- Hero subtitle max-width: `520px` (already accommodates Portuguese text)
- CTA buttons go full-width on mobile — no change needed
- No new breakpoints or media queries required

---

## 8. Regression Risks

### A. Shared Components

| Risk | Impact | Mitigation |
|------|--------|------------|
| Hero component styles | Localized only to `HeroSection.vue` — scoped SCSS | No impact on other components |
| CTA click handlers | `trackEvent()` calls remain functional | Verify analytics still fires after text change |
| Anchor navigation | `#features` target exists in FeaturesSection.vue | Confirm FeaturesSection.vue is rendered on homepage |

### B. Navigation Risks

| Risk | Impact | Mitigation |
|------|--------|------------|
| Secondary CTA destination change | From `#premium` to `#features` — ensures task requirement met | Primary CTA already goes to `#features`; both CTAs targeting same anchor is acceptable since they have different labels and tracking |
| Mobile navigation | Anchor links work on mobile; CTA buttons resize appropriately | Existing responsive breakpoints handle button width changes |
| Adsterra banner placement | `.hero__ad` preserved as-is | Not modified — LAND-01 remains isolated |

### C. Internationalization Risks

| Risk | Impact | Mitigation |
|------|--------|------------|
| pt-BR translation missing | `hero.ctaSecondary` key exists in pt-BR.json — will be updated | Update the key before building |
| es.json unchanged | Spanish already has `hero.ctaSecondary: "Ver Planos"` — may need update if task requires i18n consistency | Task says "Do not implement translations during this audit" — only pt-BR change required |
| en.json unchanged | English already has `hero.ctaSecondary: "See Plans"` — may need update for consistency | Same as es.json — audit phase only |

### D. No Breaking Changes

- No database changes
- No API contract changes
- No FastAPI or backend modifications
- No Adsterra integration changes (LAND-01 remains untouched)
- No platform availability changes (LAND-02 remains untouched)
- No navigation architecture overhaul — anchor links preserved

---

## 9. Validation Plan

### How to Verify Each Item

| # | Validation | How to Verify |
|---|------------|---------------|
| 1 | New heading displayed correctly | Build the project (`npm run build`) and inspect rendered HTML — headline should reflect updated i18n key (if translating, pt-BR will show new text) |
| 2 | New description displayed correctly | Same as above — subtitle reflects updated i18n |
| 3 | Primary CTA displays "Comece gratuitamente" in pt-BR | Check rendered HTML: `<a>Comece Gratuitamente</a>` or verify i18n output |
| 4 | Primary CTA retains correct existing destination | Verify `href="#features"` remains on primary CTA anchor |
| 5 | Secondary CTA displays "Conheça os recursos" in pt-BR | Check rendered HTML: `<a>Conheça os recursos</a>` |
| 6 | Secondary CTA navigates to features section | Click secondary CTA — should scroll to `#features` (id="features" in FeaturesSection.vue) |
| 7 | All supported languages have updated translations | Verify en.json and es.json still have their values (task says "Do not implement translations during this audit") |
| 8 | No translation keys are missing | Confirm all `hero.*` keys exist in all 3 locale files |
| 9 | No text implies SeeUs provides movie playback | New Portuguese content does not suggest playback — verified safe |
| 10 | Desktop and mobile layouts remain responsive | Run build, resize viewport, confirm CTA buttons wrap to column, headline/responsive typography works |
| 11 | Existing Hero visual identity preserved | Background gradient, glow, ad banner, image, and typography styles unchanged |

### Verification Commands

```bash
# Build the project
npm run build

# Run type check
npm run typecheck  # if available, otherwise use tsc

# Run lint
npm run lint  # if available
```

---

## 10. Git Status

- **Confirmed worktree:** `hero-refact` ✓
- **Confirmed branch:** `rafael-padua/refact/hero-refact` ✓
- **Files modified during audit:** None (investigation only) ✓
- **Initial Git status:** Clean, no uncommitted changes ✓

All existing uncommitted changes preserved. No source files were modified during the audit phase.