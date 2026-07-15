import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { notFound } from 'next/navigation'
import { NextIntlClientProvider, hasLocale } from 'next-intl'
import { getMessages, setRequestLocale } from 'next-intl/server'
import { routing, type Locale } from '@/i18n/routing'
import { LangToggle } from '@/components/ui/LangToggle'
import { DockNav } from '@/components/layout/DockNav'
import { Footer } from '@/components/layout/Footer'
import { FloatingContactButtons } from '@/components/layout/FloatingContactButtons'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://eikhonphoto.photography'
const EN_SITE_URL = SITE_URL.replace('https://', 'https://en.')

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export const viewport: Viewport = {
  themeColor: '#0A0A0A',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const isEs = locale === 'es'

  const brand = 'Eikhonphoto Photography'
  const tagline = isEs ? 'Donde la luz se convierte en arte' : 'Where light becomes art'
  const description = isEs
    ? 'Portfolio de fotografía premium: moda editorial, bodas luxury, arquitectura, retratos y lifestyle.'
    : 'Premium photography portfolio: editorial fashion, luxury weddings, architecture, portraits and lifestyle.'

  return {
    metadataBase: new URL(isEs ? SITE_URL : EN_SITE_URL),
    title: {
      default: `${brand} — ${tagline}`,
      template: `%s | ${brand}`,
    },
    description,
    authors: [{ name: brand }],
    creator: brand,
    alternates: {
      languages: {
        es: SITE_URL,
        en: EN_SITE_URL,
      },
    },
    openGraph: {
      type: 'website',
      locale: isEs ? 'es_ES' : 'en_US',
      alternateLocale: isEs ? 'en_US' : 'es_ES',
      siteName: brand,
      title: `${brand} — ${tagline}`,
      description,
      images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: brand }],
    },
    twitter: {
      card: 'summary_large_image',
      title: brand,
      description: tagline,
      images: ['/og-image.jpg'],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
    },
  }
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()

  // Habilita renderizado estático para esta página con este locale
  setRequestLocale(locale as Locale)

  const messages = await getMessages()

  return (
    <NextIntlClientProvider messages={messages}>
      {children}
      <Footer />

      {/*
        Contenedor fixed que ocupa todo el viewport pero no bloquea clicks.
        LangToggle y DockNav viven aquí — así comparten el mismo
        contexto de posicionamiento y left:50% del dock es
        siempre el 50% real del viewport.
      */}
      <div className="pointer-events-none fixed inset-0 z-[100]" aria-hidden="false">
        {/* LangToggle — esquina superior derecha */}
        <div className="pointer-events-auto absolute right-6 top-6">
          <LangToggle />
        </div>

        {/* DockNav — centrado abajo */}
        <div className="pointer-events-auto absolute bottom-8 left-1/2 -translate-x-1/2">
          <DockNav />
        </div>

        {/* FloatingContactButtons — esquina inferior derecha en todas las pantallas.
            En móvil sube más (bottom-28) para no chocar con el DockNav de abajo. */}
        <div className="pointer-events-auto absolute bottom-28 right-4 sm:bottom-8 sm:right-6">
          <FloatingContactButtons />
        </div>
      </div>
    </NextIntlClientProvider>
  )
}