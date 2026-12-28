import {KidsQuiz} from '../../components/KidsQuiz';
import {Reveal} from '../../components/Client';

const siteUrl = 'https://hansvidiaries.vitabletech.in';

export const metadata = {
  title: 'Fun Kids Quiz Generator (Animals, Colors, India, Numbers)',
  description: 'Free ad-free quiz game for young kids covering Animals, Colors & Shapes, Fruits & Veggies, India Fun Facts, and Numbers with gentle sound feedback.',
  alternates: {canonical: '/quiz/'},
  openGraph: {title: 'Kids Quiz Generator | Hansvi Diaries', description: 'Cheerful, ad-free learning quizzes for young kids.', url: '/quiz/'},
  twitter: {card: 'summary_large_image', title: 'Kids Quiz Generator', description: 'Fun ad-free quizzes for kids — works offline!'},
};

export default function QuizPage() {
  const schema = [
    {'@context': 'https://schema.org', '@type': 'WebApplication', name: 'Kids Quiz Generator', url: `${siteUrl}/quiz/`, applicationCategory: 'EducationalApplication', operatingSystem: 'Any', offers: {'@type': 'Offer', price: '0', priceCurrency: 'INR'}},
    {'@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{'@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/`}, {'@type': 'ListItem', position: 2, name: 'Tools', item: `${siteUrl}/tools/`}, {'@type': 'ListItem', position: 3, name: 'Kids Quiz', item: `${siteUrl}/quiz/`}]},
  ];
  return (
    <main id="main-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema)}} />
      <section className="section toolHeroSection" aria-labelledby="quiz-title">
        <div className="sectionInner">
          <Reveal className="centerBox">
            <p className="eyebrow">Learning &amp; fun · Works offline</p>
            <h1 id="quiz-title">Kids quiz<br /><em>generator</em></h1>
            <p className="lead">Topic choose karo—Animals, Colors, Fruits, India Fun ya Numbers—aur star score jeeto! Zero ads.</p>
          </Reveal>
          <KidsQuiz />
        </div>
      </section>
    </main>
  );
}
