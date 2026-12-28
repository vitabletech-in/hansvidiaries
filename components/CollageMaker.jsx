'use client';

import {useEffect, useRef, useState} from 'react';

const DEFAULT_PHOTOS = [
  '/images/model/hansvi-baby-model-01.jpg',
  '/images/model/hansvi-baby-model-02.jpg',
  '/images/model/hansvi-baby-model-03.jpg',
  '/images/model/hansvi-baby-model-15.jpg',
];

const LAYOUTS = [
  {id: 'strip', label: 'Photo Booth Strip', count: 3},
  {id: 'polaroid', label: '2×2 Polaroid Grid', count: 4},
  {id: 'featured', label: 'Hero + 3 Strip', count: 4},
];

const BG_THEMES = {
  blush: {label: 'Rose Cream', bg: '#fce8f1', frame: '#ffffff', ink: '#2c1428', accent: '#ca1263'},
  oatmeal: {label: 'Warm Sand', bg: '#f3e7da', frame: '#fffdfa', ink: '#2c1e16', accent: '#a16207'},
  lavender: {label: 'Lilac Mist', bg: '#ede8ff', frame: '#ffffff', ink: '#241638', accent: '#6d28d9'},
  mint: {label: 'Mint Cloud', bg: '#e3f9ec', frame: '#ffffff', ink: '#142d20', accent: '#15803d'},
};

function drawCover(ctx, img, x, y, w, h, r = 0) {
  ctx.save();
  if (r > 0) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
    ctx.clip();
  } else {
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
  }
  const iw = img.naturalWidth || img.width;
  const ih = img.naturalHeight || img.height;
  const scale = Math.max(w / iw, h / ih);
  const dw = iw * scale;
  const dh = ih * scale;
  // Slightly favor upper-center so baby's face is framed cleanly
  ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) * 0.35, dw, dh);
  ctx.restore();
}

