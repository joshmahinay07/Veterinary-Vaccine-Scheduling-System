import { createServerClient } from '@supabase/ssr'
import { NextResponse } from 'next/server'

export async function middleware(request) {
  let supabaseResponse = NextResponse.next({ request })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          )
          supabaseResponse = NextResponse.next({ request })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  // Refresh session — required for SSR
  const { data: { user } } = await supabase.auth.getUser()

  const { pathname } = request.nextUrl

  // Protect /admin routes (Staff Only)
  if (pathname.startsWith('/admin') && (!user || user.user_metadata.role === 'customer')) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  // Protect /customer routes (Customer Only)
  if (pathname.startsWith('/customer/dashboard') && (!user || user.user_metadata.role !== 'customer')) {
    return NextResponse.redirect(new URL('/customer/login', request.url))
  }

  // Auth pages redirects
  if (user) {
    if (pathname === '/login' || pathname === '/signup') {
      return NextResponse.redirect(new URL('/admin/dashboard', request.url))
    }
    if (pathname === '/customer/login' || pathname === '/customer/signup') {
      return NextResponse.redirect(new URL('/customer/dashboard', request.url))
    }
  }

  // Root redirect
  if (pathname === '/') {
    if (user?.user_metadata.role === 'customer') return NextResponse.redirect(new URL('/customer/dashboard', request.url))
    if (user) return NextResponse.redirect(new URL('/admin/dashboard', request.url))
    return NextResponse.redirect(new URL('/customer/login', request.url)) // Default to customer login
  }

  return supabaseResponse
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
