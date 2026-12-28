import {Flashcards} from '../../components/Flashcards';
import {Reveal} from '../../components/Client';

const siteUrl = 'https://hansvidiaries.vitabletech.in';

export const metadata = {
  title: 'Free Printable Baby Flashcards (Animals, Fruits, Colors, Family)',
  description: 'Free pastel printable A4 baby flashcards in English & Hinglish — Animals, Fruits, Colors, Numbers, and Family words (Mumma, Papa, Dada, Dadi, Nani, Nana). Tap to hear aloud!',
  alternates: {canonical: '/flashcards/'},
  openGraph: {
    title: 'Free Printable Baby Flashcards | Hansvi Diaries',
    description: 'Tap to hear aloud or print free A4 baby flashcards in English & Hinglish.',
    url: '/flashcards/',
  },
  twitter: {card: 'summary_large_image', title: 'Free Printable Baby Flashcards', description: 'Animals, Fruits, Colors, Numbers & Family words — EN + Hinglish.'},
};

export default function FlashcardsPage() {
  const schema = [
    {'@context': 'https://schema.org', '@type': 'WebApplication', name: 'Free Printable Baby Flashcards', url: `${siteUrl}/flashcards/`, applicationCategory: 'EducationalApplication', operatingSystem: 'Any', offers: {'@type': 'Offer', price: '0', priceCurrency: 'INR'}},
    {'@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{'@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/`}, {'@type': 'ListItem', position: 2, name: 'Tools', item: `${siteUrl}/tools/`}, {'@type': 'ListItem', position: 3, name: 'Printable Flashcards', item: `${siteUrl}/flashcards/`}]},
  ];
  return (
    <main id="main-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema)}} />
      <section className="section toolHeroSection flashPrintRoot" id="flashcards" aria-labelledby="flash-title">
        <div className="sectionInner">
          <Reveal className="centerBox flashHidePrint">
            <p className="eyebrow">Free printable PDF · English + Hinglish</p>
            <h1 id="flash-title">Printable baby<br /><em>flashcards</em></h1>
            <p className="lead">Animals, Fruits, Colors, Numbers aur Family words—tap karke suno ya ek click mein A4 sheet print karke cut kar lo.</p>
          </Reveal>
          <Flashcards />
        </div>
      </section>
    </main>
  );
}
