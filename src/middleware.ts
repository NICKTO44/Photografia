import createMiddleware from 'next-intl/middleware'
import { routing } from './i18n/routing'

export default createMiddleware(routing)

export const config = {
  // No aplicar el middleware a /api, /studio (Sanity), archivos estáticos ni _next
  matcher: ['/((?!api|studio|_next|.*\\..*).*)'],
}
