import {MemoryGame} from '../../components/MemoryGame';
import {Reveal} from '../../components/Client';

const siteUrl = 'https://hansvidiaries.vitabletech.in';

export const metadata = {
  title: 'Baby & Toddler Memory Flip Game (Custom Family Photos)',
  description: 'Fun, calm matching card memory game for toddlers and families. Play with cute animals, Hansvi’s expressions, or upload your own family photos locally.',
  alternates: {canonical: '/game/'},
  openGraph: {
    title: 'Baby Memory Flip Game | Hansvi Diaries',
    description: 'Match cute animals, Hansvi moods, or your own family photos privately on your device.',
    url: '/game/',
  },
  twitter: {card: 'summary_large_image', title: 'Baby Memory Flip Game', description: 'Calm matching game with custom family photo mode.'},
};

export default function GamePage() {
  const schema = [
    {'@context': 'https://schema.org', '@type': 'WebApplication', name: 'Baby Memory Flip Game', url: `${siteUrl}/game/`, applicationCategory: 'GameApplication', operatingSystem: 'Any', offers: {'@type': 'Offer', price: '0', priceCurrency: 'INR'}},
    {'@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{'@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/`}, {'@type': 'ListItem', position: 2, name: 'Tools', item: `${siteUrl}/tools/`}, {'@type': 'ListItem', position: 3, name: 'Memory Game', item: `${siteUrl}/game/`}]},
  ];
  return (
    <main id="main-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema)}} />
      <section className="section toolHeroSection" aria-labelledby="game-title">
        <div className="sectionInner">
          <Reveal className="centerBox">
            <p className="eyebrow">Fun family game · Works offline</p>
            <h1 id="game-title">Memory<br /><em>flip game</em></h1>
            <p className="lead">Cute animals, Hansvi ke expressions ya apne khud ke family photos ke saath pairs match karo—zero ads, zero uploads.</p>
          </Reveal>
          <MemoryGame />
        </div>
      </section>
    </main>
  );
}
