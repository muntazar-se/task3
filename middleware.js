import middlewareModule from 'next-intl/middleware'
import { NextResponse } from 'next/server'
import { routing } from './i18n/routing'

// CRITICAL: must access .default because next-intl v3.26.x wraps the export
const createMiddleware = middlewareModule.default ?? middlewareModule
const intlMiddleware = createMiddleware(routing)

export async function middleware(request) {
  const { pathname } = request.nextUrl
  const isAdminRoute = pathname.includes('/admin')

  const intlResponse = intlMiddleware(request)

  if (!isAdminRoute) {
    return intlResponse
  }

  return intlResponse || NextResponse.next()
}

export const config = {
  matcher: ['/((?!_next|api|.*\\..*).*)']
}
