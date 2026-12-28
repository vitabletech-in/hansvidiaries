'use client';

import {useEffect, useRef, useState} from 'react';

const DEFAULT_PHOTOS = [
  '/images/model/hansvi-baby-model-01.jpg',
  '/images/model/hansvi-baby-model-02.jpg',
  '/images/model/hansvi-baby-model-03.jpg',
  '/images/model/hansvi-baby-model-15.jpg',
];

const LAYOUTS = [
  {id: 'strip', label: 'Photo Booth Strip', max: 3, hint: '3 photos'},
  {id: 'polaroid', label: '2×2 Polaroid Grid', max: 4, hint: '4 photos'},
  {id: 'featured', label: 'Hero + 3 Strip', max: 4, hint: '4 photos'},
  {id: 'grid', label: 'Multi-Photo Grid', max: 12, hint: '2–12 photos'},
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
  ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) * 0.35, dw, dh);
  ctx.restore();
}

export function CollageMaker() {
  const [layout, setLayout] = useState('polaroid');
  const [themeKey, setThemeKey] = useState('blush');
  const [caption, setCaption] = useState('Little moments, big smiles');
  const [dateLabel, setDateLabel] = useState('December 2026');
  const [customItems, setCustomItems] = useState([]); // [{id, url}]
  const [notice, setNotice] = useState('');
  const [images, setImages] = useState([]);
  const [canShareFiles, setCanShareFiles] = useState(false);
  const canvasRef = useRef(null);
  const fileRef = useRef(null);
  const urlsRef = useRef([]);

  const activeLayout = LAYOUTS.find((l) => l.id === layout) || LAYOUTS[0];
  const usingSamples = customItems.length === 0;
  const displaySources = usingSamples ? DEFAULT_PHOTOS : customItems.map((i) => i.url);

  useEffect(() => {
    urlsRef.current = customItems.map((i) => i.url);
  }, [customItems]);

  useEffect(() => () => {
    urlsRef.current.forEach((u) => URL.revokeObjectURL(u));
  }, []);

  useEffect(() => {
    try {
      const probe = new File([new Uint8Array([0])], 't.png', {type: 'image/png'});
      setCanShareFiles(typeof navigator !== 'undefined' && typeof navigator.canShare === 'function' && navigator.canShare({files: [probe]}));
    } catch {
      setCanShareFiles(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    Promise.all(
      displaySources.map(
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
      if (active) setImages(loaded.filter(Boolean));
    });
    return () => { active = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [usingSamples, customItems]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const t = BG_THEMES[themeKey];

    let W = 1080;
    let H = 1350;
    if (layout === 'strip') {
      W = 720;
      H = 1920;
    }

    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = t.bg;
    ctx.fillRect(0, 0, W, H);

    ctx.save();
    ctx.fillStyle = 'rgba(255,255,255,0.5)';
    for (let i = 0; i < 28; i++) {
      const px = (i * 197) % W;
      const py = (i * 313) % H;
      ctx.beginPath();
      ctx.arc(px, py, (i % 3) * 4 + 4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    const getImg = (idx) => (images.length ? images[idx % images.length] : null);

    if (layout === 'strip') {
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
        const im = getImg(i);
        if (im) drawCover(ctx, im, px, py, pw, ph, 6);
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
        const im = getImg(i);
        if (im) drawCover(ctx, im, -cw / 2 + 24, -ch / 2 + 24, cw - 48, ch - 96, 4);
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
    } else if (layout === 'featured') {
      const pad = 54;
      const frameW = W - pad * 2;
      const frameH = H - pad * 2;
      ctx.save();
      ctx.shadowColor = 'rgba(36, 22, 49, 0.14)';
      ctx.shadowBlur = 30;
      ctx.shadowOffsetY = 12;
      ctx.fillStyle = t.frame;
      ctx.fillRect(pad, pad, frameW, frameH);
      ctx.restore();

      const inner = 30;
      const heroW = frameW - inner * 2;
      const heroH = 680;
      const hero = getImg(0);
      if (hero) drawCover(ctx, hero, pad + inner, pad + inner, heroW, heroH, 16);

      const smGap = 20;
      const smW = (heroW - smGap * 2) / 3;
      const smH = 300;
      const smY = pad + inner + heroH + 22;
      for (let i = 0; i < 3; i++) {
        const smX = pad + inner + i * (smW + smGap);
        ctx.fillStyle = t.bg;
        ctx.fillRect(smX, smY, smW, smH);
        const im = getImg(i + 1);
        if (im) drawCover(ctx, im, smX, smY, smW, smH, 12);
      }

      ctx.textAlign = 'center';
      ctx.fillStyle = t.ink;
      ctx.font = 'italic 700 48px Georgia, "Times New Roman", serif';
      ctx.fillText(caption.trim() || 'Little moments', W / 2, 1188);
      ctx.fillStyle = t.accent;
      ctx.font = '700 26px system-ui, -apple-system, sans-serif';
      ctx.fillText(`${dateLabel.trim()}  ·  hansvidiaries.vitabletech.in`, W / 2, 1238);
    } else {
      // Multi-Photo auto grid (2 to 12 photos!)
      const count = Math.min(12, Math.max(1, images.length));
      const pad = 48;
      const frameW = W - pad * 2;
      const frameH = H - pad * 2;

      ctx.save();
      ctx.shadowColor = 'rgba(36, 22, 49, 0.14)';
      ctx.shadowBlur = 30;
      ctx.shadowOffsetY = 12;
      ctx.fillStyle = t.frame;
      ctx.fillRect(pad, pad, frameW, frameH);
      ctx.restore();

      const inner = 26;
      const gridW = frameW - inner * 2;
      const gridH = 1040;
      const cols = count <= 2 ? 2 : count <= 4 ? 2 : count <= 6 ? 2 : 3;
      const rows = Math.ceil(count / cols);
      const gap = 16;
      const cellW = (gridW - gap * (cols - 1)) / cols;
      const cellH = (gridH - gap * (rows - 1)) / rows;

      for (let i = 0; i < count; i++) {
        const col = i % cols;
        const row = Math.floor(i / cols);
        const cx = pad + inner + col * (cellW + gap);
        const cy = pad + inner + row * (cellH + gap);
        const im = images[i];
        if (im) drawCover(ctx, im, cx, cy, cellW, cellH, 12);
      }

      ctx.textAlign = 'center';
      ctx.fillStyle = t.ink;
      ctx.font = 'italic 700 46px Georgia, "Times New Roman", serif';
      ctx.fillText(caption.trim() || 'Little moments', W / 2, 1188);
      ctx.fillStyle = t.accent;
      ctx.font = '700 25px system-ui, -apple-system, sans-serif';
      ctx.fillText(`${dateLabel.trim()}  ·  hansvidiaries.vitabletech.in`, W / 2, 1238);
    }
  }, [layout, themeKey, caption, dateLabel, images]);

  function onUpload(event) {
    const picked = Array.from(event.target.files || []);
    if (fileRef.current) fileRef.current.value = '';
    if (!picked.length) return;

    const validFiles = picked.filter((f) => f.type.startsWith('image/'));
    if (!validFiles.length) {
      setNotice('Please select valid image files (JPG, PNG, or WebP).');
      return;
    }

    const remaining = activeLayout.max - customItems.length;
    if (remaining <= 0) {
      setNotice(`This layout (${activeLayout.label}) fits a maximum of ${activeLayout.max} photos. Remove a photo or switch to Multi-Photo Grid (up to 12 photos).`);
      return;
    }

    const chosen = validFiles.slice(0, remaining).map((file, idx) => ({
      id: `col-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
      url: URL.createObjectURL(file),
    }));
    const next = [...customItems, ...chosen];
    setCustomItems(next);

    if (validFiles.length > remaining) {
      setNotice(`You selected ${validFiles.length} photos. ${activeLayout.label} supports max ${activeLayout.max} photos, so only the first ${chosen.length} were added. Switch to Multi-Photo Grid to use up to 12!`);
    } else {
      setNotice(`Added ${chosen.length} photo${chosen.length === 1 ? '' : 's'} (${next.length}/${activeLayout.max} for ${activeLayout.label}).`);
    }
  }

  function switchLayout(nextId) {
    const target = LAYOUTS.find((l) => l.id === nextId) || LAYOUTS[0];
    setLayout(nextId);
    if (customItems.length > target.max) {
      setNotice(`Note: ${target.label} displays the first ${target.max} of your ${customItems.length} uploaded photos. Remove extras or use Multi-Photo Grid (up to 12).`);
    } else {
      setNotice('');
    }
  }

  function removeItem(id) {
    const target = customItems.find((i) => i.id === id);
    if (target) URL.revokeObjectURL(target.url);
    const next = customItems.filter((i) => i.id !== id);
    setCustomItems(next);
    setNotice(next.length ? `${next.length}/${activeLayout.max} photos selected.` : '');
  }

  function resetSamples() {
    customItems.forEach((i) => URL.revokeObjectURL(i.url));
    setCustomItems([]);
    setNotice('');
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
                onClick={() => switchLayout(l.id)}
              >
                {l.label} <span>{l.hint}</span>
              </button>
            ))}
          </div>
        </div>

        <label className="toolFileLabel">
          <span>
            Add baby photos ({customItems.length}/{activeLayout.max} max for {activeLayout.label}){' '}
            <small>stays strictly on your device</small>
          </span>
          <input ref={fileRef} type="file" accept="image/*" multiple onChange={onUpload} />
        </label>

        {notice && (
          <p className="familyNotice" role="status" aria-live="polite">{notice}</p>
        )}

        {customItems.length > 0 && (
          <div className="familyThumbs" aria-label="Selected collage photos">
            {customItems.map((item, idx) => (
              <div key={item.id} className="familyThumb">
                <img src={item.url} alt={`Collage photo ${idx + 1}`} />
                <button
                  type="button"
                  className="familyThumbRemove"
                  aria-label={`Remove photo ${idx + 1}`}
                  onClick={() => removeItem(item.id)}
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}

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
          {customItems.length > 0 && (
            <button type="button" className="btn secondary" onClick={resetSamples}>Clear &amp; use samples</button>
          )}
        </div>
        <p className="note toolNoteLeft">
          Limits per layout: <strong>Photo Booth Strip</strong> (3 photos), <strong>2×2 Polaroid / Hero + 3</strong> (4 photos), <strong>Multi-Photo Grid</strong> (up to 12 photos). Everything stays strictly on your device.
        </p>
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
