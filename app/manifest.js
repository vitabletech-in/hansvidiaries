export const dynamic = 'force-static';

export default function manifest() {
  return {
    name: 'Hansvi Diaries',
    short_name: 'Hansvi Diaries',
    description: 'Parent-managed baby diary and model portfolio for family and baby brands in India.',
    start_url: '/',
    display: 'standalone',
    background_color: '#fff8f3',
    theme_color: '#ca1263',
    icons: [
      {src: '/icon-192.png', sizes: '192x192', type: 'image/png'},
      {src: '/icon-512.png', sizes: '512x512', type: 'image/png'},
    ],
  };
}
