import { getTranslations } from 'next-intl/server'
import { sanityFetch } from '@/sanity/lib/live'
import { ALL_SERVICES_QUERY } from '@/lib/queries'
import type { SanityService } from '@/types/service'
import ServicesClient from './ServicesClient'
import type { Metadata } from 'next'

export const revalidate = 60

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('metadata.services')
  return {
    title: t('title'),
    description: t('description'),
  }
}

export default async function ServicesPage() {
  const services = await sanityFetch<SanityService[]>({
    query: ALL_SERVICES_QUERY,
    tags: ['service'],
  })

  return <ServicesClient services={services ?? []} />
}