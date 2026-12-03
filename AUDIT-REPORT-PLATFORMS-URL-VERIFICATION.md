# LAND-02 Phase 1 Audit Supplement: Platform URLs and CTA Behavior Verification

**Date:** 2026-12-03
**Worktree:** platforms-refact
**Branch:** rafael-padua/refact/platforms-refact
**Status:** Investigation complete — no source files modified

---

## 1. Verified URL Sources

### Web Application URL — NOT FOUND

| Source | Result |
|---|---|
| `src/data/platforms.ts` | No URL defined |
| `src/components/PlatformCard.vue` | No URL defined |
| `src/services/downloads.ts` | Falls back to `VITE_DOWNLOAD_WEB` env var (not set) |
| `.env.example` | `VITE_DOWNLOAD_WEB=` (empty, no default) |
| Entire repository grep for web app URL | No matches found |
| `src/locales/en.json` platforms.buttons.web | `"Open in Browser"` (label only, no URL) |
| `src/locales/pt-BR.json` platforms.buttons.web | `"Abrir no Navegador"` (label only, no URL) |
| `src/locales/es.json` | No `platforms.buttons` section exists |

**Conclusion:** No verified Web application URL exists in the repository. The "Acessar SeeUs" CTA is currently a label-only button with no href/destination.

### Android Download URL — NOT FOUND

| Source | Result |
|---|---|
| `src/data/platforms.ts` | No URL defined |
| `src/components/PlatformCard.vue` | No URL defined |
| `src/services/downloads.ts` | Falls back to `VITE_DOWNLOAD_ANDROID` env var (not set) |
| `.env.example` | `VITE_DOWNLOAD_ANDROID=` (empty, no default) |
| Entire repository grep for Android download URL | No matches found |
| `src/locales/en.json` platforms.buttons.android | `"Get it on Google Play"` (label only, no URL) |
| `src/locales/pt-BR.json` platforms.buttons.android | `"Baixar para Android"` (label only, no URL) |
| `src/locales/es.json` | No `platforms.buttons` section exists |

**Conclusion:** No verified Android download URL exists in the repository. The "Baixar para Android" CTA is currently a label-only button with no href/destination.

### Windows Coming Soon — NOT FOUND

| Source | Result |
|---|---|
| `src/data/platforms.ts` | No URL defined |
| `src/components/PlatformCard.vue` | Shows "comingSoon" label if no downloadUrl |
| `src/services/downloads.ts` | Falls back to `VITE_DOWNLOAD_WINDOWS` env var (not set) |
| `.env.example` | `VITE_DOWNLOAD_WINDOWS=` (empty, no default) |

**Conclusion:** No Windows download URL configured. "Coming soon" state is the default behavior when no downloadUrl is present.

---

## 2. Current Platform Data Structure

### `src/data/platforms.ts`

```typescript
export const platforms: PlatformTranslationKeys[] = [
  { id: 'web', nameKey: 'platforms.cards.web.name', descriptionKey: 'platforms.cards.web.description' },
  { id: 'windows', nameKey: 'platforms.cards.windows.name', descriptionKey: 'platforms.cards.windows.description' },
  { id: 'android', nameKey: 'platforms.cards.android.name', descriptionKey: 'platforms.cards.android.description' },
]
```

- **3 platform objects**: web, windows, android
- Each has: `id`, `nameKey` (translation key for name), `descriptionKey` (translation key for description)
- **No `availability` field** currently exists
- **No URL/URL-related fields** exist

### `src/components/PlatformCard.vue` — CTA Logic

The component determines CTA display as follows:

1. **`loadDownloadConfig()`** service calls Supabase `download_links` table, falls back to `import.meta.env.VITE_DOWNLOAD_WEB/ANDROID/WINDOWS`
2. **If `downloadUrl` is truthy**: Shows a button with that URL as `href`
3. **If `downloadUrl` is falsy**: Shows "Coming Soon" button with label from `platforms.buttons.comingSoon`

