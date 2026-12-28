'use client';

import {useEffect, useRef, useState} from 'react';

const COLORS = [
  '#ca1263', '#ef4444', '#f97316', '#facc15', '#22c55e', '#14b8a6',
  '#3b82f6', '#6366f1', '#a855f7', '#ec4899', '#92400e', '#1f2937',
];

const PAGES = [
  {id: 'star', label: 'Smiling Star'},
  {id: 'sun', label: 'Happy Sun'},
  {id: 'flower', label: 'Little Flower'},
  {id: 'butterfly', label: 'Butterfly'},
  {id: 'cupcake', label: 'Cupcake'},
  {id: 'moon', label: 'Moon & Cloud'},
];

function drawOutline(ctx, id, W, H) {
  ctx.save();
  ctx.strokeStyle = '#1f1629';
  ctx.fillStyle = '#1f1629';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  const cx = W / 2;
  const cy = H / 2;

  if (id === 'star') {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? 220 : 100;
      const a = (Math.PI / 5) * i - Math.PI / 2;
      const x = cx + Math.cos(a) * r;
      const y = cy + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.stroke();
    ctx.beginPath(); ctx.arc(cx - 38, cy - 12, 10, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(cx + 38, cy - 12, 10, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(cx, cy + 16, 40, 0.2, Math.PI - 0.2); ctx.stroke();
  } else if (id === 'sun') {
    ctx.beginPath(); ctx.arc(cx, cy, 120, 0, Math.PI * 2); ctx.stroke();
    for (let i = 0; i < 10; i++) {
      const a = (Math.PI * 2 * i) / 10;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * 145, cy + Math.sin(a) * 145);
      ctx.lineTo(cx + Math.cos(a) * 215, cy + Math.sin(a) * 215);
      ctx.stroke();
    }
    ctx.beginPath(); ctx.arc(cx - 36, cy - 18, 10, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(cx + 36, cy - 18, 10, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(cx, cy + 18, 42, 0.15, Math.PI - 0.15); ctx.stroke();
  } else if (id === 'flower') {
    ctx.beginPath(); ctx.moveTo(cx, cy + 60); ctx.lineTo(cx, cy + 240); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(cx - 56, cy + 165, 52, 26, -0.45, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(cx + 56, cy + 165, 52, 26, 0.45, 0, Math.PI * 2); ctx.stroke();
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI * 2 * i) / 6;
      ctx.beginPath();
      ctx.arc(cx + Math.cos(a) * 98, cy - 35 + Math.sin(a) * 98, 56, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(cx, cy - 35, 62, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else if (id === 'butterfly') {
    ctx.beginPath(); ctx.ellipse(cx - 105, cy - 50, 95, 76, -0.35, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(cx + 105, cy - 50, 95, 76, 0.35, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(cx - 82, cy + 72, 68, 58, 0.35, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(cx + 82, cy + 72, 68, 58, -0.35, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.ellipse(cx, cy + 12, 26, 128, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - 10, cy - 110); ctx.quadraticCurveTo(cx - 56, cy - 180, cx - 72, cy - 165); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx + 10, cy - 110); ctx.quadraticCurveTo(cx + 56, cy - 180, cx + 72, cy - 165); ctx.stroke();
  } else if (id === 'cupcake') {
    ctx.beginPath(); ctx.moveTo(cx - 110, cy + 10); ctx.lineTo(cx - 80, cy + 185); ctx.lineTo(cx + 80, cy + 185); ctx.lineTo(cx + 110, cy + 10); ctx.closePath(); ctx.stroke();
    [-44, 0, 44].forEach((ox) => {
      ctx.beginPath(); ctx.moveTo(cx + ox * 1.2, cy + 15); ctx.lineTo(cx + ox, cy + 180); ctx.stroke();
    });
    ctx.beginPath(); ctx.arc(cx - 72, cy - 14, 52, Math.PI * 0.65, Math.PI * 1.9); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx + 72, cy - 14, 52, Math.PI * 1.1, Math.PI * 0.35); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy - 68, 92, Math.PI * 0.9, Math.PI * 2.1); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy - 182, 28, 0, Math.PI * 2); ctx.stroke();
  } else {
    // Moon & Cloud
    ctx.beginPath(); ctx.arc(cx + 25, cy - 65, 118, 0.35, Math.PI * 1.75);
    ctx.quadraticCurveTo(cx - 15, cy - 45, cx + 135, cy - 22);
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(cx - 115, cy + 115, 58, 0, Math.PI * 2);
    ctx.arc(cx - 30, cy + 95, 74, 0, Math.PI * 2);
    ctx.arc(cx + 68, cy + 115, 62, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(cx - 165, cy + 150);
    ctx.lineTo(cx + 125, cy + 150);
    ctx.stroke();
    ctx.beginPath(); ctx.arc(cx - 115, cy + 115, 58, Math.PI * 0.55, Math.PI * 1.75); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx - 30, cy + 95, 74, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx + 68, cy + 115, 62, Math.PI * 1.25, Math.PI * 0.42); ctx.stroke();
  }
  ctx.restore();
}

export function ColoringBook() {
  const [pageId, setPageId] = useState('star');
  const [color, setColor] = useState('#ca1263');
  const [size, setSize] = useState(20);
  const [isEraser, setIsEraser] = useState(false);
  const paintCanvasRef = useRef(null);
  const lineCanvasRef = useRef(null);
  const drawingRef = useRef(false);
  const lastRef = useRef(null);

  const W = 720;
  const H = 640;

  useEffect(() => {
    const lCanvas = lineCanvasRef.current;
    if (!lCanvas) return;
    lCanvas.width = W;
    lCanvas.height = H;
    const lCtx = lCanvas.getContext('2d');
    lCtx.clearRect(0, 0, W, H);
    drawOutline(lCtx, pageId, W, H);

    const pCanvas = paintCanvasRef.current;
    if (pCanvas) {
      pCanvas.width = W;
      pCanvas.height = H;
      const pCtx = pCanvas.getContext('2d');
      pCtx.fillStyle = '#ffffff';
      pCtx.fillRect(0, 0, W, H);
    }
  }, [pageId]);

  function getPoint(e) {
    const rect = paintCanvasRef.current.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * W,
      y: ((e.clientY - rect.top) / rect.height) * H,
    };
  }

  function startDraw(e) {
    drawingRef.current = true;
    const pt = getPoint(e);
    lastRef.current = pt;
    const ctx = paintCanvasRef.current.getContext('2d');
    ctx.fillStyle = isEraser ? '#ffffff' : color;
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, size / 2, 0, Math.PI * 2);
    ctx.fill();
  }

  function moveDraw(e) {
    if (!drawingRef.current || !lastRef.current) return;
    const pt = getPoint(e);
    const ctx = paintCanvasRef.current.getContext('2d');
    ctx.strokeStyle = isEraser ? '#ffffff' : color;
    ctx.lineWidth = size;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(lastRef.current.x, lastRef.current.y);
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
    lastRef.current = pt;
  }

  function endDraw() {
    drawingRef.current = false;
    lastRef.current = null;
  }

  function clearPaint() {
    const ctx = paintCanvasRef.current.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, W, H);
  }

  function downloadPng() {
    const out = document.createElement('canvas');
    out.width = W;
    out.height = H;
    const oCtx = out.getContext('2d');
    oCtx.drawImage(paintCanvasRef.current, 0, 0);
    oCtx.drawImage(lineCanvasRef.current, 0, 0);
    const link = document.createElement('a');
    link.download = `coloring-${pageId}.png`;
    link.href = out.toDataURL('image/png');
    link.click();
  }

  return (
    <div className="colorWrap">
      <div className="swatchRow colorHidePrint" role="group" aria-label="Choose coloring page">
        {PAGES.map((p) => (
          <button key={p.id} type="button" className={`filterPill${pageId === p.id ? ' isActive' : ''}`} aria-pressed={pageId === p.id} onClick={() => setPageId(p.id)}>
            {p.label}
          </button>
        ))}
      </div>

      <div className="colorToolbar colorHidePrint">
        <div className="crayonRow" role="group" aria-label="Crayon colors">
          {COLORS.map((c) => (
            <button
              key={c}
              type="button"
              className={`crayonDot${!isEraser && color === c ? ' isActive' : ''}`}
              style={{background: c}}
              aria-label={`Color ${c}`}
              aria-pressed={!isEraser && color === c}
              onClick={() => { setIsEraser(false); setColor(c); }}
            />
          ))}
        </div>

        <div className="colorToolsRight">
          <div className="langToggle" role="group" aria-label="Brush size">
            {[{l: 'S', s: 10}, {l: 'M', s: 22}, {l: 'L', s: 38}].map((b) => (
              <button key={b.l} type="button" className={size === b.s ? 'isActive' : ''} aria-pressed={size === b.s} onClick={() => setSize(b.s)}>{b.l}</button>
            ))}
          </div>
          <button type="button" className={`filterPill${isEraser ? ' isActive' : ''}`} aria-pressed={isEraser} onClick={() => setIsEraser((v) => !v)}>
            Eraser
          </button>
          <button type="button" className="btn secondary compactBtn" onClick={clearPaint}>Clear</button>
          <button type="button" className="btn secondary compactBtn" onClick={() => window.print()}>Print outline</button>
          <button type="button" className="btn compactBtn" onClick={downloadPng}>Save PNG</button>
        </div>
      </div>

      <div className="colorStage">
        <canvas
          ref={paintCanvasRef}
          className="colorCanvas paintLayer"
          onPointerDown={startDraw}
          onPointerMove={moveDraw}
          onPointerUp={endDraw}
          onPointerLeave={endDraw}
          onPointerCancel={endDraw}
          aria-label="Digital coloring canvas"
        />
        <canvas ref={lineCanvasRef} className="colorCanvas lineLayer" aria-hidden="true" />
      </div>

      <p className="note colorHidePrint">Color right on your phone/tablet (the black outlines stay crisp on top!) or click <strong>Print outline</strong> for a clean A4 paper sheet.</p>
    </div>
  );
}
