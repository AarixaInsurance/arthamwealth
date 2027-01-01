'use client'

import { useEffect, useRef } from 'react'

const CLIENT_BUILD_ID = process.env.NEXT_PUBLIC_BUILD_ID || ''

async function clearBrowserCaches(): Promise<void> {
  if (typeof window === 'undefined') return

  if ('caches' in window) {
    try {
      const keys = await caches.keys()
      await Promise.all(keys.map((key) => caches.delete(key)))
    } catch (err) {
      console.warn('[AutoRefresh] Could not clear Cache Storage:', err)
    }
  }

  if ('serviceWorker' in navigator) {
    try {
      const registrations = await navigator.serviceWorker.getRegistrations()
      await Promise.all(registrations.map((reg) => reg.unregister()))
    } catch (err) {
      console.warn('[AutoRefresh] Could not unregister service workers:', err)
    }
  }
}

export default function AutoRefreshWatcher() {
  const checkingRef = useRef(false)
  const reloadingRef = useRef(false)

  useEffect(() => {
    const triggerReload = () => {
      if (reloadingRef.current) return
      reloadingRef.current = true
      clearBrowserCaches().finally(() => {
        window.location.reload()
      })
    }

    const checkServerBuild = async () => {
      if (checkingRef.current || reloadingRef.current) return
      if (document.visibilityState === 'hidden') return
      checkingRef.current = true

      try {
        const res = await fetch(`/api/version?_t=${Date.now()}`, {
          cache: 'no-store',
          headers: {
            'Cache-Control': 'no-cache, no-store, must-revalidate',
            Pragma: 'no-cache',
          },
        })
        if (!res.ok) return

        const data = await res.json()
        const serverBuildId = typeof data?.buildId === 'string' ? data.buildId : ''

        if (CLIENT_BUILD_ID && serverBuildId && serverBuildId !== CLIENT_BUILD_ID) {
          triggerReload()
        }
      } catch (err) {
        console.debug('[AutoRefresh] Version check skipped:', err)
      } finally {
        checkingRef.current = false
      }
    }

    const handleChunkError = (msg: string) => {
      if (
        msg.includes('ChunkLoadError') ||
        msg.includes('Loading chunk') ||
        msg.includes('Failed to fetch dynamically imported module') ||
        msg.includes('CSS_CHUNK_LOAD_FAILED')
      ) {
        triggerReload()
      }
    }

    const onVisibilityOrFocus = () => {
      if (document.visibilityState === 'visible') {
        void checkServerBuild()
      }
    }

    const onError = (e: ErrorEvent) => handleChunkError(e?.message || '')
    const onRejection = (e: PromiseRejectionEvent) => {
      const msg = e?.reason instanceof Error ? e.reason.message : String(e?.reason || '')
      handleChunkError(msg)
    }

    void checkServerBuild()
    const interval = setInterval(() => {
      void checkServerBuild()
    }, 30000)

    document.addEventListener('visibilitychange', onVisibilityOrFocus)
    window.addEventListener('focus', onVisibilityOrFocus)
    window.addEventListener('error', onError)
    window.addEventListener('unhandledrejection', onRejection)

    return () => {
      clearInterval(interval)
      document.removeEventListener('visibilitychange', onVisibilityOrFocus)
      window.removeEventListener('focus', onVisibilityOrFocus)
      window.removeEventListener('error', onError)
      window.removeEventListener('unhandledrejection', onRejection)
    }
  }, [])

  return null
}
