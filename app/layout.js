import './globals.css';
import {Nav, SiteMotion} from '../components/Client';
import {PwaManager} from '../components/PwaManager';

const siteUrl = 'https://hansvidiaries.vitabletech.in';

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Hansvi Diaries | Baby Model Portfolio & Everyday Moments',
    template: '%s | Hansvi Diaries',
  },
  description: 'A parent-managed diary of Hansvi’s everyday moments, videos and baby model portfolio for family and baby brands in India.',
  keywords: ['Hansvi Diaries', 'baby model India', 'baby model portfolio', 'baby brand collaboration', 'baby videos'],
  authors: [{name: 'Hansvi Diaries'}],
  creator: 'Hansvi Diaries',
  openGraph: {
    title: 'Hansvi Diaries | Tiny human, big personality',
    description: 'Everyday moments, videos and a parent-managed baby model portfolio.',
    url: '/',
    siteName: 'Hansvi Diaries',
    images: [{url: '/images/model/hansvi-baby-model-03.jpg', width: 1000, height: 1250, alt: 'Hansvi in an expressive studio portrait'}],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hansvi Diaries | Tiny human, big personality',
    description: 'Everyday moments, videos and a parent-managed baby model portfolio.',
    images: ['/images/model/hansvi-baby-model-03.jpg'],
  },
  robots: {index: true, follow: true},
  alternates: {canonical: '/'},
  manifest: '/manifest.webmanifest',
  appleWebApp: {
    capable: true,
    title: 'Hansvi Diaries',
    statusBarStyle: 'default',
  },
  formatDetection: {telephone: false},
  icons: {icon: '/favicon.ico', apple: '/apple-touch-icon.png'},
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#fff8f3',
  viewportFit: 'cover',
};

export default function RootLayout({children}) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Hansvi Diaries',
    url: `${siteUrl}/`,
    description: 'A parent-managed baby diary and model portfolio.',
    sameAs: ['https://www.instagram.com/hansvidiaries/', 'https://www.youtube.com/@hansvidiaries'],
    publisher: {'@type': 'Organization', name: 'VitableTech', url: 'https://vitabletech.in/'},
  };

  return (
    <html lang="en">
      <body>
        <a className="skipLink" href="#main-content">Skip to main content</a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema)}} />
        <Nav />
        <PwaManager />
        <SiteMotion>{children}</SiteMotion>
        <footer>
          <div className="footerInner">
            <div>
              <a className="footerLogo" href="/">Hansvi Diaries</a>
              <p>A parent-managed little corner for Hansvi’s photographs, stories and videos.</p>
            </div>
            <nav aria-label="Footer navigation">
              <a href="/model/">Model portfolio</a>
              <a href="/milestones/">Milestone cards</a>
              <a href="/sleep/">Sleep sounds</a>
              <a href="/#storybook">Storybook</a>
              <a href="/privacy/">Privacy policy</a>
              <a href="/terms/">Terms &amp; copyright</a>
              <a href="https://www.instagram.com/hansvidiaries/">Instagram</a>
              <a href="https://www.youtube.com/@hansvidiaries">YouTube</a>
            </nav>
            <div className="footerMeta">
              <p>Brand enquiries via Instagram DM</p>
              <p>Built by <a href="https://vitabletech.in/">VitableTech</a></p>
            </div>
          </div>
          <div className="footerLegal">
            <p>
              © 2026 <a href="https://vitabletech.in/">VitableTech</a> · Hansvi Diaries. All rights reserved. Public visibility does not permit downloading, reposting, or reusing any image or asset without written permission.{' '}
              <a href="/privacy/">Privacy</a> · <a href="/terms/">Terms &amp; Copyright</a>
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
