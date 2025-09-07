// middleware.ts - Place this in your project root
import { createMiddlewareClient } from '@supabase/auth-helpers-nextjs'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export async function middleware(req: NextRequest) {
  const res = NextResponse.next()
  const supabase = createMiddlewareClient({ req, res })

  // Refresh session if expired - required for Server Components
  const { data: { session } } = await supabase.auth.getSession()

  // Protect admin routes
  if (req.nextUrl.pathname.startsWith('/admin')) {
    if (!session) {
      // No session, redirect to login
      return NextResponse.redirect(new URL('/auth/login', req.url))
    }

    // Check if user has proper role in users table
    const { data: user } = await supabase
      .from('users')
      .select('role')
      .eq('auth_id', session.user.id)
      .single()

    if (!user || !['ADMIN', 'MANAGER'].includes(user.role)) {
      // User doesn't exist in users table or doesn't have proper role
      return NextResponse.redirect(new URL('/auth/login', req.url))
    }

    // Additional check for admin-only routes
    if (req.nextUrl.pathname.includes('/managers') && user.role !== 'ADMIN') {
      return NextResponse.redirect(new URL('/admin', req.url))
    }
  }

  // Redirect authenticated users away from login page
  if (req.nextUrl.pathname.startsWith('/auth/login') && session) {
    const { data: user } = await supabase
      .from('users')
      .select('role')
      .eq('auth_id', session.user.id)
      .single()

    if (user && ['ADMIN', 'MANAGER'].includes(user.role)) {
      return NextResponse.redirect(new URL('/admin', req.url))
    }
  }

  return res
}

export const config = {
  matcher: ['/admin/:path*', '/auth/:path*']
}