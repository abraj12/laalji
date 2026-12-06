import {
  Inter,
  JetBrains_Mono,
  Pacifico,
  Plus_Jakarta_Sans,
} from 'next/font/google';
import { SITE_URL } from '@/data/catalog';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-google-inter',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-google-display',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-google-mono',
});

const pacifico = Pacifico({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-google-pacifico',
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Laalji Associates | Paper Cup Manufacturer in Gorakhpur',
    template: '%s | Laalji Associates',
  },
  description:
    'Laalji Associates (LAA LJI Associates) is a disposable paper cup and paper glass manufacturing factory in Rajendra Nagar, Gorakhpur, Uttar Pradesh. Bulk factory-direct supply of 50ml, 80ml tea cups, 100ml coffee glasses, 150ml, 210ml, 250ml, and custom printed paper cups.',
  keywords: [
    'Laalji Associates',
    'LAA LJI Associates',
    'paper cup manufacturer in Gorakhpur',
    'paper glass factory Gorakhpur',
    '80ml tea cup manufacturer',
    'disposable paper cups Uttar Pradesh',
    'chai paper cup wholesale Gorakhpur',
    'custom printed paper cups India',
    'Rajendra Nagar Gorakhpur paper cup factory',
  ],
  authors: [
    { name: 'Laalji Associates', url: SITE_URL },
    { name: 'ALGIONS AI LABS PRIVATE LIMITED', url: 'https://algions.in' },
  ],
  creator: 'ALGIONS AI LABS PRIVATE LIMITED',
  publisher: 'LAA LJI Associates',
  category: 'Manufacturing',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE_URL,
    siteName: 'Laalji Associates',
    title: 'Laalji Associates | Paper Cup Manufacturer in Gorakhpur',
    description:
      'Gorakhpur’s trusted paper cup manufacturing factory. Factory-direct wholesale supply of 50ml, 80ml chai cups, 100ml, 150ml, 210ml, and 250ml disposable paper cups.',
    images: [
      {
        url: '/factory_hero_bg.png',
        width: 1200,
        height: 630,
        alt: 'Laalji Associates Paper Cup Manufacturing Factory in Gorakhpur',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Laalji Associates | Paper Cup Manufacturer in Gorakhpur',
    description:
      'Factory-direct paper cup manufacturing in Gorakhpur — 50ml to 250ml food-grade disposable cups and custom brand printing.',
    images: ['/factory_hero_bg.png'],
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
  icons: {
    icon: 'data:,',
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} ${pacifico.variable}`}
    >
      <body className="antialiased selection:bg-red-600 selection:text-white">
        {children}
      </body>
    </html>
  );
}
