import { getTranslations } from 'next-intl/server'
import { sanityFetch } from '@/sanity/lib/live'
import { SITE_SETTINGS_QUERY } from '@/lib/queries'
import AboutPage from '@/components/sections/AboutPage'
import type { Metadata } from 'next'

interface SanityImage {
  url?:     string
  alt?:     string
  width?:   number
  height?:  number
  blurUrl?: string
}

interface JourneyItem {
  year:  string
  title: { es?: string; en?: string }
  body:  { es?: string; en?: string }
}

interface SiteSettings {
  bio?:               { es?: string; en?: string }
  photographerPhoto?: SanityImage
  behindImages?:      SanityImage[]
  journey?:           JourneyItem[]
  stats?: {
    years?:        number
    projects?:     number
    countries?:    number
    satisfaction?: number
  }
}

export const revalidate = 60

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('metadata.about')
  return {
    title: t('title'),
    description: t('description'),
  }
}

export default async function Page() {
  const settings = await sanityFetch<SiteSettings>({
    query: SITE_SETTINGS_QUERY,
    tags:  ['siteSettings'],
  })

  return (
    <AboutPage
      photographerPhoto={settings?.photographerPhoto}
      behindImages={settings?.behindImages}
      bio={settings?.bio}
      journey={settings?.journey}
      stats={settings?.stats}
    />
  )
}