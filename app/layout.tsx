import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import { buildStructuredDataJsonLd } from '@/lib/site-data';
import './globals.css';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
});

const rawAppUrl = process.env.APP_URL;
const resolvedSiteUrl =
  rawAppUrl && rawAppUrl.startsWith('http')
    ? rawAppUrl
    : 'https://ongmatechglobal.com';

export const metadata: Metadata = {
  metadataBase: new URL(resolvedSiteUrl),
  title: 'ONGMATECH GLOBAL LTD — Construction & Smart Technology',
  description:
    'Professional construction, engineering, electrical, ELV, metal fabrication, plumbing, and smart home automation solutions delivered with quality and excellence.',
  keywords: [
    'ONGMATECH GLOBAL LTD',
    'Building Construction Lagos',
    'Smart Home Automation Nigeria',
    'Solar and Inverter Installation Lagos',
    'Electrical Engineering & Wiring',
    'ELV Systems Installation',
    'Renovation and Interior Finishing',
    'Metal Fabrication & Gates',
    'Plumbing & Borehole Services Alimosho',
  ],
  authors: [{ name: 'ONGMATECH GLOBAL LTD' }],
  creator: 'ONGMATECH GLOBAL LTD',
  publisher: 'ONGMATECH GLOBAL LTD',
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: 'ONGMATECH GLOBAL LTD — Construction & Smart Technology',
    description:
      'Professional construction, engineering, electrical, ELV, metal fabrication, plumbing, and smart home automation solutions delivered with quality and excellence.',
    url: '/',
    siteName: 'ONGMATECH GLOBAL LTD',
    locale: 'en_NG',
    type: 'website',
    images: [
      {
        url: '/images/hero-bg.jpg',
        width: 1080,
        height: 720,
        alt: 'ONGMATECH GLOBAL LTD — Building the Future with Quality & Excellence',
      },
      {
        url: '/images/ongmatech-logo.jpeg',
        width: 500,
        height: 500,
        alt: 'ONGMATECH GLOBAL LTD Official Logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ONGMATECH GLOBAL LTD — Construction & Smart Technology',
    description:
      'Professional construction, engineering, electrical, ELV, metal fabrication, plumbing, and smart home automation solutions delivered with quality and excellence.',
    images: ['/images/hero-bg.jpg'],
  },
  icons: {
    icon: '/images/ongmatech-logo.jpeg',
    apple: '/images/ongmatech-logo.jpeg',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = buildStructuredDataJsonLd(resolvedSiteUrl);

  return (
    <html lang="en" className={`${jakarta.variable} scroll-smooth`}>
      <body
        suppressHydrationWarning
        className="font-sans antialiased bg-white text-slate-900 selection:bg-blue-600 selection:text-white"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}

