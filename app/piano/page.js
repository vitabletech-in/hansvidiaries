import {BabyPiano} from '../../components/BabyPiano';
import {Reveal} from '../../components/Client';

const siteUrl = 'https://hansvidiaries.vitabletech.in';

export const metadata = {
  title: 'Kid-Safe Fullscreen Baby Piano Keyboard (A–Z & Touch, No Ads)',
  description: 'A distraction-free, ad-free fullscreen baby piano keyboard where only A–Z letter keys, mouse, and touch work—with a 2-second parent hold lock to exit safely.',
  alternates: {canonical: '/piano/'},
  openGraph: {
    title: 'Kid-Safe Fullscreen Baby Piano | Hansvi Diaries',
    description: 'No ads, no accidental links — only A–Z keys & rainbow touch keys play soft piano music with a parent exit lock.',
    url: '/piano/',
  },
  twitter: {card: 'summary_large_image', title: 'Kid-Safe Baby Piano Keyboard', description: 'Fullscreen distraction-free piano for babies & toddlers.'},
};

export default function PianoPage() {
  const schema = [
    {'@context': 'https://schema.org', '@type': 'WebApplication', name: 'Kid-Safe Fullscreen Baby Piano', url: `${siteUrl}/piano/`, applicationCategory: 'GameApplication', operatingSystem: 'Any', offers: {'@type': 'Offer', price: '0', priceCurrency: 'INR'}},
    {'@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{'@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/`}, {'@type': 'ListItem', position: 2, name: 'Tools', item: `${siteUrl}/tools/`}, {'@type': 'ListItem', position: 3, name: 'Kid-Safe Piano', item: `${siteUrl}/piano/`}]},
  ];

  return (
    <main id="main-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema)}} />
      <section className="section toolHeroSection" aria-labelledby="piano-title">
        <div className="sectionInner">
          <Reveal className="centerBox">
            <p className="eyebrow">Kid-safe · Zero ads · Works offline</p>
            <h1 id="piano-title">Kid-safe baby<br /><em>piano keyboard</em></h1>
            <p className="lead">Once started, poori screen safe piano ban jaati hai—sirf A–Z keys, mouse aur touch kaam karte hain, parent exit hold lock ke saath.</p>
          </Reveal>
          <BabyPiano />
        </div>
      </section>
    </main>
  );
}
