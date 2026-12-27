import {Reveal} from '../../components/Client';

const siteUrl = 'https://hansvidiaries.vitabletech.in';

export const metadata = {
  title: 'Privacy Policy',
  description: 'How Hansvi Diaries protects your privacy: on-device photo tools, local storage shortlist, offline caching, and parent-managed enquiries.',
  alternates: {canonical: '/privacy/'},
  openGraph: {
    title: 'Privacy Policy | Hansvi Diaries',
    description: 'Privacy-first design: your photos stay on your device and are never uploaded to our servers.',
    url: '/privacy/',
  },
};

export default function PrivacyPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {'@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/`},
      {'@type': 'ListItem', position: 2, name: 'Privacy Policy', item: `${siteUrl}/privacy/`},
    ],
  };

  return (
    <main id="main-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema)}} />
      <section className="section legalSection" aria-labelledby="privacy-title">
        <div className="sectionInner legalInner">
          <Reveal>
            <p className="eyebrow">Legal · Last updated 27 December 2026</p>
            <h1 id="privacy-title">Privacy <em>Policy</em></h1>
            <p className="lead">Hansvi Diaries (operated by VitableTech and managed by Hansvi’s parents) is built to be simple, safe, and privacy-first for parents and brands.</p>
          </Reveal>

          <article className="legalCard">
            <h2>1. Photos &amp; tools stay on your device</h2>
            <p>When you upload a photo inside the <strong>Storybook Maker</strong> or <strong>Monthly Milestone Card Maker</strong>, the image is processed 100% locally inside your web browser. It is <strong>never uploaded, stored, shared, or seen</strong> by us or any third-party server.</p>

            <h2>2. Local browser storage &amp; offline caching</h2>
            <ul>
              <li><strong>Brand Shortlist:</strong> Selected portrait IDs on <code>/model/</code> are saved in your browser’s <code>localStorage</code> so your list stays intact when you return.</li>
              <li><strong>Offline Mode (PWA):</strong> A service worker caches site pages, icons, and core sample images locally on your device so tools like the Storybook, Milestone Cards, and Sleep Soundboard work offline.</li>
              <li><strong>Sleep Soundboard:</strong> All soothing sounds are generated directly in your browser using the Web Audio API with no tracking or audio downloads.</li>
            </ul>
            <p>You can clear all stored site data at any time from your browser settings.</p>

            <h2>3. No accounts, no tracking forms, no ads</h2>
            <p>We do not require account sign-ups, display advertising, or collect personal details directly through forms on this website. All brand or collaboration enquiries happen directly via Instagram DM (<a href="https://www.instagram.com/hansvidiaries/">@hansvidiaries</a>) and are managed by Hansvi’s parents.</p>

            <h2>4. Third-party services &amp; hosting</h2>
            <p>This static website is hosted on <strong>GitHub Pages</strong>, which may log standard technical information (such as IP address and browser type) for security and reliability. Embedded videos use YouTube’s privacy-enhanced mode (<code>youtube-nocookie.com</code>), and links to Instagram or YouTube are governed by their respective privacy policies.</p>

            <h2>5. Children’s privacy &amp; copyright</h2>
            <p>This website is parent-managed and intended for parents, families, and brands. All photographs and assets of Hansvi published on this site are protected under copyright by <strong>VitableTech</strong>. Being publicly viewable does not grant permission to copy, save, repost, or reuse them — see our <a href="/terms/">Terms &amp; Conditions</a> for full details.</p>

            <h2>6. Policy updates &amp; contact</h2>
            <p>We may update this Privacy Policy as new features are added. For any privacy questions or permission requests, contact us via Instagram DM <a href="https://www.instagram.com/hansvidiaries/">@hansvidiaries</a> or through <a href="https://vitabletech.in/">VitableTech.in</a>.</p>
          </article>
        </div>
      </section>
    </main>
  );
}
