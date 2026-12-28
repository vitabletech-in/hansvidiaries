'use client';

import {useEffect, useRef, useState} from 'react';

const EVENTS = [
  {id: '1st', label: '1st Birthday', headline: 'is turning ONE!'},
  {id: 'bday', label: 'Kids Birthday', headline: 'Birthday Party!'},
  {id: 'namkaran', label: 'Namkaran', headline: 'Naming Ceremony'},
  {id: 'anna', label: 'Annaprashan', headline: 'Rice Ceremony'},
  {id: 'shower', label: 'Baby Shower', headline: 'Baby Shower'},
];

const THEMES = {
  blush: {label: 'Rose Confetti', bg1: '#fff5f9', bg2: '#fbd4e6', accent: '#ca1263', ink: '#2c1428'},
  sunny: {label: 'Sunny Gold', bg1: '#fffdf2', bg2: '#fde8b0', accent: '#b45309', ink: '#2e1e0d'},
  lilac: {label: 'Lilac Party', bg1: '#faf6ff', bg2: '#e1d4ff', accent: '#6d28d9', ink: '#241638'},
  mint: {label: 'Mint Garden', bg1: '#f4fff8', bg2: '#cef5de', accent: '#15803d', ink: '#122b1e'},
};

export function InviteMaker() {
  const [eventType, setEventType] = useState('1st');
  const [name, setName] = useState('Hansvi');
  const [dateText, setDateText] = useState('Sunday, 27 December 2026');
  const [timeText, setTimeText] = useState('5:00 PM onwards');
  const [venue, setVenue] = useState('At Our Home · Join us for cake & smiles');
  const [host, setHost] = useState('With love, Mumma & Papa');
  const [themeKey, setThemeKey] = useState('blush');
  const [photoUrl, setPhotoUrl] = useState('/images/model/hansvi-baby-model-03.jpg');
  const [isObjectUrl, setIsObjectUrl] = useState(false);
  const [loadedImg, setLoadedImg] = useState(null);
  const [canShareFiles, setCanShareFiles] = useState(false);
  const canvasRef = useRef(null);
  const fileRef = useRef(null);

  useEffect(() => {
    try {
      const f = new File([new Uint8Array([0])], 'a.png', {type: 'image/png'});
      setCanShareFiles(typeof navigator !== 'undefined' && typeof navigator.canShare === 'function' && navigator.canShare({files: [f]}));
    } catch {
      setCanShareFiles(false);
    }
  }, []);

  useEffect(() => () => {
    if (isObjectUrl && photoUrl) URL.revokeObjectURL(photoUrl);
  }, [isObjectUrl, photoUrl]);

  useEffect(() => {
    let active = true;
    const im = new window.Image();
    im.crossOrigin = 'anonymous';
    im.onload = () => { if (active) setLoadedImg(im); };
    im.src = photoUrl;
    return () => { active = false; };
  }, [photoUrl]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const W = 1080;
    const H = 1600;
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    const t = THEMES[themeKey];
    const ev = EVENTS.find((e) => e.id === eventType) || EVENTS[0];

    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, t.bg1);
    grad.addColorStop(1, t.bg2);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Subtle confetti circles
    const dots = ['#f472b6', '#fbbf24', '#60a5fa', '#a78bfa', '#34d399', '#ffffff'];
    for (let i = 0; i < 42; i++) {
      ctx.save();
      ctx.globalAlpha = 0.55;
      ctx.fillStyle = dots[i % dots.length];
      ctx.beginPath();
      ctx.arc((i * 173 + 50) % W, (i * 251 + 40) % H, (i % 4) * 5 + 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Inner white border card
    ctx.save();
    ctx.fillStyle = 'rgba(255,255,255,0.88)';
    ctx.shadowColor = 'rgba(36, 22, 49, 0.14)';
    ctx.shadowBlur = 36;
    ctx.beginPath();
    ctx.roundRect(64, 64, W - 128, H - 128, 56);
    ctx.fill();
    ctx.restore();

    ctx.textAlign = 'center';
    ctx.fillStyle = t.accent;
    ctx.font = '800 28px system-ui, -apple-system, sans-serif';
    ctx.fillText('YOU ARE CORDIALLY INVITED', W / 2, 168);

    ctx.fillStyle = t.ink;
    ctx.font = 'italic 700 108px Georgia, "Times New Roman", serif';
    ctx.fillText(name.trim() || 'Baby', W / 2, 300);

    ctx.fillStyle = t.accent;
    ctx.font = '700 54px Georgia, "Times New Roman", serif';
    ctx.fillText(ev.headline, W / 2, 378);

    // Framed photo circle
    const r = 240;
    const cx = W / 2;
    const cy = 695;
    ctx.save();
    ctx.shadowColor = 'rgba(36, 22, 49, 0.16)';
    ctx.shadowBlur = 32;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(cx, cy, r + 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    if (loadedImg) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.clip();
      const iw = loadedImg.naturalWidth || loadedImg.width;
      const ih = loadedImg.naturalHeight || loadedImg.height;
      const sc = Math.max((r * 2) / iw, (r * 2) / ih);
      ctx.drawImage(loadedImg, cx - (iw * sc) / 2, cy - (ih * sc) * 0.42, iw * sc, ih * sc);
      ctx.restore();
    }

    // Event details
    ctx.fillStyle = t.ink;
    ctx.font = '800 42px system-ui, -apple-system, sans-serif';
    ctx.fillText(dateText.trim(), W / 2, 1065);

    ctx.fillStyle = t.accent;
    ctx.font = '700 36px system-ui, -apple-system, sans-serif';
    ctx.fillText(timeText.trim(), W / 2, 1130);

    ctx.strokeStyle = t.bg2;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(W / 2 - 140, 1185);
    ctx.lineTo(W / 2 + 140, 1185);
    ctx.stroke();

    ctx.fillStyle = t.ink;
    ctx.globalAlpha = 0.82;
    ctx.font = '34px system-ui, -apple-system, sans-serif';
    ctx.fillText(venue.trim(), W / 2, 1255);

    ctx.globalAlpha = 1;
    ctx.fillStyle = t.accent;
    ctx.font = 'italic 700 38px Georgia, "Times New Roman", serif';
    ctx.fillText(host.trim(), W / 2, 1365);

    ctx.globalAlpha = 0.55;
    ctx.font = '700 22px system-ui, -apple-system, sans-serif';
    ctx.fillText('Made free on hansvidiaries.vitabletech.in', W / 2, 1472);
    ctx.globalAlpha = 1;
  }, [eventType, name, dateText, timeText, venue, host, themeKey, loadedImg]);

  function onPhoto(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (isObjectUrl && photoUrl) URL.revokeObjectURL(photoUrl);
    setPhotoUrl(URL.createObjectURL(file));
    setIsObjectUrl(true);
  }

  function downloadPng() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `${(name || 'baby').toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${eventType}-invite.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  }

  async function shareInvite() {
    const canvas = canvasRef.current;
    if (!canvas || !canShareFiles) return;
    canvas.toBlob(async (blob) => {
      if (!blob) return;
      try {
        const file = new File([blob], 'baby-invitation.png', {type: 'image/png'});
        await navigator.share({files: [file], title: `${name} Invitation`});
      } catch {
        // cancelled
      }
    }, 'image/png');
  }

  return (
    <div className="toolLayout milestoneLayout">
      <div className="toolPanel">
        <div>
          <span className="toolLabel">Celebration type</span>
          <div className="swatchRow" role="group" aria-label="Event type">
            {EVENTS.map((e) => (
              <button key={e.id} type="button" className={`filterPill${eventType === e.id ? ' isActive' : ''}`} aria-pressed={eventType === e.id} onClick={() => setEventType(e.id)}>
                {e.label}
              </button>
            ))}
          </div>
        </div>

        <div className="toolFieldGrid">
          <label><span>Baby / Kid name</span><input value={name} maxLength={20} onChange={(e) => setName(e.target.value)} /></label>
          <label><span>Date</span><input value={dateText} maxLength={32} onChange={(e) => setDateText(e.target.value)} /></label>
          <label><span>Time</span><input value={timeText} maxLength={28} onChange={(e) => setTimeText(e.target.value)} /></label>
          <label><span>Venue</span><input value={venue} maxLength={46} onChange={(e) => setVenue(e.target.value)} /></label>
        </div>

        <label><span>Host / RSVP line</span><input value={host} maxLength={40} onChange={(e) => setHost(e.target.value)} /></label>

        <label className="toolFileLabel">
          <span>Photo <small>stays strictly on device</small></span>
          <input ref={fileRef} type="file" accept="image/*" onChange={onPhoto} />
        </label>

        <div>
          <span className="toolLabel">Theme</span>
          <div className="swatchRow" role="group" aria-label="Invitation theme">
            {Object.entries(THEMES).map(([key, t]) => (
              <button key={key} type="button" className={`themeSwatch${themeKey === key ? ' isActive' : ''}`} aria-pressed={themeKey === key} onClick={() => setThemeKey(key)} style={{background: `linear-gradient(135deg, ${t.bg1}, ${t.bg2})`, '--swatch-accent': t.accent}}>
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="toolActions">
          <button type="button" className="btn" onClick={downloadPng}>Download Invitation PNG</button>
          {canShareFiles && <button type="button" className="btn secondary" onClick={shareInvite}>Share on WhatsApp</button>}
        </div>
      </div>

      <div className="milestonePreviewWrap">
        <canvas ref={canvasRef} className="milestoneCanvas isStory" aria-label="Invitation card preview" />
      </div>
    </div>
  );
}
