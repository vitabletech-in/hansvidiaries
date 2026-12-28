'use client';

import {useEffect, useRef, useState} from 'react';

const PRESETS = [
  {id: 'original', label: 'Original', brightness: 100, contrast: 100, saturate: 100, warmth: 0, vignette: 0},
  {id: 'studio', label: 'Warm Studio', brightness: 108, contrast: 104, saturate: 102, warmth: 14, vignette: 16},
  {id: 'cream', label: 'Soft Cream', brightness: 112, contrast: 96, saturate: 92, warmth: 18, vignette: 10},
  {id: 'golden', label: 'Golden Hour', brightness: 106, contrast: 106, saturate: 114, warmth: 26, vignette: 20},
  {id: 'bright', label: 'Crisp Bright', brightness: 116, contrast: 108, saturate: 104, warmth: 4, vignette: 8},
  {id: 'bw', label: 'Soft B&W', brightness: 106, contrast: 112, saturate: 0, warmth: 0, vignette: 22},
];

export function PhotoStudio() {
  const [photoUrl, setPhotoUrl] = useState('/images/model/hansvi-baby-model-02.jpg');
  const [isObjectUrl, setIsObjectUrl] = useState(false);
  const [img, setImg] = useState(null);
  const [preset, setPreset] = useState('studio');
  const [brightness, setBrightness] = useState(108);
  const [contrast, setContrast] = useState(104);
  const [saturate, setSaturate] = useState(102);
  const [warmth, setWarmth] = useState(14);
  const [vignette, setVignette] = useState(16);
  const [showOriginal, setShowOriginal] = useState(false);
  const canvasRef = useRef(null);
  const fileRef = useRef(null);

  useEffect(() => () => {
    if (isObjectUrl && photoUrl) URL.revokeObjectURL(photoUrl);
  }, [isObjectUrl, photoUrl]);

  useEffect(() => {
    let active = true;
    const el = new window.Image();
    el.crossOrigin = 'anonymous';
    el.onload = () => { if (active) setImg(el); };
    el.src = photoUrl;
    return () => { active = false; };
  }, [photoUrl]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !img) return;
    const maxDim = 1280;
    const iw = img.naturalWidth || img.width;
    const ih = img.naturalHeight || img.height;
    const scale = Math.min(1, maxDim / Math.max(iw, ih));
    const W = Math.max(1, Math.round(iw * scale));
    const H = Math.max(1, Math.round(ih * scale));
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    if (showOriginal) {
      ctx.filter = 'none';
      ctx.drawImage(img, 0, 0, W, H);
      return;
    }

    const sepia = warmth > 0 ? warmth : 0;
    ctx.filter = `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturate}%) sepia(${sepia * 0.6}%)`;
    ctx.drawImage(img, 0, 0, W, H);
    ctx.filter = 'none';

    // Gentle warm skin tint overlay for positive warmth
    if (warmth > 0 && saturate > 0) {
      ctx.save();
      ctx.fillStyle = `rgba(255, 200, 150, ${(warmth / 100) * 0.14})`;
      ctx.globalCompositeOperation = 'soft-light';
      ctx.fillRect(0, 0, W, H);
      ctx.restore();
    } else if (warmth < 0 && saturate > 0) {
      ctx.save();
      ctx.fillStyle = `rgba(170, 210, 255, ${(Math.abs(warmth) / 100) * 0.14})`;
      ctx.globalCompositeOperation = 'soft-light';
      ctx.fillRect(0, 0, W, H);
      ctx.restore();
    }

    // Soft editorial portrait vignette
    if (vignette > 0) {
      const grad = ctx.createRadialGradient(
        W / 2, H * 0.45, Math.min(W, H) * 0.30,
        W / 2, H / 2, Math.max(W, H) * 0.72
      );
      grad.addColorStop(0, 'rgba(36, 22, 49, 0)');
      grad.addColorStop(1, `rgba(48, 30, 26, ${(vignette / 100) * 0.42})`);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);
    }
  }, [img, brightness, contrast, saturate, warmth, vignette, showOriginal]);

  function applyPreset(p) {
    setPreset(p.id);
    setBrightness(p.brightness);
    setContrast(p.contrast);
    setSaturate(p.saturate);
    setWarmth(p.warmth);
    setVignette(p.vignette);
    setShowOriginal(false);
  }

  function onFile(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (isObjectUrl && photoUrl) URL.revokeObjectURL(photoUrl);
    setPhotoUrl(URL.createObjectURL(file));
    setIsObjectUrl(true);
    setShowOriginal(false);
  }

  function downloadJpg() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const prev = showOriginal;
    if (prev) setShowOriginal(false);
    const link = document.createElement('a');
    link.download = `baby-studio-${preset}.jpg`;
    link.href = canvas.toDataURL('image/jpeg', 0.92);
    link.click();
  }

  return (
    <div className="toolLayout milestoneLayout">
      <div className="toolPanel">
        <label className="toolFileLabel">
          <span>Upload a baby photo <small>100% private — never leaves your device</small></span>
          <input ref={fileRef} type="file" accept="image/*" onChange={onFile} />
        </label>

        <div>
          <span className="toolLabel">1-tap studio light presets</span>
          <div className="swatchRow" role="group" aria-label="Photo presets">
            {PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                className={`filterPill${preset === p.id ? ' isActive' : ''}`}
                aria-pressed={preset === p.id}
                onClick={() => applyPreset(p)}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div className="sliderStack">
          <label className="volumeControl">
            <span>Brightness <strong>{brightness}%</strong></span>
            <input type="range" min="70" max="140" value={brightness} onChange={(e) => { setPreset('custom'); setBrightness(Number(e.target.value)); }} />
          </label>
          <label className="volumeControl">
            <span>Contrast <strong>{contrast}%</strong></span>
            <input type="range" min="80" max="135" value={contrast} onChange={(e) => { setPreset('custom'); setContrast(Number(e.target.value)); }} />
          </label>
          <label className="volumeControl">
            <span>Warmth <strong>{warmth > 0 ? `+${warmth}` : warmth}</strong></span>
            <input type="range" min="-25" max="40" value={warmth} onChange={(e) => { setPreset('custom'); setWarmth(Number(e.target.value)); }} />
          </label>
          <label className="volumeControl">
            <span>Color richness <strong>{saturate}%</strong></span>
            <input type="range" min="0" max="140" value={saturate} onChange={(e) => { setPreset('custom'); setSaturate(Number(e.target.value)); }} />
          </label>
          <label className="volumeControl">
            <span>Soft edge vignette <strong>{vignette}%</strong></span>
            <input type="range" min="0" max="60" value={vignette} onChange={(e) => { setPreset('custom'); setVignette(Number(e.target.value)); }} />
          </label>
        </div>

        <div className="toolActions">
          <button type="button" className="btn" onClick={downloadJpg}>Download enhanced JPG</button>
          <button
            type="button"
            className="btn secondary"
            onPointerDown={() => setShowOriginal(true)}
            onPointerUp={() => setShowOriginal(false)}
            onPointerLeave={() => setShowOriginal(false)}
            onClick={() => setShowOriginal((v) => !v)}
          >
            {showOriginal ? 'Showing Original' : 'Compare Original'}
          </button>
        </div>
        <p className="note toolNoteLeft">Everything runs locally inside your browser using Canvas — great for warming up dim indoor baby photos quickly and safely.</p>
      </div>

      <div className="milestonePreviewWrap">
        <canvas ref={canvasRef} className="milestoneCanvas isPortraitCollage" aria-label="Enhanced baby photo preview" />
        {showOriginal && <span className="compareBadge">Original</span>}
      </div>
    </div>
  );
}
