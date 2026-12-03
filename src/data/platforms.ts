export interface PlatformTranslationKeys {
  id: string
  nameKey: string
  descriptionKey: string
  availability: 'available' | 'comingSoon'
  url?: string
}

export interface PlatformConfig {
  id: string
  nameKey: string
  descriptionKey: string
  availability: 'available' | 'comingSoon'
  url?: string
}

export const platformsSection = {
  titleKey: 'platforms.title',
  subtitleKey: 'platforms.subtitle',
}

export const platforms: PlatformConfig[] = [
  {
    id: 'web',
    nameKey: 'platforms.cards.web.name',
    descriptionKey: 'platforms.cards.web.description',
    availability: 'available',
    url: 'https://seeus-web.vercel.app/',
  },
  {
    id: 'windows',
    nameKey: 'platforms.cards.windows.name',
    descriptionKey: 'platforms.cards.windows.description',
    availability: 'comingSoon',
    url: 'https://github.com/watch-next/seeUs-landing/releases/download/v1.0.0-rc.2/seeus-win-1.0.0.rar',
  },
  {
    id: 'android',
    nameKey: 'platforms.cards.android.name',
    descriptionKey: 'platforms.cards.android.description',
    availability: 'available',
    url: 'https://github.com/watch-next/seeUs-landing/releases/download/v1.0.1%2B5/SeeUs-v1.0.5.apk',
  },
]