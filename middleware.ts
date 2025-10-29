import { type NextRequest } from 'next/server'
import { updateSession } from '@/lib/supabase/middleware'
import { NextResponse } from 'next/server'

export async function middleware(request: NextRequest) {
  const { response, user, supabase } = await updateSession(request)

  // Rutas públicas
  const publicRoutes = ['/login', '/registro', '/']
  const isPublicRoute = publicRoutes.some(route => 
    request.nextUrl.pathname.startsWith(route)
  )

  // Si no está autenticado y intenta acceder a ruta protegida
  if (!user && !isPublicRoute) {
    const redirectUrl = new URL('/login', request.url)
    redirectUrl.searchParams.set('redirect', request.nextUrl.pathname)
    return NextResponse.redirect(redirectUrl)
  }

  // Si está autenticado e intenta ir a login/registro
  if (user && (request.nextUrl.pathname === '/login' || request.nextUrl.pathname === '/registro')) {
    return NextResponse.redirect(new URL('/seleccionar-campana', request.url))
  }

  // Verificar acceso a campañas específicas
  if (request.nextUrl.pathname.startsWith('/c/') && user) {
    const slug = request.nextUrl.pathname.split('/')[2]
    
    if (slug) {
      const { data: membership } = await supabase
        .from('campaign_members')
        .select('role, status, campaigns!inner(slug)')
        .eq('user_id', user.id)
        .eq('campaigns.slug', slug)
        .eq('status', 'active')
        .single()

      if (!membership) {
        return NextResponse.redirect(new URL('/sin-acceso', request.url))
      }
    }
  }

  return response
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}