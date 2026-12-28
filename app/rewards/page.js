import {RewardChart} from '../../components/RewardChart';
import {Reveal} from '../../components/Client';

const siteUrl = 'https://hansvidiaries.vitabletech.in';

export const metadata = {
  title: 'Free Kids Weekly Reward & Star Chart (Digital + Printable PDF)',
  description: 'Interactive weekly star reward chart for kids with custom habits, reward goals, private local saving, and one-click printable A4 PDF for the fridge.',
  alternates: {canonical: '/rewards/'},
  openGraph: {title: 'Kids Weekly Reward Chart | Hansvi Diaries', description: 'Track daily habits with glowing stars or print a fridge chart.', url: '/rewards/'},
  twitter: {card: 'summary_large_image', title: 'Kids Reward Chart', description: 'Digital & printable weekly star sticker chart.'},
};

export default function RewardsPage() {
  const schema = [
    {'@context': 'https://schema.org', '@type': 'WebApplication', name: 'Kids Reward Chart', url: `${siteUrl}/rewards/`, applicationCategory: 'LifestyleApplication', operatingSystem: 'Any', offers: {'@type': 'Offer', price: '0', priceCurrency: 'INR'}},
    {'@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{'@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/`}, {'@type': 'ListItem', position: 2, name: 'Tools', item: `${siteUrl}/tools/`}, {'@type': 'ListItem', position: 3, name: 'Reward Chart', item: `${siteUrl}/rewards/`}]},
  ];
  return (
    <main id="main-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema)}} />
      <section className="section toolHeroSection rewardPrintRoot" aria-labelledby="rewards-title">
        <div className="sectionInner">
          <Reveal className="centerBox rewardHidePrint">
            <p className="eyebrow">Parenting helper · Digital + Printable</p>
            <h1 id="rewards-title">Kids weekly<br /><em>reward chart</em></h1>
            <p className="lead">Good habits par daily stars do, weekly reward set karo ya fridge ke liye clean A4 chart print kar lo.</p>
          </Reveal>
          <RewardChart />
        </div>
      </section>
    </main>
  );
}
