import { trackEvent, trackDownload } from './analytics'

export interface DownloadConfig {
  web?: string
  windows?: string
  android?: string
  macos?: string
}

/**
 * Tracks a download event for a platform.
 * Note: Download URLs are now managed centrally in src/data/platforms.ts.
 * This function tracks the event but does not return a URL —
 * callers should use the platform config directly.
 */
export function trackAndDownload(
  platform: 'windows' | 'android' | 'macos' | 'web',
  location: 'hero' | 'features' | 'footer'
): string | undefined {
  // Track the download event
  trackEvent(trackDownload(platform, location))

  // URLs are now managed centrally in platforms.ts —
  // this function only tracks the event, URL handling is the caller's responsibility
  return undefined
}

/**
 * Resolves a download URL for a platform from explicit env vars only.
 * Windows always resolves to undefined — it never has an active download link.
 * Missing env vars return undefined without falling back to hardcoded URLs.
 */
export function resolveDownloadUrl(platformId: string): string | undefined {
  switch (platformId) {
    case 'web':
      return downloadWebUrl()
    case 'android':
      return downloadAndroidUrl()
    case 'windows':
    case 'macos':
    default:
      return undefined
  }
}

/** Reads VITE_DOWNLOAD_WEB env var directly. Warns in dev if missing. */
function downloadWebUrl(): string | undefined {
  const url = import.meta.env.VITE_DOWNLOAD_WEB
  if (!url || url.trim() === '') {
    if (import.meta.env.DEV) {
      console.warn('[Downloads] VITE_DOWNLOAD_WEB env var is missing — Web CTA will not be active')
    }
    return undefined
  }
  return url.trim()
}

/** Reads VITE_DOWNLOAD_ANDROID env var directly. Warns in dev if missing. */
function downloadAndroidUrl(): string | undefined {
  const url = import.meta.env.VITE_DOWNLOAD_ANDROID
  if (!url || url.trim() === '') {
    if (import.meta.env.DEV) {
      console.warn(
        '[Downloads] VITE_DOWNLOAD_ANDROID env var is missing — Android CTA will not be active'
      )
    }
    return undefined
  }
  return url.trim()
}

/**
 * Loads Web and Android download URLs from env vars.
 * Returns the config shape expected by MoviePage.vue and TvShow.vue watch dialogs.
 * Missing env vars resolve to undefined without throwing.
 */
export async function loadDownloadConfig(): Promise<DownloadConfig> {
  return {
    web: downloadWebUrl(),
    android: downloadAndroidUrl(),
  }
}

