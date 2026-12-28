import {PhotoStudio} from '../../components/PhotoStudio';
import {Reveal} from '../../components/Client';

const siteUrl = 'https://hansvidiaries.vitabletech.in';

export const metadata = {
  title: 'Soft Baby Photo Enhancer — Studio Light Editor',
  description: 'Brighten and warm up dim home baby photos with 1-tap studio presets (Warm Studio, Soft Cream, Golden Hour, B&W). 100% private on-device JPG download.',
  alternates: {canonical: '/studio/'},
  openGraph: {
    title: 'Soft Baby Photo Enhancer | Hansvi Diaries',
    description: '1-tap warm studio light presets for baby photos — runs privately inside your browser.',
    url: '/studio/',
    images: [{url: '/images/model/hansvi-baby-model-02.jpg', width: 1000, height: 1250, alt: 'Soft baby photo enhancer'}],
  },
  twitter: {card: 'summary_large_image', title: 'Soft Baby Photo Enhancer', description: 'Free private studio-light editor for home baby photos.', images: ['/images/model/hansvi-baby-model-02.jpg']},
};

export default function StudioPage() {
  const schema = [
    {'@context': 'https://schema.org', '@type': 'WebApplication', name: 'Soft Baby Photo Enhancer', url: `${siteUrl}/studio/`, applicationCategory: 'PhotographyApplication', operatingSystem: 'Any', offers: {'@type': 'Offer', price: '0', priceCurrency: 'INR'}},
    {'@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{'@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/`}, {'@type': 'ListItem', position: 2, name: 'Tools', item: `${siteUrl}/tools/`}, {'@type': 'ListItem', position: 3, name: 'Photo Studio', item: `${siteUrl}/studio/`}]},
  ];
  return (
    <main id="main-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema)}} />
      <section className="section toolHeroSection" aria-labelledby="studio-title">
        <div className="sectionInner">
          <Reveal className="centerBox">
            <p className="eyebrow">Free photo tool · Zero uploads</p>
            <h1 id="studio-title">Soft baby<br /><em>photo studio</em></h1>
            <p className="lead">Ghar ki dim baby photo ko 1-tap mein warm studio look do—brightness, warmth aur soft edge vignette ke saath. Photo kabhi upload nahi hoti.</p>
          </Reveal>
          <PhotoStudio />
        </div>
      </section>
    </main>
  );
}
