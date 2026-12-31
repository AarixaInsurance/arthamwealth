import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const kind = typeof body?.kind === 'string' ? body.kind : 'contact'

    if (kind === 'newsletter') {
      const email = String(body?.email || '').trim()
      if (!email || !email.includes('@')) {
        return NextResponse.json({ error: 'Valid email is required.' }, { status: 400 })
      }
      return NextResponse.json({ ok: true, kind, email })
    }

    const name = String(body?.name || '').trim()
    const email = String(body?.email || '').trim()
    if (!name || !email || !email.includes('@')) {
      return NextResponse.json(
        { error: 'Name and valid email are required.' },
        { status: 400 }
      )
    }

    return NextResponse.json({
      ok: true,
      kind,
      receivedAt: new Date().toISOString(),
    })
  } catch {
    return NextResponse.json({ error: 'Invalid request payload.' }, { status: 400 })
  }
}
