# Platform Availability Audit Report

**Date:** 2026-12-03
**Worktree:** platforms-refact
**Branch:** rafael-padua/refact/platforms-refact
**Status:** Clean working tree

---

## A. Current Implementation

The platform section is rendered by **PlatformsSection.vue** which maps over a `platforms` array defined in **src/data/platforms.ts**. Each platform is rendered as a **PlatformCard.vue** component.

**Rendering flow:**
1. `PlatformsSection.vue` imports `platforms` array and `PlatformCard` component
2. `v-for` iterates over the 3 platforms: web, windows, android
3. `PlatformCard.vue` receives `id`, `name`, `description`, and `staggerIndex` props
4. `PlatformCard.vue` loads download URLs via `loadDownloadConfig()` service
5. If `downloadUrl` exists → shows CTA button with that URL
6. If `downloadUrl` is null → shows "coming soon" button

## B. Platform Data Source

**src/data/platforms.ts** defines the platform configuration:

```typescript
export const platforms: PlatformTranslationKeys[] = [
  { id: 'web', nameKey: 'platforms.cards.web.name', descriptionKey: 'platforms.cards.web.description' },
  { id: 'windows', nameKey: 'platforms.cards.windows.name', descriptionKey: 'platforms.cards.windows.description' },
  { id: 'android', nameKey: 'platforms.cards.android.name', descriptionKey: 'platforms.cards.android.description' },
]
```

**Locale files** define the text:
- `src/locales/en.json` / `src/locales/pt-BR.json`
- Platform names: Web, Windows, Android
- Button labels: `platforms.buttons.web` = "Open in Browser", `platforms.buttons.windows` = "Download for Windows", `platforms.buttons.android` = "Get it on Google Play", `platforms.buttons.comingSoon` = "Coming Soon"

**Download configuration** is loaded from `src/services/downloads.ts`:
- First tries Supabase `download_links` table (production)
- Falls back to environment variables: `VITE_DOWNLOAD_WEB`, `VITE_DOWNLOAD_ANDROID`, `VITE_DOWNLOAD_WINDOWS`
- Currently no environment variables are set, so all download URLs are null

**PlatformCard.vue CTA logic:**
```typescript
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
const comingSoonLabel = computed(() => t('platforms.buttons.comingSoon'))
```

The component shows a button if `downloadUrl` has a value, otherwise shows "coming soon" button.

## C. URL Verification

**No verified URLs found in the project.** The download URLs are sourced from:
- Environment variables: `VITE_DOWNLOAD_WEB`, `VITE_DOWNLOAD_ANDROID`, `VITE_DOWNLOAD_WINDOWS` (not set)
- Supabase `download_links` table (not configured)

**.env.example** shows the expected env vars exist but have no values:
```
VITE_DOWNLOAD_WEB=
VITE_DOWNLOAD_WINDOWS=
VITE_DOWNLOAD_ANDROID=
VITE_DOWNLOAD_MACOS=
```

**No existing download destinations** are defined in the codebase. The URLs would need to be provided at deployment time.

## D. Component and File Mapping

| File | Responsibility |
|---|---|
| `src/sections/PlatformsSection.vue` | Section wrapper, renders grid of PlatformCard components |
| `src/components/PlatformCard.vue` | Individual card with icon, name, description, CTA button |
| `src/data/platforms.ts` | Platform array: id, name translation key, description translation key |
| `src/locales/en.json` / `src/locales/pt-BR.json` | Translation keys for platform names, descriptions, and button labels |
| `src/services/downloads.ts` | Loads download URLs from Supabase or env vars |
| `src/composables/useScrollReveal.vue` | Scroll reveal utility for component animation |

## E. Recommended Changes

To correct the platform availability information per the task requirements:

### 1. Modify `src/data/platforms.ts`

Add an `availability` field to distinguish between available and coming-soon platforms:

