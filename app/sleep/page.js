import {SleepSoundboard} from '../../components/SleepSoundboard';
import {Reveal} from '../../components/Client';

const siteUrl = 'https://hansvidiaries.vitabletech.in';

export const metadata = {
  title: 'Baby Sleep White Noise & Calm Soundboard with Timer',
  description: 'Free, ad-free baby white noise, gentle rain, ocean waves, and rhythmic shush sounds with a 15, 30, or 60-minute auto-fade sleep timer. Generated locally on your device.',
  alternates: {canonical: '/sleep/'},
  openGraph: {
    title: 'Baby Sleep Soundboard & Timer | Hansvi Diaries',
    description: 'Soothing white noise, rain, waves, and shush sounds with a gentle auto-fade timer for peaceful baby naps.',
    url: '/sleep/',
    images: [{url: '/images/model/hansvi-baby-model-03.jpg', width: 1000, height: 1250, alt: 'Hansvi Diaries baby sleep soundboard'}],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Baby Sleep White Noise & Timer',
    description: 'Free, ad-free soothing sounds with auto-fade timer for peaceful baby naps.',
    images: ['/images/model/hansvi-baby-model-03.jpg'],
  },
};

export default function SleepPage() {
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'Baby Sleep & Calm Soundboard',
      url: `${siteUrl}/sleep/`,
      applicationCategory: 'HealthApplication',
      operatingSystem: 'Any',
      offers: {'@type': 'Offer', price: '0', priceCurrency: 'INR'},
      description: 'Free browser-synthesized white noise, rain, ocean waves, and shush soundboard with sleep timer for babies.',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {'@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/`},
        {'@type': 'ListItem', position: 2, name: 'Baby Sleep Soundboard', item: `${siteUrl}/sleep/`},
      ],
    },
  ];

  return (
    <main id="main-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema)}} />
      <section className="section toolHeroSection" aria-labelledby="sleep-title">
        <div className="sectionInner">
          <Reveal className="centerBox">
            <p className="eyebrow">Free parent tool · Works offline · No ads</p>
            <h1 id="sleep-title">Baby sleep<br /><em>soundboard</em></h1>
            <p className="lead">Soft white noise, halki baarish, ocean waves aur rhythmic shush—auto-fade sleep timer ke saath peaceful nap time ke liye.</p>
          </Reveal>
          <SleepSoundboard />
        </div>
      </section>
    </main>
  );
}
