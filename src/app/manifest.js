export default function manifest() {
  return {
    name: 'Laalji Associates — Paper Cup Manufacturing',
    short_name: 'Laalji Associates',
    description:
      'Paper cup manufacturing unit in Gorakhpur supplying 50 ml, 80 ml, 100 ml, 150 ml, 210 ml, and 250 ml disposable paper cups for wholesale buyers.',
    start_url: '/',
    display: 'standalone',
    background_color: '#f7f8f6',
    theme_color: '#1f6b4f',
    icons: [
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
