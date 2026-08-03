import AboutPageClient from './aboutClient'

export const metadata = {
  title: 'About Markora — Growth Marketing for Education Providers',
  description: 'Learn about Markora — a growth marketing and student acquisition partner helping universities, colleges, RTOs, and training organisations across Australia build direct enquiry pipelines.',
  keywords: 'about Markora, education marketing Australia, student acquisition partner, university marketing, RTO growth, Build Your Market',
  openGraph: {
    title: 'About Markora — Growth Marketing for Education Providers',
    description: 'Markora helps education providers generate direct student enquiries through ethical, data-driven marketing. Learn about our mission, values, and approach.',
    url: 'https://markora.com.au/about',
    siteName: 'Markora',
    images: [
      {
        url: 'https://markora.com.au/hero-2.jpg',
        width: 1200,
        height: 630,
        alt: 'About Markora',
      },
    ],
    locale: 'en_AU',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Markora — Growth Marketing for Education Providers',
    description: 'Markora helps education providers generate direct student enquiries through ethical, data-driven marketing.',
    images: ['https://markora.com.au/hero-2.jpg'],
  },
  alternates: {
    canonical: 'https://markora.com.au/about',
  },
}

export default function AboutPage() {
  return <AboutPageClient />
}
