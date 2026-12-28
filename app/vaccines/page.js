import {VaccineGuide} from '../../components/VaccineGuide';
import {Reveal} from '../../components/Client';

const siteUrl = 'https://hansvidiaries.vitabletech.in';

export const metadata = {
  title: 'Baby Vaccination Schedule India (UIP & IAP) — Guide & Tracker',
  description: 'Complete India baby vaccination schedule from Birth to 6 Years (UIP free government vs IAP private). Explains which vaccine, which month, and why it is given, with local due-date calculator.',
  alternates: {canonical: '/vaccines/'},
  openGraph: {
    title: 'India Baby Vaccination Guide & Tracker | Hansvi Diaries',
    description: 'Which vaccine, which month, and why — comparing India’s free UIP and IAP schedules with a private DOB due-date tracker.',
    url: '/vaccines/',
  },
  twitter: {card: 'summary_large_image', title: 'Baby Vaccination Schedule India', description: 'Birth to 6 years UIP & IAP guide with private due-date tracker.'},
};

export default function VaccinesPage() {
  const schema = [
    {'@context': 'https://schema.org', '@type': 'WebPage', name: 'Baby Vaccination Schedule India (UIP & IAP)', url: `${siteUrl}/vaccines/`, description: 'Parent reference guide for India UIP and IAP infant vaccines from birth to 6 years with due-date calculator.'},
    {'@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{'@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/`}, {'@type': 'ListItem', position: 2, name: 'Tools', item: `${siteUrl}/tools/`}, {'@type': 'ListItem', position: 3, name: 'Vaccine Guide India', item: `${siteUrl}/vaccines/`}]},
  ];
  return (
    <main id="main-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema)}} />
      <section className="section toolHeroSection vaxPrintRoot" id="vaccines" aria-labelledby="vax-title">
        <div className="sectionInner">
          <Reveal className="centerBox">
            <p className="eyebrow">India parent guide · UIP &amp; IAP · Saved on device</p>
            <h1 id="vax-title">Baby vaccination<br /><em>guide (India)</em></h1>
            <p className="lead">Kaunsi vaccine, kis month mein aur kyun di jaati hai—Birth se 6 Years tak complete checklist, DOB due-date calculator ke saath.</p>
          </Reveal>
          <VaccineGuide />
        </div>
      </section>
    </main>
  );
}
