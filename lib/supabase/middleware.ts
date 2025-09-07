import { NextResponse, type NextRequest } from "next/server"
import { createClient } from "./middleware-client"

export async function middleware(request: NextRequest) {
  const response = NextResponse.next()
  const supabase = createClient(request, response)

  // Try to refresh the session first
  await supabase.auth.getSession()

  // IMPORTANT: If you remove getUser() and you use server-side rendering
  // with the Supabase client, your users may be randomly logged out.
  const {
    data: { user },
  } = await supabase.auth.getUser()

  // Only protect /admin routes
  if (!user && request.nextUrl.pathname.startsWith("/admin")) {
    const url = request.nextUrl.clone()
    url.pathname = "/auth/login"
    return NextResponse.redirect(url)
  }

  return response
}

// Limit middleware to specific routes
export const config = {
  matcher: ["/admin/:path*"],
}