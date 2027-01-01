const BUILD_ID = (process.env.__ARTHAM_BUILD_ID ??= `artham-${Date.now()}`)

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_BUILD_ID: BUILD_ID,
  },
  generateBuildId: async () => BUILD_ID,
  async headers() {
    const noCacheHeaders = [
      {
        key: 'Cache-Control',
        value: 'no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0',
      },
      {
        key: 'Pragma',
        value: 'no-cache',
      },
      {
        key: 'Expires',
        value: '0',
      },
    ]

    return [
      {
        // Prevent browser/CDN caching on all HTML routes, API routes, and public assets across releases
        source: '/((?!_next/static|_next/image).*)',
        headers: noCacheHeaders,
      },
    ]
  },
}

export default nextConfig
