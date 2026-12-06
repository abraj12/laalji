import {
  Inter,
  JetBrains_Mono,
  Pacifico,
  Plus_Jakarta_Sans,
} from 'next/font/google';
import { BUSINESS_NAME, CANONICAL_HOME_URL, SITE_URL } from '@/data/catalog';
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
    default: `${BUSINESS_NAME} | Paper Cup Manufacturer in Gorakhpur`,
    template: `%s | ${BUSINESS_NAME}`,
  },
  description:
    'Laalji Associates is a disposable paper cup and paper glass manufacturing factory in Rajendra Nagar, Gorakhpur, Uttar Pradesh. Wholesale supply in 50 ml, 80 ml, 100 ml, 150 ml, 210 ml, and 250 ml capacities.',
  keywords: [
    'Laalji Associates',
    'paper cup manufacturer in Gorakhpur',
    'paper glass factory Gorakhpur',
    '80 ml tea paper cup',
    'disposable paper cups Uttar Pradesh',
    'wholesale paper cup supplier Gorakhpur',
    'custom printed paper cups',
    'Rajendra Nagar Gorakhpur paper cup factory',
  ],
  authors: [
    { name: BUSINESS_NAME, url: CANONICAL_HOME_URL },
    { name: 'ALGIONS AI LABS PRIVATE LIMITED', url: 'https://algions.in' },
  ],
  creator: 'ALGIONS AI LABS PRIVATE LIMITED',
  publisher: BUSINESS_NAME,
  category: 'Manufacturing',
  alternates: {
    canonical: CANONICAL_HOME_URL,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: CANONICAL_HOME_URL,
    siteName: BUSINESS_NAME,
    title: `${BUSINESS_NAME} | Paper Cup Manufacturer in Gorakhpur`,
    description:
      'Paper cup and disposable paper glass manufacturing factory in Gorakhpur supplying 50 ml to 250 ml cups for wholesale and bulk buyers.',
    images: [
      {
        url: '/factory_hero_bg.png',
        width: 1024,
        height: 1024,
        alt: 'Laalji Associates paper cup manufacturing facility in Gorakhpur',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${BUSINESS_NAME} | Paper Cup Manufacturer in Gorakhpur`,
    description:
      'Disposable paper cup manufacturing in Gorakhpur — 50 ml, 80 ml, 100 ml, 150 ml, 210 ml, and 250 ml wholesale catalogue.',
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
      <body className="antialiased selection:bg-[#1f6b4f] selection:text-white">
        {children}
      </body>
    </html>
  );
}
