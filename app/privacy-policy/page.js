import PrivacyPageClient from './privacyClient'

export const metadata = {
  title: 'Privacy Policy | Markora',
  description: 'Read the privacy policy of Markora. Learn how we collect, use, and protect your personal information when you use our education marketing services.',
  keywords: 'privacy policy, data protection, Markora privacy, personal information, Australian privacy',
  openGraph: {
    title: 'Privacy Policy | Markora',
    description: 'Read the privacy policy of Markora. Learn how we collect, use, and protect your personal information.',
    url: 'https://markora.com.au/privacy-policy',
    siteName: 'Markora',
    images: [
      {
        url: 'https://markora.com.au/hero-2.jpg',
        width: 1200,
        height: 630,
        alt: 'Privacy Policy — Markora',
      },
    ],
    locale: 'en_AU',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Privacy Policy | Markora',
    description: 'Read the privacy policy of Markora. Learn how we collect, use, and protect your personal information.',
    images: ['https://markora.com.au/hero-2.jpg'],
  },
  alternates: {
    canonical: 'https://markora.com.au/privacy-policy',
  },
}

export default function PrivacyPage() {
  return <PrivacyPageClient />
}