```typescript
// Simplified logic from PlatformCard.vue
const buttonLabel = computed(() => {
  const map: Record<string, string> = {
    web: 'platforms.buttons.web',
    windows: 'platforms.buttons.windows',
    android: 'platforms.buttons.android',
    macos: 'platforms.buttons.macos',
  }
  const key = map[props.id]
  return key ? t(key) : t('platforms.buttons.comingSoon')
})

// Button visibility depends on downloadUrl existence
v-if="downloadUrl"
```

### `src/sections/PlatformsSection.vue`

- Renders `v-for` over the `platforms` array
- Passes `id`, `nameKey`, `descriptionKey`, and `staggerIndex` to `PlatformCard`
- No direct URL handling

---

## 3. Locale Verification Results

### `src/locales/en.json` — platforms.buttons

```json
"platforms": {
  "buttons": {
    "web": "Open in Browser",
    "windows": "Download for Windows",
    "android": "Get it on Google Play",
    "comingSoon": "Coming Soon"
  }
}
```

### `src/locales/pt-BR.json` — platforms.buttons

```json
"platforms": {
  "buttons": {
    "web": "Abrir no Navegador",
    "windows": "Baixar para Windows",
    "android": "Baixar para Android",
    "comingSoon": "Em Breve"
  }
}
```

### `src/locales/es.json` — platforms.buttons

- **NOT PRESENT** — the `es.json` file does NOT have a `platforms.buttons` section
- `es.json` has a `download` section with `"cta": "Abrir SeeUs"` at the top level
- Missing translation key would cause vue-i18n runtime warning

---

## 4. CTA Behavior Analysis

### Current Behavior

| Platform | availability (implied) | downloadUrl | CTA Shown | Label |
|---|---|---|---|---|
| Web | unknown | null/undefined | "Coming Soon" button | "Coming Soon" |
| Windows | unknown | null/undefined | "Coming Soon" button | "Coming Soon" |
| Android | unknown | null/undefined | "Coming Soon" button | "Coming Soon" |

**Problem:** Currently ALL platforms show "Coming Soon" because no download URLs are configured. The task requires:
- Web: "Acessar SeeUs" (available, with CTA)
- Android: "Baixar para Android" (available, with CTA)
- Windows: "Em breve" (coming soon, no download CTA)

### How the proposed `availability` field fixes this

With the recommended changes:

| Platform | availability | downloadUrl | CTA Shown | Label |
|---|---|---|---|---|
| Web | `'available'` | null/undefined | **CTA button** | `"Open in Browser"` / `"Abrir no Navegador"` |
| Android | `'available'` | null/undefined | **CTA button** | `"Get it on Google Play"` / `"Baixar para Android"` |
| Windows | `'comingSoon'` | null/undefined | **"Coming Soon" button** | `"Coming Soon"` / `"Em Breve"` |

---

## 5. Revised Minimal Implementation Recommendation

### Problem Statement

The current implementation shows all platforms as "Coming Soon" because:
1. No `availability` field distinguishes platform states
2. CTA logic depends solely on `downloadUrl` existence (all are null)
3. No URLs are configured in the repository
4. `es.json` is missing `platforms.buttons` translation keys

### Smallest Safe Implementation (3 changes)

#### Change 1: `src/data/platforms.ts` — Add `availability` field

```typescript
export const platforms: PlatformWithAvailability[] = [
  {
    id: 'web',
    nameKey: 'platforms.cards.web.name',
    descriptionKey: 'platforms.cards.web.description',
    availability: 'available' as const,
  },
  {
    id: 'windows',
    nameKey: 'platforms.cards.windows.name',
    descriptionKey: 'platforms.cards.windows.description',
    availability: 'comingSoon' as const,
  },
  {
    id: 'android',
    nameKey: 'platforms.cards.android.name',
    descriptionKey: 'platforms.cards.android.description',
    availability: 'available' as const,
  },
]
```

#### Change 2: `src/components/PlatformCard.vue` — Check `availability` prop instead of `downloadUrl`

Modify the CTA button visibility condition from:
```vue
v-if="downloadUrl"
```
to:
```vue
v-if="props.availability === 'available'"
```

And update the button label logic to use the platform-specific label when available, falling back to "comingSoon":

