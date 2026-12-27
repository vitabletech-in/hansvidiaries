import {Reveal} from '../../components/Client';

const siteUrl = 'https://hansvidiaries.vitabletech.in';

export const metadata = {
  title: 'Terms & Conditions and Copyright Notice',
  description: 'Copyright and usage terms for Hansvi Diaries. All photos and assets are owned by VitableTech — public visibility does not permit reuse without written permission.',
  alternates: {canonical: '/terms/'},
  openGraph: {
    title: 'Terms & Copyright | Hansvi Diaries',
    description: 'All photos and assets are copyrighted by VitableTech. No image may be downloaded, copied, reposted, or reused without prior written permission.',
    url: '/terms/',
  },
};

export default function TermsPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {'@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/`},
      {'@type': 'ListItem', position: 2, name: 'Terms & Conditions', item: `${siteUrl}/terms/`},
    ],
  };

  return (
    <main id="main-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema)}} />
      <section className="section legalSection" aria-labelledby="terms-title">
        <div className="sectionInner legalInner">
          <Reveal>
            <p className="eyebrow">Legal · Last updated 27 December 2026</p>
            <h1 id="terms-title">Terms &amp; <em>Conditions</em></h1>
            <p className="lead">Please read these terms carefully before browsing or using any content, photographs, or parent tools on Hansvi Diaries.</p>
          </Reveal>

          <div className="copyrightCallout" role="note">
            <strong>© 2026 VitableTech · Hansvi Diaries — All Rights Reserved</strong>
            <p>All photographs, baby portraits, illustrations, videos, text, and design assets on this website are the exclusive intellectual property of <strong>VitableTech</strong> (<a href="https://vitabletech.in/">vitabletech.in</a>) and Hansvi’s parents. <strong>Just because an image is publicly visible on this website does NOT mean you may download, copy, repost, edit, or use it for your own purpose.</strong></p>
          </div>

          <article className="legalCard">
            <h2>1. Strict copyright &amp; image usage policy</h2>
            <p>Without prior written permission from <strong>VitableTech</strong> / Hansvi’s parents, you are strictly prohibited from:</p>
            <ul>
              <li>Downloading, saving, screenshotting, or republishing any photograph or portrait of Hansvi.</li>
              <li>Using any site image, logo, artwork, or text in advertisements, product listings, social media posts, reels, websites, or printed material.</li>
              <li>Editing, cropping, morphing, reposting, or redistributing any portrait—even with credit or attribution.</li>
              <li>Scraping, collecting, or using any photograph or asset to train, fine-tune, or feed any AI/machine-learning model or dataset.</li>
            </ul>
            <p>Authorized brand collaborations receive specific usage rights strictly as agreed in writing before publication.</p>

            <h2>2. Brand collaborations &amp; lookbook PDFs</h2>
            <p>The portfolio gallery and printable lookbook PDF feature on <code>/model/</code> are provided solely for brands and agencies evaluating Hansvi for legitimate, parent-approved collaborations. Saving or printing a lookbook preview grants <strong>no license</strong> to publish or redistribute any image.</p>

            <h2>3. Use of free parent tools</h2>
            <p>The <strong>Storybook Maker</strong>, <strong>Milestone Card Maker</strong>, and <strong>Baby Sleep Soundboard</strong> are provided free for personal, non-commercial family use. Any photos you upload inside these tools remain your own property and never leave your device. The sample portrait of Hansvi shown by default may not be downloaded or reused as your own content.</p>

            <h2>4. Safe listening &amp; general disclaimer</h2>
            <p>The Baby Sleep Soundboard is a gentle comfort tool and is <strong>not a medical device</strong>. Always keep devices at a safe distance (at least 1–2 meters from the crib) and at a soft, safe volume. All site content and tools are provided “as is” without warranties of any kind.</p>

            <h2>5. External links</h2>
            <p>This website contains links to Instagram and YouTube. We are not responsible for the content, privacy practices, or availability of external platforms.</p>

            <h2>6. Permission requests &amp; reporting misuse</h2>
            <p>If you wish to request permission to use any image or report unauthorized use of Hansvi’s photos or VitableTech’s assets, please contact us immediately via Instagram DM <a href="https://www.instagram.com/hansvidiaries/">@hansvidiaries</a> or at <a href="https://vitabletech.in/">VitableTech.in</a>. We reserve the right to pursue takedown requests and appropriate legal remedies for unauthorized use.</p>

            <h2>7. Changes to these terms</h2>
            <p>These Terms &amp; Conditions may be updated from time to time. Continued use of this website constitutes acceptance of the latest version.</p>
          </article>
        </div>
      </section>
    </main>
  );
}
