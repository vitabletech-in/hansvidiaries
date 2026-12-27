import Image from 'next/image';
import {Gallery, Reveal} from '../../components/Client';
import {photos} from '../../data/photos';

export const metadata = {
  title: 'Baby Model Portfolio for Brands in India',
  description: 'Explore Hansvi’s parent-managed baby model portfolio with expressive studio and winter portraits for clothing, toys, skincare and family brands in India.',
  alternates: {canonical: '/model/'},
  openGraph: {
    title: 'Hansvi’s Baby Model Portfolio',
    description: 'Expressive studio and winter portraits for family and baby brands. Parent-managed enquiries via Instagram.',
    url: '/model/',
    images: [{url: '/images/model/hansvi-baby-model-02.jpg', width: 1000, height: 1250, alt: 'Hansvi in a front-facing studio portrait'}],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hansvi’s Baby Model Portfolio',
    description: 'Expressive studio and winter portraits for family and baby brands in India.',
    images: ['/images/model/hansvi-baby-model-02.jpg'],
  },
};

export default function Model() {
  const siteUrl = 'https://hansvidiaries.vitabletech.in';
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'ImageGallery',
      name: 'Hansvi Baby Model Portfolio',
      url: `${siteUrl}/model/`,
      description: 'A parent-managed baby model portfolio for brand collaborations in India.',
      creator: {'@type': 'Person', name: 'Hansvi Singh'},
      numberOfItems: photos.length,
      image: photos.map((photo) => ({
        '@type': 'ImageObject',
        contentUrl: `${siteUrl}${photo.src}`,
        name: photo.title,
        caption: photo.alt,
        width: photo.width,
        height: photo.height,
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {'@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/`},
        {'@type': 'ListItem', position: 2, name: 'Model Portfolio', item: `${siteUrl}/model/`},
      ],
    },
  ];

  return (
    <main id="main-content" className="modelPage">
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema)}} />
      <section className="modelHero" aria-labelledby="model-title">
        <Reveal className="modelHeroCopy">
          <p className="eyebrow">Baby model portfolio · India</p>
          <h1 id="model-title">Hansvi,<br /><em>in every mood</em></h1>
          <p className="lead">Studio portraits, natural expressions aur woh personality jo camera ko rukne par majboor kar de. Baby clothing, toys, skincare, diaper aur family brands ke liye available hamesha baby ki comfort pehle.</p>
          <div className="cta">
            <a className="btn" href="https://www.instagram.com/hansvidiaries/">Brand enquiry via Instagram <span aria-hidden="true">↗</span></a>
            <a className="textLink" href="https://www.youtube.com/@hansvidiaries">Watch her videos <span aria-hidden="true">↗</span></a>
          </div>
        </Reveal>

        <Reveal className="modelCollage">
          <figure className="collageMain">
            <Image src={photos[1].src} alt={photos[1].alt} width={photos[1].width} height={photos[1].height} priority sizes="(max-width: 850px) 66vw, 30vw" />
          </figure>
          <figure className="collageSmall collageTop">
            <Image src={photos[0].src} alt={photos[0].alt} width={photos[0].width} height={photos[0].height} loading="lazy" />
          </figure>
          <figure className="collageSmall collageBottom">
            <Image src={photos[2].src} alt={photos[2].alt} width={photos[2].width} height={photos[2].height} sizes="(max-width: 850px) 34vw, 15vw" />
          </figure>
          <p className="collageNote">Camera ready<br /><span>studio · natural · winter looks</span></p>
        </Reveal>
      </section>

      <section className="compStrip" aria-label="Model quick facts for brands">
        <div className="sectionInner compStripInner">
          <div><span>Availability</span><strong>India · Parent-managed</strong></div>
          <div><span>Categories</span><strong>Clothing · Toys · Baby Care</strong></div>
          <div><span>Formats</span><strong>Stills · Reels · Shorts</strong></div>
          <div><span>Priority</span><strong>Baby’s comfort first</strong></div>
        </div>
      </section>

      <section className="section" id="gallery" aria-labelledby="gallery-title">
        <div className="sectionInner">
          <Reveal className="sectionHeading">
            <div>
              <p className="eyebrow">{photos.length} selected portraits</p>
              <h2 id="gallery-title">Portfolio <em>gallery</em></h2>
            </div>
            <p className="lead">Filter by look, tap the heart to shortlist favourites for a brand enquiry, or save a printable PDF lookbook.</p>
          </Reveal>
          <Gallery enableTools />
          <p className="copyrightNotice" role="note">
            <strong>© 2026 VitableTech · All images protected.</strong> Public availability does not grant permission to copy, download, repost, edit, or use any photograph for your own purpose or AI training without prior written permission. See <a href="/terms/">Terms &amp; Copyright</a>.
          </p>
        </div>
      </section>

      <section className="section paperSection" aria-labelledby="working-title">
        <div className="sectionInner">
          <p className="eyebrow">Working with Hansvi</p>
          <h2 id="working-title" className="srOnly">Portfolio details</h2>
          <div className="features">
            <Reveal><span>01</span><h3>Expressive faces</h3><p>Surprise, smile, side-glance aur attitude natural moods that read clearly on camera.</p></Reveal>
            <Reveal><span>02</span><h3>Brand friendly</h3><p>Clothing, toys, baby care aur family products ke liye warm, natural photographs.</p></Reveal>
            <Reveal><span>03</span><h3>Parent managed</h3><p>Saari baatcheet parents se Instagram DM par, with Hansvi’s comfort first.</p></Reveal>
          </div>
        </div>
      </section>

      <section className="section enquirySection" aria-labelledby="model-enquiry-title">
        <div className="sectionInner enquiryInner">
          <p className="eyebrow">Have a project in mind?</p>
          <h2 id="model-enquiry-title">Apne brand ke liye<br /><em>Hansvi chahiye?</em></h2>
          <p>Shoot details, product aur timeline Instagram DM par share karein.</p>
          <a className="btn light" href="https://www.instagram.com/hansvidiaries/">DM @hansvidiaries <span aria-hidden="true">↗</span></a>
        </div>
      </section>
    </main>
  );
}
