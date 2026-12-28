'use client';

import {useEffect, useRef, useState} from 'react';

const NAMES = [
  {name: 'Hansvi', gender: 'Girl', origin: 'Sanskrit', meaning: 'Swan-like; graceful, pure & bright'},
  {name: 'Aanya', gender: 'Girl', origin: 'Sanskrit', meaning: 'Graceful, inexhaustible, limitless'},
  {name: 'Anaya', gender: 'Girl', origin: 'Sanskrit', meaning: 'Caring, compassionate, without superior'},
  {name: 'Aaradhya', gender: 'Girl', origin: 'Sanskrit', meaning: 'One who is worth worshipping; blessing'},
  {name: 'Avni', gender: 'Girl', origin: 'Nature', meaning: 'The Earth; calm and nurturing'},
  {name: 'Diya', gender: 'Girl', origin: 'Sanskrit', meaning: 'Lamp, light, warm glow'},
  {name: 'Ira', gender: 'Girl', origin: 'Nature', meaning: 'Earth, goddess Saraswati, watchful'},
  {name: 'Kiara', gender: 'Girl', origin: 'Modern', meaning: 'Clear, bright, cherished little one'},
  {name: 'Meera', gender: 'Girl', origin: 'Classical', meaning: 'Devoted, prosperous, ocean of love'},
  {name: 'Myra', gender: 'Girl', origin: 'Modern', meaning: 'Beloved, admirable, sweet'},
  {name: 'Navya', gender: 'Girl', origin: 'Sanskrit', meaning: 'New, fresh, worth praising'},
  {name: 'Pihu', gender: 'Girl', origin: 'Nature', meaning: 'Sweet chirp of a bird; joyful voice'},
  {name: 'Ruhi', gender: 'Girl', origin: 'Classical', meaning: 'Soul, melody, rising upward'},
  {name: 'Saanvi', gender: 'Girl', origin: 'Sanskrit', meaning: 'Goddess Lakshmi; radiant and graceful'},
  {name: 'Siya', gender: 'Girl', origin: 'Classical', meaning: 'Pure, serene, another name for Sita'},
  {name: 'Tara', gender: 'Girl', origin: 'Nature', meaning: 'Shining star in the sky'},
  {name: 'Vanya', gender: 'Girl', origin: 'Nature', meaning: 'Gracious gift from nature/forest'},
  {name: 'Zoya', gender: 'Girl', origin: 'Modern', meaning: 'Alive, loving, bright life'},
  {name: 'Aarav', gender: 'Boy', origin: 'Sanskrit', meaning: 'Peaceful, calm, melodious sound'},
  {name: 'Advait', gender: 'Boy', origin: 'Sanskrit', meaning: 'Unique, one of a kind'},
  {name: 'Arjun', gender: 'Boy', origin: 'Classical', meaning: 'Bright, shining, focused warrior'},
  {name: 'Atharv', gender: 'Boy', origin: 'Sanskrit', meaning: 'Knowledgeable, Lord Ganesha'},
  {name: 'Devansh', gender: 'Boy', origin: 'Sanskrit', meaning: 'Part of the divine; blessed'},
  {name: 'Ishaan', gender: 'Boy', origin: 'Nature', meaning: 'The Sun, Lord Shiva, prosperity'},
  {name: 'Kabir', gender: 'Boy', origin: 'Classical', meaning: 'Great, wise, timeless poet'},
  {name: 'Kiaan', gender: 'Boy', origin: 'Modern', meaning: 'Grace of God, ancient king'},
  {name: 'Reyansh', gender: 'Boy', origin: 'Nature', meaning: 'First ray of sunlight'},
  {name: 'Rohan', gender: 'Boy', origin: 'Sanskrit', meaning: 'Ascending, healing, blooming'},
  {name: 'Rudra', gender: 'Boy', origin: 'Classical', meaning: 'Courageous, strong, Lord Shiva'},
  {name: 'Shaurya', gender: 'Boy', origin: 'Sanskrit', meaning: 'Bravery, valour, inner strength'},
  {name: 'Vihaan', gender: 'Boy', origin: 'Nature', meaning: 'Dawn, morning light, new beginning'},
  {name: 'Vivaan', gender: 'Boy', origin: 'Nature', meaning: 'Full of life, rays of the morning sun'},
  {name: 'Yug', gender: 'Boy', origin: 'Sanskrit', meaning: 'An era, timeless generation'},
  {name: 'Arya', gender: 'Unisex', origin: 'Sanskrit', meaning: 'Noble, truthful, honourable'},
  {name: 'Harsh', gender: 'Unisex', origin: 'Sanskrit', meaning: 'Joy, happiness, delight'},
  {name: 'Kiran', gender: 'Unisex', origin: 'Nature', meaning: 'Ray of light, gentle sunbeam'},
  {name: 'Krisha', gender: 'Unisex', origin: 'Classical', meaning: 'Divine, tender, graceful'},
  {name: 'Neev', gender: 'Unisex', origin: 'Modern', meaning: 'Foundation, strong beginning'},
  {name: 'Riva', gender: 'Unisex', origin: 'Nature', meaning: 'Flowing river, star, radiant'},
  {name: 'Samay', gender: 'Unisex', origin: 'Sanskrit', meaning: 'Perfect time, calm harmony'},
  {name: 'Vayu', gender: 'Unisex', origin: 'Nature', meaning: 'Fresh breeze, wind, vitality'},
];

