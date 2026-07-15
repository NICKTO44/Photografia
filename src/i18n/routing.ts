import { defineRouting } from 'next-intl/routing'

/**
 * Ruteo por dominio:
 *   eikhonphoto.photography     -> español (idioma por defecto)
 *   en.eikhonphoto.photography  -> inglés
 *
 * localePrefix: 'never' porque el idioma lo determina el subdominio,
 * no queremos /es/ ni /en/ en la URL.
 *
 * IMPORTANTE: los dominios de dev y de producción NO pueden convivir
 * en la misma lista — si hay dos dominios que sirven el mismo locale
 * (ej. el .local de desarrollo y el real de producción), next-intl no
 * sabe a cuál mandarte al cambiar de idioma y el LangToggle se rompe.
 * Por eso se elige un solo set según el entorno.
 *
 * Dev local: agrega esto a /etc/hosts:
 *   127.0.0.1 eikhonphoto.local
 *   127.0.0.1 en.eikhonphoto.local
 */
const isDev = process.env.NODE_ENV === 'development'

const domains = isDev
  ? [
      { domain: 'eikhonphoto.local:3000', defaultLocale: 'es' as const, locales: ['es' as const] },
      { domain: 'en.eikhonphoto.local:3000', defaultLocale: 'en' as const, locales: ['en' as const] },
    ]
  : [
      { domain: 'eikhonphoto.photography', defaultLocale: 'es' as const, locales: ['es' as const] },
      { domain: 'en.eikhonphoto.photography', defaultLocale: 'en' as const, locales: ['en' as const] },
    ]

export const routing = defineRouting({
  locales: ['es', 'en'],
  defaultLocale: 'es',
  localePrefix: 'never',
  domains,
})

export type Locale = (typeof routing.locales)[number]
