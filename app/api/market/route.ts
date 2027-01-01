import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'
export const revalidate = 0

export interface MarketItem {
  symbol: string
  label: string
  price: number
  change: number
  changePct: number
}

const INDIAN_INDICES = [
  { symbol: '^NSEI', label: 'NIFTY 50' },
  { symbol: '^BSESN', label: 'SENSEX' },
  { symbol: '^NSEBANK', label: 'NIFTY BANK' },
  { symbol: '^CNXIT', label: 'NIFTY IT' },
  { symbol: '^CNXFIN', label: 'NIFTY FIN SERVICE' },
  { symbol: '^NSMIDCP', label: 'NIFTY NEXT 50' },
  { symbol: '^CNX100', label: 'NIFTY 100' },
  { symbol: '^INDIAVIX', label: 'INDIA VIX' },
]

let lastGoodSnapshot: { items: MarketItem[]; updatedAt: string } | null = null

async function fetchIndex(symbol: string, label: string): Promise<MarketItem | null> {
  try {
    const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(
      symbol
    )}?interval=1d&range=1d`
    const res = await fetch(url, {
      cache: 'no-store',
      signal: AbortSignal.timeout(4500),
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; ArthamWealth/1.0)',
      },
    })
    if (!res.ok) return null
    const json = await res.json()
    const meta = json?.chart?.result?.[0]?.meta
    const price = Number(meta?.regularMarketPrice)
    const prevClose = Number(meta?.chartPreviousClose ?? meta?.previousClose)
    if (!Number.isFinite(price) || !Number.isFinite(prevClose) || prevClose === 0) {
      return null
    }
    const change = price - prevClose
    const changePct = (change / prevClose) * 100
    return { symbol, label, price, change, changePct }
  } catch (err) {
    console.warn(`[MarketAPI] Failed to fetch ${symbol}:`, err)
    return null
  }
}

export async function GET() {
  const results = await Promise.all(
    INDIAN_INDICES.map((idx) => fetchIndex(idx.symbol, idx.label))
  )
  const items = results.filter((item): item is MarketItem => item !== null)
  const headers = {
    'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0',
    Pragma: 'no-cache',
    Expires: '0',
  }

  if (items.length > 0) {
    const payload = {
      items,
      updatedAt: new Date().toISOString(),
      live: true,
    }
    lastGoodSnapshot = { items, updatedAt: payload.updatedAt }
    return NextResponse.json(payload, { status: 200, headers })
  }

  if (lastGoodSnapshot) {
    return NextResponse.json(
      {
        items: lastGoodSnapshot.items,
        updatedAt: lastGoodSnapshot.updatedAt,
        live: false,
      },
      { status: 200, headers }
    )
  }

  return NextResponse.json(
    {
      items: [],
      updatedAt: new Date().toISOString(),
      live: false,
    },
    { status: 200, headers }
  )
}