export function CollageMaker() {
  const [layout, setLayout] = useState('polaroid');
  const [themeKey, setThemeKey] = useState('blush');
  const [caption, setCaption] = useState('Little moments, big smiles');
  const [dateLabel, setDateLabel] = useState('December 2026');
  const [sources, setSources] = useState(DEFAULT_PHOTOS);
  const [objectUrls, setObjectUrls] = useState([]);
  const [images, setImages] = useState([]);
  const [canShareFiles, setCanShareFiles] = useState(false);
  const canvasRef = useRef(null);
  const fileRef = useRef(null);

  useEffect(() => {
    try {
      const probe = new File([new Uint8Array([0])], 't.png', {type: 'image/png'});
      setCanShareFiles(typeof navigator !== 'undefined' && typeof navigator.canShare === 'function' && navigator.canShare({files: [probe]}));
    } catch {
      setCanShareFiles(false);
    }
  }, []);

  useEffect(() => () => {
    objectUrls.forEach((u) => URL.revokeObjectURL(u));
  }, [objectUrls]);

  useEffect(() => {
    let active = true;
    Promise.all(
      sources.map(
        (src) =>
          new Promise((resolve) => {
            const img = new window.Image();
            img.crossOrigin = 'anonymous';
            img.onload = () => resolve(img);
            img.onerror = () => resolve(null);
            img.src = src;
          })
      )
    ).then((loaded) => {
      if (active) setImages(loaded);
    });
    return () => { active = false; };
  }, [sources]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const t = BG_THEMES[themeKey];

    let W = 1080;
    let H = 1350;
    if (layout === 'strip') {
      W = 720;
      H = 1920;
    } else if (layout === 'featured') {
      W = 1080;
      H = 1350;
    }

    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = t.bg;
    ctx.fillRect(0, 0, W, H);

    // Subtle soft dots
    ctx.save();
    ctx.fillStyle = 'rgba(255,255,255,0.5)';
    for (let i = 0; i < 28; i++) {
      const px = ((i * 197) % W);
      const py = ((i * 313) % H);
      ctx.beginPath();
      ctx.arc(px, py, (i % 3) * 4 + 4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    if (layout === 'strip') {
      // Classic vintage 3-photo booth strip
      const stripPad = 48;
      const sx = stripPad;
      const sy = 56;
      const sw = W - stripPad * 2;
      const sh = H - 112;

      ctx.save();
      ctx.shadowColor = 'rgba(36, 22, 49, 0.14)';
      ctx.shadowBlur = 32;
      ctx.shadowOffsetY = 14;
      ctx.fillStyle = t.frame;
      ctx.fillRect(sx, sy, sw, sh);
      ctx.restore();

      const photoPad = 34;
      const pw = sw - photoPad * 2;
      const ph = 480;
      const gap = 28;
      for (let i = 0; i < 3; i++) {
        const px = sx + photoPad;
        const py = sy + photoPad + i * (ph + gap);
        ctx.fillStyle = t.bg;
        ctx.fillRect(px, py, pw, ph);
        if (images[i]) drawCover(ctx, images[i], px, py, pw, ph, 6);
      }

      ctx.textAlign = 'center';
      ctx.fillStyle = t.ink;
      ctx.font = 'italic 700 40px Georgia, "Times New Roman", serif';
      ctx.fillText(caption.trim() || 'Sweet memories', W / 2, sy + sh - 160);
      ctx.fillStyle = t.accent;
      ctx.font = '700 24px system-ui, -apple-system, sans-serif';
      ctx.fillText(dateLabel.trim(), W / 2, sy + sh - 112);
      ctx.globalAlpha = 0.55;
      ctx.font = '700 20px system-ui, -apple-system, sans-serif';
      ctx.fillText('hansvidiaries.vitabletech.in', W / 2, sy + sh - 60);
      ctx.globalAlpha = 1;
    } else if (layout === 'polaroid') {
      // Cute tilted 2x2 Polaroid wall
      const coords = [
        {x: 68, y: 84, angle: -0.04},
        {x: 556, y: 92, angle: 0.035},
        {x: 78, y: 586, angle: 0.03},
        {x: 550, y: 576, angle: -0.035},
      ];
      coords.forEach((c, i) => {
        const cw = 446;
        const ch = 468;
        ctx.save();
        ctx.translate(c.x + cw / 2, c.y + ch / 2);
        ctx.rotate(c.angle);
        ctx.shadowColor = 'rgba(36, 22, 49, 0.16)';
        ctx.shadowBlur = 28;
        ctx.shadowOffsetY = 12;
        ctx.fillStyle = t.frame;
        ctx.fillRect(-cw / 2, -ch / 2, cw, ch);
        ctx.shadowColor = 'transparent';
        ctx.fillStyle = t.bg;
        ctx.fillRect(-cw / 2 + 24, -ch / 2 + 24, cw - 48, ch - 96);
        if (images[i]) drawCover(ctx, images[i], -cw / 2 + 24, -ch / 2 + 24, cw - 48, ch - 96, 4);
        ctx.restore();
      });

      ctx.textAlign = 'center';
      ctx.fillStyle = t.ink;
      ctx.font = 'italic 700 54px Georgia, "Times New Roman", serif';
      ctx.fillText(caption.trim() || 'Little moments', W / 2, 1172);
      ctx.fillStyle = t.accent;
      ctx.font = '700 28px system-ui, -apple-system, sans-serif';
      ctx.fillText(dateLabel.trim(), W / 2, 1228);
      ctx.globalAlpha = 0.55;
      ctx.font = '700 22px system-ui, -apple-system, sans-serif';
      ctx.fillText('hansvidiaries.vitabletech.in', W / 2, 1288);
      ctx.globalAlpha = 1;
    } else {
      // Hero + 3 bottom strip
      const pad = 54;
      const frameX = pad;
      const frameY = pad;
      const frameW = W - pad * 2;
      const frameH = H - pad * 2;

      ctx.save();
      ctx.shadowColor = 'rgba(36, 22, 49, 0.14)';
      ctx.shadowBlur = 30;
      ctx.shadowOffsetY = 12;
      ctx.fillStyle = t.frame;
      ctx.fillRect(frameX, frameY, frameW, frameH);
      ctx.restore();

      const inner = 30;
      const heroW = frameW - inner * 2;
      const heroH = 680;
      if (images[0]) drawCover(ctx, images[0], frameX + inner, frameY + inner, heroW, heroH, 16);

      const smGap = 20;
      const smW = (heroW - smGap * 2) / 3;
      const smH = 300;
      const smY = frameY + inner + heroH + 22;
      for (let i = 0; i < 3; i++) {
        const smX = frameX + inner + i * (smW + smGap);
        ctx.fillStyle = t.bg;
        ctx.fillRect(smX, smY, smW, smH);
        if (images[i + 1]) drawCover(ctx, images[i + 1], smX, smY, smW, smH, 12);
      }

      ctx.textAlign = 'center';
      ctx.fillStyle = t.ink;
      ctx.font = 'italic 700 48px Georgia, "Times New Roman", serif';
      ctx.fillText(caption.trim() || 'Little moments', W / 2, 1188);
      ctx.fillStyle = t.accent;
      ctx.font = '700 26px system-ui, -apple-system, sans-serif';
      ctx.fillText(`${dateLabel.trim()}  ·  hansvidiaries.vitabletech.in`, W / 2, 1238);
    }
  }, [layout, themeKey, caption, dateLabel, images]);

  function onUpload(event) {
    const files = Array.from(event.target.files || []).slice(0, 4);
    if (!files.length) return;
    objectUrls.forEach((u) => URL.revokeObjectURL(u));
    const newUrls = files.map((file) => URL.createObjectURL(file));
    // Fill remaining slots by cycling uploaded photos so collage never looks blank
    const filled = [0, 1, 2, 3].map((i) => newUrls[i % newUrls.length]);
    setObjectUrls(newUrls);
    setSources(filled);
  }

  function resetSamples() {
    objectUrls.forEach((u) => URL.revokeObjectURL(u));
    setObjectUrls([]);
    setSources(DEFAULT_PHOTOS);
    if (fileRef.current) fileRef.current.value = '';
  }

  function downloadPng() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `baby-collage-${layout}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  }

  async function sharePng() {
    const canvas = canvasRef.current;
    if (!canvas || !canShareFiles) return;
    canvas.toBlob(async (blob) => {
      if (!blob) return;
      try {
        const file = new File([blob], `baby-collage-${layout}.png`, {type: 'image/png'});
        await navigator.share({files: [file], title: caption || 'Baby collage'});
      } catch {
        // cancelled
      }
    }, 'image/png');
  }

  return (
    <div className="toolLayout milestoneLayout">
      <div className="toolPanel">
        <div>
          <span className="toolLabel">Choose collage layout</span>
          <div className="swatchRow" role="group" aria-label="Collage layout">
            {LAYOUTS.map((l) => (
              <button
                key={l.id}
                type="button"
                className={`filterPill${layout === l.id ? ' isActive' : ''}`}
                aria-pressed={layout === l.id}
                onClick={() => setLayout(l.id)}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>

        <label className="toolFileLabel">
          <span>Select 2–4 baby photos <small>stays strictly on your device</small></span>
          <input ref={fileRef} type="file" accept="image/*" multiple onChange={onUpload} />
        </label>

        <div className="toolFieldGrid">
          <label>
            <span>Caption</span>
            <input value={caption} maxLength={38} placeholder="Little moments, big smiles" onChange={(e) => setCaption(e.target.value)} />
          </label>
          <label>
            <span>Date / Month</span>
            <input value={dateLabel} maxLength={24} placeholder="December 2026" onChange={(e) => setDateLabel(e.target.value)} />
          </label>
        </div>

        <div>
          <span className="toolLabel">Backdrop theme</span>
          <div className="swatchRow" role="group" aria-label="Collage theme">
            {Object.entries(BG_THEMES).map(([key, t]) => (
              <button
                key={key}
                type="button"
                className={`themeSwatch${themeKey === key ? ' isActive' : ''}`}
                aria-pressed={themeKey === key}
                onClick={() => setThemeKey(key)}
                style={{background: t.bg, '--swatch-accent': t.accent}}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="toolActions">
          <button type="button" className="btn" onClick={downloadPng}>Download PNG</button>
          {canShareFiles && (
            <button type="button" className="btn secondary" onClick={sharePng}>Share collage</button>
          )}
          {objectUrls.length > 0 && (
            <button type="button" className="btn secondary" onClick={resetSamples}>Use sample photos</button>
          )}
        </div>
        <p className="note toolNoteLeft">Tip: Select up to 4 photos at once on your phone. Everything renders locally in your browser — nothing is ever uploaded.</p>
      </div>

      <div className="milestonePreviewWrap">
        <canvas
          ref={canvasRef}
          className={`milestoneCanvas${layout === 'strip' ? ' isStrip' : ' isPortraitCollage'}`}
          aria-label="Baby photo collage preview"
        />
      </div>
    </div>
  );
}
