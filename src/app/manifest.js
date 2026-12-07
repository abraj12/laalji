export default function manifest() {
  return {
    name: 'Laalji Associates — Paper Cup Manufacturing',
    short_name: 'Laalji',
    description:
      'Paper cup manufacturing unit in Gorakhpur supplying 50 ml, 80 ml, 100 ml, 150 ml, 210 ml, and 250 ml disposable paper cups for wholesale buyers.',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    background_color: '#FFFFFF',
    theme_color: '#0B6B32',
    icons: [
      {
        src: '/favicon-192x192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/favicon-512x512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
    ],
  };
}
