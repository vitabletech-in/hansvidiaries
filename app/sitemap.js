export const dynamic = 'force-static';

export default function sitemap() {
  const lastModified = new Date('2026-12-28');
  return [
    {url: 'https://hansvidiaries.vitabletech.in/', lastModified, changeFrequency: 'weekly', priority: 1},
    {url: 'https://hansvidiaries.vitabletech.in/model/', lastModified, changeFrequency: 'weekly', priority: 0.9},
    {url: 'https://hansvidiaries.vitabletech.in/tools/', lastModified, changeFrequency: 'monthly', priority: 0.9},
    {url: 'https://hansvidiaries.vitabletech.in/vaccines/', lastModified, changeFrequency: 'monthly', priority: 0.9},
    {url: 'https://hansvidiaries.vitabletech.in/activities/', lastModified, changeFrequency: 'monthly', priority: 0.85},
    {url: 'https://hansvidiaries.vitabletech.in/worksheets/', lastModified, changeFrequency: 'monthly', priority: 0.85},
    {url: 'https://hansvidiaries.vitabletech.in/quiz/', lastModified, changeFrequency: 'monthly', priority: 0.8},
    {url: 'https://hansvidiaries.vitabletech.in/invites/', lastModified, changeFrequency: 'monthly', priority: 0.85},
    {url: 'https://hansvidiaries.vitabletech.in/rewards/', lastModified, changeFrequency: 'monthly', priority: 0.8},
    {url: 'https://hansvidiaries.vitabletech.in/coloring/', lastModified, changeFrequency: 'monthly', priority: 0.85},
    {url: 'https://hansvidiaries.vitabletech.in/names/', lastModified, changeFrequency: 'monthly', priority: 0.85},
    {url: 'https://hansvidiaries.vitabletech.in/milestones/', lastModified, changeFrequency: 'monthly', priority: 0.8},
    {url: 'https://hansvidiaries.vitabletech.in/collage/', lastModified, changeFrequency: 'monthly', priority: 0.8},
    {url: 'https://hansvidiaries.vitabletech.in/studio/', lastModified, changeFrequency: 'monthly', priority: 0.8},
    {url: 'https://hansvidiaries.vitabletech.in/sleep/', lastModified, changeFrequency: 'monthly', priority: 0.8},
    {url: 'https://hansvidiaries.vitabletech.in/flashcards/', lastModified, changeFrequency: 'monthly', priority: 0.8},
    {url: 'https://hansvidiaries.vitabletech.in/rattle/', lastModified, changeFrequency: 'monthly', priority: 0.7},
    {url: 'https://hansvidiaries.vitabletech.in/piano/', lastModified, changeFrequency: 'monthly', priority: 0.8},
    {url: 'https://hansvidiaries.vitabletech.in/game/', lastModified, changeFrequency: 'monthly', priority: 0.7},
    {url: 'https://hansvidiaries.vitabletech.in/privacy/', lastModified, changeFrequency: 'yearly', priority: 0.3},
    {url: 'https://hansvidiaries.vitabletech.in/terms/', lastModified, changeFrequency: 'yearly', priority: 0.3},
  ];
}
