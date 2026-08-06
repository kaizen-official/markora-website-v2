import ContactPageClient from './contactClient'

export const metadata = {
  title: 'Contact Markora - Book a Discovery Call',
  description: 'Get in touch with Markora to discuss student acquisition, brand strategy, and digital growth for your education institution. Book a discovery call today.',
  keywords: 'contact Markora, education marketing enquiry, discovery call, student acquisition consultation, support@markora.com.au',
  openGraph: {
    title: 'Contact Markora - Book a Discovery Call',
    description: 'Get in touch with Markora to discuss student acquisition and growth marketing for your education institution.',
    url: 'https://markora.com.au/contact',
    siteName: 'Markora',
    images: [
      {
        url: 'https://markora.com.au/hero-2.jpg',
        width: 1200,
        height: 630,
        alt: 'Contact Markora',
      },
    ],
    locale: 'en_AU',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Markora - Book a Discovery Call',
    description: 'Get in touch with Markora to discuss student acquisition and growth marketing for your education institution.',
    images: ['https://markora.com.au/hero-2.jpg'],
  },
  alternates: {
    canonical: 'https://markora.com.au/contact',
  },
}

export default function ContactPage() {
  return <ContactPageClient />
}
