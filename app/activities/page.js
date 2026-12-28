import {BabyActivities} from '../../components/BabyActivities';
import {Reveal} from '../../components/Client';

const siteUrl = 'https://hansvidiaries.vitabletech.in';

export const metadata = {
  title: 'Activities for Babies by Age (0–3M, 3–6M, 6–12M, 1–3Y)',
  description: 'Simple, screen-free baby play activities sorted by age: visual tracking (0–3M), tummy time & sensory play (3–6M), interactive games (6–12M), and creative toddler play (1–3Y).',
  alternates: {canonical: '/activities/'},
  openGraph: {title: 'Activities for Babies by Age | Hansvi Diaries', description: 'Age-based, zero-cost home activities for babies and toddlers.', url: '/activities/'},
  twitter: {card: 'summary_large_image', title: 'Baby Activities by Age', description: '0–3M, 3–6M, 6–12M & 1–3Y home play ideas.'},
};

export default function ActivitiesPage() {
  const schema = [
    {'@context': 'https://schema.org', '@type': 'WebPage', name: 'Activities for Babies by Age', url: `${siteUrl}/activities/`},
    {'@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{'@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/`}, {'@type': 'ListItem', position: 2, name: 'Tools', item: `${siteUrl}/tools/`}, {'@type': 'ListItem', position: 3, name: 'Baby Activities', item: `${siteUrl}/activities/`}]},
  ];
  return (
    <main id="main-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema)}} />
      <section className="section toolHeroSection" aria-labelledby="act-title">
        <div className="sectionInner">
          <Reveal className="centerBox">
            <p className="eyebrow">Parenting helper · 0–3 years</p>
            <h1 id="act-title">Activities for<br /><em>babies by age</em></h1>
            <p className="lead">Age select karo aur ghar ke simple cheezon se khelne wale playful, developmental ideas pao—0 months se 3 years tak.</p>
          </Reveal>
          <BabyActivities />
        </div>
      </section>
    </main>
  );
}
