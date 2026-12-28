import {ColoringBook} from '../../components/ColoringBook';
import {Reveal} from '../../components/Client';

const siteUrl = 'https://hansvidiaries.vitabletech.in';

export const metadata = {
  title: 'Digital & Printable Kids Coloring Book (Free)',
  description: 'Color cute star, sun, flower, butterfly, cupcake, and moon pages right on your phone or tablet — or print blank A4 outlines for crayons at home!',
  alternates: {canonical: '/coloring/'},
  openGraph: {title: 'Digital & Printable Coloring Book | Hansvi Diaries', description: 'Color online or print cute A4 outline pages — free and ad-free.', url: '/coloring/'},
  twitter: {card: 'summary_large_image', title: 'Kids Coloring Book', description: 'Digital canvas + printable A4 outline pages.'},
};

export default function ColoringPage() {
  const schema = [
    {'@context': 'https://schema.org', '@type': 'WebApplication', name: 'Digital & Printable Coloring Book', url: `${siteUrl}/coloring/`, applicationCategory: 'GameApplication', operatingSystem: 'Any', offers: {'@type': 'Offer', price: '0', priceCurrency: 'INR'}},
    {'@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{'@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/`}, {'@type': 'ListItem', position: 2, name: 'Tools', item: `${siteUrl}/tools/`}, {'@type': 'ListItem', position: 3, name: 'Coloring Book', item: `${siteUrl}/coloring/`}]},
  ];
  return (
    <main id="main-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema)}} />
      <section className="section toolHeroSection colorPrintRoot" aria-labelledby="color-title">
        <div className="sectionInner">
          <Reveal className="centerBox colorHidePrint">
            <p className="eyebrow">Learning &amp; creativity · Digital + Printable</p>
            <h1 id="color-title">Kids coloring<br /><em>book</em></h1>
            <p className="lead">Screen par crayons se color karo aur PNG save karo, ya paper coloring ke liye clean outline sheet print kar lo.</p>
          </Reveal>
          <ColoringBook />
        </div>
      </section>
    </main>
  );
}
