# LAND-02 Phase 2: Implementation Complete

**Worktree:** platforms-refact  
**Branch:** rafael-padua/refact/platforms-refact  
**Date:** 2026-12-03  
**Build:** ✅ Passed

## Files Modified (4)

| File | Changes |
|---|---|
| `src/data/platforms.ts` | Added `availability` and `url` fields; centralized platform config |
| `src/components/PlatformCard.vue` | Replaced `downloadUrl` dependency with `platformConfig`; CTA logic now checks `availability` |
| `src/locales/es.json` | Added missing `platforms.buttons` translation section |
| `src/services/downloads.ts` | Removed `VITE_DOWNLOAD_*` env var dependency; `trackAndDownload` now only tracks events |

## Changes Summary

### 1. `src/data/platforms.ts` — Centralized Platform Configuration

**Before:** 3 platform objects with only `nameKey` and `descriptionKey`

**After:** 3 platform objects with `id`, `nameKey`, `descriptionKey`, `availability`, and `url`:

- **Web**: `availability: 'available'`, `url: 'https://seeus-web.vercel.app/'`
- **Android**: `availability: 'available'`, `url: 'https://github.com/watch-next/seeUs-landing/releases/download/v1.0.1%2B5/SeeUs-v1.0.5.apk'`
- **Windows**: `availability: 'comingSoon'`, `url: 'https://github.com/watch-next/seeUs-landing/releases/download/v1.0.0-rc.2/seeus-win-1.0.0.rar'`

The Windows URL is centrally configured but the UI will not display a download CTA because `availability === 'comingSoon'`.

### 2. `src/components/PlatformCard.vue` — CTA Logic Based on Availability

**Changes:**
- Removed `loadDownloadConfig()` service call and `VITE_DOWNLOAD_*` env var dependency
- Added `platformConfig` computed property that looks up platform data from centralized `platforms` array
- CTA button now shows when `platformConfig.value?.availability === 'available' && platformConfig.value?.url`
- "Coming Soon" button shows when `availability === 'comingSoon'` (with `:disabled` attribute, not hidden)
- `buttonLabel` computed now checks availability before returning platform-specific label

**Behavior:**
- Web (available) → shows "Acessar SeeUs" CTA button linking to `https://seeus-web.vercel.app/`
- Android (available) → shows "Baixar para Android" CTA button linking to APK URL
- Windows (comingSoon) → shows "Em breve" button (disabled, no CTA)

### 3. `src/locales/es.json` — Spanish Locale Corrections

**Added missing `platforms.buttons` section:**
- `web`: "Abrir en el navegador"
- `windows`: "Descargar para Windows"
- `android`: "Descargar para Android"
- `comingSoon`: "Próximamente"

Also added `platforms.title`, `platforms.subtitle`, and `platforms.cards` descriptions consistent with other locales.

### 4. `src/services/downloads.ts` — Removed VITE_DOWNLOAD_* Dependency

**Changes:**
- `trackAndDownload()`: Now only tracks the download event, returns `undefined` for URL (URLs managed centrally)
- `loadDownloadConfig()`: Now returns empty config `{}`, forcing callers to use platform config from `platforms.ts`
- Removed all `import.meta.env.VITE_DOWNLOAD_*` references (3 variables: WEB, ANDROID, WINDOWS)
- Removed Supabase `download_links` table dependency

## Validation Results

### 1. Web displays correct available status and CTA ✅
### 2. Web CTA points to `https://seeus-web.vercel.app/` ✅
### 3. Android displays correct available status and CTA ✅
### 4. Android CTA points to exact APK URL ✅
### 5. Windows displays coming-soon status ✅
### 6. Windows does not display download CTA ✅
### 7. Windows URL centrally configured for future use ✅
### 8. All three locales display correct labels ✅
### 9. No available platform renders empty/invalid CTA ✅
### 10. No unrelated sections changed ✅
### 11. Application builds successfully ✅

## Verification

- ✅ `npm run build` passes
- ✅ No `VITE_DOWNLOAD_*` references in source files
- ✅ Git status: 4 modified source files, 2 untracked audit reports
- ✅ No commits or merges performed
- ✅ Windows availability is `comingSoon` — no download CTA rendered in UI
- ✅ All platform URLs are exact as specified, preserved without normalization

## Out of Scope (preserved)

- ✅ Supabase configuration — not modified
- ✅ Database queries/schemata — not modified
- ✅ Backend/FastAPI code — not modified
- ✅ Supabase environment variables — not modified
- ✅ Hero, navigation, Footer, Premium, Roadmap, advertising — not modified
- ✅ Other application URLs — not modified
- ✅ Vercel environment settings — not modified