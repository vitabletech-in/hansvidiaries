import {WorksheetGenerator} from '../../components/WorksheetGenerator';
import {Reveal} from '../../components/Client';

const siteUrl = 'https://hansvidiaries.vitabletech.in';

export const metadata = {
  title: 'Free Printable Kids Worksheet Generator (ABC, 123, Maths)',
  description: 'Generate personalized printable A4 worksheets for toddlers and kids: trace ABC letters, trace 123 numbers, simple addition/subtraction, and count & circle sheets.',
  alternates: {canonical: '/worksheets/'},
  openGraph: {title: 'Kids Worksheet Generator | Hansvi Diaries', description: 'Free personalized printable A4 tracing, counting, and math worksheets.', url: '/worksheets/'},
  twitter: {card: 'summary_large_image', title: 'Kids Worksheet Generator', description: 'Printable A4 ABC, 123, counting & math sheets.'},
};

export default function WorksheetsPage() {
  const schema = [
    {'@context': 'https://schema.org', '@type': 'WebApplication', name: 'Kids Worksheet Generator', url: `${siteUrl}/worksheets/`, applicationCategory: 'EducationalApplication', operatingSystem: 'Any', offers: {'@type': 'Offer', price: '0', priceCurrency: 'INR'}},
    {'@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{'@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/`}, {'@type': 'ListItem', position: 2, name: 'Tools', item: `${siteUrl}/tools/`}, {'@type': 'ListItem', position: 3, name: 'Worksheets', item: `${siteUrl}/worksheets/`}]},
  ];
  return (
    <main id="main-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema)}} />
      <section className="section toolHeroSection wsPrintRoot" aria-labelledby="ws-title">
        <div className="sectionInner">
          <Reveal className="centerBox wsHidePrint">
            <p className="eyebrow">Learning &amp; creativity · Free A4 PDF</p>
            <h1 id="ws-title">Kids worksheet<br /><em>generator</em></h1>
            <p className="lead">Bacche ka naam likho, Tracing ABC/123, Counting ya Simple Maths choose karo aur turant A4 PDF print karo.</p>
          </Reveal>
          <WorksheetGenerator />
        </div>
      </section>
    </main>
  );
}