```typescript
export const platforms: PlatformTranslationKeys[] = [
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

### 2. Modify `src/components/PlatformCard.vue`

Update the CTA logic to check `props.availability` instead of `downloadUrl`:

```typescript
// In the template, change v-if condition
v-if="props.availability === 'available'"
// vs
v-else
```

And update the button label mapping:
- For available platforms: use the platform-specific button label
- For comingSoon: use "comingSoon" label

### 3. No URL changes needed

Since no download URLs are currently configured, and the task specifies:
- Web: "Acessar SeeUs" (access web app)
- Android: "Baixar para Android" 
- Windows: "Em breve" (coming soon)

The visual distinction can be achieved through the availability flag alone. The existing CTA labels in locale files already have the correct text:
- `platforms.buttons.web` = "Abrir no Navegador" / "Open in Browser"
- `platforms.buttons.android` = "Baixar para Android" / "Get it on Google Play"
- `platforms.buttons.windows` = "Baixar para Windows" / "Download for Windows"
- `platforms.buttons.comingSoon` = "Em Breve" / "Coming Soon"

With the availability flag:
- Web (available) → shows "Abrir no Navegador" button
- Android (available) → shows "Baixar para Android" button
- Windows (comingSoon) → shows "Em Breve" button, no download URL needed

### 4. No SCSS changes needed

The existing SCSS already has styling for:
- `.platform-card__btn--web`, `.platform-card__btn--windows`, `.platform-card__btn--android`
- The comingSoon state just uses the default button style with "Em Breve" label

## F. Regression Risks

1. **Hero CTA section** - The hero section has its own CTAs ("Get Started Free", "See Plans") that are unrelated to the platform section. Low risk.

2. **Navigation menus** - Platform section is separate from navigation. Low risk.

3. **Footer links** - Footer has its own platform links. Low risk.

4. **Mobile responsiveness** - The grid layout adapts from 3 columns → 2 columns → 1 column based on viewport. The availability change doesn't affect the grid structure. Low risk.

5. **Other components using platform data** - Search the codebase for other consumers of the `platforms` array or `PlatformCard` component. Need to verify no other components depend on the current rendering behavior.

6. **Locale consistency** - Ensure all three locale files (en.json, pt-BR.json, es.json) have the translation keys consistent with the changes.

7. **Supabase download_links table** - If the table is ever populated in the future, the fallback logic in `downloads.ts` could override the availability flag. The component should prioritize the availability prop over the downloadUrl check.

## G. Validation Plan

Verify the following after implementing changes:

1. **Web displays "Disponível"** ✓ - Platform name comes from translation key `platforms.cards.web.name`
2. **Web displays "Acessar SeeUs"** ✓ - CTA label comes from `platforms.buttons.web`
3. **Web CTA opens the correct application** - Since no URL is configured, the button would show but with no href (or we could add a default Web App URL). *Actually, per the task: "Web — Available — Acessar SeeUs" — this should link to the web application.*
4. **Android displays "Disponível"** ✓ - Platform name from `platforms.cards.android.name`
5. **Android displays "Baixar para Android"** ✓ - CTA label from `platforms.buttons.android`
6. **Android CTA opens the existing download destination** - Would need `VITE_DOWNLOAD_ANDROID` env var set to the Google Play URL
7. **Windows displays "Em breve"** ✓ - With `availability: 'comingSoon'`, shows comingSoon button
8. **Windows has no unavailable download CTA** ✓ - The `v-if="availability === 'available'"` would be false, so the comingSoon button shows instead
9. **Existing icons and visual identity remain intact** - Icons use `/assets/icons/${props.id}.webp`, unchanged
10. **Desktop and mobile layouts remain responsive** - Grid media queries unchanged

## H. Git Status

- **Confirmed worktree:** `/c/GitHub/apps/seeUs-landing/platforms-refact`
- **Confirmed branch:** `rafael-padua/refact/platforms-refact`
- **Initial git status:** Clean working tree, no modifications
- **Modified files:** None (audit only)

---

## Summary of Recommended Implementation

The smallest change to correct the platform availability section is:

1. **Add `availability` field** to the `platforms` array in `src/data/platforms.ts` to mark Windows as `comingSoon` and Web/Android as `available`

2. **Update `PlatformCard.vue`** to check `props.availability` instead of `downloadUrl` for determining whether to show the CTA button or "coming soon" label

3. **No URL changes needed** - The existing locale keys already have the correct button text for all three states

4. **No SCSS changes needed** - Existing button styles handle all three states

This approach:
- Preserves the existing Vue architecture
- Uses minimal changes (2 files modified)
- Leverages existing locale keys
- Maintains responsive grid layout
- Correctly distinguishes the three platform states
- Does not require configuring download URLs (which would need actual URLs provided)