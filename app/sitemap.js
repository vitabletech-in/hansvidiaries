export const dynamic = 'force-static';

export default function sitemap() {
  const lastModified = new Date('2026-12-27');
  return [
    {url: 'https://hansvidiaries.vitabletech.in/', lastModified, changeFrequency: 'weekly', priority: 1},
    {url: 'https://hansvidiaries.vitabletech.in/model/', lastModified, changeFrequency: 'weekly', priority: 0.9},
  ];
}
