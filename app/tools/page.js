import {Reveal} from '../../components/Client';
import {ALL_TOOLS_COUNT, TOOL_CATEGORIES} from '../../data/tools';

const siteUrl = 'https://hansvidiaries.vitabletech.in';

export const metadata = {
  title: `${ALL_TOOLS_COUNT} Free Baby, Kids & Parenting Tools (Offline PWA)`,
  description: 'Free, private, ad-free parenting & kids hub: India Vaccination Reminder, Baby Activities by Age, Worksheets, Kids Quiz, Coloring Book, Reward Chart, Birthday Invites, Baby Name Explorer & Art, Milestone Cards, Sleep Sounds & more.',
  alternates: {canonical: '/tools/'},
  openGraph: {
    title: `${ALL_TOOLS_COUNT} Free Parenting & Kids Tools | Hansvi Diaries`,
    description: 'Everything parents need — Learning & Creativity, Parenting Helpers, Memories & Milestones, and India Vaccination Tracker. 100% free & private on device.',
    url: '/tools/',
  },
};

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
            <p className="eyebrow">{ALL_TOOLS_COUNT} free tools · Offline ready · No ads · 100% private</p>
            <h1 id="tools-hub-title">Parenting &amp; kids<br /><em>super hub</em></h1>
            <p className="lead">Sab tools bilkul free aur private hain—photos aur records sirf aapke device par rehte hain, aur install karke offline bhi chalte hain.</p>
          </Reveal>

          <div className="hubCategories">
            {TOOL_CATEGORIES.map((cat) => (
              <section key={cat.id} className="hubCategory" aria-labelledby={`cat-${cat.id}`}>
                <header className="hubCatHeader">
                  <h2 id={`cat-${cat.id}`}>{cat.title}</h2>
                  <p>{cat.subtitle}</p>
                </header>
                <div className={`parentToolsHubGrid${cat.items.length === 1 ? ' isSingle' : ''}`}>
                  {cat.items.map((tool) => (
                    <a key={tool.href} className={`parentToolCard ${tool.tone}`} href={tool.href}>
                      <span className="parentToolBadge">{tool.badge}</span>
                      <span className="parentToolEmoji" aria-hidden="true">{tool.emoji}</span>
                      <h3>{tool.title}</h3>
                      <p>{tool.desc}</p>
                      <span className="textLink">Open tool <span aria-hidden="true">→</span></span>
                    </a>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
