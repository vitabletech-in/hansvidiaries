import {BabyRattle} from '../../components/BabyRattle';
import {Reveal} from '../../components/Client';

const siteUrl = 'https://hansvidiaries.vitabletech.in';

export const metadata = {
  title: 'Mini Baby Xylophone & Gentle Shake Rattle',
  description: 'Turn your phone into a soft, pastel baby xylophone and shake rattle with gentle synthesized chimes, mini lullaby button, and safe volume slider. Free & offline.',
  alternates: {canonical: '/rattle/'},
  openGraph: {
    title: 'Baby Xylophone & Shake Rattle | Hansvi Diaries',
    description: 'Gentle pastel tap xylophone and soft shake rattle synthesized right in your browser.',
    url: '/rattle/',
  },
  twitter: {card: 'summary_large_image', title: 'Mini Baby Xylophone & Rattle', description: 'Gentle offline musical toy for babies.'},
};

export default function RattlePage() {
  const schema = [
    {'@context': 'https://schema.org', '@type': 'WebApplication', name: 'Mini Baby Xylophone & Shake Rattle', url: `${siteUrl}/rattle/`, applicationCategory: 'GameApplication', operatingSystem: 'Any', offers: {'@type': 'Offer', price: '0', priceCurrency: 'INR'}},
    {'@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{'@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/`}, {'@type': 'ListItem', position: 2, name: 'Tools', item: `${siteUrl}/tools/`}, {'@type': 'ListItem', position: 3, name: 'Baby Rattle', item: `${siteUrl}/rattle/`}]},
  ];
  return (
    <main id="main-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema)}} />
      <section className="section toolHeroSection" aria-labelledby="rattle-title">
        <div className="sectionInner">
          <Reveal className="centerBox">
            <p className="eyebrow">Free baby toy · Works offline</p>
            <h1 id="rattle-title">Baby xylophone<br /><em>&amp; gentle rattle</em></h1>
            <p className="lead">Color keys tap karo, mini lullaby bajao ya phone hila kar soft chime rattle sunao—baby ke kaano ke liye gentle aur ad-free.</p>
          </Reveal>
          <BabyRattle />
        </div>
      </section>
    </main>
  );
}
