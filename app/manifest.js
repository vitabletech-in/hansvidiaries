export const dynamic = 'force-static';

export default function manifest() {
  return {
    id: '/',
    name: 'Hansvi Diaries — Baby Model & Parent Tools',
    short_name: 'Hansvi',
    description: 'Parent-managed baby diary, model portfolio, storybook maker, milestone cards, and white noise sleep sounds — works offline.',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    orientation: 'portrait',
    background_color: '#fff8f3',
    theme_color: '#ca1263',
    categories: ['lifestyle', 'family', 'kids'],
    icons: [
      {src: '/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any'},
      {src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable'},
    ],
    shortcuts: [
      {name: 'Milestone Cards', short_name: 'Cards', url: '/milestones/', description: 'Make a monthly baby milestone PNG card'},
      {name: 'Sleep Sounds', short_name: 'Sleep', url: '/sleep/', description: 'White noise & timer for baby naps'},
      {name: 'Storybook', short_name: 'Story', url: '/#storybook', description: 'Read or print a personalized baby storybook'},
      {name: 'Model Portfolio', short_name: 'Portfolio', url: '/model/', description: 'Browse Hansvi’s baby model gallery'},
    ],
  };
}
