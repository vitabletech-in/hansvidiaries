import {MilestoneMaker} from '../../components/MilestoneMaker';
import {Reveal} from '../../components/Client';

const siteUrl = 'https://hansvidiaries.vitabletech.in';

export const metadata = {
  title: 'Free Baby Milestone Card Maker (PNG Download)',
  description: 'Create adorable 1–12 month baby milestone cards with your photo, baby’s name, date, and pastel themes. Free, private, no login — download PNG for WhatsApp & Instagram.',
  alternates: {canonical: '/milestones/'},
  openGraph: {
    title: 'Free Baby Milestone Card Maker | Hansvi Diaries',
    description: 'Make cute monthly baby milestone cards right on your device and download PNG for WhatsApp Status or Instagram Stories.',
    url: '/milestones/',
    images: [{url: '/images/model/hansvi-baby-model-02.jpg', width: 1000, height: 1250, alt: 'Hansvi Diaries baby milestone card maker'}],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free Baby Milestone Card Maker',
    description: 'Design & download monthly baby milestone PNG cards privately on your device.',
    images: ['/images/model/hansvi-baby-model-02.jpg'],
  },
};

export default function MilestonesPage() {
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'Baby Milestone Card Maker',
      url: `${siteUrl}/milestones/`,
      applicationCategory: 'LifestyleApplication',
      operatingSystem: 'Any',
      offers: {'@type': 'Offer', price: '0', priceCurrency: 'INR'},
      description: 'Free client-side monthly baby milestone card maker with PNG download for WhatsApp and Instagram.',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {'@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/`},
        {'@type': 'ListItem', position: 2, name: 'Milestone Card Maker', item: `${siteUrl}/milestones/`},
      ],
    },
  ];

  return (
    <main id="main-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema)}} />
      <section className="section toolHeroSection" aria-labelledby="milestones-title">
        <div className="sectionInner">
          <Reveal className="centerBox">
            <p className="eyebrow">Free parent tool · Private on device</p>
            <h1 id="milestones-title">Baby milestone<br /><em>card maker</em></h1>
            <p className="lead">Har month ki memory ko ek pyaare pastel card mein save karo. Photo lagao, date likho aur WhatsApp ya Instagram ke liye seedha PNG download karo.</p>
          </Reveal>
          <MilestoneMaker />
        </div>
      </section>
    </main>
  );
}
