import type { Metadata } from 'next'
import { Inter, Poppins } from 'next/font/google'
import '@/styles/globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const poppins = Poppins({ 
  weight: ['400', '500', '600', '700', '800'],
  subsets: ['latin'],
  variable: '--font-poppins'
})

export const metadata: Metadata = {
  title: 'Crop Yield Prediction - AI-Powered Agricultural Intelligence',
  description: 'AI-powered platform for crop yield prediction and optimization, helping farmers increase productivity through data-driven insights.',
  keywords: ['agriculture', 'crop yield', 'AI prediction', 'farming', 'agritech', 'Odisha'],
  authors: [{ name: 'Government of Odisha - Electronics & IT Department' }],
  creator: 'Government of Odisha',
  publisher: 'Electronics & IT Department, Odisha',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://crop-yield-prediction.odisha.gov.in'),
  openGraph: {
    title: 'Crop Yield Prediction - AI-Powered Agricultural Intelligence',
    description: 'Increase your farm productivity by at least 10% through AI-driven crop yield predictions and optimization recommendations.',
    url: 'https://crop-yield-prediction.odisha.gov.in',
    siteName: 'Crop Yield Prediction Platform',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: '/assets/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Crop Yield Prediction Platform'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Crop Yield Prediction - AI-Powered Agricultural Intelligence',
    description: 'AI-powered platform helping farmers increase productivity through data-driven insights.',
    images: ['/assets/images/twitter-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  manifest: '/manifest.json',
  icons: {
    icon: '/assets/icons/favicon.ico',
    shortcut: '/assets/icons/favicon-16x16.png',
    apple: '/assets/icons/apple-touch-icon.png',
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className={`${inter.className} antialiased`}>
        <div id="root" className="min-h-screen bg-background">
          {children}
        </div>
        {/* Accessibility announcements */}
        <div id="announcements" aria-live="polite" aria-atomic="true" className="sr-only" />
        {/* Loading indicator for screen readers */}
        <div id="loading-announcer" aria-live="assertive" aria-atomic="true" className="sr-only" />
      </body>
    </html>
  )
}