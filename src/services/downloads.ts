import { trackEvent, trackDownload } from './analytics'
import { platforms } from '@/data/platforms'
import { platforms } from '@/data/platforms'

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
 * Resolves a download URL for a platform.
 * Priority: VITE_DOWNLOAD_* env var > platforms.ts fallback URL.
 * Missing platform entries resolve to undefined without throwing.
 */
export function resolveDownloadUrl(platformId: string): string | undefined {
  const envKey = `VITE_DOWNLOAD_${platformId.toUpperCase()}` as
    | 'VITE_DOWNLOAD_WEB'
    | 'VITE_DOWNLOAD_ANDROID'
    | 'VITE_DOWNLOAD_WINDOWS'
    | 'VITE_DOWNLOAD_MACOS'
  const envUrl = import.meta.env[envKey]
  if (envUrl && envUrl.trim() !== '') {
    return envUrl
  }
  return platforms.find((p) => p.id === platformId)?.url
}

/**
 * Loads Web and Android download URLs from the centralized platform configuration.
 * Returns the config shape expected by MoviePage.vue and TvShow.vue watch dialogs.
 * Missing platform entries resolve to undefined without throwing.
 */
export async function loadDownloadConfig(): Promise<DownloadConfig> {
  return {
    web: resolveDownloadUrl('web'),
    android: resolveDownloadUrl('android'),
  }
}

