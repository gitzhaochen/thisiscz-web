import type { NextConfig } from 'next'
import createNextIntlPlugin from 'next-intl/plugin'
import { __IS_PROD__ } from '@/lib/constants'
console.log('__IS_PROD__', __IS_PROD__)
// 使用 VERCEL_ENV 来区分环境，只在 production 环境使用 S3 CDN
// VERCEL_ENV: 'production' | 'preview' | 'development'
const withNextIntl = createNextIntlPlugin()

const nextConfig: NextConfig = {
  images: {
    // 图片统一走 Cloudflare CDN/R2 直链，绕过 Vercel 的 /_next/image 优化
    // （Vercel 图片优化额度用完后会返回 402 OPTIMIZED_IMAGE_REQUEST_PAYMENT_REQUIRED，
    //  而 R2 源站本身是 200 正常的）
    unoptimized: true,
    remotePatterns: [
      { protocol: 'https', hostname: '**' },
      { protocol: 'http', hostname: 'localhost' },
    ],
  },
}

export default withNextIntl(nextConfig)
