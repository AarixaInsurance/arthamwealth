'use client'

import React, { useEffect, useState } from 'react'
import { TrendingDown, TrendingUp } from 'lucide-react'
import type { MarketItem } from '@/app/api/market/route'

function formatNum(n: number): string {
  return n.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}

export default function MarketTicker() {
  const [items, setItems] = useState<MarketItem[]>([])
  const [live, setLive] = useState(false)
  const [updatedLabel, setUpdatedLabel] = useState('')

  useEffect(() => {
    let active = true

    const loadMarket = async () => {
      if (document.visibilityState === 'hidden') return
      try {
        const res = await fetch(`/api/market?_t=${Date.now()}`, {
          cache: 'no-store',
          headers: { 'Cache-Control': 'no-cache' },
        })
        if (!res.ok) return
        const data = await res.json()
        if (!active) return
        if (Array.isArray(data?.items) && data.items.length > 0) {
          setItems(data.items)
          setLive(Boolean(data.live))
          if (data.updatedAt) {
            const dt = new Date(data.updatedAt)
            setUpdatedLabel(
              dt.toLocaleTimeString('en-IN', {
                hour: '2-digit',
                minute: '2-digit',
                timeZone: 'Asia/Kolkata',
              }) + ' IST'
            )
          }
        }
      } catch (err) {
        console.debug('[MarketTicker] Refresh failed:', err)
      }
    }

    void loadMarket()
    const timer = setInterval(() => {
      void loadMarket()
    }, 30000)

    return () => {
      active = false
      clearInterval(timer)
    }
  }, [])

  return (
    <div
      className="mt-20 bg-[#0F2D4E] text-[#F7F6F2] border-b border-[#1A96A6]/35 overflow-hidden select-none"
      aria-label="Live Indian Market Ticker"
    >
      <div className="flex items-center h-10">
        {/* Left status slab */}
        <div className="shrink-0 bg-[#133155] border-r border-[#1A96A6]/40 px-4 h-full flex items-center gap-2 z-10">
          <span
            className={`h-2 w-2 rounded-full ${
              live ? 'bg-emerald-400 animate-pulse' : 'bg-[#D1B055]'
            }`}
          />
          <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.16em] text-[#11B5CA] whitespace-nowrap">
            Indian Markets
          </span>
          {updatedLabel && (
            <span className="hidden md:inline text-[10px] text-[#F7F6F2]/60 font-medium">
              · {updatedLabel}
            </span>
          )}
        </div>

        {/* Moving marquee */}
        <div className="flex-1 overflow-hidden relative">
          {items.length === 0 ? (
            <div className="px-5 text-xs text-[#F7F6F2]/70 tracking-wide">
              Fetching live NSE &amp; BSE Indian market figures...
            </div>
          ) : (
            <div className="market-marquee-track flex items-center w-max">
              {[...items, ...items].map((item, idx) => {
                const up = item.change >= 0
                return (
                  <div
                    key={`${item.symbol}-${idx}`}
                    className="flex items-center gap-2.5 px-5 border-r border-white/10 whitespace-nowrap text-xs"
                  >
                    <span className="font-semibold tracking-wider text-[#F7F6F2]">
                      {item.label}
                    </span>
                    <span className="font-mono font-semibold text-[#F7F6F2]">
                      {formatNum(item.price)}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 font-mono text-[11px] font-semibold ${
                        up ? 'text-emerald-400' : 'text-rose-400'
                      }`}
                    >
                      {up ? (
                        <TrendingUp className="h-3 w-3" />
                      ) : (
                        <TrendingDown className="h-3 w-3" />
                      )}
                      {up ? '+' : ''}
                      {item.change.toFixed(2)} ({up ? '+' : ''}
                      {item.changePct.toFixed(2)}%)
                    </span>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
