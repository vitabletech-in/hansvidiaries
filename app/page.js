import {Gallery, Hero, Reveal, Storybook} from '../components/Client';

export default function Home() {
  return (
    <main id="main-content">
      <Hero />

      <aside className="proofStrip" aria-label="What you will find on Hansvi Diaries">
        <span>Everyday expressions</span>
        <span>Daily Reels</span>
        <span>Baby model portfolio</span>
        <span>YouTube Shorts</span>
      </aside>

      <section className="section portfolioSection" aria-labelledby="portfolio-title">
        <div className="sectionInner">
          <Reveal className="sectionHeading">
            <div>
              <p className="eyebrow">Model portfolio</p>
              <h2 id="portfolio-title">Camera dekha,<br /><em>expression ready</em></h2>
            </div>
            <p className="lead">Baby clothing, toys, skincare aur family brands ke liye Hansvi ke studio aur natural-light portraits.</p>
          </Reveal>
          <Gallery limit={4} />
          <div className="sectionAction">
            <a className="btn" href="/model/">Explore the full portfolio <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </section>

      <section className="section paperSection" aria-labelledby="daily-title">
        <div className="sectionInner splitSection">
          <Reveal>
            <p className="eyebrow">Everyday moments</p>
            <h2 id="daily-title">Reels par masti,<br />Shorts par <em>double masti</em></h2>
          </Reveal>
          <Reveal className="splitCopy">
            <p className="lead">Instagram par daily cute moments aur YouTube par daily 3 Shorts 7 am, 12 pm aur 7 pm IST.</p>
            <div className="cta">
              <a className="btn" href="https://www.instagram.com/hansvidiaries/">Follow on Instagram <span aria-hidden="true">↗</span></a>
              <a className="btn secondary" href="https://www.youtube.com/@hansvidiaries">Visit YouTube <span aria-hidden="true">↗</span></a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section" id="bingo" aria-labelledby="bingo-title">
        <div className="sectionInner mediaSection">
          <Reveal className="mediaCopy">
            <p className="eyebrow">Favourite song</p>
            <h2 id="bingo-title">BINGO brings<br /><em>the smile back</em></h2>
            <p className="lead">Ye gaana sunte hi Hansvi ka rona band, smile shuru.</p>
          </Reveal>
          <div className="video">
            <iframe
              title="BINGO, Hansvi’s favourite song"
              src="https://www.youtube-nocookie.com/embed/5nHfUcaIuak"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      <section className="section storySection" id="storybook" aria-labelledby="storybook-title">
        <div className="sectionInner">
          <Reveal className="centerBox">
            <p className="eyebrow">Free storybook</p>
            <h2 id="storybook-title">Apne baby ki<br /><em>storybook banao</em></h2>
            <p className="lead">Theme choose karo, Hinglish ya English padho, photo lagao, read-aloud sunao ya 6-page PDF book print karo.</p>
          </Reveal>
          <Storybook />
        </div>
      </section>

      <section className="section" aria-labelledby="parent-tools-title">
        <div className="sectionInner">
          <Reveal className="sectionHeading">
            <div>
              <p className="eyebrow">Free tools for parents</p>
              <h2 id="parent-tools-title">Har din kaam aane wale<br /><em>little helpers</em></h2>
            </div>
            <p className="lead">No login, no ads, and everything runs privately on your phone or laptop.</p>
          </Reveal>
          <div className="parentToolsGrid">
            <a className="parentToolCard tone-blush" href="/milestones/">
              <span className="parentToolBadge">Free PNG Maker</span>
              <span className="parentToolEmoji" aria-hidden="true">🎂</span>
              <h3>Monthly Milestone Card Maker</h3>
              <p>Apne baby ki photo, month (1–12M ya First Smile/Steps) aur date daal kar WhatsApp &amp; Instagram ready card download karo.</p>
              <span className="textLink">Make a card <span aria-hidden="true">→</span></span>
            </a>
            <a className="parentToolCard tone-peach" href="/collage/">
              <span className="parentToolBadge">Photo Booth</span>
              <span className="parentToolEmoji" aria-hidden="true">🖼️</span>
              <h3>Polaroid Collage Maker</h3>
              <p>2–4 baby photos ko cute vintage photo-booth strip ya Polaroid grid mein badlo — caption aur date ke saath.</p>
              <span className="textLink">Make a collage <span aria-hidden="true">→</span></span>
            </a>
            <a className="parentToolCard tone-cream" href="/studio/">
              <span className="parentToolBadge">1-Tap Light</span>
              <span className="parentToolEmoji" aria-hidden="true">✨</span>
              <h3>Soft Baby Photo Studio</h3>
              <p>Ghar ki dim baby photos ko 1-tap Warm Studio, Soft Cream ya Golden Hour presets se brighten karo — private on device.</p>
              <span className="textLink">Enhance a photo <span aria-hidden="true">→</span></span>
            </a>
            <a className="parentToolCard tone-mint" href="/vaccines/">
              <span className="parentToolBadge">India UIP &amp; IAP</span>
              <span className="parentToolEmoji" aria-hidden="true">💉</span>
              <h3>Baby Vaccination Guide (India)</h3>
              <p>Birth se 6 Years tak kaunsi vaccine, kab aur kyun — free govt (UIP) aur IAP schedules, DOB due-date tracker ke saath.</p>
              <span className="textLink">Open vaccine guide <span aria-hidden="true">→</span></span>
            </a>
          </div>
          <div className="sectionAction">
            <a className="btn" href="/tools/">Explore all 17 free parent &amp; kids tools <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </section>

      <section className="section enquirySection" aria-labelledby="enquiry-title">
        <div className="sectionInner enquiryInner">
          <p className="eyebrow">Brand collaborations</p>
          <h2 id="enquiry-title">Want Hansvi as your<br /><em>baby model?</em></h2>
          <p>Brand shoots, product photographs aur collaborations ke liye seedha parents se baat karein.</p>
          <a className="btn light" href="https://www.instagram.com/hansvidiaries/">DM @hansvidiaries <span aria-hidden="true">↗</span></a>
        </div>
      </section>
    </main>
  );
}
