import {Reveal} from '../../components/Client';

const siteUrl = 'https://hansvidiaries.vitabletech.in';

export const metadata = {
  title: 'Free Baby & Parent Tools (Offline PWA)',
  description: 'Free, private, ad-free tools for parents: Milestone Card Maker, Polaroid Collage, Soft Baby Photo Studio, Sleep White Noise, Xylophone Rattle, Memory Game, Printable Flashcards, and India Vaccination Guide.',
  alternates: {canonical: '/tools/'},
  openGraph: {
    title: 'Free Tools for Parents | Hansvi Diaries',
    description: '8 free, offline-friendly baby & parent tools built by VitableTech — no login, no ads, 100% private on your device.',
    url: '/tools/',
  },
};

const ALL_TOOLS = [
  {href: '/milestones/', badge: 'Share PNG', emoji: '🎂', title: 'Milestone Card Maker', desc: '1–12M & first-milestone PNG cards for WhatsApp & Instagram.', tone: 'tone-blush'},
  {href: '/collage/', badge: 'Photo Booth', emoji: '🖼️', title: 'Polaroid Collage Maker', desc: 'Turn 2–4 baby photos into vintage booth strips or Polaroid walls.', tone: 'tone-peach'},
  {href: '/studio/', badge: '1-Tap Light', emoji: '✨', title: 'Soft Baby Photo Studio', desc: 'Warm up dim home baby photos with studio presets locally.', tone: 'tone-cream'},
  {href: '/sleep/', badge: 'Timer + Audio', emoji: '🌙', title: 'Baby Sleep Soundboard', desc: 'White noise, rain, waves & shush with 15/30/60 min auto-fade.', tone: 'tone-twilight'},
  {href: '/rattle/', badge: 'Baby Toy', emoji: '🪇', title: 'Xylophone & Shake Rattle', desc: 'Gentle pastel tap xylophone, mini lullaby & shake chimes.', tone: 'tone-mint'},
  {href: '/game/', badge: 'Family Fun', emoji: '🃏', title: 'Memory Flip Game', desc: 'Match cute animals, Hansvi moods, or your own family photos.', tone: 'tone-lavender'},
  {href: '/flashcards/', badge: 'A4 PDF', emoji: '📚', title: 'Printable Flashcards', desc: 'Animals, fruits, colors, numbers & family words — EN + Hinglish.', tone: 'tone-blush'},
  {href: '/vaccines/', badge: 'India Guide', emoji: '💉', title: 'Vaccination Schedule (India)', desc: 'Birth to 6 yrs UIP & IAP guide with private DOB due-date tracker.', tone: 'tone-mint'},
];

export default function ToolsHubPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {'@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/`},
      {'@type': 'ListItem', position: 2, name: 'Free Parent Tools', item: `${siteUrl}/tools/`},
    ],
  };

  return (
    <main id="main-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema)}} />
      <section className="section toolHeroSection" aria-labelledby="tools-hub-title">
        <div className="sectionInner">
          <Reveal className="centerBox">
            <p className="eyebrow">8 free parent tools · Offline ready · No ads</p>
            <h1 id="tools-hub-title">Helpful tools<br /><em>for every parent</em></h1>
            <p className="lead">Sab tools 100% free aur private hain—photos aur data sirf aapke device par rehte hain, aur install karke offline bhi chalte hain.</p>
          </Reveal>
          <div className="parentToolsHubGrid">
            {ALL_TOOLS.map((tool) => (
              <a key={tool.href} className={`parentToolCard ${tool.tone}`} href={tool.href}>
                <span className="parentToolBadge">{tool.badge}</span>
                <span className="parentToolEmoji" aria-hidden="true">{tool.emoji}</span>
                <h2>{tool.title}</h2>
                <p>{tool.desc}</p>
                <span className="textLink">Open tool <span aria-hidden="true">→</span></span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
