import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

export async function GET() {
  const url = process.env.SUPABASE_URL
  const anonKey = process.env.SUPABASE_ANON_KEY

  if (!url || !anonKey) {
    return NextResponse.json(
      { error: 'Supabase environment variables are not configured.' },
      { status: 503, headers: { 'Cache-Control': 'no-store' } },
    )
  }

  // Supabase URL + anon/publishable key are intended for browser use.
  // Never place a service_role or secret key in this response.
  return NextResponse.json(
    { url, anonKey },
    { headers: { 'Cache-Control': 'no-store' } },
  )
}
