import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
});

export const metadata: Metadata = {
  title: 'ONGMATECH GLOBAL LTD — Construction & Smart Technology',
  description:
    'Professional construction, engineering, electrical, ELV, metal fabrication, plumbing, and smart home automation solutions delivered with quality and excellence.',
  openGraph: {
    title: 'ONGMATECH GLOBAL LTD — Construction & Smart Technology',
    description:
      'Professional construction, engineering, electrical, ELV, metal fabrication, plumbing, and smart home automation solutions delivered with quality and excellence.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ONGMATECH GLOBAL LTD — Construction & Smart Technology',
    description:
      'Professional construction, engineering, electrical, ELV, metal fabrication, plumbing, and smart home automation solutions delivered with quality and excellence.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${jakarta.variable} scroll-smooth`}>
      <body
        suppressHydrationWarning
        className="font-sans antialiased bg-white text-slate-900 selection:bg-blue-600 selection:text-white"
      >
        {children}
      </body>
    </html>
  );
}
