import { ReactNode } from 'react'
import { getLocale } from 'next-intl/server'
import { Schoolbell, ZCOOL_KuaiLe } from 'next/font/google'
import type { Metadata } from 'next'
import { SITE_URL } from '@/lib/seo'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  other: {
    'google-adsense-account': 'ca-pub-5979869043161336',
  },
}

const schoolbell = Schoolbell({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-schoolbell-loaded',
  display: 'swap',
})

const zcoolKuaiLe = ZCOOL_KuaiLe({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-chinese-loaded',
  display: 'swap',
})

const impactSiteVerification = { value: 'd55e3882-0d77-46b0-94cb-524c28cc8dcc' }
const foSiteVerification = { value: 'e19f76e4-4d8e-468c-8c43-44576c18373c' }

type Props = {
  children: ReactNode
}

export default async function RootLayout({ children }: Props) {
  const locale = await getLocale()

  return (
    <html lang={locale} suppressHydrationWarning>
      <meta name="impact-site-verification" {...impactSiteVerification} />
      <meta name="fo-verify" {...foSiteVerification} />
      <body className={`${schoolbell.variable} ${zcoolKuaiLe.variable}`}>{children}</body>
    </html>
  )
}