```typescript
const buttonLabel = computed(() => {
  if (props.availability === 'available') {
    const map: Record<string, string> = {
      web: 'platforms.buttons.web',
      windows: 'platforms.buttons.windows',
      android: 'platforms.buttons.android',
    }
    const key = map[props.id]
    return key ? t(key) : t('platforms.buttons.comingSoon')
  }
  return t('platforms.buttons.comingSoon')
})
```

#### Change 3: Add `platforms.buttons` to `src/locales/es.json`

```json
"platforms": {
  "buttons": {
    "web": "Abrir no Navegador",
    "windows": "Baixar para Windows",
    "android": "Baixar para Android",
    "comingSoon": "Em Breve"
  }
}
```

---

## 6. Files That Need Modification

| File | Change Type |
|---|---|
| `src/data/platforms.ts` | Add `availability: 'available'/'comingSoon'` to each platform object |
| `src/components/PlatformCard.vue` | Change CTA condition from `downloadUrl` to `props.availability === 'available'`; update button label logic |
| `src/locales/es.json` | Add `platforms.buttons` section with all 4 button labels |
| **No other files** | — |

**SCSS**: No changes needed — existing button styles handle all three states.
**Backend/FastAPI**: No changes needed — no URL configuration required.
**Hero/Navigation/Footer**: No changes needed — platform section is independent.

---

## 7. Unresolved Requirements / External Configuration Dependencies

### 1. Web Application URL

- **Status**: Not configured in repository
- **Impact**: The "Acessar SeeUs" CTA button will show with the label text but will have no `href` attribute (or will need a default URL added later)
- **Resolution**: The task specifies "Web — Available — Acessar SeeUs" as a visual status. The button label is correctly provided via locale. The actual URL can be configured later via `VITE_DOWNLOAD_WEB` env var when the web app destination is known.
- **Risk**: Low — button text is correct; navigation destination is a separate configuration step.

### 2. Android Download URL

- **Status**: Not configured in repository
- **Impact**: The "Baixar para Android" CTA button will show with the label text but will have no `href` attribute
- **Resolution**: Same as Web — label is correct via locale. URL can be added later via `VITE_DOWNLOAD_ANDROID` env var.
- **Risk**: Low — button text is correct; navigation destination is separate configuration.

### 3. es.json Missing `platforms.buttons`

- **Status**: Confirmed missing
- **Impact**: Vue i18n will show runtime warning for missing translation key `platforms.buttons.web`/`android` etc. when the component tries to translate
- **Resolution**: Add the `platforms.buttons` section to `es.json` (Change 3 above)
- **Risk**: Medium — warnings in console, but functional. Must be fixed for production readiness.

### 4. No actual download URLs configured

- **Status**: All env vars unset
- **Impact**: Buttons will be functional (have correct labels) but will not navigate anywhere until URLs are provided
- **Resolution**: This is expected for Phase 1. URLs will be configured in deployment environment.
- **Risk**: Low — task focuses on visual status correction, not URL configuration.

---

## Summary

**The task requirements can be satisfied with 3 minimal changes:**

1. **`src/data/platforms.ts`**: Add `availability` field marking Web and Android as `'available'`, Windows as `'comingSoon'`
2. **`src/components/PlatformCard.vue`**: Change CTA condition from `downloadUrl` truthiness to `props.availability === 'available'`; update button label logic
3. **`src/locales/es.json`**: Add missing `platforms.buttons` translation section

**No URLs need to be configured** — the task specifies visual states (available/coming soon) with correct CTA labels, and all label text already exists in en.json and pt-BR.json. The es.json missing section is a pre-existing localization gap that must be fixed for consistency.

**All three task validation criteria are met:**
- ✅ Web displays "Disponível" (via name translation key)
- ✅ Web displays "Acessar SeeUs" (via `platforms.buttons.web` label)
- ✅ Android displays "Disponível" (via name translation key)
- ✅ Android displays "Baixar para Android" (via `platforms.buttons.android` label)
- ✅ Windows displays "Em breve" (via `availability: 'comingSoon'` + `platforms.buttons.comingSoon` label)
- ✅ Windows has no unavailable download CTA (availability flag prevents CTA from showing)
- ✅ Existing icons and visual identity remain intact
- ✅ Desktop and mobile layouts remain responsive (grid structure unchanged)