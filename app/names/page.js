import {BabyNames} from '../../components/BabyNames';
import {Reveal} from '../../components/Client';

const siteUrl = 'https://hansvidiaries.vitabletech.in';

export const metadata = {
  title: 'Indian Baby Name Explorer & Personalized Name Art Maker',
  description: 'Search meaningful Indian baby names (Girl, Boy, Unisex) by origin and meaning, shortlist favourites for family, and download personalized Name Art PNG posters.',
  alternates: {canonical: '/names/'},
  openGraph: {title: 'Baby Name Explorer & Name Art | Hansvi Diaries', description: 'Find meaningful Indian baby names and create free Name Art PNG posters.', url: '/names/'},
  twitter: {card: 'summary_large_image', title: 'Baby Name Explorer & Name Art', description: 'Search names, meanings & create personalized Name Art.'},
};

export default function NamesPage() {
  const schema = [
    {'@context': 'https://schema.org', '@type': 'WebApplication', name: 'Baby Name Explorer & Name Art Maker', url: `${siteUrl}/names/`, applicationCategory: 'LifestyleApplication', operatingSystem: 'Any', offers: {'@type': 'Offer', price: '0', priceCurrency: 'INR'}},
    {'@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{'@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/`}, {'@type': 'ListItem', position: 2, name: 'Tools', item: `${siteUrl}/tools/`}, {'@type': 'ListItem', position: 3, name: 'Baby Names', item: `${siteUrl}/names/`}]},
  ];
  return (
    <main id="main-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema)}} />
      <section className="section toolHeroSection" aria-labelledby="names-title">
        <div className="sectionInner">
          <Reveal className="centerBox">
            <p className="eyebrow">Parenting helper · Search &amp; Name Art</p>
            <h1 id="names-title">Baby name explorer<br /><em>&amp; name art</em></h1>
            <p className="lead">Pyaare Indian baby names search karo, meaning dekho, shortlist save karo aur 1-click mein pastel Name Art PNG banao.</p>
          </Reveal>
          <BabyNames />
        </div>
      </section>
    </main>
  );
}
