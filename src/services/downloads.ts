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
 * Loads the full download config from centralized platform data.
 * Returns empty config to indicate URLs should be sourced from platforms.ts.
 */
export async function loadDownloadConfig(): Promise<DownloadConfig> {
  // Download URLs are now managed centrally in src/data/platforms.ts
  // This returns empty config to force callers to use platform config directly
  return {}
}