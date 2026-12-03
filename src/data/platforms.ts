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
  },
  {
    id: 'windows',
    nameKey: 'platforms.cards.windows.name',
    descriptionKey: 'platforms.cards.windows.description',
    availability: 'comingSoon',
  },
  {
    id: 'android',
    nameKey: 'platforms.cards.android.name',
    descriptionKey: 'platforms.cards.android.description',
    availability: 'available',
  },
]