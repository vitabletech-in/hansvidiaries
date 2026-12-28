import {CollageMaker} from '../../components/CollageMaker';
import {Reveal} from '../../components/Client';

const siteUrl = 'https://hansvidiaries.vitabletech.in';

export const metadata = {
  title: 'Baby Photo-Booth Strip & Polaroid Collage Maker',
  description: 'Turn 2–4 baby photos into a cute vintage photo-booth strip, Polaroid grid, or hero collage right on your device. Free PNG download & WhatsApp share.',
  alternates: {canonical: '/collage/'},
  openGraph: {
    title: 'Baby Photo-Booth & Polaroid Collage Maker | Hansvi Diaries',
    description: 'Create adorable baby photo strips and Polaroid collages offline with zero uploads.',
    url: '/collage/',
    images: [{url: '/images/model/hansvi-baby-model-01.jpg', width: 1000, height: 1250, alt: 'Baby photo collage maker'}],
  },
  twitter: {card: 'summary_large_image', title: 'Baby Polaroid Collage Maker', description: 'Free private baby photo-booth strip & Polaroid collage maker.', images: ['/images/model/hansvi-baby-model-01.jpg']},
};

export default function CollagePage() {
  const schema = [
    {'@context': 'https://schema.org', '@type': 'WebApplication', name: 'Baby Photo-Booth & Polaroid Collage Maker', url: `${siteUrl}/collage/`, applicationCategory: 'PhotographyApplication', operatingSystem: 'Any', offers: {'@type': 'Offer', price: '0', priceCurrency: 'INR'}},
    {'@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{'@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/`}, {'@type': 'ListItem', position: 2, name: 'Tools', item: `${siteUrl}/tools/`}, {'@type': 'ListItem', position: 3, name: 'Collage Maker', item: `${siteUrl}/collage/`}]},
  ];
  return (
    <main id="main-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema)}} />
      <section className="section toolHeroSection" aria-labelledby="collage-title">
        <div className="sectionInner">
          <Reveal className="centerBox">
            <p className="eyebrow">Free parent tool · Private on device</p>
            <h1 id="collage-title">Polaroid collage<br /><em>&amp; photo booth</em></h1>
            <p className="lead">2–4 cute baby photos choose karo, pastel frame aur caption lagao, aur WhatsApp Status ya Instagram ke liye seedha PNG save karo.</p>
          </Reveal>
          <CollageMaker />
        </div>
      </section>
    </main>
  );
}
