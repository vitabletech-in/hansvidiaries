'use client';

import {useEffect, useRef, useState} from 'react';

const MILESTONES = [
  '1 Month', '2 Months', '3 Months', '4 Months', '5 Months', '6 Months',
  '7 Months', '8 Months', '9 Months', '10 Months', '11 Months', '1 Year',
  'First Smile', 'First Tooth', 'First Sit', 'First Crawl', 'First Word', 'First Steps',
];

const THEMES = {
  blush: {label: 'Rose Blush', bg1: '#fff5f8', bg2: '#fbd7e8', accent: '#ca1263', ink: '#2c1428', badge: '#ffffff', deco: '#f472b6'},
  lavender: {label: 'Dreamy Lilac', bg1: '#f9f5ff', bg2: '#e4d8ff', accent: '#6d28d9', ink: '#241638', badge: '#ffffff', deco: '#a78bfa'},
  mint: {label: 'Soft Mint', bg1: '#f6fff9', bg2: '#d5f6e2', accent: '#15803d', ink: '#142d20', badge: '#ffffff', deco: '#4ade80'},
  cream: {label: 'Warm Peach', bg1: '#fff9f2', bg2: '#fde2c4', accent: '#c2410c', ink: '#2d1c12', badge: '#ffffff', deco: '#fb923c'},
};

function drawRoundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawStar(ctx, cx, cy, outerR, innerR, color) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (Math.PI / 5) * i - Math.PI / 2;
    const px = cx + Math.cos(angle) * r;
    const py = cy + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function MilestoneMaker() {
  const [babyName, setBabyName] = useState('Hansvi');
  const [milestone, setMilestone] = useState('6 Months');
  const [dateText, setDateText] = useState('27 Dec 2026');
  const [note, setNote] = useState('So much love & giggles');
  const [themeKey, setThemeKey] = useState('blush');
  const [format, setFormat] = useState('story'); // 'story' (9:16) | 'square' (1:1)
  const [photoUrl, setPhotoUrl] = useState('/images/model/hansvi-baby-model-02.jpg');
  const [isObjectUrl, setIsObjectUrl] = useState(false);
  const [photoError, setPhotoError] = useState('');
  const [loadedImg, setLoadedImg] = useState(null);
  const [canShareFiles, setCanShareFiles] = useState(false);
  const canvasRef = useRef(null);
  const fileRef = useRef(null);

  useEffect(() => {
    try {
      const testFile = new File([new Uint8Array([0])], 'test.png', {type: 'image/png'});
      setCanShareFiles(typeof navigator !== 'undefined' && typeof navigator.canShare === 'function' && navigator.canShare({files: [testFile]}));
    } catch {
      setCanShareFiles(false);
    }
  }, []);

  useEffect(() => () => {
    if (isObjectUrl && photoUrl) URL.revokeObjectURL(photoUrl);
  }, [isObjectUrl, photoUrl]);

  useEffect(() => {
    if (!photoUrl) {
      setLoadedImg(null);
      return;
    }
    let active = true;
    const img = new window.Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (active) {
        setPhotoError('');
        setLoadedImg(img);
      }
    };
    img.onerror = () => {
      if (active) {
        setLoadedImg(null);
        setPhotoError('This image could not be loaded. Please try another photo.');
      }
    };
    img.src = photoUrl;
    return () => { active = false; };
  }, [photoUrl]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const isStory = format === 'story';
    const W = 1080;
    const H = isStory ? 1920 : 1080;
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    const t = THEMES[themeKey];

    // Background gradient
    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, t.bg1);
    grad.addColorStop(1, t.bg2);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Soft decorative circles
    ctx.save();
    ctx.globalAlpha = 0.25;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(W * 0.14, H * 0.14, isStory ? 240 : 180, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(W * 0.88, H * 0.82, isStory ? 260 : 190, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Inner keepsake frame
    const pad = isStory ? 56 : 42;
    ctx.save();
    ctx.strokeStyle = 'rgba(255,255,255,0.9)';
    ctx.lineWidth = 6;
    drawRoundRect(ctx, pad, pad, W - pad * 2, H - pad * 2, 56);
    ctx.stroke();
    ctx.restore();

    // Little stars
    ctx.save();
    ctx.globalAlpha = 0.65;
    drawStar(ctx, pad + 78, pad + 78, 22, 10, t.deco);
    drawStar(ctx, W - pad - 78, pad + 88, 16, 7, t.deco);
    drawStar(ctx, pad + 92, H - pad - 110, 15, 7, t.deco);
    drawStar(ctx, W - pad - 86, H - pad - 96, 22, 10, t.deco);
    ctx.restore();

    // Top pill: BABY MILESTONE
    ctx.textAlign = 'center';
    const topY = isStory ? 205 : 108;
    const pillW = 330;
    const pillH = 58;
    ctx.fillStyle = t.badge;
    drawRoundRect(ctx, (W - pillW) / 2, topY - 40, pillW, pillH, 999);
    ctx.fill();
    ctx.fillStyle = t.accent;
    ctx.font = '800 24px system-ui, -apple-system, sans-serif';
    ctx.fillText('BABY MILESTONE', W / 2, topY - 2);

    // Big milestone title
    const titleY = isStory ? 345 : 210;
    ctx.fillStyle = t.ink;
    ctx.font = `700 ${isStory ? 116 : 82}px Georgia, "Times New Roman", serif`;
    ctx.fillText(milestone, W / 2, titleY);

    // Framed baby photo circle
    const photoR = isStory ? 330 : 215;
    const photoCx = W / 2;
    const photoCy = isStory ? 845 : 515;

    ctx.save();
    ctx.shadowColor = 'rgba(77, 23, 64, 0.16)';
    ctx.shadowBlur = 42;
    ctx.shadowOffsetY = 18;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(photoCx, photoCy, photoR + 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.arc(photoCx, photoCy, photoR, 0, Math.PI * 2);
    ctx.clip();
    if (loadedImg) {
      const iw = loadedImg.naturalWidth || loadedImg.width;
      const ih = loadedImg.naturalHeight || loadedImg.height;
      const scale = Math.max((photoR * 2) / iw, (photoR * 2) / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      // Favor upper-center framing so baby's face stays centered
      const dx = photoCx - dw / 2;
      const dy = photoCy - dh * 0.42;
      ctx.drawImage(loadedImg, dx, dy, dw, dh);
    } else {
      ctx.fillStyle = t.bg2;
      ctx.fillRect(photoCx - photoR, photoCy - photoR, photoR * 2, photoR * 2);
      ctx.fillStyle = t.accent;
      ctx.font = '700 44px system-ui, -apple-system, sans-serif';
      ctx.fillText('Upload photo', photoCx, photoCy + 14);
    }
    ctx.restore();

    // Baby name
    const nameY = isStory ? 1335 : 832;
    ctx.fillStyle = t.accent;
    ctx.font = `italic 700 ${isStory ? 96 : 68}px Georgia, "Times New Roman", serif`;
    ctx.fillText((babyName.trim() || 'Baby'), W / 2, nameY);

    // Date line
    const dateY = isStory ? 1425 : 898;
    ctx.fillStyle = t.ink;
    ctx.globalAlpha = 0.78;
    ctx.font = `700 ${isStory ? 38 : 28}px system-ui, -apple-system, sans-serif`;
    ctx.fillText(dateText.trim(), W / 2, dateY);

    // Sweet note
    if (note.trim()) {
      const noteY = isStory ? 1515 : 954;
      ctx.fillStyle = t.ink;
      ctx.globalAlpha = 0.68;
      ctx.font = `italic ${isStory ? 38 : 28}px Georgia, "Times New Roman", serif`;
      ctx.fillText(`“${note.trim()}”`, W / 2, noteY);
    }
    ctx.globalAlpha = 1;

    // Subtle footer credit
    ctx.fillStyle = t.accent;
    ctx.globalAlpha = 0.65;
    ctx.font = `700 ${isStory ? 26 : 20}px system-ui, -apple-system, sans-serif`;
    ctx.fillText('Made free on hansvidiaries.vitabletech.in', W / 2, H - pad - 38);
    ctx.globalAlpha = 1;
  }, [babyName, milestone, dateText, note, themeKey, format, loadedImg]);

  function onFileChange(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (isObjectUrl && photoUrl) URL.revokeObjectURL(photoUrl);
    setPhotoUrl(URL.createObjectURL(file));
    setIsObjectUrl(true);
    setPhotoError('');
  }

  function downloadCard() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const slug = `${babyName || 'baby'}-${milestone}`.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const link = document.createElement('a');
    link.download = `${slug}-milestone.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  }

  async function shareCard() {
    const canvas = canvasRef.current;
    if (!canvas || !canShareFiles) return;
    const slug = `${babyName || 'baby'}-${milestone}`.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    canvas.toBlob(async (blob) => {
      if (!blob) return;
      try {
        const file = new File([blob], `${slug}-milestone.png`, {type: 'image/png'});
        await navigator.share({
          files: [file],
          title: `${babyName || 'Baby'} — ${milestone}`,
          text: `${babyName || 'Baby'} just reached ${milestone}!`,
        });
      } catch {
        // User cancelled share sheet
      }
    }, 'image/png');
  }

  return (
    <div className="toolLayout milestoneLayout">
      <div className="toolPanel">
        <div className="toolFieldGrid">
          <label>
            <span>Baby&apos;s name</span>
            <input value={babyName} maxLength={24} placeholder="Hansvi" onChange={(e) => setBabyName(e.target.value)} />
          </label>
          <label>
            <span>Milestone</span>
            <select value={milestone} onChange={(e) => setMilestone(e.target.value)}>
              {MILESTONES.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </label>
          <label>
            <span>Date</span>
            <input value={dateText} maxLength={28} placeholder="27 Dec 2026" onChange={(e) => setDateText(e.target.value)} />
          </label>
          <label>
            <span>Sweet note <small>optional</small></span>
            <input value={note} maxLength={42} placeholder="So much love & giggles" onChange={(e) => setNote(e.target.value)} />
          </label>
        </div>

        <label className="toolFileLabel">
          <span>Baby&apos;s photo <small>stays strictly on your device</small></span>
          <input ref={fileRef} type="file" accept="image/*" onChange={onFileChange} />
        </label>
        {photoError && <p className="toolError" role="status">{photoError}</p>}

        <div className="toolOptionRow">
          <div>
            <span className="toolLabel">Card theme</span>
            <div className="swatchRow" role="group" aria-label="Choose card color theme">
              {Object.entries(THEMES).map(([key, t]) => (
                <button
                  key={key}
                  type="button"
                  className={`themeSwatch${themeKey === key ? ' isActive' : ''}`}
                  aria-pressed={themeKey === key}
                  onClick={() => setThemeKey(key)}
                  style={{background: `linear-gradient(135deg, ${t.bg1}, ${t.bg2})`, '--swatch-accent': t.accent}}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="toolLabel">Size</span>
            <div className="langToggle" role="group" aria-label="Card aspect ratio">
              <button type="button" className={format === 'story' ? 'isActive' : ''} aria-pressed={format === 'story'} onClick={() => setFormat('story')}>
                Story (9:16)
              </button>
              <button type="button" className={format === 'square' ? 'isActive' : ''} aria-pressed={format === 'square'} onClick={() => setFormat('square')}>
                Square (1:1)
              </button>
            </div>
          </div>
        </div>

        <div className="toolActions">
          <button type="button" className="btn" onClick={downloadCard}>
            Download PNG card
          </button>
          {canShareFiles && (
            <button type="button" className="btn secondary" onClick={shareCard}>
              Share card
            </button>
          )}
          {photoUrl !== '/images/model/hansvi-baby-model-02.jpg' && (
            <button
              type="button"
              className="btn secondary"
              onClick={() => {
                if (isObjectUrl && photoUrl) URL.revokeObjectURL(photoUrl);
                setPhotoUrl('/images/model/hansvi-baby-model-02.jpg');
                setIsObjectUrl(false);
                if (fileRef.current) fileRef.current.value = '';
              }}
            >
              Use sample photo
            </button>
          )}
        </div>
        <p className="note toolNoteLeft">Tip: Choose <strong>Story (9:16)</strong> for WhatsApp Status &amp; Instagram Stories, or <strong>Square (1:1)</strong> for feed posts. Nothing is ever uploaded.</p>
      </div>

      <div className="milestonePreviewWrap">
        <canvas
          ref={canvasRef}
          className={`milestoneCanvas${format === 'story' ? ' isStory' : ' isSquare'}`}
          aria-label={`${babyName || 'Baby'} ${milestone} milestone card preview`}
        />
      </div>
    </div>
  );
}
