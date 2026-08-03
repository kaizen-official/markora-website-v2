import ServicesPageClient from './servicesClient'

export const metadata = {
  title: 'Services — Student Acquisition & Growth Marketing | Markora',
  description: 'Explore Markora services: student acquisition, brand strategy, digital growth, and institutional partnerships for education providers across Australia.',
  keywords: 'student acquisition services, education marketing, brand strategy universities, digital growth RTO, Markora services',
  openGraph: {
    title: 'Services — Student Acquisition & Growth Marketing | Markora',
    description: 'Student acquisition, brand strategy, digital growth, and partnerships — tailored for universities, colleges, RTOs, and training organisations.',
    url: 'https://markora.com.au/services',
    siteName: 'Markora',
    images: [
      {
        url: 'https://markora.com.au/hero-1.jpg',
        width: 1200,
        height: 630,
        alt: 'Markora Services',
      },
    ],
    locale: 'en_AU',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Services — Student Acquisition & Growth Marketing | Markora',
    description: 'Student acquisition, brand strategy, digital growth, and partnerships for education providers.',
    images: ['https://markora.com.au/hero-1.jpg'],
  },
  alternates: {
    canonical: 'https://markora.com.au/services',
  },
}

export default function ServicesPage() {
  return <ServicesPageClient />
}
