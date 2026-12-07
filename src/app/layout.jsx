import {
  Inter,
  JetBrains_Mono,
  Pacifico,
  Plus_Jakarta_Sans,
} from 'next/font/google';
import {
  BUSINESS_NAME,
  CANONICAL_HOME_URL,
  OG_IMAGES,
  SITE_URL,
} from '@/data/catalog';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-google-inter',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-google-display',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-google-mono',
});

const pacifico = Pacifico({
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
  preload: false,
  variable: '--font-google-pacifico',
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `Paper Cup Manufacturer in Gorakhpur | ${BUSINESS_NAME}`,
    template: `%s | ${BUSINESS_NAME}`,
  },
  description:
    'Laalji Associates manufactures disposable paper cups (50 ml to 250 ml) in Rajendra Nagar, Gorakhpur for tea, coffee, catering & wholesale bulk supply.',
  keywords: [
    'Laalji Associates',
    'paper cup manufacturer in Gorakhpur',
    'paper glass factory Gorakhpur',
    'disposable paper cup manufacturer Uttar Pradesh',
    '80 ml tea paper cup',
    'wholesale paper cup supplier Gorakhpur',
    '50 ml to 250 ml paper cups',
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
    title: `Paper Cup Manufacturer in Gorakhpur | ${BUSINESS_NAME}`,
    description:
      'Disposable paper cup manufacturing in Rajendra Nagar, Gorakhpur — 50 ml to 250 ml wholesale catalogue.',
    images: [OG_IMAGES.home],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Paper Cup Manufacturer in Gorakhpur | ${BUSINESS_NAME}`,
    description:
      'Disposable paper cup manufacturing in Gorakhpur — 50 ml, 80 ml, 100 ml, 150 ml, 210 ml, and 250 ml wholesale range.',
    images: [OG_IMAGES.home.url],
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
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
      { url: '/favicon-144x144.png', sizes: '144x144', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
};

export const viewport = {
  themeColor: '#0B6B32',
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} ${pacifico.variable}`}
    >
      <body className="antialiased selection:bg-[#1f6b4f] selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-[var(--accent)] focus:text-white focus:px-4 focus:py-2 focus:rounded-lg focus:text-sm focus:font-semibold focus:shadow-lg"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
