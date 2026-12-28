import {InviteMaker} from '../../components/InviteMaker';
import {Reveal} from '../../components/Client';

const siteUrl = 'https://hansvidiaries.vitabletech.in';

export const metadata = {
  title: 'Free Baby Birthday, Namkaran & Annaprashan Invitation Maker',
  description: 'Design cute 1st birthday, kids birthday, Namkaran, Annaprashan, and baby shower invitations with your photo locally and download or share PNG on WhatsApp.',
  alternates: {canonical: '/invites/'},
  openGraph: {title: 'Birthday & Naming Ceremony Invitation Maker | Hansvi Diaries', description: 'Free private invitation PNG maker for WhatsApp & family groups.', url: '/invites/'},
  twitter: {card: 'summary_large_image', title: 'Birthday Invitation Maker', description: '1st Birthday, Namkaran & Annaprashan PNG invites.'},
};

export default function InvitesPage() {
  const schema = [
    {'@context': 'https://schema.org', '@type': 'WebApplication', name: 'Birthday Invitation Maker', url: `${siteUrl}/invites/`, applicationCategory: 'LifestyleApplication', operatingSystem: 'Any', offers: {'@type': 'Offer', price: '0', priceCurrency: 'INR'}},
    {'@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{'@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/`}, {'@type': 'ListItem', position: 2, name: 'Tools', item: `${siteUrl}/tools/`}, {'@type': 'ListItem', position: 3, name: 'Invitation Maker', item: `${siteUrl}/invites/`}]},
  ];
  return (
    <main id="main-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema)}} />
      <section className="section toolHeroSection" aria-labelledby="invites-title">
        <div className="sectionInner">
          <Reveal className="centerBox">
            <p className="eyebrow">Memories &amp; celebrations · Private on device</p>
            <h1 id="invites-title">Birthday &amp; baby<br /><em>invitation maker</em></h1>
            <p className="lead">1st Birthday, Namkaran, Annaprashan ya Baby Shower ke liye pyaara invitation card banao aur seedha WhatsApp par share karo.</p>
          </Reveal>
          <InviteMaker />
        </div>
      </section>
    </main>
  );
}
