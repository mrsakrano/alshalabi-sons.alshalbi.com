import type { Metadata } from 'next'
import { IBM_Plex_Sans_Arabic } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const ibmPlexArabic = IBM_Plex_Sans_Arabic({ 
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-arabic'
})

export const metadata: Metadata = {
  title: 'عيادة أبو زيد الشلبي | خبراء الختان في الأردن',
  description: 'عيادة متخصصة في خدمات الختان الآمنة للأطفال في إربد، الأردن. خبرة عائلية تمتد لأكثر من 100 عام مع أعلى معايير النظافة والتعقيم.',
  keywords: 'ختان، تطهير، إربد، الأردن، عيادة، أطفال، أبو زيد الشلبي',
  openGraph: {
    title: 'عيادة أبو زيد الشلبي | خبراء الختان في الأردن',
    description: 'خدمات ختان آمنة ومتخصصة للأطفال مع خبرة عائلية تمتد لأكثر من 100 عام',
    locale: 'ar_JO',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${ibmPlexArabic.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
