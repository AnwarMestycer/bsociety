import { createServerClient } from "@supabase/ssr"
import { NextRequest, NextResponse } from "next/server"

export function createClient(request: NextRequest, response: NextResponse) {
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
       
      },
    },
  )
}