const ART_THEMES = {
  blush: {label: 'Rose Blush', bg1: '#fff5f9', bg2: '#f9d4e5', accent: '#ca1263', ink: '#2c1428'},
  lilac: {label: 'Lavender Sky', bg1: '#faf6ff', bg2: '#e3d7ff', accent: '#6d28d9', ink: '#241638'},
  peach: {label: 'Warm Peach', bg1: '#fffaf2', bg2: '#fde1c2', accent: '#c2410c', ink: '#2e1b10'},
  mint: {label: 'Soft Mint', bg1: '#f4fff8', bg2: '#d0f5df', accent: '#15803d', ink: '#122c1f'},
};

const FAV_KEY = 'hansvi-fav-names';

export function BabyNames() {
  const [query, setQuery] = useState('');
  const [gender, setGender] = useState('All');
  const [origin, setOrigin] = useState('All');
  const [favs, setFavs] = useState([]);
  const [copied, setCopied] = useState(false);

  const [artName, setArtName] = useState('Hansvi');
  const [artMeaning, setArtMeaning] = useState('Swan-like; graceful, pure & bright');
  const [artTheme, setArtTheme] = useState('blush');
  const canvasRef = useRef(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(FAV_KEY);
      if (raw) setFavs(JSON.parse(raw));
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const W = 1080;
    const H = 1080;
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    const t = ART_THEMES[artTheme];

    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, t.bg1);
    grad.addColorStop(1, t.bg2);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Decorative soft frame
    ctx.strokeStyle = 'rgba(255,255,255,0.92)';
    ctx.lineWidth = 10;
    ctx.strokeRect(56, 56, W - 112, H - 112);
    ctx.strokeStyle = t.accent;
    ctx.globalAlpha = 0.25;
    ctx.lineWidth = 3;
    ctx.strokeRect(78, 78, W - 156, H - 156);
    ctx.globalAlpha = 1;

    // Corner sparkles
    ctx.fillStyle = t.accent;
    ctx.globalAlpha = 0.5;
    ctx.font = '48px serif';
    ctx.textAlign = 'center';
    ctx.fillText('✦', 140, 160);
    ctx.fillText('✦', W - 140, 160);
    ctx.fillText('✦', 140, H - 125);
    ctx.fillText('✦', W - 140, H - 125);
    ctx.globalAlpha = 1;

    ctx.fillStyle = t.accent;
    ctx.font = '800 28px system-ui, -apple-system, sans-serif';
    ctx.fillText('A NAME WITH MEANING', W / 2, 320);

    // Big name
    ctx.fillStyle = t.ink;
    ctx.font = 'italic 700 164px Georgia, "Times New Roman", serif';
    ctx.fillText((artName.trim() || 'Baby'), W / 2, 540);

    // Divider line
    ctx.strokeStyle = t.accent;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(W / 2 - 110, 610);
    ctx.lineTo(W / 2 + 110, 610);
    ctx.stroke();

    // Wrapped meaning
    ctx.fillStyle = t.ink;
    ctx.globalAlpha = 0.78;
    ctx.font = '38px Georgia, "Times New Roman", serif';
    const words = (artMeaning.trim() || 'A little blessing full of love').split(' ');
    const lines = [];
    let line = '';
    for (const word of words) {
      const test = line ? `${line} ${word}` : word;
      if (ctx.measureText(test).width > 760 && line) {
        lines.push(line);
        line = word;
      } else line = test;
    }
    if (line) lines.push(line);
    lines.slice(0, 3).forEach((ln, i) => ctx.fillText(ln, W / 2, 690 + i * 54));

    ctx.globalAlpha = 0.55;
    ctx.fillStyle = t.accent;
    ctx.font = '700 22px system-ui, -apple-system, sans-serif';
    ctx.fillText('Made free on hansvidiaries.vitabletech.in', W / 2, H - 118);
    ctx.globalAlpha = 1;
  }, [artName, artMeaning, artTheme]);

  function toggleFav(name) {
    setFavs((prev) => {
      const next = prev.includes(name) ? prev.filter((x) => x !== name) : [...prev, name];
      try {
        window.localStorage.setItem(FAV_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }

  async function copyFavs() {
    const items = NAMES.filter((n) => favs.includes(n.name));
    const text = `Our shortlist of baby names:\n${items.map((n) => `- ${n.name} (${n.gender}): ${n.meaning}`).join('\n')}`;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // ignore
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2600);
  }

  function downloadArt() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `${(artName || 'baby').toLowerCase().replace(/[^a-z0-9]+/g, '-')}-name-art.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  }

  const filtered = NAMES.filter((n) => {
    if (gender === 'Shortlist' && !favs.includes(n.name)) return false;
    if (gender !== 'All' && gender !== 'Shortlist' && n.gender !== gender) return false;
    if (origin !== 'All' && n.origin !== origin) return false;
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      return n.name.toLowerCase().includes(q) || n.meaning.toLowerCase().includes(q);
    }
    return true;
  });

  return (
    <div className="namesWrap">
      <div className="namesTopGrid">
        <div className="toolPanel">
          <p className="eyebrow">Personalized Name Art Maker</p>
          <div className="toolFieldGrid">
            <label>
              <span>Baby&apos;s name</span>
              <input type="text" maxLength={18} value={artName} onChange={(e) => setArtName(e.target.value)} />
            </label>
            <label>
              <span>Meaning / subtitle</span>
              <input type="text" maxLength={64} value={artMeaning} onChange={(e) => setArtMeaning(e.target.value)} />
            </label>
          </div>
          <div className="swatchRow" role="group" aria-label="Name art theme">
            {Object.entries(ART_THEMES).map(([key, t]) => (
              <button
                key={key}
                type="button"
                className={`themeSwatch${artTheme === key ? ' isActive' : ''}`}
                aria-pressed={artTheme === key}
                onClick={() => setArtTheme(key)}
                style={{background: `linear-gradient(135deg, ${t.bg1}, ${t.bg2})`, '--swatch-accent': t.accent}}
              >
                {t.label}
              </button>
            ))}
          </div>
          <div className="toolActions">
            <button type="button" className="btn compactBtn" onClick={downloadArt}>Download Name Art PNG</button>
          </div>
        </div>
        <div className="milestonePreviewWrap">
          <canvas ref={canvasRef} className="milestoneCanvas isSquare" aria-label="Personalized baby name art poster preview" />
        </div>
      </div>

      <div className="namesFilterPanel">
        <input
          type="search"
          className="namesSearch"
          placeholder="Search name or meaning (e.g., star, light, Aarav...)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <div className="swatchRow" role="group" aria-label="Filter by gender">
          {['All', 'Girl', 'Boy', 'Unisex', ...(favs.length ? ['Shortlist'] : [])].map((g) => (
            <button key={g} type="button" className={`filterPill${gender === g ? ' isActive' : ''}`} aria-pressed={gender === g} onClick={() => setGender(g)}>
              {g}{g === 'Shortlist' ? ` (${favs.length})` : ''}
            </button>
          ))}
        </div>
        <div className="swatchRow" role="group" aria-label="Filter by origin">
          {['All', 'Sanskrit', 'Nature', 'Classical', 'Modern'].map((o) => (
            <button key={o} type="button" className={`filterPill${origin === o ? ' isActive' : ''}`} aria-pressed={origin === o} onClick={() => setOrigin(o)}>
              {o}
            </button>
          ))}
        </div>
        {favs.length > 0 && (
          <button type="button" className="btn secondary compactBtn" onClick={copyFavs}>
            {copied ? 'Copied shortlist!' : `Copy ${favs.length} saved names`}
          </button>
        )}
      </div>

      <div className="namesGrid">
        {filtered.map((n) => {
          const isFav = favs.includes(n.name);
          return (
            <article key={n.name} className={`nameCard${isFav ? ' isFav' : ''}`}>
              <div className="nameCardTop">
                <strong>{n.name}</strong>
                <button
                  type="button"
                  className={`photoSave inlineHeart${isFav ? ' isSaved' : ''}`}
                  aria-pressed={isFav}
                  aria-label={isFav ? `Remove ${n.name} from shortlist` : `Save ${n.name} to shortlist`}
                  onClick={() => toggleFav(n.name)}
                >
                  {isFav ? '♥' : '♡'}
                </button>
              </div>
              <div className="vaxBadges">
                <span className="vaxTag isUip">{n.gender}</span>
                <span className="vaxRoute">{n.origin}</span>
              </div>
              <p>{n.meaning}</p>
              <button
                type="button"
                className="textLink"
                onClick={() => {
                  setArtName(n.name);
                  setArtMeaning(n.meaning);
                  window.scrollTo({top: 0, behavior: 'smooth'});
                }}
              >
                Create Name Art →
              </button>
            </article>
          );
        })}
      </div>
    </div>
  );
}
