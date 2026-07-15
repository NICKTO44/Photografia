'use client'

import { useCallback } from 'react'
import { useLocale } from 'next-intl'
import { useRouter, usePathname } from '@/i18n/navigation'
import type { Lang, BilingualString } from '@/types'

/**
 * Compat layer: misma API que el useLang() original (lang, setLang, t),
 * pero ahora respaldado por next-intl. El idioma ya no es un estado
 * de React en memoria — viene del dominio/subdominio de la URL, así
 * que persiste al recargar, funciona en SSR y es correcto para SEO.
 *
 * setLang('en') navega al dominio en inglés conservando la ruta actual.
 */
export function useLang() {
  const lang = useLocale() as Lang
  const router = useRouter()
  const pathname = usePathname()

  const setLang = useCallback(
    (l: Lang) => {
      router.replace(pathname, { locale: l })
    },
    [router, pathname]
  )

  const t = useCallback(
    (str: BilingualString) => str[lang] ?? str.es,
    [lang]
  )

  return { lang, setLang, t }
}
